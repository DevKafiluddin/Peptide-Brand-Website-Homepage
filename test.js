var Uh = e => {
    throw TypeError(e)
}
;
var mu = (e, t, n) => t.has(e) || Uh("Cannot " + n);
var N = (e, t, n) => (mu(e, t, "read from private field"),
n ? n.call(e) : t.get(e))
  , re = (e, t, n) => t.has(e) ? Uh("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n)
  , q = (e, t, n, r) => (mu(e, t, "write to private field"),
r ? r.call(e, n) : t.set(e, n),
n)
  , Ue = (e, t, n) => (mu(e, t, "access private method"),
n);
var qo = (e, t, n, r) => ({
    set _(i) {
        q(e, t, i, n)
    },
    get _() {
        return N(e, t, r)
    }
});
function Q1(e, t) {
    for (var n = 0; n < t.length; n++) {
        const r = t[n];
        if (typeof r != "string" && !Array.isArray(r)) {
            for (const i in r)
                if (i !== "default" && !(i in e)) {
                    const s = Object.getOwnPropertyDescriptor(r, i);
                    s && Object.defineProperty(e, i, s.get ? s : {
                        enumerable: !0,
                        get: () => r[i]
                    })
                }
        }
    }
    return Object.freeze(Object.defineProperty(e, Symbol.toStringTag, {
        value: "Module"
    }))
}
(function() {
    const t = document.createElement("link").relList;
    if (t && t.supports && t.supports("modulepreload"))
        return;
    for (const i of document.querySelectorAll('link[rel="modulepreload"]'))
        r(i);
    new MutationObserver(i => {
        for (const s of i)
            if (s.type === "childList")
                for (const o of s.addedNodes)
                    o.tagName === "LINK" && o.rel === "modulepreload" && r(o)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function n(i) {
        const s = {};
        return i.integrity && (s.integrity = i.integrity),
        i.referrerPolicy && (s.referrerPolicy = i.referrerPolicy),
        i.crossOrigin === "use-credentials" ? s.credentials = "include" : i.crossOrigin === "anonymous" ? s.credentials = "omit" : s.credentials = "same-origin",
        s
    }
    function r(i) {
        if (i.ep)
            return;
        i.ep = !0;
        const s = n(i);
        fetch(i.href, s)
    }
}
)();
function ly(e) {
    return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e
}
var uy = {
    exports: {}
}
  , jl = {}
  , cy = {
    exports: {}
}
  , J = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Mo = Symbol.for("react.element")
  , Y1 = Symbol.for("react.portal")
  , X1 = Symbol.for("react.fragment")
  , q1 = Symbol.for("react.strict_mode")
  , Z1 = Symbol.for("react.profiler")
  , J1 = Symbol.for("react.provider")
  , eS = Symbol.for("react.context")
  , tS = Symbol.for("react.forward_ref")
  , nS = Symbol.for("react.suspense")
  , rS = Symbol.for("react.memo")
  , iS = Symbol.for("react.lazy")
  , Wh = Symbol.iterator;
function sS(e) {
    return e === null || typeof e != "object" ? null : (e = Wh && e[Wh] || e["@@iterator"],
    typeof e == "function" ? e : null)
}
var dy = {
    isMounted: function() {
        return !1
    },
    enqueueForceUpdate: function() {},
    enqueueReplaceState: function() {},
    enqueueSetState: function() {}
}
  , fy = Object.assign
  , hy = {};
function os(e, t, n) {
    this.props = e,
    this.context = t,
    this.refs = hy,
    this.updater = n || dy
}
os.prototype.isReactComponent = {};
os.prototype.setState = function(e, t) {
    if (typeof e != "object" && typeof e != "function" && e != null)
        throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, e, t, "setState")
}
;
os.prototype.forceUpdate = function(e) {
    this.updater.enqueueForceUpdate(this, e, "forceUpdate")
}
;
function py() {}
py.prototype = os.prototype;
function Yd(e, t, n) {
    this.props = e,
    this.context = t,
    this.refs = hy,
    this.updater = n || dy
}
var Xd = Yd.prototype = new py;
Xd.constructor = Yd;
fy(Xd, os.prototype);
Xd.isPureReactComponent = !0;
var Hh = Array.isArray
  , my = Object.prototype.hasOwnProperty
  , qd = {
    current: null
}
  , gy = {
    key: !0,
    ref: !0,
    __self: !0,
    __source: !0
};
function yy(e, t, n) {
    var r, i = {}, s = null, o = null;
    if (t != null)
        for (r in t.ref !== void 0 && (o = t.ref),
        t.key !== void 0 && (s = "" + t.key),
        t)
            my.call(t, r) && !gy.hasOwnProperty(r) && (i[r] = t[r]);
    var a = arguments.length - 2;
    if (a === 1)
        i.children = n;
    else if (1 < a) {
        for (var l = Array(a), u = 0; u < a; u++)
            l[u] = arguments[u + 2];
        i.children = l
    }
    if (e && e.defaultProps)
        for (r in a = e.defaultProps,
        a)
            i[r] === void 0 && (i[r] = a[r]);
    return {
        $$typeof: Mo,
        type: e,
        key: s,
        ref: o,
        props: i,
        _owner: qd.current
    }
}
function oS(e, t) {
    return {
        $$typeof: Mo,
        type: e.type,
        key: t,
        ref: e.ref,
        props: e.props,
        _owner: e._owner
    }
}
function Zd(e) {
    return typeof e == "object" && e !== null && e.$$typeof === Mo
}
function aS(e) {
    var t = {
        "=": "=0",
        ":": "=2"
    };
    return "$" + e.replace(/[=:]/g, function(n) {
        return t[n]
    })
}
var Kh = /\/+/g;
function gu(e, t) {
    return typeof e == "object" && e !== null && e.key != null ? aS("" + e.key) : t.toString(36)
}
function Ea(e, t, n, r, i) {
    var s = typeof e;
    (s === "undefined" || s === "boolean") && (e = null);
    var o = !1;
    if (e === null)
        o = !0;
    else
        switch (s) {
        case "string":
        case "number":
            o = !0;
            break;
        case "object":
            switch (e.$$typeof) {
            case Mo:
            case Y1:
                o = !0
            }
        }
    if (o)
        return o = e,
        i = i(o),
        e = r === "" ? "." + gu(o, 0) : r,
        Hh(i) ? (n = "",
        e != null && (n = e.replace(Kh, "$&/") + "/"),
        Ea(i, t, n, "", function(u) {
            return u
        })) : i != null && (Zd(i) && (i = oS(i, n + (!i.key || o && o.key === i.key ? "" : ("" + i.key).replace(Kh, "$&/") + "/") + e)),
        t.push(i)),
        1;
    if (o = 0,
    r = r === "" ? "." : r + ":",
    Hh(e))
        for (var a = 0; a < e.length; a++) {
            s = e[a];
            var l = r + gu(s, a);
            o += Ea(s, t, n, l, i)
        }
    else if (l = sS(e),
    typeof l == "function")
        for (e = l.call(e),
        a = 0; !(s = e.next()).done; )
            s = s.value,
            l = r + gu(s, a++),
            o += Ea(s, t, n, l, i);
    else if (s === "object")
        throw t = String(e),
        Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
    return o
}
function Zo(e, t, n) {
    if (e == null)
        return e;
    var r = []
      , i = 0;
    return Ea(e, r, "", "", function(s) {
        return t.call(n, s, i++)
    }),
    r
}
function lS(e) {
    if (e._status === -1) {
        var t = e._result;
        t = t(),
        t.then(function(n) {
            (e._status === 0 || e._status === -1) && (e._status = 1,
            e._result = n)
        }, function(n) {
            (e._status === 0 || e._status === -1) && (e._status = 2,
            e._result = n)
        }),
        e._status === -1 && (e._status = 0,
        e._result = t)
    }
    if (e._status === 1)
        return e._result.default;
    throw e._result
}
var it = {
    current: null
}
  , Ca = {
    transition: null
}
  , uS = {
    ReactCurrentDispatcher: it,
    ReactCurrentBatchConfig: Ca,
    ReactCurrentOwner: qd
};
function vy() {
    throw Error("act(...) is not supported in production builds of React.")
}
J.Children = {
    map: Zo,
    forEach: function(e, t, n) {
        Zo(e, function() {
            t.apply(this, arguments)
        }, n)
    },
    count: function(e) {
        var t = 0;
        return Zo(e, function() {
            t++
        }),
        t
    },
    toArray: function(e) {
        return Zo(e, function(t) {
            return t
        }) || []
    },
    only: function(e) {
        if (!Zd(e))
            throw Error("React.Children.only expected to receive a single React element child.");
        return e
    }
};
J.Component = os;
J.Fragment = X1;
J.Profiler = Z1;
J.PureComponent = Yd;
J.StrictMode = q1;
J.Suspense = nS;
J.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = uS;
J.act = vy;
J.cloneElement = function(e, t, n) {
    if (e == null)
        throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
    var r = fy({}, e.props)
      , i = e.key
      , s = e.ref
      , o = e._owner;
    if (t != null) {
        if (t.ref !== void 0 && (s = t.ref,
        o = qd.current),
        t.key !== void 0 && (i = "" + t.key),
        e.type && e.type.defaultProps)
            var a = e.type.defaultProps;
        for (l in t)
            my.call(t, l) && !gy.hasOwnProperty(l) && (r[l] = t[l] === void 0 && a !== void 0 ? a[l] : t[l])
    }
    var l = arguments.length - 2;
    if (l === 1)
        r.children = n;
    else if (1 < l) {
        a = Array(l);
        for (var u = 0; u < l; u++)
            a[u] = arguments[u + 2];
        r.children = a
    }
    return {
        $$typeof: Mo,
        type: e.type,
        key: i,
        ref: s,
        props: r,
        _owner: o
    }
}
;
J.createContext = function(e) {
    return e = {
        $$typeof: eS,
        _currentValue: e,
        _currentValue2: e,
        _threadCount: 0,
        Provider: null,
        Consumer: null,
        _defaultValue: null,
        _globalName: null
    },
    e.Provider = {
        $$typeof: J1,
        _context: e
    },
    e.Consumer = e
}
;
J.createElement = yy;
J.createFactory = function(e) {
    var t = yy.bind(null, e);
    return t.type = e,
    t
}
;
J.createRef = function() {
    return {
        current: null
    }
}
;
J.forwardRef = function(e) {
    return {
        $$typeof: tS,
        render: e
    }
}
;
J.isValidElement = Zd;
J.lazy = function(e) {
    return {
        $$typeof: iS,
        _payload: {
            _status: -1,
            _result: e
        },
        _init: lS
    }
}
;
J.memo = function(e, t) {
    return {
        $$typeof: rS,
        type: e,
        compare: t === void 0 ? null : t
    }
}
;
J.startTransition = function(e) {
    var t = Ca.transition;
    Ca.transition = {};
    try {
        e()
    } finally {
        Ca.transition = t
    }
}
;
J.unstable_act = vy;
J.useCallback = function(e, t) {
    return it.current.useCallback(e, t)
}
;
J.useContext = function(e) {
    return it.current.useContext(e)
}
;
J.useDebugValue = function() {}
;
J.useDeferredValue = function(e) {
    return it.current.useDeferredValue(e)
}
;
J.useEffect = function(e, t) {
    return it.current.useEffect(e, t)
}
;
J.useId = function() {
    return it.current.useId()
}
;
J.useImperativeHandle = function(e, t, n) {
    return it.current.useImperativeHandle(e, t, n)
}
;
J.useInsertionEffect = function(e, t) {
    return it.current.useInsertionEffect(e, t)
}
;
J.useLayoutEffect = function(e, t) {
    return it.current.useLayoutEffect(e, t)
}
;
J.useMemo = function(e, t) {
    return it.current.useMemo(e, t)
}
;
J.useReducer = function(e, t, n) {
    return it.current.useReducer(e, t, n)
}
;
J.useRef = function(e) {
    return it.current.useRef(e)
}
;
J.useState = function(e) {
    return it.current.useState(e)
}
;
J.useSyncExternalStore = function(e, t, n) {
    return it.current.useSyncExternalStore(e, t, n)
}
;
J.useTransition = function() {
    return it.current.useTransition()
}
;
J.version = "18.3.1";
cy.exports = J;
var S = cy.exports;
const O = ly(S)
  , xy = Q1({
    __proto__: null,
    default: O
}, [S]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var cS = S
  , dS = Symbol.for("react.element")
  , fS = Symbol.for("react.fragment")
  , hS = Object.prototype.hasOwnProperty
  , pS = cS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner
  , mS = {
    key: !0,
    ref: !0,
    __self: !0,
    __source: !0
};
function wy(e, t, n) {
    var r, i = {}, s = null, o = null;
    n !== void 0 && (s = "" + n),
    t.key !== void 0 && (s = "" + t.key),
    t.ref !== void 0 && (o = t.ref);
    for (r in t)
        hS.call(t, r) && !mS.hasOwnProperty(r) && (i[r] = t[r]);
    if (e && e.defaultProps)
        for (r in t = e.defaultProps,
        t)
            i[r] === void 0 && (i[r] = t[r]);
    return {
        $$typeof: dS,
        type: e,
        key: s,
        ref: o,
        props: i,
        _owner: pS.current
    }
}
jl.Fragment = fS;
jl.jsx = wy;
jl.jsxs = wy;
uy.exports = jl;
var w = uy.exports
  , Sy = {
    exports: {}
}
  , bt = {}
  , by = {
    exports: {}
}
  , Ey = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(e) {
    function t(k, A) {
        var I = k.length;
        k.push(A);
        e: for (; 0 < I; ) {
            var $ = I - 1 >>> 1
              , B = k[$];
            if (0 < i(B, A))
                k[$] = A,
                k[I] = B,
                I = $;
            else
                break e
        }
    }
    function n(k) {
        return k.length === 0 ? null : k[0]
    }
    function r(k) {
        if (k.length === 0)
            return null;
        var A = k[0]
          , I = k.pop();
        if (I !== A) {
            k[0] = I;
            e: for (var $ = 0, B = k.length, Y = B >>> 1; $ < Y; ) {
                var G = 2 * ($ + 1) - 1
                  , oe = k[G]
                  , Se = G + 1
                  , X = k[Se];
                if (0 > i(oe, I))
                    Se < B && 0 > i(X, oe) ? (k[$] = X,
                    k[Se] = I,
                    $ = Se) : (k[$] = oe,
                    k[G] = I,
                    $ = G);
                else if (Se < B && 0 > i(X, I))
                    k[$] = X,
                    k[Se] = I,
                    $ = Se;
                else
                    break e
            }
        }
        return A
    }
    function i(k, A) {
        var I = k.sortIndex - A.sortIndex;
        return I !== 0 ? I : k.id - A.id
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
        var s = performance;
        e.unstable_now = function() {
            return s.now()
        }
    } else {
        var o = Date
          , a = o.now();
        e.unstable_now = function() {
            return o.now() - a
        }
    }
    var l = []
      , u = []
      , c = 1
      , d = null
      , f = 3
      , h = !1
      , y = !1
      , g = !1
      , x = typeof setTimeout == "function" ? setTimeout : null
      , p = typeof clearTimeout == "function" ? clearTimeout : null
      , m = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function v(k) {
        for (var A = n(u); A !== null; ) {
            if (A.callback === null)
                r(u);
            else if (A.startTime <= k)
                r(u),
                A.sortIndex = A.expirationTime,
                t(l, A);
            else
                break;
            A = n(u)
        }
    }
    function b(k) {
        if (g = !1,
        v(k),
        !y)
            if (n(l) !== null)
                y = !0,
                U(E);
            else {
                var A = n(u);
                A !== null && H(b, A.startTime - k)
            }
    }
    function E(k, A) {
        y = !1,
        g && (g = !1,
        p(P),
        P = -1),
        h = !0;
        var I = f;
        try {
            for (v(A),
            d = n(l); d !== null && (!(d.expirationTime > A) || k && !F()); ) {
                var $ = d.callback;
                if (typeof $ == "function") {
                    d.callback = null,
                    f = d.priorityLevel;
                    var B = $(d.expirationTime <= A);
                    A = e.unstable_now(),
                    typeof B == "function" ? d.callback = B : d === n(l) && r(l),
                    v(A)
                } else
                    r(l);
                d = n(l)
            }
            if (d !== null)
                var Y = !0;
            else {
                var G = n(u);
                G !== null && H(b, G.startTime - A),
                Y = !1
            }
            return Y
        } finally {
            d = null,
            f = I,
            h = !1
        }
    }
    var C = !1
      , T = null
      , P = -1
      , R = 5
      , M = -1;
    function F() {
        return !(e.unstable_now() - M < R)
    }
    function L() {
        if (T !== null) {
            var k = e.unstable_now();
            M = k;
            var A = !0;
            try {
                A = T(!0, k)
            } finally {
                A ? W() : (C = !1,
                T = null)
            }
        } else
            C = !1
    }
    var W;
    if (typeof m == "function")
        W = function() {
            m(L)
        }
        ;
    else if (typeof MessageChannel < "u") {
        var D = new MessageChannel
          , K = D.port2;
        D.port1.onmessage = L,
        W = function() {
            K.postMessage(null)
        }
    } else
        W = function() {
            x(L, 0)
        }
        ;
    function U(k) {
        T = k,
        C || (C = !0,
        W())
    }
    function H(k, A) {
        P = x(function() {
            k(e.unstable_now())
        }, A)
    }
    e.unstable_IdlePriority = 5,
    e.unstable_ImmediatePriority = 1,
    e.unstable_LowPriority = 4,
    e.unstable_NormalPriority = 3,
    e.unstable_Profiling = null,
    e.unstable_UserBlockingPriority = 2,
    e.unstable_cancelCallback = function(k) {
        k.callback = null
    }
    ,
    e.unstable_continueExecution = function() {
        y || h || (y = !0,
        U(E))
    }
    ,
    e.unstable_forceFrameRate = function(k) {
        0 > k || 125 < k ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : R = 0 < k ? Math.floor(1e3 / k) : 5
    }
    ,
    e.unstable_getCurrentPriorityLevel = function() {
        return f
    }
    ,
    e.unstable_getFirstCallbackNode = function() {
        return n(l)
    }
    ,
    e.unstable_next = function(k) {
        switch (f) {
        case 1:
        case 2:
        case 3:
            var A = 3;
            break;
        default:
            A = f
        }
        var I = f;
        f = A;
        try {
            return k()
        } finally {
            f = I
        }
    }
    ,
    e.unstable_pauseExecution = function() {}
    ,
    e.unstable_requestPaint = function() {}
    ,
    e.unstable_runWithPriority = function(k, A) {
        switch (k) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
            break;
        default:
            k = 3
        }
        var I = f;
        f = k;
        try {
            return A()
        } finally {
            f = I
        }
    }
    ,
    e.unstable_scheduleCallback = function(k, A, I) {
        var $ = e.unstable_now();
        switch (typeof I == "object" && I !== null ? (I = I.delay,
        I = typeof I == "number" && 0 < I ? $ + I : $) : I = $,
        k) {
        case 1:
            var B = -1;
            break;
        case 2:
            B = 250;
            break;
        case 5:
            B = 1073741823;
            break;
        case 4:
            B = 1e4;
            break;
        default:
            B = 5e3
        }
        return B = I + B,
        k = {
            id: c++,
            callback: A,
            priorityLevel: k,
            startTime: I,
            expirationTime: B,
            sortIndex: -1
        },
        I > $ ? (k.sortIndex = I,
        t(u, k),
        n(l) === null && k === n(u) && (g ? (p(P),
        P = -1) : g = !0,
        H(b, I - $))) : (k.sortIndex = B,
        t(l, k),
        y || h || (y = !0,
        U(E))),
        k
    }
    ,
    e.unstable_shouldYield = F,
    e.unstable_wrapCallback = function(k) {
        var A = f;
        return function() {
            var I = f;
            f = A;
            try {
                return k.apply(this, arguments)
            } finally {
                f = I
            }
        }
    }
}
)(Ey);
by.exports = Ey;
var gS = by.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var yS = S
  , St = gS;
function j(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++)
        t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
}
var Cy = new Set
  , qs = {};
function oi(e, t) {
    Qi(e, t),
    Qi(e + "Capture", t)
}
function Qi(e, t) {
    for (qs[e] = t,
    e = 0; e < t.length; e++)
        Cy.add(t[e])
}
var Mn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u")
  , hc = Object.prototype.hasOwnProperty
  , vS = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/
  , Gh = {}
  , Qh = {};
function xS(e) {
    return hc.call(Qh, e) ? !0 : hc.call(Gh, e) ? !1 : vS.test(e) ? Qh[e] = !0 : (Gh[e] = !0,
    !1)
}
function wS(e, t, n, r) {
    if (n !== null && n.type === 0)
        return !1;
    switch (typeof t) {
    case "function":
    case "symbol":
        return !0;
    case "boolean":
        return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5),
        e !== "data-" && e !== "aria-");
    default:
        return !1
    }
}
function SS(e, t, n, r) {
    if (t === null || typeof t > "u" || wS(e, t, n, r))
        return !0;
    if (r)
        return !1;
    if (n !== null)
        switch (n.type) {
        case 3:
            return !t;
        case 4:
            return t === !1;
        case 5:
            return isNaN(t);
        case 6:
            return isNaN(t) || 1 > t
        }
    return !1
}
function st(e, t, n, r, i, s, o) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4,
    this.attributeName = r,
    this.attributeNamespace = i,
    this.mustUseProperty = n,
    this.propertyName = e,
    this.type = t,
    this.sanitizeURL = s,
    this.removeEmptyString = o
}
var $e = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    $e[e] = new st(e,0,!1,e,null,!1,!1)
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    $e[t] = new st(t,1,!1,e[1],null,!1,!1)
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    $e[e] = new st(e,2,!1,e.toLowerCase(),null,!1,!1)
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    $e[e] = new st(e,2,!1,e,null,!1,!1)
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    $e[e] = new st(e,3,!1,e.toLowerCase(),null,!1,!1)
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
    $e[e] = new st(e,3,!0,e,null,!1,!1)
});
["capture", "download"].forEach(function(e) {
    $e[e] = new st(e,4,!1,e,null,!1,!1)
});
["cols", "rows", "size", "span"].forEach(function(e) {
    $e[e] = new st(e,6,!1,e,null,!1,!1)
});
["rowSpan", "start"].forEach(function(e) {
    $e[e] = new st(e,5,!1,e.toLowerCase(),null,!1,!1)
});
var Jd = /[\-:]([a-z])/g;
function ef(e) {
    return e[1].toUpperCase()
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(Jd, ef);
    $e[t] = new st(t,1,!1,e,null,!1,!1)
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(Jd, ef);
    $e[t] = new st(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(Jd, ef);
    $e[t] = new st(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)
});
["tabIndex", "crossOrigin"].forEach(function(e) {
    $e[e] = new st(e,1,!1,e.toLowerCase(),null,!1,!1)
});
$e.xlinkHref = new st("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);
["src", "href", "action", "formAction"].forEach(function(e) {
    $e[e] = new st(e,1,!1,e.toLowerCase(),null,!0,!0)
});
function tf(e, t, n, r) {
    var i = $e.hasOwnProperty(t) ? $e[t] : null;
    (i !== null ? i.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (SS(t, n, i, r) && (n = null),
    r || i === null ? xS(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : i.mustUseProperty ? e[i.propertyName] = n === null ? i.type === 3 ? !1 : "" : n : (t = i.attributeName,
    r = i.attributeNamespace,
    n === null ? e.removeAttribute(t) : (i = i.type,
    n = i === 3 || i === 4 && n === !0 ? "" : "" + n,
    r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))))
}
var Vn = yS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED
  , Jo = Symbol.for("react.element")
  , pi = Symbol.for("react.portal")
  , mi = Symbol.for("react.fragment")
  , nf = Symbol.for("react.strict_mode")
  , pc = Symbol.for("react.profiler")
  , Ty = Symbol.for("react.provider")
  , Py = Symbol.for("react.context")
  , rf = Symbol.for("react.forward_ref")
  , mc = Symbol.for("react.suspense")
  , gc = Symbol.for("react.suspense_list")
  , sf = Symbol.for("react.memo")
  , Xn = Symbol.for("react.lazy")
  , ky = Symbol.for("react.offscreen")
  , Yh = Symbol.iterator;
function xs(e) {
    return e === null || typeof e != "object" ? null : (e = Yh && e[Yh] || e["@@iterator"],
    typeof e == "function" ? e : null)
}
var we = Object.assign, yu;
function Ns(e) {
    if (yu === void 0)
        try {
            throw Error()
        } catch (n) {
            var t = n.stack.trim().match(/\n( *(at )?)/);
            yu = t && t[1] || ""
        }
    return `
` + yu + e
}
var vu = !1;
function xu(e, t) {
    if (!e || vu)
        return "";
    vu = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
        if (t)
            if (t = function() {
                throw Error()
            }
            ,
            Object.defineProperty(t.prototype, "props", {
                set: function() {
                    throw Error()
                }
            }),
            typeof Reflect == "object" && Reflect.construct) {
                try {
                    Reflect.construct(t, [])
                } catch (u) {
                    var r = u
                }
                Reflect.construct(e, [], t)
            } else {
                try {
                    t.call()
                } catch (u) {
                    r = u
                }
                e.call(t.prototype)
            }
        else {
            try {
                throw Error()
            } catch (u) {
                r = u
            }
            e()
        }
    } catch (u) {
        if (u && r && typeof u.stack == "string") {
            for (var i = u.stack.split(`
`), s = r.stack.split(`
`), o = i.length - 1, a = s.length - 1; 1 <= o && 0 <= a && i[o] !== s[a]; )
                a--;
            for (; 1 <= o && 0 <= a; o--,
            a--)
                if (i[o] !== s[a]) {
                    if (o !== 1 || a !== 1)
                        do
                            if (o--,
                            a--,
                            0 > a || i[o] !== s[a]) {
                                var l = `
` + i[o].replace(" at new ", " at ");
                                return e.displayName && l.includes("<anonymous>") && (l = l.replace("<anonymous>", e.displayName)),
                                l
                            }
                        while (1 <= o && 0 <= a);
                    break
                }
        }
    } finally {
        vu = !1,
        Error.prepareStackTrace = n
    }
    return (e = e ? e.displayName || e.name : "") ? Ns(e) : ""
}
function bS(e) {
    switch (e.tag) {
    case 5:
        return Ns(e.type);
    case 16:
        return Ns("Lazy");
    case 13:
        return Ns("Suspense");
    case 19:
        return Ns("SuspenseList");
    case 0:
    case 2:
    case 15:
        return e = xu(e.type, !1),
        e;
    case 11:
        return e = xu(e.type.render, !1),
        e;
    case 1:
        return e = xu(e.type, !0),
        e;
    default:
        return ""
    }
}
function yc(e) {
    if (e == null)
        return null;
    if (typeof e == "function")
        return e.displayName || e.name || null;
    if (typeof e == "string")
        return e;
    switch (e) {
    case mi:
        return "Fragment";
    case pi:
        return "Portal";
    case pc:
        return "Profiler";
    case nf:
        return "StrictMode";
    case mc:
        return "Suspense";
    case gc:
        return "SuspenseList"
    }
    if (typeof e == "object")
        switch (e.$$typeof) {
        case Py:
            return (e.displayName || "Context") + ".Consumer";
        case Ty:
            return (e._context.displayName || "Context") + ".Provider";
        case rf:
            var t = e.render;
            return e = e.displayName,
            e || (e = t.displayName || t.name || "",
            e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"),
            e;
        case sf:
            return t = e.displayName || null,
            t !== null ? t : yc(e.type) || "Memo";
        case Xn:
            t = e._payload,
            e = e._init;
            try {
                return yc(e(t))
            } catch {}
        }
    return null
}
function ES(e) {
    var t = e.type;
    switch (e.tag) {
    case 24:
        return "Cache";
    case 9:
        return (t.displayName || "Context") + ".Consumer";
    case 10:
        return (t._context.displayName || "Context") + ".Provider";
    case 18:
        return "DehydratedFragment";
    case 11:
        return e = t.render,
        e = e.displayName || e.name || "",
        t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
    case 7:
        return "Fragment";
    case 5:
        return t;
    case 4:
        return "Portal";
    case 3:
        return "Root";
    case 6:
        return "Text";
    case 16:
        return yc(t);
    case 8:
        return t === nf ? "StrictMode" : "Mode";
    case 22:
        return "Offscreen";
    case 12:
        return "Profiler";
    case 21:
        return "Scope";
    case 13:
        return "Suspense";
    case 19:
        return "SuspenseList";
    case 25:
        return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
        if (typeof t == "function")
            return t.displayName || t.name || null;
        if (typeof t == "string")
            return t
    }
    return null
}
function vr(e) {
    switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
        return e;
    case "object":
        return e;
    default:
        return ""
    }
}
function Ay(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
}
function CS(e) {
    var t = Ay(e) ? "checked" : "value"
      , n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t)
      , r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
        var i = n.get
          , s = n.set;
        return Object.defineProperty(e, t, {
            configurable: !0,
            get: function() {
                return i.call(this)
            },
            set: function(o) {
                r = "" + o,
                s.call(this, o)
            }
        }),
        Object.defineProperty(e, t, {
            enumerable: n.enumerable
        }),
        {
            getValue: function() {
                return r
            },
            setValue: function(o) {
                r = "" + o
            },
            stopTracking: function() {
                e._valueTracker = null,
                delete e[t]
            }
        }
    }
}
function ea(e) {
    e._valueTracker || (e._valueTracker = CS(e))
}
function Ry(e) {
    if (!e)
        return !1;
    var t = e._valueTracker;
    if (!t)
        return !0;
    var n = t.getValue()
      , r = "";
    return e && (r = Ay(e) ? e.checked ? "true" : "false" : e.value),
    e = r,
    e !== n ? (t.setValue(e),
    !0) : !1
}
function Ha(e) {
    if (e = e || (typeof document < "u" ? document : void 0),
    typeof e > "u")
        return null;
    try {
        return e.activeElement || e.body
    } catch {
        return e.body
    }
}
function vc(e, t) {
    var n = t.checked;
    return we({}, t, {
        defaultChecked: void 0,
        defaultValue: void 0,
        value: void 0,
        checked: n ?? e._wrapperState.initialChecked
    })
}
function Xh(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue
      , r = t.checked != null ? t.checked : t.defaultChecked;
    n = vr(t.value != null ? t.value : n),
    e._wrapperState = {
        initialChecked: r,
        initialValue: n,
        controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null
    }
}
function Ny(e, t) {
    t = t.checked,
    t != null && tf(e, "checked", t, !1)
}
function xc(e, t) {
    Ny(e, t);
    var n = vr(t.value)
      , r = t.type;
    if (n != null)
        r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
        e.removeAttribute("value");
        return
    }
    t.hasOwnProperty("value") ? wc(e, t.type, n) : t.hasOwnProperty("defaultValue") && wc(e, t.type, vr(t.defaultValue)),
    t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked)
}
function qh(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
        var r = t.type;
        if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null))
            return;
        t = "" + e._wrapperState.initialValue,
        n || t === e.value || (e.value = t),
        e.defaultValue = t
    }
    n = e.name,
    n !== "" && (e.name = ""),
    e.defaultChecked = !!e._wrapperState.initialChecked,
    n !== "" && (e.name = n)
}
function wc(e, t, n) {
    (t !== "number" || Ha(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n))
}
var Ms = Array.isArray;
function Mi(e, t, n, r) {
    if (e = e.options,
    t) {
        t = {};
        for (var i = 0; i < n.length; i++)
            t["$" + n[i]] = !0;
        for (n = 0; n < e.length; n++)
            i = t.hasOwnProperty("$" + e[n].value),
            e[n].selected !== i && (e[n].selected = i),
            i && r && (e[n].defaultSelected = !0)
    } else {
        for (n = "" + vr(n),
        t = null,
        i = 0; i < e.length; i++) {
            if (e[i].value === n) {
                e[i].selected = !0,
                r && (e[i].defaultSelected = !0);
                return
            }
            t !== null || e[i].disabled || (t = e[i])
        }
        t !== null && (t.selected = !0)
    }
}
function Sc(e, t) {
    if (t.dangerouslySetInnerHTML != null)
        throw Error(j(91));
    return we({}, t, {
        value: void 0,
        defaultValue: void 0,
        children: "" + e._wrapperState.initialValue
    })
}
function Zh(e, t) {
    var n = t.value;
    if (n == null) {
        if (n = t.children,
        t = t.defaultValue,
        n != null) {
            if (t != null)
                throw Error(j(92));
            if (Ms(n)) {
                if (1 < n.length)
                    throw Error(j(93));
                n = n[0]
            }
            t = n
        }
        t == null && (t = ""),
        n = t
    }
    e._wrapperState = {
        initialValue: vr(n)
    }
}
function My(e, t) {
    var n = vr(t.value)
      , r = vr(t.defaultValue);
    n != null && (n = "" + n,
    n !== e.value && (e.value = n),
    t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
    r != null && (e.defaultValue = "" + r)
}
function Jh(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t)
}
function jy(e) {
    switch (e) {
    case "svg":
        return "http://www.w3.org/2000/svg";
    case "math":
        return "http://www.w3.org/1998/Math/MathML";
    default:
        return "http://www.w3.org/1999/xhtml"
    }
}
function bc(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? jy(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e
}
var ta, Ly = function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, i) {
        MSApp.execUnsafeLocalFunction(function() {
            return e(t, n, r, i)
        })
    }
    : e
}(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML"in e)
        e.innerHTML = t;
    else {
        for (ta = ta || document.createElement("div"),
        ta.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
        t = ta.firstChild; e.firstChild; )
            e.removeChild(e.firstChild);
        for (; t.firstChild; )
            e.appendChild(t.firstChild)
    }
});
function Zs(e, t) {
    if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
            n.nodeValue = t;
            return
        }
    }
    e.textContent = t
}
var Is = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
}
  , TS = ["Webkit", "ms", "Moz", "O"];
Object.keys(Is).forEach(function(e) {
    TS.forEach(function(t) {
        t = t + e.charAt(0).toUpperCase() + e.substring(1),
        Is[t] = Is[e]
    })
});
function Dy(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Is.hasOwnProperty(e) && Is[e] ? ("" + t).trim() : t + "px"
}
function Oy(e, t) {
    e = e.style;
    for (var n in t)
        if (t.hasOwnProperty(n)) {
            var r = n.indexOf("--") === 0
              , i = Dy(n, t[n], r);
            n === "float" && (n = "cssFloat"),
            r ? e.setProperty(n, i) : e[n] = i
        }
}
var PS = we({
    menuitem: !0
}, {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0
});
function Ec(e, t) {
    if (t) {
        if (PS[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
            throw Error(j(137, e));
        if (t.dangerouslySetInnerHTML != null) {
            if (t.children != null)
                throw Error(j(60));
            if (typeof t.dangerouslySetInnerHTML != "object" || !("__html"in t.dangerouslySetInnerHTML))
                throw Error(j(61))
        }
        if (t.style != null && typeof t.style != "object")
            throw Error(j(62))
    }
}
function Cc(e, t) {
    if (e.indexOf("-") === -1)
        return typeof t.is == "string";
    switch (e) {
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
        return !0
    }
}
var Tc = null;
function of(e) {
    return e = e.target || e.srcElement || window,
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
}
var Pc = null
  , ji = null
  , Li = null;
function ep(e) {
    if (e = Do(e)) {
        if (typeof Pc != "function")
            throw Error(j(280));
        var t = e.stateNode;
        t && (t = Fl(t),
        Pc(e.stateNode, e.type, t))
    }
}
function Iy(e) {
    ji ? Li ? Li.push(e) : Li = [e] : ji = e
}
function Fy() {
    if (ji) {
        var e = ji
          , t = Li;
        if (Li = ji = null,
        ep(e),
        t)
            for (e = 0; e < t.length; e++)
                ep(t[e])
    }
}
function Vy(e, t) {
    return e(t)
}
function _y() {}
var wu = !1;
function zy(e, t, n) {
    if (wu)
        return e(t, n);
    wu = !0;
    try {
        return Vy(e, t, n)
    } finally {
        wu = !1,
        (ji !== null || Li !== null) && (_y(),
        Fy())
    }
}
function Js(e, t) {
    var n = e.stateNode;
    if (n === null)
        return null;
    var r = Fl(n);
    if (r === null)
        return null;
    n = r[t];
    e: switch (t) {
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
        (r = !r.disabled) || (e = e.type,
        r = !(e === "button" || e === "input" || e === "select" || e === "textarea")),
        e = !r;
        break e;
    default:
        e = !1
    }
    if (e)
        return null;
    if (n && typeof n != "function")
        throw Error(j(231, t, typeof n));
    return n
}
var kc = !1;
if (Mn)
    try {
        var ws = {};
        Object.defineProperty(ws, "passive", {
            get: function() {
                kc = !0
            }
        }),
        window.addEventListener("test", ws, ws),
        window.removeEventListener("test", ws, ws)
    } catch {
        kc = !1
    }
function kS(e, t, n, r, i, s, o, a, l) {
    var u = Array.prototype.slice.call(arguments, 3);
    try {
        t.apply(n, u)
    } catch (c) {
        this.onError(c)
    }
}
var Fs = !1
  , Ka = null
  , Ga = !1
  , Ac = null
  , AS = {
    onError: function(e) {
        Fs = !0,
        Ka = e
    }
};
function RS(e, t, n, r, i, s, o, a, l) {
    Fs = !1,
    Ka = null,
    kS.apply(AS, arguments)
}
function NS(e, t, n, r, i, s, o, a, l) {
    if (RS.apply(this, arguments),
    Fs) {
        if (Fs) {
            var u = Ka;
            Fs = !1,
            Ka = null
        } else
            throw Error(j(198));
        Ga || (Ga = !0,
        Ac = u)
    }
}
function ai(e) {
    var t = e
      , n = e;
    if (e.alternate)
        for (; t.return; )
            t = t.return;
    else {
        e = t;
        do
            t = e,
            t.flags & 4098 && (n = t.return),
            e = t.return;
        while (e)
    }
    return t.tag === 3 ? n : null
}
function By(e) {
    if (e.tag === 13) {
        var t = e.memoizedState;
        if (t === null && (e = e.alternate,
        e !== null && (t = e.memoizedState)),
        t !== null)
            return t.dehydrated
    }
    return null
}
function tp(e) {
    if (ai(e) !== e)
        throw Error(j(188))
}
function MS(e) {
    var t = e.alternate;
    if (!t) {
        if (t = ai(e),
        t === null)
            throw Error(j(188));
        return t !== e ? null : e
    }
    for (var n = e, r = t; ; ) {
        var i = n.return;
        if (i === null)
            break;
        var s = i.alternate;
        if (s === null) {
            if (r = i.return,
            r !== null) {
                n = r;
                continue
            }
            break
        }
        if (i.child === s.child) {
            for (s = i.child; s; ) {
                if (s === n)
                    return tp(i),
                    e;
                if (s === r)
                    return tp(i),
                    t;
                s = s.sibling
            }
            throw Error(j(188))
        }
        if (n.return !== r.return)
            n = i,
            r = s;
        else {
            for (var o = !1, a = i.child; a; ) {
                if (a === n) {
                    o = !0,
                    n = i,
                    r = s;
                    break
                }
                if (a === r) {
                    o = !0,
                    r = i,
                    n = s;
                    break
                }
                a = a.sibling
            }
            if (!o) {
                for (a = s.child; a; ) {
                    if (a === n) {
                        o = !0,
                        n = s,
                        r = i;
                        break
                    }
                    if (a === r) {
                        o = !0,
                        r = s,
                        n = i;
                        break
                    }
                    a = a.sibling
                }
                if (!o)
                    throw Error(j(189))
            }
        }
        if (n.alternate !== r)
            throw Error(j(190))
    }
    if (n.tag !== 3)
        throw Error(j(188));
    return n.stateNode.current === n ? e : t
}
function $y(e) {
    return e = MS(e),
    e !== null ? Uy(e) : null
}
function Uy(e) {
    if (e.tag === 5 || e.tag === 6)
        return e;
    for (e = e.child; e !== null; ) {
        var t = Uy(e);
        if (t !== null)
            return t;
        e = e.sibling
    }
    return null
}
var Wy = St.unstable_scheduleCallback
  , np = St.unstable_cancelCallback
  , jS = St.unstable_shouldYield
  , LS = St.unstable_requestPaint
  , Te = St.unstable_now
  , DS = St.unstable_getCurrentPriorityLevel
  , af = St.unstable_ImmediatePriority
  , Hy = St.unstable_UserBlockingPriority
  , Qa = St.unstable_NormalPriority
  , OS = St.unstable_LowPriority
  , Ky = St.unstable_IdlePriority
  , Ll = null
  , mn = null;
function IS(e) {
    if (mn && typeof mn.onCommitFiberRoot == "function")
        try {
            mn.onCommitFiberRoot(Ll, e, void 0, (e.current.flags & 128) === 128)
        } catch {}
}
var Zt = Math.clz32 ? Math.clz32 : _S
  , FS = Math.log
  , VS = Math.LN2;
function _S(e) {
    return e >>>= 0,
    e === 0 ? 32 : 31 - (FS(e) / VS | 0) | 0
}
var na = 64
  , ra = 4194304;
function js(e) {
    switch (e & -e) {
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
        return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
        return e & 130023424;
    case 134217728:
        return 134217728;
    case 268435456:
        return 268435456;
    case 536870912:
        return 536870912;
    case 1073741824:
        return 1073741824;
    default:
        return e
    }
}
function Ya(e, t) {
    var n = e.pendingLanes;
    if (n === 0)
        return 0;
    var r = 0
      , i = e.suspendedLanes
      , s = e.pingedLanes
      , o = n & 268435455;
    if (o !== 0) {
        var a = o & ~i;
        a !== 0 ? r = js(a) : (s &= o,
        s !== 0 && (r = js(s)))
    } else
        o = n & ~i,
        o !== 0 ? r = js(o) : s !== 0 && (r = js(s));
    if (r === 0)
        return 0;
    if (t !== 0 && t !== r && !(t & i) && (i = r & -r,
    s = t & -t,
    i >= s || i === 16 && (s & 4194240) !== 0))
        return t;
    if (r & 4 && (r |= n & 16),
    t = e.entangledLanes,
    t !== 0)
        for (e = e.entanglements,
        t &= r; 0 < t; )
            n = 31 - Zt(t),
            i = 1 << n,
            r |= e[n],
            t &= ~i;
    return r
}
function zS(e, t) {
    switch (e) {
    case 1:
    case 2:
    case 4:
        return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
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
    case 67108864:
        return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
        return -1;
    default:
        return -1
    }
}
function BS(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, s = e.pendingLanes; 0 < s; ) {
        var o = 31 - Zt(s)
          , a = 1 << o
          , l = i[o];
        l === -1 ? (!(a & n) || a & r) && (i[o] = zS(a, t)) : l <= t && (e.expiredLanes |= a),
        s &= ~a
    }
}
function Rc(e) {
    return e = e.pendingLanes & -1073741825,
    e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
}
function Gy() {
    var e = na;
    return na <<= 1,
    !(na & 4194240) && (na = 64),
    e
}
function Su(e) {
    for (var t = [], n = 0; 31 > n; n++)
        t.push(e);
    return t
}
function jo(e, t, n) {
    e.pendingLanes |= t,
    t !== 536870912 && (e.suspendedLanes = 0,
    e.pingedLanes = 0),
    e = e.eventTimes,
    t = 31 - Zt(t),
    e[t] = n
}
function $S(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t,
    e.suspendedLanes = 0,
    e.pingedLanes = 0,
    e.expiredLanes &= t,
    e.mutableReadLanes &= t,
    e.entangledLanes &= t,
    t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
        var i = 31 - Zt(n)
          , s = 1 << i;
        t[i] = 0,
        r[i] = -1,
        e[i] = -1,
        n &= ~s
    }
}
function lf(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
        var r = 31 - Zt(n)
          , i = 1 << r;
        i & t | e[r] & t && (e[r] |= t),
        n &= ~i
    }
}
var se = 0;
function Qy(e) {
    return e &= -e,
    1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1
}
var Yy, uf, Xy, qy, Zy, Nc = !1, ia = [], ur = null, cr = null, dr = null, eo = new Map, to = new Map, Zn = [], US = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function rp(e, t) {
    switch (e) {
    case "focusin":
    case "focusout":
        ur = null;
        break;
    case "dragenter":
    case "dragleave":
        cr = null;
        break;
    case "mouseover":
    case "mouseout":
        dr = null;
        break;
    case "pointerover":
    case "pointerout":
        eo.delete(t.pointerId);
        break;
    case "gotpointercapture":
    case "lostpointercapture":
        to.delete(t.pointerId)
    }
}
function Ss(e, t, n, r, i, s) {
    return e === null || e.nativeEvent !== s ? (e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: s,
        targetContainers: [i]
    },
    t !== null && (t = Do(t),
    t !== null && uf(t)),
    e) : (e.eventSystemFlags |= r,
    t = e.targetContainers,
    i !== null && t.indexOf(i) === -1 && t.push(i),
    e)
}
function WS(e, t, n, r, i) {
    switch (t) {
    case "focusin":
        return ur = Ss(ur, e, t, n, r, i),
        !0;
    case "dragenter":
        return cr = Ss(cr, e, t, n, r, i),
        !0;
    case "mouseover":
        return dr = Ss(dr, e, t, n, r, i),
        !0;
    case "pointerover":
        var s = i.pointerId;
        return eo.set(s, Ss(eo.get(s) || null, e, t, n, r, i)),
        !0;
    case "gotpointercapture":
        return s = i.pointerId,
        to.set(s, Ss(to.get(s) || null, e, t, n, r, i)),
        !0
    }
    return !1
}
function Jy(e) {
    var t = Vr(e.target);
    if (t !== null) {
        var n = ai(t);
        if (n !== null) {
            if (t = n.tag,
            t === 13) {
                if (t = By(n),
                t !== null) {
                    e.blockedOn = t,
                    Zy(e.priority, function() {
                        Xy(n)
                    });
                    return
                }
            } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
                e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
                return
            }
        }
    }
    e.blockedOn = null
}
function Ta(e) {
    if (e.blockedOn !== null)
        return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
        var n = Mc(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
        if (n === null) {
            n = e.nativeEvent;
            var r = new n.constructor(n.type,n);
            Tc = r,
            n.target.dispatchEvent(r),
            Tc = null
        } else
            return t = Do(n),
            t !== null && uf(t),
            e.blockedOn = n,
            !1;
        t.shift()
    }
    return !0
}
function ip(e, t, n) {
    Ta(e) && n.delete(t)
}
function HS() {
    Nc = !1,
    ur !== null && Ta(ur) && (ur = null),
    cr !== null && Ta(cr) && (cr = null),
    dr !== null && Ta(dr) && (dr = null),
    eo.forEach(ip),
    to.forEach(ip)
}
function bs(e, t) {
    e.blockedOn === t && (e.blockedOn = null,
    Nc || (Nc = !0,
    St.unstable_scheduleCallback(St.unstable_NormalPriority, HS)))
}
function no(e) {
    function t(i) {
        return bs(i, e)
    }
    if (0 < ia.length) {
        bs(ia[0], e);
        for (var n = 1; n < ia.length; n++) {
            var r = ia[n];
            r.blockedOn === e && (r.blockedOn = null)
        }
    }
    for (ur !== null && bs(ur, e),
    cr !== null && bs(cr, e),
    dr !== null && bs(dr, e),
    eo.forEach(t),
    to.forEach(t),
    n = 0; n < Zn.length; n++)
        r = Zn[n],
        r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Zn.length && (n = Zn[0],
    n.blockedOn === null); )
        Jy(n),
        n.blockedOn === null && Zn.shift()
}
var Di = Vn.ReactCurrentBatchConfig
  , Xa = !0;
function KS(e, t, n, r) {
    var i = se
      , s = Di.transition;
    Di.transition = null;
    try {
        se = 1,
        cf(e, t, n, r)
    } finally {
        se = i,
        Di.transition = s
    }
}
function GS(e, t, n, r) {
    var i = se
      , s = Di.transition;
    Di.transition = null;
    try {
        se = 4,
        cf(e, t, n, r)
    } finally {
        se = i,
        Di.transition = s
    }
}
function cf(e, t, n, r) {
    if (Xa) {
        var i = Mc(e, t, n, r);
        if (i === null)
            Mu(e, t, r, qa, n),
            rp(e, r);
        else if (WS(i, e, t, n, r))
            r.stopPropagation();
        else if (rp(e, r),
        t & 4 && -1 < US.indexOf(e)) {
            for (; i !== null; ) {
                var s = Do(i);
                if (s !== null && Yy(s),
                s = Mc(e, t, n, r),
                s === null && Mu(e, t, r, qa, n),
                s === i)
                    break;
                i = s
            }
            i !== null && r.stopPropagation()
        } else
            Mu(e, t, r, null, n)
    }
}
var qa = null;
function Mc(e, t, n, r) {
    if (qa = null,
    e = of(r),
    e = Vr(e),
    e !== null)
        if (t = ai(e),
        t === null)
            e = null;
        else if (n = t.tag,
        n === 13) {
            if (e = By(t),
            e !== null)
                return e;
            e = null
        } else if (n === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated)
                return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null
        } else
            t !== e && (e = null);
    return qa = e,
    null
}
function ev(e) {
    switch (e) {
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
    case "resize":
    case "seeked":
    case "submit":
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
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
        return 1;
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
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
        return 4;
    case "message":
        switch (DS()) {
        case af:
            return 1;
        case Hy:
            return 4;
        case Qa:
        case OS:
            return 16;
        case Ky:
            return 536870912;
        default:
            return 16
        }
    default:
        return 16
    }
}
var sr = null
  , df = null
  , Pa = null;
function tv() {
    if (Pa)
        return Pa;
    var e, t = df, n = t.length, r, i = "value"in sr ? sr.value : sr.textContent, s = i.length;
    for (e = 0; e < n && t[e] === i[e]; e++)
        ;
    var o = n - e;
    for (r = 1; r <= o && t[n - r] === i[s - r]; r++)
        ;
    return Pa = i.slice(e, 1 < r ? 1 - r : void 0)
}
function ka(e) {
    var t = e.keyCode;
    return "charCode"in e ? (e = e.charCode,
    e === 0 && t === 13 && (e = 13)) : e = t,
    e === 10 && (e = 13),
    32 <= e || e === 13 ? e : 0
}
function sa() {
    return !0
}
function sp() {
    return !1
}
function Et(e) {
    function t(n, r, i, s, o) {
        this._reactName = n,
        this._targetInst = i,
        this.type = r,
        this.nativeEvent = s,
        this.target = o,
        this.currentTarget = null;
        for (var a in e)
            e.hasOwnProperty(a) && (n = e[a],
            this[a] = n ? n(s) : s[a]);
        return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? sa : sp,
        this.isPropagationStopped = sp,
        this
    }
    return we(t.prototype, {
        preventDefault: function() {
            this.defaultPrevented = !0;
            var n = this.nativeEvent;
            n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1),
            this.isDefaultPrevented = sa)
        },
        stopPropagation: function() {
            var n = this.nativeEvent;
            n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
            this.isPropagationStopped = sa)
        },
        persist: function() {},
        isPersistent: sa
    }),
    t
}
var as = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
        return e.timeStamp || Date.now()
    },
    defaultPrevented: 0,
    isTrusted: 0
}, ff = Et(as), Lo = we({}, as, {
    view: 0,
    detail: 0
}), QS = Et(Lo), bu, Eu, Es, Dl = we({}, Lo, {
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
    getModifierState: hf,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
        return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
    },
    movementX: function(e) {
        return "movementX"in e ? e.movementX : (e !== Es && (Es && e.type === "mousemove" ? (bu = e.screenX - Es.screenX,
        Eu = e.screenY - Es.screenY) : Eu = bu = 0,
        Es = e),
        bu)
    },
    movementY: function(e) {
        return "movementY"in e ? e.movementY : Eu
    }
}), op = Et(Dl), YS = we({}, Dl, {
    dataTransfer: 0
}), XS = Et(YS), qS = we({}, Lo, {
    relatedTarget: 0
}), Cu = Et(qS), ZS = we({}, as, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
}), JS = Et(ZS), eb = we({}, as, {
    clipboardData: function(e) {
        return "clipboardData"in e ? e.clipboardData : window.clipboardData
    }
}), tb = Et(eb), nb = we({}, as, {
    data: 0
}), ap = Et(nb), rb = {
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
}, ib = {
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
}, sb = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
};
function ob(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = sb[e]) ? !!t[e] : !1
}
function hf() {
    return ob
}
var ab = we({}, Lo, {
    key: function(e) {
        if (e.key) {
            var t = rb[e.key] || e.key;
            if (t !== "Unidentified")
                return t
        }
        return e.type === "keypress" ? (e = ka(e),
        e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? ib[e.keyCode] || "Unidentified" : ""
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: hf,
    charCode: function(e) {
        return e.type === "keypress" ? ka(e) : 0
    },
    keyCode: function(e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
    },
    which: function(e) {
        return e.type === "keypress" ? ka(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
    }
})
  , lb = Et(ab)
  , ub = we({}, Dl, {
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
})
  , lp = Et(ub)
  , cb = we({}, Lo, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: hf
})
  , db = Et(cb)
  , fb = we({}, as, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
})
  , hb = Et(fb)
  , pb = we({}, Dl, {
    deltaX: function(e) {
        return "deltaX"in e ? e.deltaX : "wheelDeltaX"in e ? -e.wheelDeltaX : 0
    },
    deltaY: function(e) {
        return "deltaY"in e ? e.deltaY : "wheelDeltaY"in e ? -e.wheelDeltaY : "wheelDelta"in e ? -e.wheelDelta : 0
    },
    deltaZ: 0,
    deltaMode: 0
})
  , mb = Et(pb)
  , gb = [9, 13, 27, 32]
  , pf = Mn && "CompositionEvent"in window
  , Vs = null;
Mn && "documentMode"in document && (Vs = document.documentMode);
var yb = Mn && "TextEvent"in window && !Vs
  , nv = Mn && (!pf || Vs && 8 < Vs && 11 >= Vs)
  , up = " "
  , cp = !1;
function rv(e, t) {
    switch (e) {
    case "keyup":
        return gb.indexOf(t.keyCode) !== -1;
    case "keydown":
        return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
        return !0;
    default:
        return !1
    }
}
function iv(e) {
    return e = e.detail,
    typeof e == "object" && "data"in e ? e.data : null
}
var gi = !1;
function vb(e, t) {
    switch (e) {
    case "compositionend":
        return iv(t);
    case "keypress":
        return t.which !== 32 ? null : (cp = !0,
        up);
    case "textInput":
        return e = t.data,
        e === up && cp ? null : e;
    default:
        return null
    }
}
function xb(e, t) {
    if (gi)
        return e === "compositionend" || !pf && rv(e, t) ? (e = tv(),
        Pa = df = sr = null,
        gi = !1,
        e) : null;
    switch (e) {
    case "paste":
        return null;
    case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
            if (t.char && 1 < t.char.length)
                return t.char;
            if (t.which)
                return String.fromCharCode(t.which)
        }
        return null;
    case "compositionend":
        return nv && t.locale !== "ko" ? null : t.data;
    default:
        return null
    }
}
var wb = {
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
function dp(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!wb[e.type] : t === "textarea"
}
function sv(e, t, n, r) {
    Iy(r),
    t = Za(t, "onChange"),
    0 < t.length && (n = new ff("onChange","change",null,n,r),
    e.push({
        event: n,
        listeners: t
    }))
}
var _s = null
  , ro = null;
function Sb(e) {
    gv(e, 0)
}
function Ol(e) {
    var t = xi(e);
    if (Ry(t))
        return e
}
function bb(e, t) {
    if (e === "change")
        return t
}
var ov = !1;
if (Mn) {
    var Tu;
    if (Mn) {
        var Pu = "oninput"in document;
        if (!Pu) {
            var fp = document.createElement("div");
            fp.setAttribute("oninput", "return;"),
            Pu = typeof fp.oninput == "function"
        }
        Tu = Pu
    } else
        Tu = !1;
    ov = Tu && (!document.documentMode || 9 < document.documentMode)
}
function hp() {
    _s && (_s.detachEvent("onpropertychange", av),
    ro = _s = null)
}
function av(e) {
    if (e.propertyName === "value" && Ol(ro)) {
        var t = [];
        sv(t, ro, e, of(e)),
        zy(Sb, t)
    }
}
function Eb(e, t, n) {
    e === "focusin" ? (hp(),
    _s = t,
    ro = n,
    _s.attachEvent("onpropertychange", av)) : e === "focusout" && hp()
}
function Cb(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return Ol(ro)
}
function Tb(e, t) {
    if (e === "click")
        return Ol(t)
}
function Pb(e, t) {
    if (e === "input" || e === "change")
        return Ol(t)
}
function kb(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t
}
var nn = typeof Object.is == "function" ? Object.is : kb;
function io(e, t) {
    if (nn(e, t))
        return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
        return !1;
    var n = Object.keys(e)
      , r = Object.keys(t);
    if (n.length !== r.length)
        return !1;
    for (r = 0; r < n.length; r++) {
        var i = n[r];
        if (!hc.call(t, i) || !nn(e[i], t[i]))
            return !1
    }
    return !0
}
function pp(e) {
    for (; e && e.firstChild; )
        e = e.firstChild;
    return e
}
function mp(e, t) {
    var n = pp(e);
    e = 0;
    for (var r; n; ) {
        if (n.nodeType === 3) {
            if (r = e + n.textContent.length,
            e <= t && r >= t)
                return {
                    node: n,
                    offset: t - e
                };
            e = r
        }
        e: {
            for (; n; ) {
                if (n.nextSibling) {
                    n = n.nextSibling;
                    break e
                }
                n = n.parentNode
            }
            n = void 0
        }
        n = pp(n)
    }
}
function lv(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? lv(e, t.parentNode) : "contains"in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
}
function uv() {
    for (var e = window, t = Ha(); t instanceof e.HTMLIFrameElement; ) {
        try {
            var n = typeof t.contentWindow.location.href == "string"
        } catch {
            n = !1
        }
        if (n)
            e = t.contentWindow;
        else
            break;
        t = Ha(e.document)
    }
    return t
}
function mf(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true")
}
function Ab(e) {
    var t = uv()
      , n = e.focusedElem
      , r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && lv(n.ownerDocument.documentElement, n)) {
        if (r !== null && mf(n)) {
            if (t = r.start,
            e = r.end,
            e === void 0 && (e = t),
            "selectionStart"in n)
                n.selectionStart = t,
                n.selectionEnd = Math.min(e, n.value.length);
            else if (e = (t = n.ownerDocument || document) && t.defaultView || window,
            e.getSelection) {
                e = e.getSelection();
                var i = n.textContent.length
                  , s = Math.min(r.start, i);
                r = r.end === void 0 ? s : Math.min(r.end, i),
                !e.extend && s > r && (i = r,
                r = s,
                s = i),
                i = mp(n, s);
                var o = mp(n, r);
                i && o && (e.rangeCount !== 1 || e.anchorNode !== i.node || e.anchorOffset !== i.offset || e.focusNode !== o.node || e.focusOffset !== o.offset) && (t = t.createRange(),
                t.setStart(i.node, i.offset),
                e.removeAllRanges(),
                s > r ? (e.addRange(t),
                e.extend(o.node, o.offset)) : (t.setEnd(o.node, o.offset),
                e.addRange(t)))
            }
        }
        for (t = [],
        e = n; e = e.parentNode; )
            e.nodeType === 1 && t.push({
                element: e,
                left: e.scrollLeft,
                top: e.scrollTop
            });
        for (typeof n.focus == "function" && n.focus(),
        n = 0; n < t.length; n++)
            e = t[n],
            e.element.scrollLeft = e.left,
            e.element.scrollTop = e.top
    }
}
var Rb = Mn && "documentMode"in document && 11 >= document.documentMode
  , yi = null
  , jc = null
  , zs = null
  , Lc = !1;
function gp(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Lc || yi == null || yi !== Ha(r) || (r = yi,
    "selectionStart"in r && mf(r) ? r = {
        start: r.selectionStart,
        end: r.selectionEnd
    } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(),
    r = {
        anchorNode: r.anchorNode,
        anchorOffset: r.anchorOffset,
        focusNode: r.focusNode,
        focusOffset: r.focusOffset
    }),
    zs && io(zs, r) || (zs = r,
    r = Za(jc, "onSelect"),
    0 < r.length && (t = new ff("onSelect","select",null,t,n),
    e.push({
        event: t,
        listeners: r
    }),
    t.target = yi)))
}
function oa(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(),
    n["Webkit" + e] = "webkit" + t,
    n["Moz" + e] = "moz" + t,
    n
}
var vi = {
    animationend: oa("Animation", "AnimationEnd"),
    animationiteration: oa("Animation", "AnimationIteration"),
    animationstart: oa("Animation", "AnimationStart"),
    transitionend: oa("Transition", "TransitionEnd")
}
  , ku = {}
  , cv = {};
Mn && (cv = document.createElement("div").style,
"AnimationEvent"in window || (delete vi.animationend.animation,
delete vi.animationiteration.animation,
delete vi.animationstart.animation),
"TransitionEvent"in window || delete vi.transitionend.transition);
function Il(e) {
    if (ku[e])
        return ku[e];
    if (!vi[e])
        return e;
    var t = vi[e], n;
    for (n in t)
        if (t.hasOwnProperty(n) && n in cv)
            return ku[e] = t[n];
    return e
}
var dv = Il("animationend")
  , fv = Il("animationiteration")
  , hv = Il("animationstart")
  , pv = Il("transitionend")
  , mv = new Map
  , yp = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function kr(e, t) {
    mv.set(e, t),
    oi(t, [e])
}
for (var Au = 0; Au < yp.length; Au++) {
    var Ru = yp[Au]
      , Nb = Ru.toLowerCase()
      , Mb = Ru[0].toUpperCase() + Ru.slice(1);
    kr(Nb, "on" + Mb)
}
kr(dv, "onAnimationEnd");
kr(fv, "onAnimationIteration");
kr(hv, "onAnimationStart");
kr("dblclick", "onDoubleClick");
kr("focusin", "onFocus");
kr("focusout", "onBlur");
kr(pv, "onTransitionEnd");
Qi("onMouseEnter", ["mouseout", "mouseover"]);
Qi("onMouseLeave", ["mouseout", "mouseover"]);
Qi("onPointerEnter", ["pointerout", "pointerover"]);
Qi("onPointerLeave", ["pointerout", "pointerover"]);
oi("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
oi("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
oi("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
oi("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
oi("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
oi("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var Ls = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ")
  , jb = new Set("cancel close invalid load scroll toggle".split(" ").concat(Ls));
function vp(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n,
    NS(r, t, void 0, e),
    e.currentTarget = null
}
function gv(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
        var r = e[n]
          , i = r.event;
        r = r.listeners;
        e: {
            var s = void 0;
            if (t)
                for (var o = r.length - 1; 0 <= o; o--) {
                    var a = r[o]
                      , l = a.instance
                      , u = a.currentTarget;
                    if (a = a.listener,
                    l !== s && i.isPropagationStopped())
                        break e;
                    vp(i, a, u),
                    s = l
                }
            else
                for (o = 0; o < r.length; o++) {
                    if (a = r[o],
                    l = a.instance,
                    u = a.currentTarget,
                    a = a.listener,
                    l !== s && i.isPropagationStopped())
                        break e;
                    vp(i, a, u),
                    s = l
                }
        }
    }
    if (Ga)
        throw e = Ac,
        Ga = !1,
        Ac = null,
        e
}
function fe(e, t) {
    var n = t[Vc];
    n === void 0 && (n = t[Vc] = new Set);
    var r = e + "__bubble";
    n.has(r) || (yv(t, e, 2, !1),
    n.add(r))
}
function Nu(e, t, n) {
    var r = 0;
    t && (r |= 4),
    yv(n, e, r, t)
}
var aa = "_reactListening" + Math.random().toString(36).slice(2);
function so(e) {
    if (!e[aa]) {
        e[aa] = !0,
        Cy.forEach(function(n) {
            n !== "selectionchange" && (jb.has(n) || Nu(n, !1, e),
            Nu(n, !0, e))
        });
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[aa] || (t[aa] = !0,
        Nu("selectionchange", !1, t))
    }
}
function yv(e, t, n, r) {
    switch (ev(t)) {
    case 1:
        var i = KS;
        break;
    case 4:
        i = GS;
        break;
    default:
        i = cf
    }
    n = i.bind(null, t, n, e),
    i = void 0,
    !kc || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0),
    r ? i !== void 0 ? e.addEventListener(t, n, {
        capture: !0,
        passive: i
    }) : e.addEventListener(t, n, !0) : i !== void 0 ? e.addEventListener(t, n, {
        passive: i
    }) : e.addEventListener(t, n, !1)
}
function Mu(e, t, n, r, i) {
    var s = r;
    if (!(t & 1) && !(t & 2) && r !== null)
        e: for (; ; ) {
            if (r === null)
                return;
            var o = r.tag;
            if (o === 3 || o === 4) {
                var a = r.stateNode.containerInfo;
                if (a === i || a.nodeType === 8 && a.parentNode === i)
                    break;
                if (o === 4)
                    for (o = r.return; o !== null; ) {
                        var l = o.tag;
                        if ((l === 3 || l === 4) && (l = o.stateNode.containerInfo,
                        l === i || l.nodeType === 8 && l.parentNode === i))
                            return;
                        o = o.return
                    }
                for (; a !== null; ) {
                    if (o = Vr(a),
                    o === null)
                        return;
                    if (l = o.tag,
                    l === 5 || l === 6) {
                        r = s = o;
                        continue e
                    }
                    a = a.parentNode
                }
            }
            r = r.return
        }
    zy(function() {
        var u = s
          , c = of(n)
          , d = [];
        e: {
            var f = mv.get(e);
            if (f !== void 0) {
                var h = ff
                  , y = e;
                switch (e) {
                case "keypress":
                    if (ka(n) === 0)
                        break e;
                case "keydown":
                case "keyup":
                    h = lb;
                    break;
                case "focusin":
                    y = "focus",
                    h = Cu;
                    break;
                case "focusout":
                    y = "blur",
                    h = Cu;
                    break;
                case "beforeblur":
                case "afterblur":
                    h = Cu;
                    break;
                case "click":
                    if (n.button === 2)
                        break e;
                case "auxclick":
                case "dblclick":
                case "mousedown":
                case "mousemove":
                case "mouseup":
                case "mouseout":
                case "mouseover":
                case "contextmenu":
                    h = op;
                    break;
                case "drag":
                case "dragend":
                case "dragenter":
                case "dragexit":
                case "dragleave":
                case "dragover":
                case "dragstart":
                case "drop":
                    h = XS;
                    break;
                case "touchcancel":
                case "touchend":
                case "touchmove":
                case "touchstart":
                    h = db;
                    break;
                case dv:
                case fv:
                case hv:
                    h = JS;
                    break;
                case pv:
                    h = hb;
                    break;
                case "scroll":
                    h = QS;
                    break;
                case "wheel":
                    h = mb;
                    break;
                case "copy":
                case "cut":
                case "paste":
                    h = tb;
                    break;
                case "gotpointercapture":
                case "lostpointercapture":
                case "pointercancel":
                case "pointerdown":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "pointerup":
                    h = lp
                }
                var g = (t & 4) !== 0
                  , x = !g && e === "scroll"
                  , p = g ? f !== null ? f + "Capture" : null : f;
                g = [];
                for (var m = u, v; m !== null; ) {
                    v = m;
                    var b = v.stateNode;
                    if (v.tag === 5 && b !== null && (v = b,
                    p !== null && (b = Js(m, p),
                    b != null && g.push(oo(m, b, v)))),
                    x)
                        break;
                    m = m.return
                }
                0 < g.length && (f = new h(f,y,null,n,c),
                d.push({
                    event: f,
                    listeners: g
                }))
            }
        }
        if (!(t & 7)) {
            e: {
                if (f = e === "mouseover" || e === "pointerover",
                h = e === "mouseout" || e === "pointerout",
                f && n !== Tc && (y = n.relatedTarget || n.fromElement) && (Vr(y) || y[jn]))
                    break e;
                if ((h || f) && (f = c.window === c ? c : (f = c.ownerDocument) ? f.defaultView || f.parentWindow : window,
                h ? (y = n.relatedTarget || n.toElement,
                h = u,
                y = y ? Vr(y) : null,
                y !== null && (x = ai(y),
                y !== x || y.tag !== 5 && y.tag !== 6) && (y = null)) : (h = null,
                y = u),
                h !== y)) {
                    if (g = op,
                    b = "onMouseLeave",
                    p = "onMouseEnter",
                    m = "mouse",
                    (e === "pointerout" || e === "pointerover") && (g = lp,
                    b = "onPointerLeave",
                    p = "onPointerEnter",
                    m = "pointer"),
                    x = h == null ? f : xi(h),
                    v = y == null ? f : xi(y),
                    f = new g(b,m + "leave",h,n,c),
                    f.target = x,
                    f.relatedTarget = v,
                    b = null,
                    Vr(c) === u && (g = new g(p,m + "enter",y,n,c),
                    g.target = v,
                    g.relatedTarget = x,
                    b = g),
                    x = b,
                    h && y)
                        t: {
                            for (g = h,
                            p = y,
                            m = 0,
                            v = g; v; v = fi(v))
                                m++;
                            for (v = 0,
                            b = p; b; b = fi(b))
                                v++;
                            for (; 0 < m - v; )
                                g = fi(g),
                                m--;
                            for (; 0 < v - m; )
                                p = fi(p),
                                v--;
                            for (; m--; ) {
                                if (g === p || p !== null && g === p.alternate)
                                    break t;
                                g = fi(g),
                                p = fi(p)
                            }
                            g = null
                        }
                    else
                        g = null;
                    h !== null && xp(d, f, h, g, !1),
                    y !== null && x !== null && xp(d, x, y, g, !0)
                }
            }
            e: {
                if (f = u ? xi(u) : window,
                h = f.nodeName && f.nodeName.toLowerCase(),
                h === "select" || h === "input" && f.type === "file")
                    var E = bb;
                else if (dp(f))
                    if (ov)
                        E = Pb;
                    else {
                        E = Cb;
                        var C = Eb
                    }
                else
                    (h = f.nodeName) && h.toLowerCase() === "input" && (f.type === "checkbox" || f.type === "radio") && (E = Tb);
                if (E && (E = E(e, u))) {
                    sv(d, E, n, c);
                    break e
                }
                C && C(e, f, u),
                e === "focusout" && (C = f._wrapperState) && C.controlled && f.type === "number" && wc(f, "number", f.value)
            }
            switch (C = u ? xi(u) : window,
            e) {
            case "focusin":
                (dp(C) || C.contentEditable === "true") && (yi = C,
                jc = u,
                zs = null);
                break;
            case "focusout":
                zs = jc = yi = null;
                break;
            case "mousedown":
                Lc = !0;
                break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
                Lc = !1,
                gp(d, n, c);
                break;
            case "selectionchange":
                if (Rb)
                    break;
            case "keydown":
            case "keyup":
                gp(d, n, c)
            }
            var T;
            if (pf)
                e: {
                    switch (e) {
                    case "compositionstart":
                        var P = "onCompositionStart";
                        break e;
                    case "compositionend":
                        P = "onCompositionEnd";
                        break e;
                    case "compositionupdate":
                        P = "onCompositionUpdate";
                        break e
                    }
                    P = void 0
                }
            else
                gi ? rv(e, n) && (P = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (P = "onCompositionStart");
            P && (nv && n.locale !== "ko" && (gi || P !== "onCompositionStart" ? P === "onCompositionEnd" && gi && (T = tv()) : (sr = c,
            df = "value"in sr ? sr.value : sr.textContent,
            gi = !0)),
            C = Za(u, P),
            0 < C.length && (P = new ap(P,e,null,n,c),
            d.push({
                event: P,
                listeners: C
            }),
            T ? P.data = T : (T = iv(n),
            T !== null && (P.data = T)))),
            (T = yb ? vb(e, n) : xb(e, n)) && (u = Za(u, "onBeforeInput"),
            0 < u.length && (c = new ap("onBeforeInput","beforeinput",null,n,c),
            d.push({
                event: c,
                listeners: u
            }),
            c.data = T))
        }
        gv(d, t)
    })
}
function oo(e, t, n) {
    return {
        instance: e,
        listener: t,
        currentTarget: n
    }
}
function Za(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
        var i = e
          , s = i.stateNode;
        i.tag === 5 && s !== null && (i = s,
        s = Js(e, n),
        s != null && r.unshift(oo(e, s, i)),
        s = Js(e, t),
        s != null && r.push(oo(e, s, i))),
        e = e.return
    }
    return r
}
function fi(e) {
    if (e === null)
        return null;
    do
        e = e.return;
    while (e && e.tag !== 5);
    return e || null
}
function xp(e, t, n, r, i) {
    for (var s = t._reactName, o = []; n !== null && n !== r; ) {
        var a = n
          , l = a.alternate
          , u = a.stateNode;
        if (l !== null && l === r)
            break;
        a.tag === 5 && u !== null && (a = u,
        i ? (l = Js(n, s),
        l != null && o.unshift(oo(n, l, a))) : i || (l = Js(n, s),
        l != null && o.push(oo(n, l, a)))),
        n = n.return
    }
    o.length !== 0 && e.push({
        event: t,
        listeners: o
    })
}
var Lb = /\r\n?/g
  , Db = /\u0000|\uFFFD/g;
function wp(e) {
    return (typeof e == "string" ? e : "" + e).replace(Lb, `
`).replace(Db, "")
}
function la(e, t, n) {
    if (t = wp(t),
    wp(e) !== t && n)
        throw Error(j(425))
}
function Ja() {}
var Dc = null
  , Oc = null;
function Ic(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
}
var Fc = typeof setTimeout == "function" ? setTimeout : void 0
  , Ob = typeof clearTimeout == "function" ? clearTimeout : void 0
  , Sp = typeof Promise == "function" ? Promise : void 0
  , Ib = typeof queueMicrotask == "function" ? queueMicrotask : typeof Sp < "u" ? function(e) {
    return Sp.resolve(null).then(e).catch(Fb)
}
: Fc;
function Fb(e) {
    setTimeout(function() {
        throw e
    })
}
function ju(e, t) {
    var n = t
      , r = 0;
    do {
        var i = n.nextSibling;
        if (e.removeChild(n),
        i && i.nodeType === 8)
            if (n = i.data,
            n === "/$") {
                if (r === 0) {
                    e.removeChild(i),
                    no(t);
                    return
                }
                r--
            } else
                n !== "$" && n !== "$?" && n !== "$!" || r++;
        n = i
    } while (n);
    no(t)
}
function fr(e) {
    for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3)
            break;
        if (t === 8) {
            if (t = e.data,
            t === "$" || t === "$!" || t === "$?")
                break;
            if (t === "/$")
                return null
        }
    }
    return e
}
function bp(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
        if (e.nodeType === 8) {
            var n = e.data;
            if (n === "$" || n === "$!" || n === "$?") {
                if (t === 0)
                    return e;
                t--
            } else
                n === "/$" && t++
        }
        e = e.previousSibling
    }
    return null
}
var ls = Math.random().toString(36).slice(2)
  , pn = "__reactFiber$" + ls
  , ao = "__reactProps$" + ls
  , jn = "__reactContainer$" + ls
  , Vc = "__reactEvents$" + ls
  , Vb = "__reactListeners$" + ls
  , _b = "__reactHandles$" + ls;
function Vr(e) {
    var t = e[pn];
    if (t)
        return t;
    for (var n = e.parentNode; n; ) {
        if (t = n[jn] || n[pn]) {
            if (n = t.alternate,
            t.child !== null || n !== null && n.child !== null)
                for (e = bp(e); e !== null; ) {
                    if (n = e[pn])
                        return n;
                    e = bp(e)
                }
            return t
        }
        e = n,
        n = e.parentNode
    }
    return null
}
function Do(e) {
    return e = e[pn] || e[jn],
    !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e
}
function xi(e) {
    if (e.tag === 5 || e.tag === 6)
        return e.stateNode;
    throw Error(j(33))
}
function Fl(e) {
    return e[ao] || null
}
var _c = []
  , wi = -1;
function Ar(e) {
    return {
        current: e
    }
}
function he(e) {
    0 > wi || (e.current = _c[wi],
    _c[wi] = null,
    wi--)
}
function le(e, t) {
    wi++,
    _c[wi] = e.current,
    e.current = t
}
var xr = {}
  , Ye = Ar(xr)
  , ct = Ar(!1)
  , Jr = xr;
function Yi(e, t) {
    var n = e.type.contextTypes;
    if (!n)
        return xr;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
        return r.__reactInternalMemoizedMaskedChildContext;
    var i = {}, s;
    for (s in n)
        i[s] = t[s];
    return r && (e = e.stateNode,
    e.__reactInternalMemoizedUnmaskedChildContext = t,
    e.__reactInternalMemoizedMaskedChildContext = i),
    i
}
function dt(e) {
    return e = e.childContextTypes,
    e != null
}
function el() {
    he(ct),
    he(Ye)
}
function Ep(e, t, n) {
    if (Ye.current !== xr)
        throw Error(j(168));
    le(Ye, t),
    le(ct, n)
}
function vv(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes,
    typeof r.getChildContext != "function")
        return n;
    r = r.getChildContext();
    for (var i in r)
        if (!(i in t))
            throw Error(j(108, ES(e) || "Unknown", i));
    return we({}, n, r)
}
function tl(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || xr,
    Jr = Ye.current,
    le(Ye, e),
    le(ct, ct.current),
    !0
}
function Cp(e, t, n) {
    var r = e.stateNode;
    if (!r)
        throw Error(j(169));
    n ? (e = vv(e, t, Jr),
    r.__reactInternalMemoizedMergedChildContext = e,
    he(ct),
    he(Ye),
    le(Ye, e)) : he(ct),
    le(ct, n)
}
var Tn = null
  , Vl = !1
  , Lu = !1;
function xv(e) {
    Tn === null ? Tn = [e] : Tn.push(e)
}
function zb(e) {
    Vl = !0,
    xv(e)
}
function Rr() {
    if (!Lu && Tn !== null) {
        Lu = !0;
        var e = 0
          , t = se;
        try {
            var n = Tn;
            for (se = 1; e < n.length; e++) {
                var r = n[e];
                do
                    r = r(!0);
                while (r !== null)
            }
            Tn = null,
            Vl = !1
        } catch (i) {
            throw Tn !== null && (Tn = Tn.slice(e + 1)),
            Wy(af, Rr),
            i
        } finally {
            se = t,
            Lu = !1
        }
    }
    return null
}
var Si = []
  , bi = 0
  , nl = null
  , rl = 0
  , Tt = []
  , Pt = 0
  , ei = null
  , kn = 1
  , An = "";
function Or(e, t) {
    Si[bi++] = rl,
    Si[bi++] = nl,
    nl = e,
    rl = t
}
function wv(e, t, n) {
    Tt[Pt++] = kn,
    Tt[Pt++] = An,
    Tt[Pt++] = ei,
    ei = e;
    var r = kn;
    e = An;
    var i = 32 - Zt(r) - 1;
    r &= ~(1 << i),
    n += 1;
    var s = 32 - Zt(t) + i;
    if (30 < s) {
        var o = i - i % 5;
        s = (r & (1 << o) - 1).toString(32),
        r >>= o,
        i -= o,
        kn = 1 << 32 - Zt(t) + i | n << i | r,
        An = s + e
    } else
        kn = 1 << s | n << i | r,
        An = e
}
function gf(e) {
    e.return !== null && (Or(e, 1),
    wv(e, 1, 0))
}
function yf(e) {
    for (; e === nl; )
        nl = Si[--bi],
        Si[bi] = null,
        rl = Si[--bi],
        Si[bi] = null;
    for (; e === ei; )
        ei = Tt[--Pt],
        Tt[Pt] = null,
        An = Tt[--Pt],
        Tt[Pt] = null,
        kn = Tt[--Pt],
        Tt[Pt] = null
}
var xt = null
  , vt = null
  , pe = !1
  , qt = null;
function Sv(e, t) {
    var n = kt(5, null, null, 0);
    n.elementType = "DELETED",
    n.stateNode = t,
    n.return = e,
    t = e.deletions,
    t === null ? (e.deletions = [n],
    e.flags |= 16) : t.push(n)
}
function Tp(e, t) {
    switch (e.tag) {
    case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t,
        t !== null ? (e.stateNode = t,
        xt = e,
        vt = fr(t.firstChild),
        !0) : !1;
    case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t,
        t !== null ? (e.stateNode = t,
        xt = e,
        vt = null,
        !0) : !1;
    case 13:
        return t = t.nodeType !== 8 ? null : t,
        t !== null ? (n = ei !== null ? {
            id: kn,
            overflow: An
        } : null,
        e.memoizedState = {
            dehydrated: t,
            treeContext: n,
            retryLane: 1073741824
        },
        n = kt(18, null, null, 0),
        n.stateNode = t,
        n.return = e,
        e.child = n,
        xt = e,
        vt = null,
        !0) : !1;
    default:
        return !1
    }
}
function zc(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0
}
function Bc(e) {
    if (pe) {
        var t = vt;
        if (t) {
            var n = t;
            if (!Tp(e, t)) {
                if (zc(e))
                    throw Error(j(418));
                t = fr(n.nextSibling);
                var r = xt;
                t && Tp(e, t) ? Sv(r, n) : (e.flags = e.flags & -4097 | 2,
                pe = !1,
                xt = e)
            }
        } else {
            if (zc(e))
                throw Error(j(418));
            e.flags = e.flags & -4097 | 2,
            pe = !1,
            xt = e
        }
    }
}
function Pp(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
        e = e.return;
    xt = e
}
function ua(e) {
    if (e !== xt)
        return !1;
    if (!pe)
        return Pp(e),
        pe = !0,
        !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type,
    t = t !== "head" && t !== "body" && !Ic(e.type, e.memoizedProps)),
    t && (t = vt)) {
        if (zc(e))
            throw bv(),
            Error(j(418));
        for (; t; )
            Sv(e, t),
            t = fr(t.nextSibling)
    }
    if (Pp(e),
    e.tag === 13) {
        if (e = e.memoizedState,
        e = e !== null ? e.dehydrated : null,
        !e)
            throw Error(j(317));
        e: {
            for (e = e.nextSibling,
            t = 0; e; ) {
                if (e.nodeType === 8) {
                    var n = e.data;
                    if (n === "/$") {
                        if (t === 0) {
                            vt = fr(e.nextSibling);
                            break e
                        }
                        t--
                    } else
                        n !== "$" && n !== "$!" && n !== "$?" || t++
                }
                e = e.nextSibling
            }
            vt = null
        }
    } else
        vt = xt ? fr(e.stateNode.nextSibling) : null;
    return !0
}
function bv() {
    for (var e = vt; e; )
        e = fr(e.nextSibling)
}
function Xi() {
    vt = xt = null,
    pe = !1
}
function vf(e) {
    qt === null ? qt = [e] : qt.push(e)
}
var Bb = Vn.ReactCurrentBatchConfig;
function Cs(e, t, n) {
    if (e = n.ref,
    e !== null && typeof e != "function" && typeof e != "object") {
        if (n._owner) {
            if (n = n._owner,
            n) {
                if (n.tag !== 1)
                    throw Error(j(309));
                var r = n.stateNode
            }
            if (!r)
                throw Error(j(147, e));
            var i = r
              , s = "" + e;
            return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === s ? t.ref : (t = function(o) {
                var a = i.refs;
                o === null ? delete a[s] : a[s] = o
            }
            ,
            t._stringRef = s,
            t)
        }
        if (typeof e != "string")
            throw Error(j(284));
        if (!n._owner)
            throw Error(j(290, e))
    }
    return e
}
function ca(e, t) {
    throw e = Object.prototype.toString.call(t),
    Error(j(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e))
}
function kp(e) {
    var t = e._init;
    return t(e._payload)
}
function Ev(e) {
    function t(p, m) {
        if (e) {
            var v = p.deletions;
            v === null ? (p.deletions = [m],
            p.flags |= 16) : v.push(m)
        }
    }
    function n(p, m) {
        if (!e)
            return null;
        for (; m !== null; )
            t(p, m),
            m = m.sibling;
        return null
    }
    function r(p, m) {
        for (p = new Map; m !== null; )
            m.key !== null ? p.set(m.key, m) : p.set(m.index, m),
            m = m.sibling;
        return p
    }
    function i(p, m) {
        return p = gr(p, m),
        p.index = 0,
        p.sibling = null,
        p
    }
    function s(p, m, v) {
        return p.index = v,
        e ? (v = p.alternate,
        v !== null ? (v = v.index,
        v < m ? (p.flags |= 2,
        m) : v) : (p.flags |= 2,
        m)) : (p.flags |= 1048576,
        m)
    }
    function o(p) {
        return e && p.alternate === null && (p.flags |= 2),
        p
    }
    function a(p, m, v, b) {
        return m === null || m.tag !== 6 ? (m = zu(v, p.mode, b),
        m.return = p,
        m) : (m = i(m, v),
        m.return = p,
        m)
    }
    function l(p, m, v, b) {
        var E = v.type;
        return E === mi ? c(p, m, v.props.children, b, v.key) : m !== null && (m.elementType === E || typeof E == "object" && E !== null && E.$$typeof === Xn && kp(E) === m.type) ? (b = i(m, v.props),
        b.ref = Cs(p, m, v),
        b.return = p,
        b) : (b = Da(v.type, v.key, v.props, null, p.mode, b),
        b.ref = Cs(p, m, v),
        b.return = p,
        b)
    }
    function u(p, m, v, b) {
        return m === null || m.tag !== 4 || m.stateNode.containerInfo !== v.containerInfo || m.stateNode.implementation !== v.implementation ? (m = Bu(v, p.mode, b),
        m.return = p,
        m) : (m = i(m, v.children || []),
        m.return = p,
        m)
    }
    function c(p, m, v, b, E) {
        return m === null || m.tag !== 7 ? (m = Xr(v, p.mode, b, E),
        m.return = p,
        m) : (m = i(m, v),
        m.return = p,
        m)
    }
    function d(p, m, v) {
        if (typeof m == "string" && m !== "" || typeof m == "number")
            return m = zu("" + m, p.mode, v),
            m.return = p,
            m;
        if (typeof m == "object" && m !== null) {
            switch (m.$$typeof) {
            case Jo:
                return v = Da(m.type, m.key, m.props, null, p.mode, v),
                v.ref = Cs(p, null, m),
                v.return = p,
                v;
            case pi:
                return m = Bu(m, p.mode, v),
                m.return = p,
                m;
            case Xn:
                var b = m._init;
                return d(p, b(m._payload), v)
            }
            if (Ms(m) || xs(m))
                return m = Xr(m, p.mode, v, null),
                m.return = p,
                m;
            ca(p, m)
        }
        return null
    }
    function f(p, m, v, b) {
        var E = m !== null ? m.key : null;
        if (typeof v == "string" && v !== "" || typeof v == "number")
            return E !== null ? null : a(p, m, "" + v, b);
        if (typeof v == "object" && v !== null) {
            switch (v.$$typeof) {
            case Jo:
                return v.key === E ? l(p, m, v, b) : null;
            case pi:
                return v.key === E ? u(p, m, v, b) : null;
            case Xn:
                return E = v._init,
                f(p, m, E(v._payload), b)
            }
            if (Ms(v) || xs(v))
                return E !== null ? null : c(p, m, v, b, null);
            ca(p, v)
        }
        return null
    }
    function h(p, m, v, b, E) {
        if (typeof b == "string" && b !== "" || typeof b == "number")
            return p = p.get(v) || null,
            a(m, p, "" + b, E);
        if (typeof b == "object" && b !== null) {
            switch (b.$$typeof) {
            case Jo:
                return p = p.get(b.key === null ? v : b.key) || null,
                l(m, p, b, E);
            case pi:
                return p = p.get(b.key === null ? v : b.key) || null,
                u(m, p, b, E);
            case Xn:
                var C = b._init;
                return h(p, m, v, C(b._payload), E)
            }
            if (Ms(b) || xs(b))
                return p = p.get(v) || null,
                c(m, p, b, E, null);
            ca(m, b)
        }
        return null
    }
    function y(p, m, v, b) {
        for (var E = null, C = null, T = m, P = m = 0, R = null; T !== null && P < v.length; P++) {
            T.index > P ? (R = T,
            T = null) : R = T.sibling;
            var M = f(p, T, v[P], b);
            if (M === null) {
                T === null && (T = R);
                break
            }
            e && T && M.alternate === null && t(p, T),
            m = s(M, m, P),
            C === null ? E = M : C.sibling = M,
            C = M,
            T = R
        }
        if (P === v.length)
            return n(p, T),
            pe && Or(p, P),
            E;
        if (T === null) {
            for (; P < v.length; P++)
                T = d(p, v[P], b),
                T !== null && (m = s(T, m, P),
                C === null ? E = T : C.sibling = T,
                C = T);
            return pe && Or(p, P),
            E
        }
        for (T = r(p, T); P < v.length; P++)
            R = h(T, p, P, v[P], b),
            R !== null && (e && R.alternate !== null && T.delete(R.key === null ? P : R.key),
            m = s(R, m, P),
            C === null ? E = R : C.sibling = R,
            C = R);
        return e && T.forEach(function(F) {
            return t(p, F)
        }),
        pe && Or(p, P),
        E
    }
    function g(p, m, v, b) {
        var E = xs(v);
        if (typeof E != "function")
            throw Error(j(150));
        if (v = E.call(v),
        v == null)
            throw Error(j(151));
        for (var C = E = null, T = m, P = m = 0, R = null, M = v.next(); T !== null && !M.done; P++,
        M = v.next()) {
            T.index > P ? (R = T,
            T = null) : R = T.sibling;
            var F = f(p, T, M.value, b);
            if (F === null) {
                T === null && (T = R);
                break
            }
            e && T && F.alternate === null && t(p, T),
            m = s(F, m, P),
            C === null ? E = F : C.sibling = F,
            C = F,
            T = R
        }
        if (M.done)
            return n(p, T),
            pe && Or(p, P),
            E;
        if (T === null) {
            for (; !M.done; P++,
            M = v.next())
                M = d(p, M.value, b),
                M !== null && (m = s(M, m, P),
                C === null ? E = M : C.sibling = M,
                C = M);
            return pe && Or(p, P),
            E
        }
        for (T = r(p, T); !M.done; P++,
        M = v.next())
            M = h(T, p, P, M.value, b),
            M !== null && (e && M.alternate !== null && T.delete(M.key === null ? P : M.key),
            m = s(M, m, P),
            C === null ? E = M : C.sibling = M,
            C = M);
        return e && T.forEach(function(L) {
            return t(p, L)
        }),
        pe && Or(p, P),
        E
    }
    function x(p, m, v, b) {
        if (typeof v == "object" && v !== null && v.type === mi && v.key === null && (v = v.props.children),
        typeof v == "object" && v !== null) {
            switch (v.$$typeof) {
            case Jo:
                e: {
                    for (var E = v.key, C = m; C !== null; ) {
                        if (C.key === E) {
                            if (E = v.type,
                            E === mi) {
                                if (C.tag === 7) {
                                    n(p, C.sibling),
                                    m = i(C, v.props.children),
                                    m.return = p,
                                    p = m;
                                    break e
                                }
                            } else if (C.elementType === E || typeof E == "object" && E !== null && E.$$typeof === Xn && kp(E) === C.type) {
                                n(p, C.sibling),
                                m = i(C, v.props),
                                m.ref = Cs(p, C, v),
                                m.return = p,
                                p = m;
                                break e
                            }
                            n(p, C);
                            break
                        } else
                            t(p, C);
                        C = C.sibling
                    }
                    v.type === mi ? (m = Xr(v.props.children, p.mode, b, v.key),
                    m.return = p,
                    p = m) : (b = Da(v.type, v.key, v.props, null, p.mode, b),
                    b.ref = Cs(p, m, v),
                    b.return = p,
                    p = b)
                }
                return o(p);
            case pi:
                e: {
                    for (C = v.key; m !== null; ) {
                        if (m.key === C)
                            if (m.tag === 4 && m.stateNode.containerInfo === v.containerInfo && m.stateNode.implementation === v.implementation) {
                                n(p, m.sibling),
                                m = i(m, v.children || []),
                                m.return = p,
                                p = m;
                                break e
                            } else {
                                n(p, m);
                                break
                            }
                        else
                            t(p, m);
                        m = m.sibling
                    }
                    m = Bu(v, p.mode, b),
                    m.return = p,
                    p = m
                }
                return o(p);
            case Xn:
                return C = v._init,
                x(p, m, C(v._payload), b)
            }
            if (Ms(v))
                return y(p, m, v, b);
            if (xs(v))
                return g(p, m, v, b);
            ca(p, v)
        }
        return typeof v == "string" && v !== "" || typeof v == "number" ? (v = "" + v,
        m !== null && m.tag === 6 ? (n(p, m.sibling),
        m = i(m, v),
        m.return = p,
        p = m) : (n(p, m),
        m = zu(v, p.mode, b),
        m.return = p,
        p = m),
        o(p)) : n(p, m)
    }
    return x
}
var qi = Ev(!0)
  , Cv = Ev(!1)
  , il = Ar(null)
  , sl = null
  , Ei = null
  , xf = null;
function wf() {
    xf = Ei = sl = null
}
function Sf(e) {
    var t = il.current;
    he(il),
    e._currentValue = t
}
function $c(e, t, n) {
    for (; e !== null; ) {
        var r = e.alternate;
        if ((e.childLanes & t) !== t ? (e.childLanes |= t,
        r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
        e === n)
            break;
        e = e.return
    }
}
function Oi(e, t) {
    sl = e,
    xf = Ei = null,
    e = e.dependencies,
    e !== null && e.firstContext !== null && (e.lanes & t && (ut = !0),
    e.firstContext = null)
}
function Lt(e) {
    var t = e._currentValue;
    if (xf !== e)
        if (e = {
            context: e,
            memoizedValue: t,
            next: null
        },
        Ei === null) {
            if (sl === null)
                throw Error(j(308));
            Ei = e,
            sl.dependencies = {
                lanes: 0,
                firstContext: e
            }
        } else
            Ei = Ei.next = e;
    return t
}
var _r = null;
function bf(e) {
    _r === null ? _r = [e] : _r.push(e)
}
function Tv(e, t, n, r) {
    var i = t.interleaved;
    return i === null ? (n.next = n,
    bf(t)) : (n.next = i.next,
    i.next = n),
    t.interleaved = n,
    Ln(e, r)
}
function Ln(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t),
    n = e,
    e = e.return; e !== null; )
        e.childLanes |= t,
        n = e.alternate,
        n !== null && (n.childLanes |= t),
        n = e,
        e = e.return;
    return n.tag === 3 ? n.stateNode : null
}
var qn = !1;
function Ef(e) {
    e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: {
            pending: null,
            interleaved: null,
            lanes: 0
        },
        effects: null
    }
}
function Pv(e, t) {
    e = e.updateQueue,
    t.updateQueue === e && (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects
    })
}
function Nn(e, t) {
    return {
        eventTime: e,
        lane: t,
        tag: 0,
        payload: null,
        callback: null,
        next: null
    }
}
function hr(e, t, n) {
    var r = e.updateQueue;
    if (r === null)
        return null;
    if (r = r.shared,
    te & 2) {
        var i = r.pending;
        return i === null ? t.next = t : (t.next = i.next,
        i.next = t),
        r.pending = t,
        Ln(e, n)
    }
    return i = r.interleaved,
    i === null ? (t.next = t,
    bf(r)) : (t.next = i.next,
    i.next = t),
    r.interleaved = t,
    Ln(e, n)
}
function Aa(e, t, n) {
    if (t = t.updateQueue,
    t !== null && (t = t.shared,
    (n & 4194240) !== 0)) {
        var r = t.lanes;
        r &= e.pendingLanes,
        n |= r,
        t.lanes = n,
        lf(e, n)
    }
}
function Ap(e, t) {
    var n = e.updateQueue
      , r = e.alternate;
    if (r !== null && (r = r.updateQueue,
    n === r)) {
        var i = null
          , s = null;
        if (n = n.firstBaseUpdate,
        n !== null) {
            do {
                var o = {
                    eventTime: n.eventTime,
                    lane: n.lane,
                    tag: n.tag,
                    payload: n.payload,
                    callback: n.callback,
                    next: null
                };
                s === null ? i = s = o : s = s.next = o,
                n = n.next
            } while (n !== null);
            s === null ? i = s = t : s = s.next = t
        } else
            i = s = t;
        n = {
            baseState: r.baseState,
            firstBaseUpdate: i,
            lastBaseUpdate: s,
            shared: r.shared,
            effects: r.effects
        },
        e.updateQueue = n;
        return
    }
    e = n.lastBaseUpdate,
    e === null ? n.firstBaseUpdate = t : e.next = t,
    n.lastBaseUpdate = t
}
function ol(e, t, n, r) {
    var i = e.updateQueue;
    qn = !1;
    var s = i.firstBaseUpdate
      , o = i.lastBaseUpdate
      , a = i.shared.pending;
    if (a !== null) {
        i.shared.pending = null;
        var l = a
          , u = l.next;
        l.next = null,
        o === null ? s = u : o.next = u,
        o = l;
        var c = e.alternate;
        c !== null && (c = c.updateQueue,
        a = c.lastBaseUpdate,
        a !== o && (a === null ? c.firstBaseUpdate = u : a.next = u,
        c.lastBaseUpdate = l))
    }
    if (s !== null) {
        var d = i.baseState;
        o = 0,
        c = u = l = null,
        a = s;
        do {
            var f = a.lane
              , h = a.eventTime;
            if ((r & f) === f) {
                c !== null && (c = c.next = {
                    eventTime: h,
                    lane: 0,
                    tag: a.tag,
                    payload: a.payload,
                    callback: a.callback,
                    next: null
                });
                e: {
                    var y = e
                      , g = a;
                    switch (f = t,
                    h = n,
                    g.tag) {
                    case 1:
                        if (y = g.payload,
                        typeof y == "function") {
                            d = y.call(h, d, f);
                            break e
                        }
                        d = y;
                        break e;
                    case 3:
                        y.flags = y.flags & -65537 | 128;
                    case 0:
                        if (y = g.payload,
                        f = typeof y == "function" ? y.call(h, d, f) : y,
                        f == null)
                            break e;
                        d = we({}, d, f);
                        break e;
                    case 2:
                        qn = !0
                    }
                }
                a.callback !== null && a.lane !== 0 && (e.flags |= 64,
                f = i.effects,
                f === null ? i.effects = [a] : f.push(a))
            } else
                h = {
                    eventTime: h,
                    lane: f,
                    tag: a.tag,
                    payload: a.payload,
                    callback: a.callback,
                    next: null
                },
                c === null ? (u = c = h,
                l = d) : c = c.next = h,
                o |= f;
            if (a = a.next,
            a === null) {
                if (a = i.shared.pending,
                a === null)
                    break;
                f = a,
                a = f.next,
                f.next = null,
                i.lastBaseUpdate = f,
                i.shared.pending = null
            }
        } while (!0);
        if (c === null && (l = d),
        i.baseState = l,
        i.firstBaseUpdate = u,
        i.lastBaseUpdate = c,
        t = i.shared.interleaved,
        t !== null) {
            i = t;
            do
                o |= i.lane,
                i = i.next;
            while (i !== t)
        } else
            s === null && (i.shared.lanes = 0);
        ni |= o,
        e.lanes = o,
        e.memoizedState = d
    }
}
function Rp(e, t, n) {
    if (e = t.effects,
    t.effects = null,
    e !== null)
        for (t = 0; t < e.length; t++) {
            var r = e[t]
              , i = r.callback;
            if (i !== null) {
                if (r.callback = null,
                r = n,
                typeof i != "function")
                    throw Error(j(191, i));
                i.call(r)
            }
        }
}
var Oo = {}
  , gn = Ar(Oo)
  , lo = Ar(Oo)
  , uo = Ar(Oo);
function zr(e) {
    if (e === Oo)
        throw Error(j(174));
    return e
}
function Cf(e, t) {
    switch (le(uo, t),
    le(lo, e),
    le(gn, Oo),
    e = t.nodeType,
    e) {
    case 9:
    case 11:
        t = (t = t.documentElement) ? t.namespaceURI : bc(null, "");
        break;
    default:
        e = e === 8 ? t.parentNode : t,
        t = e.namespaceURI || null,
        e = e.tagName,
        t = bc(t, e)
    }
    he(gn),
    le(gn, t)
}
function Zi() {
    he(gn),
    he(lo),
    he(uo)
}
function kv(e) {
    zr(uo.current);
    var t = zr(gn.current)
      , n = bc(t, e.type);
    t !== n && (le(lo, e),
    le(gn, n))
}
function Tf(e) {
    lo.current === e && (he(gn),
    he(lo))
}
var ge = Ar(0);
function al(e) {
    for (var t = e; t !== null; ) {
        if (t.tag === 13) {
            var n = t.memoizedState;
            if (n !== null && (n = n.dehydrated,
            n === null || n.data === "$?" || n.data === "$!"))
                return t
        } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
            if (t.flags & 128)
                return t
        } else if (t.child !== null) {
            t.child.return = t,
            t = t.child;
            continue
        }
        if (t === e)
            break;
        for (; t.sibling === null; ) {
            if (t.return === null || t.return === e)
                return null;
            t = t.return
        }
        t.sibling.return = t.return,
        t = t.sibling
    }
    return null
}
var Du = [];
function Pf() {
    for (var e = 0; e < Du.length; e++)
        Du[e]._workInProgressVersionPrimary = null;
    Du.length = 0
}
var Ra = Vn.ReactCurrentDispatcher
  , Ou = Vn.ReactCurrentBatchConfig
  , ti = 0
  , xe = null
  , je = null
  , Ie = null
  , ll = !1
  , Bs = !1
  , co = 0
  , $b = 0;
function We() {
    throw Error(j(321))
}
function kf(e, t) {
    if (t === null)
        return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
        if (!nn(e[n], t[n]))
            return !1;
    return !0
}
function Af(e, t, n, r, i, s) {
    if (ti = s,
    xe = t,
    t.memoizedState = null,
    t.updateQueue = null,
    t.lanes = 0,
    Ra.current = e === null || e.memoizedState === null ? Kb : Gb,
    e = n(r, i),
    Bs) {
        s = 0;
        do {
            if (Bs = !1,
            co = 0,
            25 <= s)
                throw Error(j(301));
            s += 1,
            Ie = je = null,
            t.updateQueue = null,
            Ra.current = Qb,
            e = n(r, i)
        } while (Bs)
    }
    if (Ra.current = ul,
    t = je !== null && je.next !== null,
    ti = 0,
    Ie = je = xe = null,
    ll = !1,
    t)
        throw Error(j(300));
    return e
}
function Rf() {
    var e = co !== 0;
    return co = 0,
    e
}
function un() {
    var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
    };
    return Ie === null ? xe.memoizedState = Ie = e : Ie = Ie.next = e,
    Ie
}
function Dt() {
    if (je === null) {
        var e = xe.alternate;
        e = e !== null ? e.memoizedState : null
    } else
        e = je.next;
    var t = Ie === null ? xe.memoizedState : Ie.next;
    if (t !== null)
        Ie = t,
        je = e;
    else {
        if (e === null)
            throw Error(j(310));
        je = e,
        e = {
            memoizedState: je.memoizedState,
            baseState: je.baseState,
            baseQueue: je.baseQueue,
            queue: je.queue,
            next: null
        },
        Ie === null ? xe.memoizedState = Ie = e : Ie = Ie.next = e
    }
    return Ie
}
function fo(e, t) {
    return typeof t == "function" ? t(e) : t
}
function Iu(e) {
    var t = Dt()
      , n = t.queue;
    if (n === null)
        throw Error(j(311));
    n.lastRenderedReducer = e;
    var r = je
      , i = r.baseQueue
      , s = n.pending;
    if (s !== null) {
        if (i !== null) {
            var o = i.next;
            i.next = s.next,
            s.next = o
        }
        r.baseQueue = i = s,
        n.pending = null
    }
    if (i !== null) {
        s = i.next,
        r = r.baseState;
        var a = o = null
          , l = null
          , u = s;
        do {
            var c = u.lane;
            if ((ti & c) === c)
                l !== null && (l = l.next = {
                    lane: 0,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null
                }),
                r = u.hasEagerState ? u.eagerState : e(r, u.action);
            else {
                var d = {
                    lane: c,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null
                };
                l === null ? (a = l = d,
                o = r) : l = l.next = d,
                xe.lanes |= c,
                ni |= c
            }
            u = u.next
        } while (u !== null && u !== s);
        l === null ? o = r : l.next = a,
        nn(r, t.memoizedState) || (ut = !0),
        t.memoizedState = r,
        t.baseState = o,
        t.baseQueue = l,
        n.lastRenderedState = r
    }
    if (e = n.interleaved,
    e !== null) {
        i = e;
        do
            s = i.lane,
            xe.lanes |= s,
            ni |= s,
            i = i.next;
        while (i !== e)
    } else
        i === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch]
}
function Fu(e) {
    var t = Dt()
      , n = t.queue;
    if (n === null)
        throw Error(j(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch
      , i = n.pending
      , s = t.memoizedState;
    if (i !== null) {
        n.pending = null;
        var o = i = i.next;
        do
            s = e(s, o.action),
            o = o.next;
        while (o !== i);
        nn(s, t.memoizedState) || (ut = !0),
        t.memoizedState = s,
        t.baseQueue === null && (t.baseState = s),
        n.lastRenderedState = s
    }
    return [s, r]
}
function Av() {}
function Rv(e, t) {
    var n = xe
      , r = Dt()
      , i = t()
      , s = !nn(r.memoizedState, i);
    if (s && (r.memoizedState = i,
    ut = !0),
    r = r.queue,
    Nf(jv.bind(null, n, r, e), [e]),
    r.getSnapshot !== t || s || Ie !== null && Ie.memoizedState.tag & 1) {
        if (n.flags |= 2048,
        ho(9, Mv.bind(null, n, r, i, t), void 0, null),
        Fe === null)
            throw Error(j(349));
        ti & 30 || Nv(n, t, i)
    }
    return i
}
function Nv(e, t, n) {
    e.flags |= 16384,
    e = {
        getSnapshot: t,
        value: n
    },
    t = xe.updateQueue,
    t === null ? (t = {
        lastEffect: null,
        stores: null
    },
    xe.updateQueue = t,
    t.stores = [e]) : (n = t.stores,
    n === null ? t.stores = [e] : n.push(e))
}
function Mv(e, t, n, r) {
    t.value = n,
    t.getSnapshot = r,
    Lv(t) && Dv(e)
}
function jv(e, t, n) {
    return n(function() {
        Lv(t) && Dv(e)
    })
}
function Lv(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
        var n = t();
        return !nn(e, n)
    } catch {
        return !0
    }
}
function Dv(e) {
    var t = Ln(e, 1);
    t !== null && Jt(t, e, 1, -1)
}
function Np(e) {
    var t = un();
    return typeof e == "function" && (e = e()),
    t.memoizedState = t.baseState = e,
    e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: fo,
        lastRenderedState: e
    },
    t.queue = e,
    e = e.dispatch = Hb.bind(null, xe, e),
    [t.memoizedState, e]
}
function ho(e, t, n, r) {
    return e = {
        tag: e,
        create: t,
        destroy: n,
        deps: r,
        next: null
    },
    t = xe.updateQueue,
    t === null ? (t = {
        lastEffect: null,
        stores: null
    },
    xe.updateQueue = t,
    t.lastEffect = e.next = e) : (n = t.lastEffect,
    n === null ? t.lastEffect = e.next = e : (r = n.next,
    n.next = e,
    e.next = r,
    t.lastEffect = e)),
    e
}
function Ov() {
    return Dt().memoizedState
}
function Na(e, t, n, r) {
    var i = un();
    xe.flags |= e,
    i.memoizedState = ho(1 | t, n, void 0, r === void 0 ? null : r)
}
function _l(e, t, n, r) {
    var i = Dt();
    r = r === void 0 ? null : r;
    var s = void 0;
    if (je !== null) {
        var o = je.memoizedState;
        if (s = o.destroy,
        r !== null && kf(r, o.deps)) {
            i.memoizedState = ho(t, n, s, r);
            return
        }
    }
    xe.flags |= e,
    i.memoizedState = ho(1 | t, n, s, r)
}
function Mp(e, t) {
    return Na(8390656, 8, e, t)
}
function Nf(e, t) {
    return _l(2048, 8, e, t)
}
function Iv(e, t) {
    return _l(4, 2, e, t)
}
function Fv(e, t) {
    return _l(4, 4, e, t)
}
function Vv(e, t) {
    if (typeof t == "function")
        return e = e(),
        t(e),
        function() {
            t(null)
        }
        ;
    if (t != null)
        return e = e(),
        t.current = e,
        function() {
            t.current = null
        }
}
function _v(e, t, n) {
    return n = n != null ? n.concat([e]) : null,
    _l(4, 4, Vv.bind(null, t, e), n)
}
function Mf() {}
function zv(e, t) {
    var n = Dt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && kf(t, r[1]) ? r[0] : (n.memoizedState = [e, t],
    e)
}
function Bv(e, t) {
    var n = Dt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && kf(t, r[1]) ? r[0] : (e = e(),
    n.memoizedState = [e, t],
    e)
}
function $v(e, t, n) {
    return ti & 21 ? (nn(n, t) || (n = Gy(),
    xe.lanes |= n,
    ni |= n,
    e.baseState = !0),
    t) : (e.baseState && (e.baseState = !1,
    ut = !0),
    e.memoizedState = n)
}
function Ub(e, t) {
    var n = se;
    se = n !== 0 && 4 > n ? n : 4,
    e(!0);
    var r = Ou.transition;
    Ou.transition = {};
    try {
        e(!1),
        t()
    } finally {
        se = n,
        Ou.transition = r
    }
}
function Uv() {
    return Dt().memoizedState
}
function Wb(e, t, n) {
    var r = mr(e);
    if (n = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null
    },
    Wv(e))
        Hv(t, n);
    else if (n = Tv(e, t, n, r),
    n !== null) {
        var i = rt();
        Jt(n, e, r, i),
        Kv(n, t, r)
    }
}
function Hb(e, t, n) {
    var r = mr(e)
      , i = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null
    };
    if (Wv(e))
        Hv(t, i);
    else {
        var s = e.alternate;
        if (e.lanes === 0 && (s === null || s.lanes === 0) && (s = t.lastRenderedReducer,
        s !== null))
            try {
                var o = t.lastRenderedState
                  , a = s(o, n);
                if (i.hasEagerState = !0,
                i.eagerState = a,
                nn(a, o)) {
                    var l = t.interleaved;
                    l === null ? (i.next = i,
                    bf(t)) : (i.next = l.next,
                    l.next = i),
                    t.interleaved = i;
                    return
                }
            } catch {} finally {}
        n = Tv(e, t, i, r),
        n !== null && (i = rt(),
        Jt(n, e, r, i),
        Kv(n, t, r))
    }
}
function Wv(e) {
    var t = e.alternate;
    return e === xe || t !== null && t === xe
}
function Hv(e, t) {
    Bs = ll = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next,
    n.next = t),
    e.pending = t
}
function Kv(e, t, n) {
    if (n & 4194240) {
        var r = t.lanes;
        r &= e.pendingLanes,
        n |= r,
        t.lanes = n,
        lf(e, n)
    }
}
var ul = {
    readContext: Lt,
    useCallback: We,
    useContext: We,
    useEffect: We,
    useImperativeHandle: We,
    useInsertionEffect: We,
    useLayoutEffect: We,
    useMemo: We,
    useReducer: We,
    useRef: We,
    useState: We,
    useDebugValue: We,
    useDeferredValue: We,
    useTransition: We,
    useMutableSource: We,
    useSyncExternalStore: We,
    useId: We,
    unstable_isNewReconciler: !1
}
  , Kb = {
    readContext: Lt,
    useCallback: function(e, t) {
        return un().memoizedState = [e, t === void 0 ? null : t],
        e
    },
    useContext: Lt,
    useEffect: Mp,
    useImperativeHandle: function(e, t, n) {
        return n = n != null ? n.concat([e]) : null,
        Na(4194308, 4, Vv.bind(null, t, e), n)
    },
    useLayoutEffect: function(e, t) {
        return Na(4194308, 4, e, t)
    },
    useInsertionEffect: function(e, t) {
        return Na(4, 2, e, t)
    },
    useMemo: function(e, t) {
        var n = un();
        return t = t === void 0 ? null : t,
        e = e(),
        n.memoizedState = [e, t],
        e
    },
    useReducer: function(e, t, n) {
        var r = un();
        return t = n !== void 0 ? n(t) : t,
        r.memoizedState = r.baseState = t,
        e = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: t
        },
        r.queue = e,
        e = e.dispatch = Wb.bind(null, xe, e),
        [r.memoizedState, e]
    },
    useRef: function(e) {
        var t = un();
        return e = {
            current: e
        },
        t.memoizedState = e
    },
    useState: Np,
    useDebugValue: Mf,
    useDeferredValue: function(e) {
        return un().memoizedState = e
    },
    useTransition: function() {
        var e = Np(!1)
          , t = e[0];
        return e = Ub.bind(null, e[1]),
        un().memoizedState = e,
        [t, e]
    },
    useMutableSource: function() {},
    useSyncExternalStore: function(e, t, n) {
        var r = xe
          , i = un();
        if (pe) {
            if (n === void 0)
                throw Error(j(407));
            n = n()
        } else {
            if (n = t(),
            Fe === null)
                throw Error(j(349));
            ti & 30 || Nv(r, t, n)
        }
        i.memoizedState = n;
        var s = {
            value: n,
            getSnapshot: t
        };
        return i.queue = s,
        Mp(jv.bind(null, r, s, e), [e]),
        r.flags |= 2048,
        ho(9, Mv.bind(null, r, s, n, t), void 0, null),
        n
    },
    useId: function() {
        var e = un()
          , t = Fe.identifierPrefix;
        if (pe) {
            var n = An
              , r = kn;
            n = (r & ~(1 << 32 - Zt(r) - 1)).toString(32) + n,
            t = ":" + t + "R" + n,
            n = co++,
            0 < n && (t += "H" + n.toString(32)),
            t += ":"
        } else
            n = $b++,
            t = ":" + t + "r" + n.toString(32) + ":";
        return e.memoizedState = t
    },
    unstable_isNewReconciler: !1
}
  , Gb = {
    readContext: Lt,
    useCallback: zv,
    useContext: Lt,
    useEffect: Nf,
    useImperativeHandle: _v,
    useInsertionEffect: Iv,
    useLayoutEffect: Fv,
    useMemo: Bv,
    useReducer: Iu,
    useRef: Ov,
    useState: function() {
        return Iu(fo)
    },
    useDebugValue: Mf,
    useDeferredValue: function(e) {
        var t = Dt();
        return $v(t, je.memoizedState, e)
    },
    useTransition: function() {
        var e = Iu(fo)[0]
          , t = Dt().memoizedState;
        return [e, t]
    },
    useMutableSource: Av,
    useSyncExternalStore: Rv,
    useId: Uv,
    unstable_isNewReconciler: !1
}
  , Qb = {
    readContext: Lt,
    useCallback: zv,
    useContext: Lt,
    useEffect: Nf,
    useImperativeHandle: _v,
    useInsertionEffect: Iv,
    useLayoutEffect: Fv,
    useMemo: Bv,
    useReducer: Fu,
    useRef: Ov,
    useState: function() {
        return Fu(fo)
    },
    useDebugValue: Mf,
    useDeferredValue: function(e) {
        var t = Dt();
        return je === null ? t.memoizedState = e : $v(t, je.memoizedState, e)
    },
    useTransition: function() {
        var e = Fu(fo)[0]
          , t = Dt().memoizedState;
        return [e, t]
    },
    useMutableSource: Av,
    useSyncExternalStore: Rv,
    useId: Uv,
    unstable_isNewReconciler: !1
};
function Kt(e, t) {
    if (e && e.defaultProps) {
        t = we({}, t),
        e = e.defaultProps;
        for (var n in e)
            t[n] === void 0 && (t[n] = e[n]);
        return t
    }
    return t
}
function Uc(e, t, n, r) {
    t = e.memoizedState,
    n = n(r, t),
    n = n == null ? t : we({}, t, n),
    e.memoizedState = n,
    e.lanes === 0 && (e.updateQueue.baseState = n)
}
var zl = {
    isMounted: function(e) {
        return (e = e._reactInternals) ? ai(e) === e : !1
    },
    enqueueSetState: function(e, t, n) {
        e = e._reactInternals;
        var r = rt()
          , i = mr(e)
          , s = Nn(r, i);
        s.payload = t,
        n != null && (s.callback = n),
        t = hr(e, s, i),
        t !== null && (Jt(t, e, i, r),
        Aa(t, e, i))
    },
    enqueueReplaceState: function(e, t, n) {
        e = e._reactInternals;
        var r = rt()
          , i = mr(e)
          , s = Nn(r, i);
        s.tag = 1,
        s.payload = t,
        n != null && (s.callback = n),
        t = hr(e, s, i),
        t !== null && (Jt(t, e, i, r),
        Aa(t, e, i))
    },
    enqueueForceUpdate: function(e, t) {
        e = e._reactInternals;
        var n = rt()
          , r = mr(e)
          , i = Nn(n, r);
        i.tag = 2,
        t != null && (i.callback = t),
        t = hr(e, i, r),
        t !== null && (Jt(t, e, r, n),
        Aa(t, e, r))
    }
};
function jp(e, t, n, r, i, s, o) {
    return e = e.stateNode,
    typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, s, o) : t.prototype && t.prototype.isPureReactComponent ? !io(n, r) || !io(i, s) : !0
}
function Gv(e, t, n) {
    var r = !1
      , i = xr
      , s = t.contextType;
    return typeof s == "object" && s !== null ? s = Lt(s) : (i = dt(t) ? Jr : Ye.current,
    r = t.contextTypes,
    s = (r = r != null) ? Yi(e, i) : xr),
    t = new t(n,s),
    e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null,
    t.updater = zl,
    e.stateNode = t,
    t._reactInternals = e,
    r && (e = e.stateNode,
    e.__reactInternalMemoizedUnmaskedChildContext = i,
    e.__reactInternalMemoizedMaskedChildContext = s),
    t
}
function Lp(e, t, n, r) {
    e = t.state,
    typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r),
    typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r),
    t.state !== e && zl.enqueueReplaceState(t, t.state, null)
}
function Wc(e, t, n, r) {
    var i = e.stateNode;
    i.props = n,
    i.state = e.memoizedState,
    i.refs = {},
    Ef(e);
    var s = t.contextType;
    typeof s == "object" && s !== null ? i.context = Lt(s) : (s = dt(t) ? Jr : Ye.current,
    i.context = Yi(e, s)),
    i.state = e.memoizedState,
    s = t.getDerivedStateFromProps,
    typeof s == "function" && (Uc(e, t, s, n),
    i.state = e.memoizedState),
    typeof t.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (t = i.state,
    typeof i.componentWillMount == "function" && i.componentWillMount(),
    typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(),
    t !== i.state && zl.enqueueReplaceState(i, i.state, null),
    ol(e, n, i, r),
    i.state = e.memoizedState),
    typeof i.componentDidMount == "function" && (e.flags |= 4194308)
}
function Ji(e, t) {
    try {
        var n = ""
          , r = t;
        do
            n += bS(r),
            r = r.return;
        while (r);
        var i = n
    } catch (s) {
        i = `
Error generating stack: ` + s.message + `
` + s.stack
    }
    return {
        value: e,
        source: t,
        stack: i,
        digest: null
    }
}
function Vu(e, t, n) {
    return {
        value: e,
        source: null,
        stack: n ?? null,
        digest: t ?? null
    }
}
function Hc(e, t) {
    try {
        console.error(t.value)
    } catch (n) {
        setTimeout(function() {
            throw n
        })
    }
}
var Yb = typeof WeakMap == "function" ? WeakMap : Map;
function Qv(e, t, n) {
    n = Nn(-1, n),
    n.tag = 3,
    n.payload = {
        element: null
    };
    var r = t.value;
    return n.callback = function() {
        dl || (dl = !0,
        td = r),
        Hc(e, t)
    }
    ,
    n
}
function Yv(e, t, n) {
    n = Nn(-1, n),
    n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
        var i = t.value;
        n.payload = function() {
            return r(i)
        }
        ,
        n.callback = function() {
            Hc(e, t)
        }
    }
    var s = e.stateNode;
    return s !== null && typeof s.componentDidCatch == "function" && (n.callback = function() {
        Hc(e, t),
        typeof r != "function" && (pr === null ? pr = new Set([this]) : pr.add(this));
        var o = t.stack;
        this.componentDidCatch(t.value, {
            componentStack: o !== null ? o : ""
        })
    }
    ),
    n
}
function Dp(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
        r = e.pingCache = new Yb;
        var i = new Set;
        r.set(t, i)
    } else
        i = r.get(t),
        i === void 0 && (i = new Set,
        r.set(t, i));
    i.has(n) || (i.add(n),
    e = uE.bind(null, e, t, n),
    t.then(e, e))
}
function Op(e) {
    do {
        var t;
        if ((t = e.tag === 13) && (t = e.memoizedState,
        t = t !== null ? t.dehydrated !== null : !0),
        t)
            return e;
        e = e.return
    } while (e !== null);
    return null
}
function Ip(e, t, n, r, i) {
    return e.mode & 1 ? (e.flags |= 65536,
    e.lanes = i,
    e) : (e === t ? e.flags |= 65536 : (e.flags |= 128,
    n.flags |= 131072,
    n.flags &= -52805,
    n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Nn(-1, 1),
    t.tag = 2,
    hr(n, t, 1))),
    n.lanes |= 1),
    e)
}
var Xb = Vn.ReactCurrentOwner
  , ut = !1;
function Je(e, t, n, r) {
    t.child = e === null ? Cv(t, null, n, r) : qi(t, e.child, n, r)
}
function Fp(e, t, n, r, i) {
    n = n.render;
    var s = t.ref;
    return Oi(t, i),
    r = Af(e, t, n, r, s, i),
    n = Rf(),
    e !== null && !ut ? (t.updateQueue = e.updateQueue,
    t.flags &= -2053,
    e.lanes &= ~i,
    Dn(e, t, i)) : (pe && n && gf(t),
    t.flags |= 1,
    Je(e, t, r, i),
    t.child)
}
function Vp(e, t, n, r, i) {
    if (e === null) {
        var s = n.type;
        return typeof s == "function" && !_f(s) && s.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15,
        t.type = s,
        Xv(e, t, s, r, i)) : (e = Da(n.type, null, r, t, t.mode, i),
        e.ref = t.ref,
        e.return = t,
        t.child = e)
    }
    if (s = e.child,
    !(e.lanes & i)) {
        var o = s.memoizedProps;
        if (n = n.compare,
        n = n !== null ? n : io,
        n(o, r) && e.ref === t.ref)
            return Dn(e, t, i)
    }
    return t.flags |= 1,
    e = gr(s, r),
    e.ref = t.ref,
    e.return = t,
    t.child = e
}
function Xv(e, t, n, r, i) {
    if (e !== null) {
        var s = e.memoizedProps;
        if (io(s, r) && e.ref === t.ref)
            if (ut = !1,
            t.pendingProps = r = s,
            (e.lanes & i) !== 0)
                e.flags & 131072 && (ut = !0);
            else
                return t.lanes = e.lanes,
                Dn(e, t, i)
    }
    return Kc(e, t, n, r, i)
}
function qv(e, t, n) {
    var r = t.pendingProps
      , i = r.children
      , s = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden")
        if (!(t.mode & 1))
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            },
            le(Ti, gt),
            gt |= n;
        else {
            if (!(n & 1073741824))
                return e = s !== null ? s.baseLanes | n : n,
                t.lanes = t.childLanes = 1073741824,
                t.memoizedState = {
                    baseLanes: e,
                    cachePool: null,
                    transitions: null
                },
                t.updateQueue = null,
                le(Ti, gt),
                gt |= e,
                null;
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            },
            r = s !== null ? s.baseLanes : n,
            le(Ti, gt),
            gt |= r
        }
    else
        s !== null ? (r = s.baseLanes | n,
        t.memoizedState = null) : r = n,
        le(Ti, gt),
        gt |= r;
    return Je(e, t, i, n),
    t.child
}
function Zv(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512,
    t.flags |= 2097152)
}
function Kc(e, t, n, r, i) {
    var s = dt(n) ? Jr : Ye.current;
    return s = Yi(t, s),
    Oi(t, i),
    n = Af(e, t, n, r, s, i),
    r = Rf(),
    e !== null && !ut ? (t.updateQueue = e.updateQueue,
    t.flags &= -2053,
    e.lanes &= ~i,
    Dn(e, t, i)) : (pe && r && gf(t),
    t.flags |= 1,
    Je(e, t, n, i),
    t.child)
}
function _p(e, t, n, r, i) {
    if (dt(n)) {
        var s = !0;
        tl(t)
    } else
        s = !1;
    if (Oi(t, i),
    t.stateNode === null)
        Ma(e, t),
        Gv(t, n, r),
        Wc(t, n, r, i),
        r = !0;
    else if (e === null) {
        var o = t.stateNode
          , a = t.memoizedProps;
        o.props = a;
        var l = o.context
          , u = n.contextType;
        typeof u == "object" && u !== null ? u = Lt(u) : (u = dt(n) ? Jr : Ye.current,
        u = Yi(t, u));
        var c = n.getDerivedStateFromProps
          , d = typeof c == "function" || typeof o.getSnapshotBeforeUpdate == "function";
        d || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (a !== r || l !== u) && Lp(t, o, r, u),
        qn = !1;
        var f = t.memoizedState;
        o.state = f,
        ol(t, r, o, i),
        l = t.memoizedState,
        a !== r || f !== l || ct.current || qn ? (typeof c == "function" && (Uc(t, n, c, r),
        l = t.memoizedState),
        (a = qn || jp(t, n, a, r, f, l, u)) ? (d || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(),
        typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()),
        typeof o.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308),
        t.memoizedProps = r,
        t.memoizedState = l),
        o.props = r,
        o.state = l,
        o.context = u,
        r = a) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308),
        r = !1)
    } else {
        o = t.stateNode,
        Pv(e, t),
        a = t.memoizedProps,
        u = t.type === t.elementType ? a : Kt(t.type, a),
        o.props = u,
        d = t.pendingProps,
        f = o.context,
        l = n.contextType,
        typeof l == "object" && l !== null ? l = Lt(l) : (l = dt(n) ? Jr : Ye.current,
        l = Yi(t, l));
        var h = n.getDerivedStateFromProps;
        (c = typeof h == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (a !== d || f !== l) && Lp(t, o, r, l),
        qn = !1,
        f = t.memoizedState,
        o.state = f,
        ol(t, r, o, i);
        var y = t.memoizedState;
        a !== d || f !== y || ct.current || qn ? (typeof h == "function" && (Uc(t, n, h, r),
        y = t.memoizedState),
        (u = qn || jp(t, n, u, r, f, y, l) || !1) ? (c || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(r, y, l),
        typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(r, y, l)),
        typeof o.componentDidUpdate == "function" && (t.flags |= 4),
        typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 4),
        typeof o.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024),
        t.memoizedProps = r,
        t.memoizedState = y),
        o.props = r,
        o.state = y,
        o.context = l,
        r = u) : (typeof o.componentDidUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 4),
        typeof o.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024),
        r = !1)
    }
    return Gc(e, t, n, r, s, i)
}
function Gc(e, t, n, r, i, s) {
    Zv(e, t);
    var o = (t.flags & 128) !== 0;
    if (!r && !o)
        return i && Cp(t, n, !1),
        Dn(e, t, s);
    r = t.stateNode,
    Xb.current = t;
    var a = o && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1,
    e !== null && o ? (t.child = qi(t, e.child, null, s),
    t.child = qi(t, null, a, s)) : Je(e, t, a, s),
    t.memoizedState = r.state,
    i && Cp(t, n, !0),
    t.child
}
function Jv(e) {
    var t = e.stateNode;
    t.pendingContext ? Ep(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Ep(e, t.context, !1),
    Cf(e, t.containerInfo)
}
function zp(e, t, n, r, i) {
    return Xi(),
    vf(i),
    t.flags |= 256,
    Je(e, t, n, r),
    t.child
}
var Qc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0
};
function Yc(e) {
    return {
        baseLanes: e,
        cachePool: null,
        transitions: null
    }
}
function e0(e, t, n) {
    var r = t.pendingProps, i = ge.current, s = !1, o = (t.flags & 128) !== 0, a;
    if ((a = o) || (a = e !== null && e.memoizedState === null ? !1 : (i & 2) !== 0),
    a ? (s = !0,
    t.flags &= -129) : (e === null || e.memoizedState !== null) && (i |= 1),
    le(ge, i & 1),
    e === null)
        return Bc(t),
        e = t.memoizedState,
        e !== null && (e = e.dehydrated,
        e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1,
        null) : (o = r.children,
        e = r.fallback,
        s ? (r = t.mode,
        s = t.child,
        o = {
            mode: "hidden",
            children: o
        },
        !(r & 1) && s !== null ? (s.childLanes = 0,
        s.pendingProps = o) : s = Ul(o, r, 0, null),
        e = Xr(e, r, n, null),
        s.return = t,
        e.return = t,
        s.sibling = e,
        t.child = s,
        t.child.memoizedState = Yc(n),
        t.memoizedState = Qc,
        e) : jf(t, o));
    if (i = e.memoizedState,
    i !== null && (a = i.dehydrated,
    a !== null))
        return qb(e, t, o, r, a, i, n);
    if (s) {
        s = r.fallback,
        o = t.mode,
        i = e.child,
        a = i.sibling;
        var l = {
            mode: "hidden",
            children: r.children
        };
        return !(o & 1) && t.child !== i ? (r = t.child,
        r.childLanes = 0,
        r.pendingProps = l,
        t.deletions = null) : (r = gr(i, l),
        r.subtreeFlags = i.subtreeFlags & 14680064),
        a !== null ? s = gr(a, s) : (s = Xr(s, o, n, null),
        s.flags |= 2),
        s.return = t,
        r.return = t,
        r.sibling = s,
        t.child = r,
        r = s,
        s = t.child,
        o = e.child.memoizedState,
        o = o === null ? Yc(n) : {
            baseLanes: o.baseLanes | n,
            cachePool: null,
            transitions: o.transitions
        },
        s.memoizedState = o,
        s.childLanes = e.childLanes & ~n,
        t.memoizedState = Qc,
        r
    }
    return s = e.child,
    e = s.sibling,
    r = gr(s, {
        mode: "visible",
        children: r.children
    }),
    !(t.mode & 1) && (r.lanes = n),
    r.return = t,
    r.sibling = null,
    e !== null && (n = t.deletions,
    n === null ? (t.deletions = [e],
    t.flags |= 16) : n.push(e)),
    t.child = r,
    t.memoizedState = null,
    r
}
function jf(e, t) {
    return t = Ul({
        mode: "visible",
        children: t
    }, e.mode, 0, null),
    t.return = e,
    e.child = t
}
function da(e, t, n, r) {
    return r !== null && vf(r),
    qi(t, e.child, null, n),
    e = jf(t, t.pendingProps.children),
    e.flags |= 2,
    t.memoizedState = null,
    e
}
function qb(e, t, n, r, i, s, o) {
    if (n)
        return t.flags & 256 ? (t.flags &= -257,
        r = Vu(Error(j(422))),
        da(e, t, o, r)) : t.memoizedState !== null ? (t.child = e.child,
        t.flags |= 128,
        null) : (s = r.fallback,
        i = t.mode,
        r = Ul({
            mode: "visible",
            children: r.children
        }, i, 0, null),
        s = Xr(s, i, o, null),
        s.flags |= 2,
        r.return = t,
        s.return = t,
        r.sibling = s,
        t.child = r,
        t.mode & 1 && qi(t, e.child, null, o),
        t.child.memoizedState = Yc(o),
        t.memoizedState = Qc,
        s);
    if (!(t.mode & 1))
        return da(e, t, o, null);
    if (i.data === "$!") {
        if (r = i.nextSibling && i.nextSibling.dataset,
        r)
            var a = r.dgst;
        return r = a,
        s = Error(j(419)),
        r = Vu(s, r, void 0),
        da(e, t, o, r)
    }
    if (a = (o & e.childLanes) !== 0,
    ut || a) {
        if (r = Fe,
        r !== null) {
            switch (o & -o) {
            case 4:
                i = 2;
                break;
            case 16:
                i = 8;
                break;
            case 64:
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
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
            case 67108864:
                i = 32;
                break;
            case 536870912:
                i = 268435456;
                break;
            default:
                i = 0
            }
            i = i & (r.suspendedLanes | o) ? 0 : i,
            i !== 0 && i !== s.retryLane && (s.retryLane = i,
            Ln(e, i),
            Jt(r, e, i, -1))
        }
        return Vf(),
        r = Vu(Error(j(421))),
        da(e, t, o, r)
    }
    return i.data === "$?" ? (t.flags |= 128,
    t.child = e.child,
    t = cE.bind(null, e),
    i._reactRetry = t,
    null) : (e = s.treeContext,
    vt = fr(i.nextSibling),
    xt = t,
    pe = !0,
    qt = null,
    e !== null && (Tt[Pt++] = kn,
    Tt[Pt++] = An,
    Tt[Pt++] = ei,
    kn = e.id,
    An = e.overflow,
    ei = t),
    t = jf(t, r.children),
    t.flags |= 4096,
    t)
}
function Bp(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t),
    $c(e.return, t, n)
}
function _u(e, t, n, r, i) {
    var s = e.memoizedState;
    s === null ? e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: i
    } : (s.isBackwards = t,
    s.rendering = null,
    s.renderingStartTime = 0,
    s.last = r,
    s.tail = n,
    s.tailMode = i)
}
function t0(e, t, n) {
    var r = t.pendingProps
      , i = r.revealOrder
      , s = r.tail;
    if (Je(e, t, r.children, n),
    r = ge.current,
    r & 2)
        r = r & 1 | 2,
        t.flags |= 128;
    else {
        if (e !== null && e.flags & 128)
            e: for (e = t.child; e !== null; ) {
                if (e.tag === 13)
                    e.memoizedState !== null && Bp(e, n, t);
                else if (e.tag === 19)
                    Bp(e, n, t);
                else if (e.child !== null) {
                    e.child.return = e,
                    e = e.child;
                    continue
                }
                if (e === t)
                    break e;
                for (; e.sibling === null; ) {
                    if (e.return === null || e.return === t)
                        break e;
                    e = e.return
                }
                e.sibling.return = e.return,
                e = e.sibling
            }
        r &= 1
    }
    if (le(ge, r),
    !(t.mode & 1))
        t.memoizedState = null;
    else
        switch (i) {
        case "forwards":
            for (n = t.child,
            i = null; n !== null; )
                e = n.alternate,
                e !== null && al(e) === null && (i = n),
                n = n.sibling;
            n = i,
            n === null ? (i = t.child,
            t.child = null) : (i = n.sibling,
            n.sibling = null),
            _u(t, !1, i, n, s);
            break;
        case "backwards":
            for (n = null,
            i = t.child,
            t.child = null; i !== null; ) {
                if (e = i.alternate,
                e !== null && al(e) === null) {
                    t.child = i;
                    break
                }
                e = i.sibling,
                i.sibling = n,
                n = i,
                i = e
            }
            _u(t, !0, n, null, s);
            break;
        case "together":
            _u(t, !1, null, null, void 0);
            break;
        default:
            t.memoizedState = null
        }
    return t.child
}
function Ma(e, t) {
    !(t.mode & 1) && e !== null && (e.alternate = null,
    t.alternate = null,
    t.flags |= 2)
}
function Dn(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies),
    ni |= t.lanes,
    !(n & t.childLanes))
        return null;
    if (e !== null && t.child !== e.child)
        throw Error(j(153));
    if (t.child !== null) {
        for (e = t.child,
        n = gr(e, e.pendingProps),
        t.child = n,
        n.return = t; e.sibling !== null; )
            e = e.sibling,
            n = n.sibling = gr(e, e.pendingProps),
            n.return = t;
        n.sibling = null
    }
    return t.child
}
function Zb(e, t, n) {
    switch (t.tag) {
    case 3:
        Jv(t),
        Xi();
        break;
    case 5:
        kv(t);
        break;
    case 1:
        dt(t.type) && tl(t);
        break;
    case 4:
        Cf(t, t.stateNode.containerInfo);
        break;
    case 10:
        var r = t.type._context
          , i = t.memoizedProps.value;
        le(il, r._currentValue),
        r._currentValue = i;
        break;
    case 13:
        if (r = t.memoizedState,
        r !== null)
            return r.dehydrated !== null ? (le(ge, ge.current & 1),
            t.flags |= 128,
            null) : n & t.child.childLanes ? e0(e, t, n) : (le(ge, ge.current & 1),
            e = Dn(e, t, n),
            e !== null ? e.sibling : null);
        le(ge, ge.current & 1);
        break;
    case 19:
        if (r = (n & t.childLanes) !== 0,
        e.flags & 128) {
            if (r)
                return t0(e, t, n);
            t.flags |= 128
        }
        if (i = t.memoizedState,
        i !== null && (i.rendering = null,
        i.tail = null,
        i.lastEffect = null),
        le(ge, ge.current),
        r)
            break;
        return null;
    case 22:
    case 23:
        return t.lanes = 0,
        qv(e, t, n)
    }
    return Dn(e, t, n)
}
var n0, Xc, r0, i0;
n0 = function(e, t) {
    for (var n = t.child; n !== null; ) {
        if (n.tag === 5 || n.tag === 6)
            e.appendChild(n.stateNode);
        else if (n.tag !== 4 && n.child !== null) {
            n.child.return = n,
            n = n.child;
            continue
        }
        if (n === t)
            break;
        for (; n.sibling === null; ) {
            if (n.return === null || n.return === t)
                return;
            n = n.return
        }
        n.sibling.return = n.return,
        n = n.sibling
    }
}
;
Xc = function() {}
;
r0 = function(e, t, n, r) {
    var i = e.memoizedProps;
    if (i !== r) {
        e = t.stateNode,
        zr(gn.current);
        var s = null;
        switch (n) {
        case "input":
            i = vc(e, i),
            r = vc(e, r),
            s = [];
            break;
        case "select":
            i = we({}, i, {
                value: void 0
            }),
            r = we({}, r, {
                value: void 0
            }),
            s = [];
            break;
        case "textarea":
            i = Sc(e, i),
            r = Sc(e, r),
            s = [];
            break;
        default:
            typeof i.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Ja)
        }
        Ec(n, r);
        var o;
        n = null;
        for (u in i)
            if (!r.hasOwnProperty(u) && i.hasOwnProperty(u) && i[u] != null)
                if (u === "style") {
                    var a = i[u];
                    for (o in a)
                        a.hasOwnProperty(o) && (n || (n = {}),
                        n[o] = "")
                } else
                    u !== "dangerouslySetInnerHTML" && u !== "children" && u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (qs.hasOwnProperty(u) ? s || (s = []) : (s = s || []).push(u, null));
        for (u in r) {
            var l = r[u];
            if (a = i != null ? i[u] : void 0,
            r.hasOwnProperty(u) && l !== a && (l != null || a != null))
                if (u === "style")
                    if (a) {
                        for (o in a)
                            !a.hasOwnProperty(o) || l && l.hasOwnProperty(o) || (n || (n = {}),
                            n[o] = "");
                        for (o in l)
                            l.hasOwnProperty(o) && a[o] !== l[o] && (n || (n = {}),
                            n[o] = l[o])
                    } else
                        n || (s || (s = []),
                        s.push(u, n)),
                        n = l;
                else
                    u === "dangerouslySetInnerHTML" ? (l = l ? l.__html : void 0,
                    a = a ? a.__html : void 0,
                    l != null && a !== l && (s = s || []).push(u, l)) : u === "children" ? typeof l != "string" && typeof l != "number" || (s = s || []).push(u, "" + l) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && (qs.hasOwnProperty(u) ? (l != null && u === "onScroll" && fe("scroll", e),
                    s || a === l || (s = [])) : (s = s || []).push(u, l))
        }
        n && (s = s || []).push("style", n);
        var u = s;
        (t.updateQueue = u) && (t.flags |= 4)
    }
}
;
i0 = function(e, t, n, r) {
    n !== r && (t.flags |= 4)
}
;
function Ts(e, t) {
    if (!pe)
        switch (e.tailMode) {
        case "hidden":
            t = e.tail;
            for (var n = null; t !== null; )
                t.alternate !== null && (n = t),
                t = t.sibling;
            n === null ? e.tail = null : n.sibling = null;
            break;
        case "collapsed":
            n = e.tail;
            for (var r = null; n !== null; )
                n.alternate !== null && (r = n),
                n = n.sibling;
            r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null
        }
}
function He(e) {
    var t = e.alternate !== null && e.alternate.child === e.child
      , n = 0
      , r = 0;
    if (t)
        for (var i = e.child; i !== null; )
            n |= i.lanes | i.childLanes,
            r |= i.subtreeFlags & 14680064,
            r |= i.flags & 14680064,
            i.return = e,
            i = i.sibling;
    else
        for (i = e.child; i !== null; )
            n |= i.lanes | i.childLanes,
            r |= i.subtreeFlags,
            r |= i.flags,
            i.return = e,
            i = i.sibling;
    return e.subtreeFlags |= r,
    e.childLanes = n,
    t
}
function Jb(e, t, n) {
    var r = t.pendingProps;
    switch (yf(t),
    t.tag) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
        return He(t),
        null;
    case 1:
        return dt(t.type) && el(),
        He(t),
        null;
    case 3:
        return r = t.stateNode,
        Zi(),
        he(ct),
        he(Ye),
        Pf(),
        r.pendingContext && (r.context = r.pendingContext,
        r.pendingContext = null),
        (e === null || e.child === null) && (ua(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024,
        qt !== null && (id(qt),
        qt = null))),
        Xc(e, t),
        He(t),
        null;
    case 5:
        Tf(t);
        var i = zr(uo.current);
        if (n = t.type,
        e !== null && t.stateNode != null)
            r0(e, t, n, r, i),
            e.ref !== t.ref && (t.flags |= 512,
            t.flags |= 2097152);
        else {
            if (!r) {
                if (t.stateNode === null)
                    throw Error(j(166));
                return He(t),
                null
            }
            if (e = zr(gn.current),
            ua(t)) {
                r = t.stateNode,
                n = t.type;
                var s = t.memoizedProps;
                switch (r[pn] = t,
                r[ao] = s,
                e = (t.mode & 1) !== 0,
                n) {
                case "dialog":
                    fe("cancel", r),
                    fe("close", r);
                    break;
                case "iframe":
                case "object":
                case "embed":
                    fe("load", r);
                    break;
                case "video":
                case "audio":
                    for (i = 0; i < Ls.length; i++)
                        fe(Ls[i], r);
                    break;
                case "source":
                    fe("error", r);
                    break;
                case "img":
                case "image":
                case "link":
                    fe("error", r),
                    fe("load", r);
                    break;
                case "details":
                    fe("toggle", r);
                    break;
                case "input":
                    Xh(r, s),
                    fe("invalid", r);
                    break;
                case "select":
                    r._wrapperState = {
                        wasMultiple: !!s.multiple
                    },
                    fe("invalid", r);
                    break;
                case "textarea":
                    Zh(r, s),
                    fe("invalid", r)
                }
                Ec(n, s),
                i = null;
                for (var o in s)
                    if (s.hasOwnProperty(o)) {
                        var a = s[o];
                        o === "children" ? typeof a == "string" ? r.textContent !== a && (s.suppressHydrationWarning !== !0 && la(r.textContent, a, e),
                        i = ["children", a]) : typeof a == "number" && r.textContent !== "" + a && (s.suppressHydrationWarning !== !0 && la(r.textContent, a, e),
                        i = ["children", "" + a]) : qs.hasOwnProperty(o) && a != null && o === "onScroll" && fe("scroll", r)
                    }
                switch (n) {
                case "input":
                    ea(r),
                    qh(r, s, !0);
                    break;
                case "textarea":
                    ea(r),
                    Jh(r);
                    break;
                case "select":
                case "option":
                    break;
                default:
                    typeof s.onClick == "function" && (r.onclick = Ja)
                }
                r = i,
                t.updateQueue = r,
                r !== null && (t.flags |= 4)
            } else {
                o = i.nodeType === 9 ? i : i.ownerDocument,
                e === "http://www.w3.org/1999/xhtml" && (e = jy(n)),
                e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = o.createElement("div"),
                e.innerHTML = "<script><\/script>",
                e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = o.createElement(n, {
                    is: r.is
                }) : (e = o.createElement(n),
                n === "select" && (o = e,
                r.multiple ? o.multiple = !0 : r.size && (o.size = r.size))) : e = o.createElementNS(e, n),
                e[pn] = t,
                e[ao] = r,
                n0(e, t, !1, !1),
                t.stateNode = e;
                e: {
                    switch (o = Cc(n, r),
                    n) {
                    case "dialog":
                        fe("cancel", e),
                        fe("close", e),
                        i = r;
                        break;
                    case "iframe":
                    case "object":
                    case "embed":
                        fe("load", e),
                        i = r;
                        break;
                    case "video":
                    case "audio":
                        for (i = 0; i < Ls.length; i++)
                            fe(Ls[i], e);
                        i = r;
                        break;
                    case "source":
                        fe("error", e),
                        i = r;
                        break;
                    case "img":
                    case "image":
                    case "link":
                        fe("error", e),
                        fe("load", e),
                        i = r;
                        break;
                    case "details":
                        fe("toggle", e),
                        i = r;
                        break;
                    case "input":
                        Xh(e, r),
                        i = vc(e, r),
                        fe("invalid", e);
                        break;
                    case "option":
                        i = r;
                        break;
                    case "select":
                        e._wrapperState = {
                            wasMultiple: !!r.multiple
                        },
                        i = we({}, r, {
                            value: void 0
                        }),
                        fe("invalid", e);
                        break;
                    case "textarea":
                        Zh(e, r),
                        i = Sc(e, r),
                        fe("invalid", e);
                        break;
                    default:
                        i = r
                    }
                    Ec(n, i),
                    a = i;
                    for (s in a)
                        if (a.hasOwnProperty(s)) {
                            var l = a[s];
                            s === "style" ? Oy(e, l) : s === "dangerouslySetInnerHTML" ? (l = l ? l.__html : void 0,
                            l != null && Ly(e, l)) : s === "children" ? typeof l == "string" ? (n !== "textarea" || l !== "") && Zs(e, l) : typeof l == "number" && Zs(e, "" + l) : s !== "suppressContentEditableWarning" && s !== "suppressHydrationWarning" && s !== "autoFocus" && (qs.hasOwnProperty(s) ? l != null && s === "onScroll" && fe("scroll", e) : l != null && tf(e, s, l, o))
                        }
                    switch (n) {
                    case "input":
                        ea(e),
                        qh(e, r, !1);
                        break;
                    case "textarea":
                        ea(e),
                        Jh(e);
                        break;
                    case "option":
                        r.value != null && e.setAttribute("value", "" + vr(r.value));
                        break;
                    case "select":
                        e.multiple = !!r.multiple,
                        s = r.value,
                        s != null ? Mi(e, !!r.multiple, s, !1) : r.defaultValue != null && Mi(e, !!r.multiple, r.defaultValue, !0);
                        break;
                    default:
                        typeof i.onClick == "function" && (e.onclick = Ja)
                    }
                    switch (n) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                        r = !!r.autoFocus;
                        break e;
                    case "img":
                        r = !0;
                        break e;
                    default:
                        r = !1
                    }
                }
                r && (t.flags |= 4)
            }
            t.ref !== null && (t.flags |= 512,
            t.flags |= 2097152)
        }
        return He(t),
        null;
    case 6:
        if (e && t.stateNode != null)
            i0(e, t, e.memoizedProps, r);
        else {
            if (typeof r != "string" && t.stateNode === null)
                throw Error(j(166));
            if (n = zr(uo.current),
            zr(gn.current),
            ua(t)) {
                if (r = t.stateNode,
                n = t.memoizedProps,
                r[pn] = t,
                (s = r.nodeValue !== n) && (e = xt,
                e !== null))
                    switch (e.tag) {
                    case 3:
                        la(r.nodeValue, n, (e.mode & 1) !== 0);
                        break;
                    case 5:
                        e.memoizedProps.suppressHydrationWarning !== !0 && la(r.nodeValue, n, (e.mode & 1) !== 0)
                    }
                s && (t.flags |= 4)
            } else
                r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r),
                r[pn] = t,
                t.stateNode = r
        }
        return He(t),
        null;
    case 13:
        if (he(ge),
        r = t.memoizedState,
        e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            if (pe && vt !== null && t.mode & 1 && !(t.flags & 128))
                bv(),
                Xi(),
                t.flags |= 98560,
                s = !1;
            else if (s = ua(t),
            r !== null && r.dehydrated !== null) {
                if (e === null) {
                    if (!s)
                        throw Error(j(318));
                    if (s = t.memoizedState,
                    s = s !== null ? s.dehydrated : null,
                    !s)
                        throw Error(j(317));
                    s[pn] = t
                } else
                    Xi(),
                    !(t.flags & 128) && (t.memoizedState = null),
                    t.flags |= 4;
                He(t),
                s = !1
            } else
                qt !== null && (id(qt),
                qt = null),
                s = !0;
            if (!s)
                return t.flags & 65536 ? t : null
        }
        return t.flags & 128 ? (t.lanes = n,
        t) : (r = r !== null,
        r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192,
        t.mode & 1 && (e === null || ge.current & 1 ? De === 0 && (De = 3) : Vf())),
        t.updateQueue !== null && (t.flags |= 4),
        He(t),
        null);
    case 4:
        return Zi(),
        Xc(e, t),
        e === null && so(t.stateNode.containerInfo),
        He(t),
        null;
    case 10:
        return Sf(t.type._context),
        He(t),
        null;
    case 17:
        return dt(t.type) && el(),
        He(t),
        null;
    case 19:
        if (he(ge),
        s = t.memoizedState,
        s === null)
            return He(t),
            null;
        if (r = (t.flags & 128) !== 0,
        o = s.rendering,
        o === null)
            if (r)
                Ts(s, !1);
            else {
                if (De !== 0 || e !== null && e.flags & 128)
                    for (e = t.child; e !== null; ) {
                        if (o = al(e),
                        o !== null) {
                            for (t.flags |= 128,
                            Ts(s, !1),
                            r = o.updateQueue,
                            r !== null && (t.updateQueue = r,
                            t.flags |= 4),
                            t.subtreeFlags = 0,
                            r = n,
                            n = t.child; n !== null; )
                                s = n,
                                e = r,
                                s.flags &= 14680066,
                                o = s.alternate,
                                o === null ? (s.childLanes = 0,
                                s.lanes = e,
                                s.child = null,
                                s.subtreeFlags = 0,
                                s.memoizedProps = null,
                                s.memoizedState = null,
                                s.updateQueue = null,
                                s.dependencies = null,
                                s.stateNode = null) : (s.childLanes = o.childLanes,
                                s.lanes = o.lanes,
                                s.child = o.child,
                                s.subtreeFlags = 0,
                                s.deletions = null,
                                s.memoizedProps = o.memoizedProps,
                                s.memoizedState = o.memoizedState,
                                s.updateQueue = o.updateQueue,
                                s.type = o.type,
                                e = o.dependencies,
                                s.dependencies = e === null ? null : {
                                    lanes: e.lanes,
                                    firstContext: e.firstContext
                                }),
                                n = n.sibling;
                            return le(ge, ge.current & 1 | 2),
                            t.child
                        }
                        e = e.sibling
                    }
                s.tail !== null && Te() > es && (t.flags |= 128,
                r = !0,
                Ts(s, !1),
                t.lanes = 4194304)
            }
        else {
            if (!r)
                if (e = al(o),
                e !== null) {
                    if (t.flags |= 128,
                    r = !0,
                    n = e.updateQueue,
                    n !== null && (t.updateQueue = n,
                    t.flags |= 4),
                    Ts(s, !0),
                    s.tail === null && s.tailMode === "hidden" && !o.alternate && !pe)
                        return He(t),
                        null
                } else
                    2 * Te() - s.renderingStartTime > es && n !== 1073741824 && (t.flags |= 128,
                    r = !0,
                    Ts(s, !1),
                    t.lanes = 4194304);
            s.isBackwards ? (o.sibling = t.child,
            t.child = o) : (n = s.last,
            n !== null ? n.sibling = o : t.child = o,
            s.last = o)
        }
        return s.tail !== null ? (t = s.tail,
        s.rendering = t,
        s.tail = t.sibling,
        s.renderingStartTime = Te(),
        t.sibling = null,
        n = ge.current,
        le(ge, r ? n & 1 | 2 : n & 1),
        t) : (He(t),
        null);
    case 22:
    case 23:
        return Ff(),
        r = t.memoizedState !== null,
        e !== null && e.memoizedState !== null !== r && (t.flags |= 8192),
        r && t.mode & 1 ? gt & 1073741824 && (He(t),
        t.subtreeFlags & 6 && (t.flags |= 8192)) : He(t),
        null;
    case 24:
        return null;
    case 25:
        return null
    }
    throw Error(j(156, t.tag))
}
function eE(e, t) {
    switch (yf(t),
    t.tag) {
    case 1:
        return dt(t.type) && el(),
        e = t.flags,
        e & 65536 ? (t.flags = e & -65537 | 128,
        t) : null;
    case 3:
        return Zi(),
        he(ct),
        he(Ye),
        Pf(),
        e = t.flags,
        e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128,
        t) : null;
    case 5:
        return Tf(t),
        null;
    case 13:
        if (he(ge),
        e = t.memoizedState,
        e !== null && e.dehydrated !== null) {
            if (t.alternate === null)
                throw Error(j(340));
            Xi()
        }
        return e = t.flags,
        e & 65536 ? (t.flags = e & -65537 | 128,
        t) : null;
    case 19:
        return he(ge),
        null;
    case 4:
        return Zi(),
        null;
    case 10:
        return Sf(t.type._context),
        null;
    case 22:
    case 23:
        return Ff(),
        null;
    case 24:
        return null;
    default:
        return null
    }
}
var fa = !1
  , Ge = !1
  , tE = typeof WeakSet == "function" ? WeakSet : Set
  , V = null;
function Ci(e, t) {
    var n = e.ref;
    if (n !== null)
        if (typeof n == "function")
            try {
                n(null)
            } catch (r) {
                Ce(e, t, r)
            }
        else
            n.current = null
}
function qc(e, t, n) {
    try {
        n()
    } catch (r) {
        Ce(e, t, r)
    }
}
var $p = !1;
function nE(e, t) {
    if (Dc = Xa,
    e = uv(),
    mf(e)) {
        if ("selectionStart"in e)
            var n = {
                start: e.selectionStart,
                end: e.selectionEnd
            };
        else
            e: {
                n = (n = e.ownerDocument) && n.defaultView || window;
                var r = n.getSelection && n.getSelection();
                if (r && r.rangeCount !== 0) {
                    n = r.anchorNode;
                    var i = r.anchorOffset
                      , s = r.focusNode;
                    r = r.focusOffset;
                    try {
                        n.nodeType,
                        s.nodeType
                    } catch {
                        n = null;
                        break e
                    }
                    var o = 0
                      , a = -1
                      , l = -1
                      , u = 0
                      , c = 0
                      , d = e
                      , f = null;
                    t: for (; ; ) {
                        for (var h; d !== n || i !== 0 && d.nodeType !== 3 || (a = o + i),
                        d !== s || r !== 0 && d.nodeType !== 3 || (l = o + r),
                        d.nodeType === 3 && (o += d.nodeValue.length),
                        (h = d.firstChild) !== null; )
                            f = d,
                            d = h;
                        for (; ; ) {
                            if (d === e)
                                break t;
                            if (f === n && ++u === i && (a = o),
                            f === s && ++c === r && (l = o),
                            (h = d.nextSibling) !== null)
                                break;
                            d = f,
                            f = d.parentNode
                        }
                        d = h
                    }
                    n = a === -1 || l === -1 ? null : {
                        start: a,
                        end: l
                    }
                } else
                    n = null
            }
        n = n || {
            start: 0,
            end: 0
        }
    } else
        n = null;
    for (Oc = {
        focusedElem: e,
        selectionRange: n
    },
    Xa = !1,
    V = t; V !== null; )
        if (t = V,
        e = t.child,
        (t.subtreeFlags & 1028) !== 0 && e !== null)
            e.return = t,
            V = e;
        else
            for (; V !== null; ) {
                t = V;
                try {
                    var y = t.alternate;
                    if (t.flags & 1024)
                        switch (t.tag) {
                        case 0:
                        case 11:
                        case 15:
                            break;
                        case 1:
                            if (y !== null) {
                                var g = y.memoizedProps
                                  , x = y.memoizedState
                                  , p = t.stateNode
                                  , m = p.getSnapshotBeforeUpdate(t.elementType === t.type ? g : Kt(t.type, g), x);
                                p.__reactInternalSnapshotBeforeUpdate = m
                            }
                            break;
                        case 3:
                            var v = t.stateNode.containerInfo;
                            v.nodeType === 1 ? v.textContent = "" : v.nodeType === 9 && v.documentElement && v.removeChild(v.documentElement);
                            break;
                        case 5:
                        case 6:
                        case 4:
                        case 17:
                            break;
                        default:
                            throw Error(j(163))
                        }
                } catch (b) {
                    Ce(t, t.return, b)
                }
                if (e = t.sibling,
                e !== null) {
                    e.return = t.return,
                    V = e;
                    break
                }
                V = t.return
            }
    return y = $p,
    $p = !1,
    y
}
function $s(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null,
    r !== null) {
        var i = r = r.next;
        do {
            if ((i.tag & e) === e) {
                var s = i.destroy;
                i.destroy = void 0,
                s !== void 0 && qc(t, n, s)
            }
            i = i.next
        } while (i !== r)
    }
}
function Bl(e, t) {
    if (t = t.updateQueue,
    t = t !== null ? t.lastEffect : null,
    t !== null) {
        var n = t = t.next;
        do {
            if ((n.tag & e) === e) {
                var r = n.create;
                n.destroy = r()
            }
            n = n.next
        } while (n !== t)
    }
}
function Zc(e) {
    var t = e.ref;
    if (t !== null) {
        var n = e.stateNode;
        switch (e.tag) {
        case 5:
            e = n;
            break;
        default:
            e = n
        }
        typeof t == "function" ? t(e) : t.current = e
    }
}
function s0(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null,
    s0(t)),
    e.child = null,
    e.deletions = null,
    e.sibling = null,
    e.tag === 5 && (t = e.stateNode,
    t !== null && (delete t[pn],
    delete t[ao],
    delete t[Vc],
    delete t[Vb],
    delete t[_b])),
    e.stateNode = null,
    e.return = null,
    e.dependencies = null,
    e.memoizedProps = null,
    e.memoizedState = null,
    e.pendingProps = null,
    e.stateNode = null,
    e.updateQueue = null
}
function o0(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4
}
function Up(e) {
    e: for (; ; ) {
        for (; e.sibling === null; ) {
            if (e.return === null || o0(e.return))
                return null;
            e = e.return
        }
        for (e.sibling.return = e.return,
        e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
            if (e.flags & 2 || e.child === null || e.tag === 4)
                continue e;
            e.child.return = e,
            e = e.child
        }
        if (!(e.flags & 2))
            return e.stateNode
    }
}
function Jc(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
        e = e.stateNode,
        t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode,
        t.insertBefore(e, n)) : (t = n,
        t.appendChild(e)),
        n = n._reactRootContainer,
        n != null || t.onclick !== null || (t.onclick = Ja));
    else if (r !== 4 && (e = e.child,
    e !== null))
        for (Jc(e, t, n),
        e = e.sibling; e !== null; )
            Jc(e, t, n),
            e = e.sibling
}
function ed(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
        e = e.stateNode,
        t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child,
    e !== null))
        for (ed(e, t, n),
        e = e.sibling; e !== null; )
            ed(e, t, n),
            e = e.sibling
}
var _e = null
  , Xt = !1;
function Wn(e, t, n) {
    for (n = n.child; n !== null; )
        a0(e, t, n),
        n = n.sibling
}
function a0(e, t, n) {
    if (mn && typeof mn.onCommitFiberUnmount == "function")
        try {
            mn.onCommitFiberUnmount(Ll, n)
        } catch {}
    switch (n.tag) {
    case 5:
        Ge || Ci(n, t);
    case 6:
        var r = _e
          , i = Xt;
        _e = null,
        Wn(e, t, n),
        _e = r,
        Xt = i,
        _e !== null && (Xt ? (e = _e,
        n = n.stateNode,
        e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : _e.removeChild(n.stateNode));
        break;
    case 18:
        _e !== null && (Xt ? (e = _e,
        n = n.stateNode,
        e.nodeType === 8 ? ju(e.parentNode, n) : e.nodeType === 1 && ju(e, n),
        no(e)) : ju(_e, n.stateNode));
        break;
    case 4:
        r = _e,
        i = Xt,
        _e = n.stateNode.containerInfo,
        Xt = !0,
        Wn(e, t, n),
        _e = r,
        Xt = i;
        break;
    case 0:
    case 11:
    case 14:
    case 15:
        if (!Ge && (r = n.updateQueue,
        r !== null && (r = r.lastEffect,
        r !== null))) {
            i = r = r.next;
            do {
                var s = i
                  , o = s.destroy;
                s = s.tag,
                o !== void 0 && (s & 2 || s & 4) && qc(n, t, o),
                i = i.next
            } while (i !== r)
        }
        Wn(e, t, n);
        break;
    case 1:
        if (!Ge && (Ci(n, t),
        r = n.stateNode,
        typeof r.componentWillUnmount == "function"))
            try {
                r.props = n.memoizedProps,
                r.state = n.memoizedState,
                r.componentWillUnmount()
            } catch (a) {
                Ce(n, t, a)
            }
        Wn(e, t, n);
        break;
    case 21:
        Wn(e, t, n);
        break;
    case 22:
        n.mode & 1 ? (Ge = (r = Ge) || n.memoizedState !== null,
        Wn(e, t, n),
        Ge = r) : Wn(e, t, n);
        break;
    default:
        Wn(e, t, n)
    }
}
function Wp(e) {
    var t = e.updateQueue;
    if (t !== null) {
        e.updateQueue = null;
        var n = e.stateNode;
        n === null && (n = e.stateNode = new tE),
        t.forEach(function(r) {
            var i = dE.bind(null, e, r);
            n.has(r) || (n.add(r),
            r.then(i, i))
        })
    }
}
function $t(e, t) {
    var n = t.deletions;
    if (n !== null)
        for (var r = 0; r < n.length; r++) {
            var i = n[r];
            try {
                var s = e
                  , o = t
                  , a = o;
                e: for (; a !== null; ) {
                    switch (a.tag) {
                    case 5:
                        _e = a.stateNode,
                        Xt = !1;
                        break e;
                    case 3:
                        _e = a.stateNode.containerInfo,
                        Xt = !0;
                        break e;
                    case 4:
                        _e = a.stateNode.containerInfo,
                        Xt = !0;
                        break e
                    }
                    a = a.return
                }
                if (_e === null)
                    throw Error(j(160));
                a0(s, o, i),
                _e = null,
                Xt = !1;
                var l = i.alternate;
                l !== null && (l.return = null),
                i.return = null
            } catch (u) {
                Ce(i, t, u)
            }
        }
    if (t.subtreeFlags & 12854)
        for (t = t.child; t !== null; )
            l0(t, e),
            t = t.sibling
}
function l0(e, t) {
    var n = e.alternate
      , r = e.flags;
    switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
        if ($t(t, e),
        ln(e),
        r & 4) {
            try {
                $s(3, e, e.return),
                Bl(3, e)
            } catch (g) {
                Ce(e, e.return, g)
            }
            try {
                $s(5, e, e.return)
            } catch (g) {
                Ce(e, e.return, g)
            }
        }
        break;
    case 1:
        $t(t, e),
        ln(e),
        r & 512 && n !== null && Ci(n, n.return);
        break;
    case 5:
        if ($t(t, e),
        ln(e),
        r & 512 && n !== null && Ci(n, n.return),
        e.flags & 32) {
            var i = e.stateNode;
            try {
                Zs(i, "")
            } catch (g) {
                Ce(e, e.return, g)
            }
        }
        if (r & 4 && (i = e.stateNode,
        i != null)) {
            var s = e.memoizedProps
              , o = n !== null ? n.memoizedProps : s
              , a = e.type
              , l = e.updateQueue;
            if (e.updateQueue = null,
            l !== null)
                try {
                    a === "input" && s.type === "radio" && s.name != null && Ny(i, s),
                    Cc(a, o);
                    var u = Cc(a, s);
                    for (o = 0; o < l.length; o += 2) {
                        var c = l[o]
                          , d = l[o + 1];
                        c === "style" ? Oy(i, d) : c === "dangerouslySetInnerHTML" ? Ly(i, d) : c === "children" ? Zs(i, d) : tf(i, c, d, u)
                    }
                    switch (a) {
                    case "input":
                        xc(i, s);
                        break;
                    case "textarea":
                        My(i, s);
                        break;
                    case "select":
                        var f = i._wrapperState.wasMultiple;
                        i._wrapperState.wasMultiple = !!s.multiple;
                        var h = s.value;
                        h != null ? Mi(i, !!s.multiple, h, !1) : f !== !!s.multiple && (s.defaultValue != null ? Mi(i, !!s.multiple, s.defaultValue, !0) : Mi(i, !!s.multiple, s.multiple ? [] : "", !1))
                    }
                    i[ao] = s
                } catch (g) {
                    Ce(e, e.return, g)
                }
        }
        break;
    case 6:
        if ($t(t, e),
        ln(e),
        r & 4) {
            if (e.stateNode === null)
                throw Error(j(162));
            i = e.stateNode,
            s = e.memoizedProps;
            try {
                i.nodeValue = s
            } catch (g) {
                Ce(e, e.return, g)
            }
        }
        break;
    case 3:
        if ($t(t, e),
        ln(e),
        r & 4 && n !== null && n.memoizedState.isDehydrated)
            try {
                no(t.containerInfo)
            } catch (g) {
                Ce(e, e.return, g)
            }
        break;
    case 4:
        $t(t, e),
        ln(e);
        break;
    case 13:
        $t(t, e),
        ln(e),
        i = e.child,
        i.flags & 8192 && (s = i.memoizedState !== null,
        i.stateNode.isHidden = s,
        !s || i.alternate !== null && i.alternate.memoizedState !== null || (Of = Te())),
        r & 4 && Wp(e);
        break;
    case 22:
        if (c = n !== null && n.memoizedState !== null,
        e.mode & 1 ? (Ge = (u = Ge) || c,
        $t(t, e),
        Ge = u) : $t(t, e),
        ln(e),
        r & 8192) {
            if (u = e.memoizedState !== null,
            (e.stateNode.isHidden = u) && !c && e.mode & 1)
                for (V = e,
                c = e.child; c !== null; ) {
                    for (d = V = c; V !== null; ) {
                        switch (f = V,
                        h = f.child,
                        f.tag) {
                        case 0:
                        case 11:
                        case 14:
                        case 15:
                            $s(4, f, f.return);
                            break;
                        case 1:
                            Ci(f, f.return);
                            var y = f.stateNode;
                            if (typeof y.componentWillUnmount == "function") {
                                r = f,
                                n = f.return;
                                try {
                                    t = r,
                                    y.props = t.memoizedProps,
                                    y.state = t.memoizedState,
                                    y.componentWillUnmount()
                                } catch (g) {
                                    Ce(r, n, g)
                                }
                            }
                            break;
                        case 5:
                            Ci(f, f.return);
                            break;
                        case 22:
                            if (f.memoizedState !== null) {
                                Kp(d);
                                continue
                            }
                        }
                        h !== null ? (h.return = f,
                        V = h) : Kp(d)
                    }
                    c = c.sibling
                }
            e: for (c = null,
            d = e; ; ) {
                if (d.tag === 5) {
                    if (c === null) {
                        c = d;
                        try {
                            i = d.stateNode,
                            u ? (s = i.style,
                            typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none") : (a = d.stateNode,
                            l = d.memoizedProps.style,
                            o = l != null && l.hasOwnProperty("display") ? l.display : null,
                            a.style.display = Dy("display", o))
                        } catch (g) {
                            Ce(e, e.return, g)
                        }
                    }
                } else if (d.tag === 6) {
                    if (c === null)
                        try {
                            d.stateNode.nodeValue = u ? "" : d.memoizedProps
                        } catch (g) {
                            Ce(e, e.return, g)
                        }
                } else if ((d.tag !== 22 && d.tag !== 23 || d.memoizedState === null || d === e) && d.child !== null) {
                    d.child.return = d,
                    d = d.child;
                    continue
                }
                if (d === e)
                    break e;
                for (; d.sibling === null; ) {
                    if (d.return === null || d.return === e)
                        break e;
                    c === d && (c = null),
                    d = d.return
                }
                c === d && (c = null),
                d.sibling.return = d.return,
                d = d.sibling
            }
        }
        break;
    case 19:
        $t(t, e),
        ln(e),
        r & 4 && Wp(e);
        break;
    case 21:
        break;
    default:
        $t(t, e),
        ln(e)
    }
}
function ln(e) {
    var t = e.flags;
    if (t & 2) {
        try {
            e: {
                for (var n = e.return; n !== null; ) {
                    if (o0(n)) {
                        var r = n;
                        break e
                    }
                    n = n.return
                }
                throw Error(j(160))
            }
            switch (r.tag) {
            case 5:
                var i = r.stateNode;
                r.flags & 32 && (Zs(i, ""),
                r.flags &= -33);
                var s = Up(e);
                ed(e, s, i);
                break;
            case 3:
            case 4:
                var o = r.stateNode.containerInfo
                  , a = Up(e);
                Jc(e, a, o);
                break;
            default:
                throw Error(j(161))
            }
        } catch (l) {
            Ce(e, e.return, l)
        }
        e.flags &= -3
    }
    t & 4096 && (e.flags &= -4097)
}
function rE(e, t, n) {
    V = e,
    u0(e)
}
function u0(e, t, n) {
    for (var r = (e.mode & 1) !== 0; V !== null; ) {
        var i = V
          , s = i.child;
        if (i.tag === 22 && r) {
            var o = i.memoizedState !== null || fa;
            if (!o) {
                var a = i.alternate
                  , l = a !== null && a.memoizedState !== null || Ge;
                a = fa;
                var u = Ge;
                if (fa = o,
                (Ge = l) && !u)
                    for (V = i; V !== null; )
                        o = V,
                        l = o.child,
                        o.tag === 22 && o.memoizedState !== null ? Gp(i) : l !== null ? (l.return = o,
                        V = l) : Gp(i);
                for (; s !== null; )
                    V = s,
                    u0(s),
                    s = s.sibling;
                V = i,
                fa = a,
                Ge = u
            }
            Hp(e)
        } else
            i.subtreeFlags & 8772 && s !== null ? (s.return = i,
            V = s) : Hp(e)
    }
}
function Hp(e) {
    for (; V !== null; ) {
        var t = V;
        if (t.flags & 8772) {
            var n = t.alternate;
            try {
                if (t.flags & 8772)
                    switch (t.tag) {
                    case 0:
                    case 11:
                    case 15:
                        Ge || Bl(5, t);
                        break;
                    case 1:
                        var r = t.stateNode;
                        if (t.flags & 4 && !Ge)
                            if (n === null)
                                r.componentDidMount();
                            else {
                                var i = t.elementType === t.type ? n.memoizedProps : Kt(t.type, n.memoizedProps);
                                r.componentDidUpdate(i, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate)
                            }
                        var s = t.updateQueue;
                        s !== null && Rp(t, s, r);
                        break;
                    case 3:
                        var o = t.updateQueue;
                        if (o !== null) {
                            if (n = null,
                            t.child !== null)
                                switch (t.child.tag) {
                                case 5:
                                    n = t.child.stateNode;
                                    break;
                                case 1:
                                    n = t.child.stateNode
                                }
                            Rp(t, o, n)
                        }
                        break;
                    case 5:
                        var a = t.stateNode;
                        if (n === null && t.flags & 4) {
                            n = a;
                            var l = t.memoizedProps;
                            switch (t.type) {
                            case "button":
                            case "input":
                            case "select":
                            case "textarea":
                                l.autoFocus && n.focus();
                                break;
                            case "img":
                                l.src && (n.src = l.src)
                            }
                        }
                        break;
                    case 6:
                        break;
                    case 4:
                        break;
                    case 12:
                        break;
                    case 13:
                        if (t.memoizedState === null) {
                            var u = t.alternate;
                            if (u !== null) {
                                var c = u.memoizedState;
                                if (c !== null) {
                                    var d = c.dehydrated;
                                    d !== null && no(d)
                                }
                            }
                        }
                        break;
                    case 19:
                    case 17:
                    case 21:
                    case 22:
                    case 23:
                    case 25:
                        break;
                    default:
                        throw Error(j(163))
                    }
                Ge || t.flags & 512 && Zc(t)
            } catch (f) {
                Ce(t, t.return, f)
            }
        }
        if (t === e) {
            V = null;
            break
        }
        if (n = t.sibling,
        n !== null) {
            n.return = t.return,
            V = n;
            break
        }
        V = t.return
    }
}
function Kp(e) {
    for (; V !== null; ) {
        var t = V;
        if (t === e) {
            V = null;
            break
        }
        var n = t.sibling;
        if (n !== null) {
            n.return = t.return,
            V = n;
            break
        }
        V = t.return
    }
}
function Gp(e) {
    for (; V !== null; ) {
        var t = V;
        try {
            switch (t.tag) {
            case 0:
            case 11:
            case 15:
                var n = t.return;
                try {
                    Bl(4, t)
                } catch (l) {
                    Ce(t, n, l)
                }
                break;
            case 1:
                var r = t.stateNode;
                if (typeof r.componentDidMount == "function") {
                    var i = t.return;
                    try {
                        r.componentDidMount()
                    } catch (l) {
                        Ce(t, i, l)
                    }
                }
                var s = t.return;
                try {
                    Zc(t)
                } catch (l) {
                    Ce(t, s, l)
                }
                break;
            case 5:
                var o = t.return;
                try {
                    Zc(t)
                } catch (l) {
                    Ce(t, o, l)
                }
            }
        } catch (l) {
            Ce(t, t.return, l)
        }
        if (t === e) {
            V = null;
            break
        }
        var a = t.sibling;
        if (a !== null) {
            a.return = t.return,
            V = a;
            break
        }
        V = t.return
    }
}
var iE = Math.ceil
  , cl = Vn.ReactCurrentDispatcher
  , Lf = Vn.ReactCurrentOwner
  , Rt = Vn.ReactCurrentBatchConfig
  , te = 0
  , Fe = null
  , Ae = null
  , Be = 0
  , gt = 0
  , Ti = Ar(0)
  , De = 0
  , po = null
  , ni = 0
  , $l = 0
  , Df = 0
  , Us = null
  , lt = null
  , Of = 0
  , es = 1 / 0
  , Cn = null
  , dl = !1
  , td = null
  , pr = null
  , ha = !1
  , or = null
  , fl = 0
  , Ws = 0
  , nd = null
  , ja = -1
  , La = 0;
function rt() {
    return te & 6 ? Te() : ja !== -1 ? ja : ja = Te()
}
function mr(e) {
    return e.mode & 1 ? te & 2 && Be !== 0 ? Be & -Be : Bb.transition !== null ? (La === 0 && (La = Gy()),
    La) : (e = se,
    e !== 0 || (e = window.event,
    e = e === void 0 ? 16 : ev(e.type)),
    e) : 1
}
function Jt(e, t, n, r) {
    if (50 < Ws)
        throw Ws = 0,
        nd = null,
        Error(j(185));
    jo(e, n, r),
    (!(te & 2) || e !== Fe) && (e === Fe && (!(te & 2) && ($l |= n),
    De === 4 && Jn(e, Be)),
    ft(e, r),
    n === 1 && te === 0 && !(t.mode & 1) && (es = Te() + 500,
    Vl && Rr()))
}
function ft(e, t) {
    var n = e.callbackNode;
    BS(e, t);
    var r = Ya(e, e === Fe ? Be : 0);
    if (r === 0)
        n !== null && np(n),
        e.callbackNode = null,
        e.callbackPriority = 0;
    else if (t = r & -r,
    e.callbackPriority !== t) {
        if (n != null && np(n),
        t === 1)
            e.tag === 0 ? zb(Qp.bind(null, e)) : xv(Qp.bind(null, e)),
            Ib(function() {
                !(te & 6) && Rr()
            }),
            n = null;
        else {
            switch (Qy(r)) {
            case 1:
                n = af;
                break;
            case 4:
                n = Hy;
                break;
            case 16:
                n = Qa;
                break;
            case 536870912:
                n = Ky;
                break;
            default:
                n = Qa
            }
            n = y0(n, c0.bind(null, e))
        }
        e.callbackPriority = t,
        e.callbackNode = n
    }
}
function c0(e, t) {
    if (ja = -1,
    La = 0,
    te & 6)
        throw Error(j(327));
    var n = e.callbackNode;
    if (Ii() && e.callbackNode !== n)
        return null;
    var r = Ya(e, e === Fe ? Be : 0);
    if (r === 0)
        return null;
    if (r & 30 || r & e.expiredLanes || t)
        t = hl(e, r);
    else {
        t = r;
        var i = te;
        te |= 2;
        var s = f0();
        (Fe !== e || Be !== t) && (Cn = null,
        es = Te() + 500,
        Yr(e, t));
        do
            try {
                aE();
                break
            } catch (a) {
                d0(e, a)
            }
        while (!0);
        wf(),
        cl.current = s,
        te = i,
        Ae !== null ? t = 0 : (Fe = null,
        Be = 0,
        t = De)
    }
    if (t !== 0) {
        if (t === 2 && (i = Rc(e),
        i !== 0 && (r = i,
        t = rd(e, i))),
        t === 1)
            throw n = po,
            Yr(e, 0),
            Jn(e, r),
            ft(e, Te()),
            n;
        if (t === 6)
            Jn(e, r);
        else {
            if (i = e.current.alternate,
            !(r & 30) && !sE(i) && (t = hl(e, r),
            t === 2 && (s = Rc(e),
            s !== 0 && (r = s,
            t = rd(e, s))),
            t === 1))
                throw n = po,
                Yr(e, 0),
                Jn(e, r),
                ft(e, Te()),
                n;
            switch (e.finishedWork = i,
            e.finishedLanes = r,
            t) {
            case 0:
            case 1:
                throw Error(j(345));
            case 2:
                Ir(e, lt, Cn);
                break;
            case 3:
                if (Jn(e, r),
                (r & 130023424) === r && (t = Of + 500 - Te(),
                10 < t)) {
                    if (Ya(e, 0) !== 0)
                        break;
                    if (i = e.suspendedLanes,
                    (i & r) !== r) {
                        rt(),
                        e.pingedLanes |= e.suspendedLanes & i;
                        break
                    }
                    e.timeoutHandle = Fc(Ir.bind(null, e, lt, Cn), t);
                    break
                }
                Ir(e, lt, Cn);
                break;
            case 4:
                if (Jn(e, r),
                (r & 4194240) === r)
                    break;
                for (t = e.eventTimes,
                i = -1; 0 < r; ) {
                    var o = 31 - Zt(r);
                    s = 1 << o,
                    o = t[o],
                    o > i && (i = o),
                    r &= ~s
                }
                if (r = i,
                r = Te() - r,
                r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * iE(r / 1960)) - r,
                10 < r) {
                    e.timeoutHandle = Fc(Ir.bind(null, e, lt, Cn), r);
                    break
                }
                Ir(e, lt, Cn);
                break;
            case 5:
                Ir(e, lt, Cn);
                break;
            default:
                throw Error(j(329))
            }
        }
    }
    return ft(e, Te()),
    e.callbackNode === n ? c0.bind(null, e) : null
}
function rd(e, t) {
    var n = Us;
    return e.current.memoizedState.isDehydrated && (Yr(e, t).flags |= 256),
    e = hl(e, t),
    e !== 2 && (t = lt,
    lt = n,
    t !== null && id(t)),
    e
}
function id(e) {
    lt === null ? lt = e : lt.push.apply(lt, e)
}
function sE(e) {
    for (var t = e; ; ) {
        if (t.flags & 16384) {
            var n = t.updateQueue;
            if (n !== null && (n = n.stores,
            n !== null))
                for (var r = 0; r < n.length; r++) {
                    var i = n[r]
                      , s = i.getSnapshot;
                    i = i.value;
                    try {
                        if (!nn(s(), i))
                            return !1
                    } catch {
                        return !1
                    }
                }
        }
        if (n = t.child,
        t.subtreeFlags & 16384 && n !== null)
            n.return = t,
            t = n;
        else {
            if (t === e)
                break;
            for (; t.sibling === null; ) {
                if (t.return === null || t.return === e)
                    return !0;
                t = t.return
            }
            t.sibling.return = t.return,
            t = t.sibling
        }
    }
    return !0
}
function Jn(e, t) {
    for (t &= ~Df,
    t &= ~$l,
    e.suspendedLanes |= t,
    e.pingedLanes &= ~t,
    e = e.expirationTimes; 0 < t; ) {
        var n = 31 - Zt(t)
          , r = 1 << n;
        e[n] = -1,
        t &= ~r
    }
}
function Qp(e) {
    if (te & 6)
        throw Error(j(327));
    Ii();
    var t = Ya(e, 0);
    if (!(t & 1))
        return ft(e, Te()),
        null;
    var n = hl(e, t);
    if (e.tag !== 0 && n === 2) {
        var r = Rc(e);
        r !== 0 && (t = r,
        n = rd(e, r))
    }
    if (n === 1)
        throw n = po,
        Yr(e, 0),
        Jn(e, t),
        ft(e, Te()),
        n;
    if (n === 6)
        throw Error(j(345));
    return e.finishedWork = e.current.alternate,
    e.finishedLanes = t,
    Ir(e, lt, Cn),
    ft(e, Te()),
    null
}
function If(e, t) {
    var n = te;
    te |= 1;
    try {
        return e(t)
    } finally {
        te = n,
        te === 0 && (es = Te() + 500,
        Vl && Rr())
    }
}
function ri(e) {
    or !== null && or.tag === 0 && !(te & 6) && Ii();
    var t = te;
    te |= 1;
    var n = Rt.transition
      , r = se;
    try {
        if (Rt.transition = null,
        se = 1,
        e)
            return e()
    } finally {
        se = r,
        Rt.transition = n,
        te = t,
        !(te & 6) && Rr()
    }
}
function Ff() {
    gt = Ti.current,
    he(Ti)
}
function Yr(e, t) {
    e.finishedWork = null,
    e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1,
    Ob(n)),
    Ae !== null)
        for (n = Ae.return; n !== null; ) {
            var r = n;
            switch (yf(r),
            r.tag) {
            case 1:
                r = r.type.childContextTypes,
                r != null && el();
                break;
            case 3:
                Zi(),
                he(ct),
                he(Ye),
                Pf();
                break;
            case 5:
                Tf(r);
                break;
            case 4:
                Zi();
                break;
            case 13:
                he(ge);
                break;
            case 19:
                he(ge);
                break;
            case 10:
                Sf(r.type._context);
                break;
            case 22:
            case 23:
                Ff()
            }
            n = n.return
        }
    if (Fe = e,
    Ae = e = gr(e.current, null),
    Be = gt = t,
    De = 0,
    po = null,
    Df = $l = ni = 0,
    lt = Us = null,
    _r !== null) {
        for (t = 0; t < _r.length; t++)
            if (n = _r[t],
            r = n.interleaved,
            r !== null) {
                n.interleaved = null;
                var i = r.next
                  , s = n.pending;
                if (s !== null) {
                    var o = s.next;
                    s.next = i,
                    r.next = o
                }
                n.pending = r
            }
        _r = null
    }
    return e
}
function d0(e, t) {
    do {
        var n = Ae;
        try {
            if (wf(),
            Ra.current = ul,
            ll) {
                for (var r = xe.memoizedState; r !== null; ) {
                    var i = r.queue;
                    i !== null && (i.pending = null),
                    r = r.next
                }
                ll = !1
            }
            if (ti = 0,
            Ie = je = xe = null,
            Bs = !1,
            co = 0,
            Lf.current = null,
            n === null || n.return === null) {
                De = 1,
                po = t,
                Ae = null;
                break
            }
            e: {
                var s = e
                  , o = n.return
                  , a = n
                  , l = t;
                if (t = Be,
                a.flags |= 32768,
                l !== null && typeof l == "object" && typeof l.then == "function") {
                    var u = l
                      , c = a
                      , d = c.tag;
                    if (!(c.mode & 1) && (d === 0 || d === 11 || d === 15)) {
                        var f = c.alternate;
                        f ? (c.updateQueue = f.updateQueue,
                        c.memoizedState = f.memoizedState,
                        c.lanes = f.lanes) : (c.updateQueue = null,
                        c.memoizedState = null)
                    }
                    var h = Op(o);
                    if (h !== null) {
                        h.flags &= -257,
                        Ip(h, o, a, s, t),
                        h.mode & 1 && Dp(s, u, t),
                        t = h,
                        l = u;
                        var y = t.updateQueue;
                        if (y === null) {
                            var g = new Set;
                            g.add(l),
                            t.updateQueue = g
                        } else
                            y.add(l);
                        break e
                    } else {
                        if (!(t & 1)) {
                            Dp(s, u, t),
                            Vf();
                            break e
                        }
                        l = Error(j(426))
                    }
                } else if (pe && a.mode & 1) {
                    var x = Op(o);
                    if (x !== null) {
                        !(x.flags & 65536) && (x.flags |= 256),
                        Ip(x, o, a, s, t),
                        vf(Ji(l, a));
                        break e
                    }
                }
                s = l = Ji(l, a),
                De !== 4 && (De = 2),
                Us === null ? Us = [s] : Us.push(s),
                s = o;
                do {
                    switch (s.tag) {
                    case 3:
                        s.flags |= 65536,
                        t &= -t,
                        s.lanes |= t;
                        var p = Qv(s, l, t);
                        Ap(s, p);
                        break e;
                    case 1:
                        a = l;
                        var m = s.type
                          , v = s.stateNode;
                        if (!(s.flags & 128) && (typeof m.getDerivedStateFromError == "function" || v !== null && typeof v.componentDidCatch == "function" && (pr === null || !pr.has(v)))) {
                            s.flags |= 65536,
                            t &= -t,
                            s.lanes |= t;
                            var b = Yv(s, a, t);
                            Ap(s, b);
                            break e
                        }
                    }
                    s = s.return
                } while (s !== null)
            }
            p0(n)
        } catch (E) {
            t = E,
            Ae === n && n !== null && (Ae = n = n.return);
            continue
        }
        break
    } while (!0)
}
function f0() {
    var e = cl.current;
    return cl.current = ul,
    e === null ? ul : e
}
function Vf() {
    (De === 0 || De === 3 || De === 2) && (De = 4),
    Fe === null || !(ni & 268435455) && !($l & 268435455) || Jn(Fe, Be)
}
function hl(e, t) {
    var n = te;
    te |= 2;
    var r = f0();
    (Fe !== e || Be !== t) && (Cn = null,
    Yr(e, t));
    do
        try {
            oE();
            break
        } catch (i) {
            d0(e, i)
        }
    while (!0);
    if (wf(),
    te = n,
    cl.current = r,
    Ae !== null)
        throw Error(j(261));
    return Fe = null,
    Be = 0,
    De
}
function oE() {
    for (; Ae !== null; )
        h0(Ae)
}
function aE() {
    for (; Ae !== null && !jS(); )
        h0(Ae)
}
function h0(e) {
    var t = g0(e.alternate, e, gt);
    e.memoizedProps = e.pendingProps,
    t === null ? p0(e) : Ae = t,
    Lf.current = null
}
function p0(e) {
    var t = e;
    do {
        var n = t.alternate;
        if (e = t.return,
        t.flags & 32768) {
            if (n = eE(n, t),
            n !== null) {
                n.flags &= 32767,
                Ae = n;
                return
            }
            if (e !== null)
                e.flags |= 32768,
                e.subtreeFlags = 0,
                e.deletions = null;
            else {
                De = 6,
                Ae = null;
                return
            }
        } else if (n = Jb(n, t, gt),
        n !== null) {
            Ae = n;
            return
        }
        if (t = t.sibling,
        t !== null) {
            Ae = t;
            return
        }
        Ae = t = e
    } while (t !== null);
    De === 0 && (De = 5)
}
function Ir(e, t, n) {
    var r = se
      , i = Rt.transition;
    try {
        Rt.transition = null,
        se = 1,
        lE(e, t, n, r)
    } finally {
        Rt.transition = i,
        se = r
    }
    return null
}
function lE(e, t, n, r) {
    do
        Ii();
    while (or !== null);
    if (te & 6)
        throw Error(j(327));
    n = e.finishedWork;
    var i = e.finishedLanes;
    if (n === null)
        return null;
    if (e.finishedWork = null,
    e.finishedLanes = 0,
    n === e.current)
        throw Error(j(177));
    e.callbackNode = null,
    e.callbackPriority = 0;
    var s = n.lanes | n.childLanes;
    if ($S(e, s),
    e === Fe && (Ae = Fe = null,
    Be = 0),
    !(n.subtreeFlags & 2064) && !(n.flags & 2064) || ha || (ha = !0,
    y0(Qa, function() {
        return Ii(),
        null
    })),
    s = (n.flags & 15990) !== 0,
    n.subtreeFlags & 15990 || s) {
        s = Rt.transition,
        Rt.transition = null;
        var o = se;
        se = 1;
        var a = te;
        te |= 4,
        Lf.current = null,
        nE(e, n),
        l0(n, e),
        Ab(Oc),
        Xa = !!Dc,
        Oc = Dc = null,
        e.current = n,
        rE(n),
        LS(),
        te = a,
        se = o,
        Rt.transition = s
    } else
        e.current = n;
    if (ha && (ha = !1,
    or = e,
    fl = i),
    s = e.pendingLanes,
    s === 0 && (pr = null),
    IS(n.stateNode),
    ft(e, Te()),
    t !== null)
        for (r = e.onRecoverableError,
        n = 0; n < t.length; n++)
            i = t[n],
            r(i.value, {
                componentStack: i.stack,
                digest: i.digest
            });
    if (dl)
        throw dl = !1,
        e = td,
        td = null,
        e;
    return fl & 1 && e.tag !== 0 && Ii(),
    s = e.pendingLanes,
    s & 1 ? e === nd ? Ws++ : (Ws = 0,
    nd = e) : Ws = 0,
    Rr(),
    null
}
function Ii() {
    if (or !== null) {
        var e = Qy(fl)
          , t = Rt.transition
          , n = se;
        try {
            if (Rt.transition = null,
            se = 16 > e ? 16 : e,
            or === null)
                var r = !1;
            else {
                if (e = or,
                or = null,
                fl = 0,
                te & 6)
                    throw Error(j(331));
                var i = te;
                for (te |= 4,
                V = e.current; V !== null; ) {
                    var s = V
                      , o = s.child;
                    if (V.flags & 16) {
                        var a = s.deletions;
                        if (a !== null) {
                            for (var l = 0; l < a.length; l++) {
                                var u = a[l];
                                for (V = u; V !== null; ) {
                                    var c = V;
                                    switch (c.tag) {
                                    case 0:
                                    case 11:
                                    case 15:
                                        $s(8, c, s)
                                    }
                                    var d = c.child;
                                    if (d !== null)
                                        d.return = c,
                                        V = d;
                                    else
                                        for (; V !== null; ) {
                                            c = V;
                                            var f = c.sibling
                                              , h = c.return;
                                            if (s0(c),
                                            c === u) {
                                                V = null;
                                                break
                                            }
                                            if (f !== null) {
                                                f.return = h,
                                                V = f;
                                                break
                                            }
                                            V = h
                                        }
                                }
                            }
                            var y = s.alternate;
                            if (y !== null) {
                                var g = y.child;
                                if (g !== null) {
                                    y.child = null;
                                    do {
                                        var x = g.sibling;
                                        g.sibling = null,
                                        g = x
                                    } while (g !== null)
                                }
                            }
                            V = s
                        }
                    }
                    if (s.subtreeFlags & 2064 && o !== null)
                        o.return = s,
                        V = o;
                    else
                        e: for (; V !== null; ) {
                            if (s = V,
                            s.flags & 2048)
                                switch (s.tag) {
                                case 0:
                                case 11:
                                case 15:
                                    $s(9, s, s.return)
                                }
                            var p = s.sibling;
                            if (p !== null) {
                                p.return = s.return,
                                V = p;
                                break e
                            }
                            V = s.return
                        }
                }
                var m = e.current;
                for (V = m; V !== null; ) {
                    o = V;
                    var v = o.child;
                    if (o.subtreeFlags & 2064 && v !== null)
                        v.return = o,
                        V = v;
                    else
                        e: for (o = m; V !== null; ) {
                            if (a = V,
                            a.flags & 2048)
                                try {
                                    switch (a.tag) {
                                    case 0:
                                    case 11:
                                    case 15:
                                        Bl(9, a)
                                    }
                                } catch (E) {
                                    Ce(a, a.return, E)
                                }
                            if (a === o) {
                                V = null;
                                break e
                            }
                            var b = a.sibling;
                            if (b !== null) {
                                b.return = a.return,
                                V = b;
                                break e
                            }
                            V = a.return
                        }
                }
                if (te = i,
                Rr(),
                mn && typeof mn.onPostCommitFiberRoot == "function")
                    try {
                        mn.onPostCommitFiberRoot(Ll, e)
                    } catch {}
                r = !0
            }
            return r
        } finally {
            se = n,
            Rt.transition = t
        }
    }
    return !1
}
function Yp(e, t, n) {
    t = Ji(n, t),
    t = Qv(e, t, 1),
    e = hr(e, t, 1),
    t = rt(),
    e !== null && (jo(e, 1, t),
    ft(e, t))
}
function Ce(e, t, n) {
    if (e.tag === 3)
        Yp(e, e, n);
    else
        for (; t !== null; ) {
            if (t.tag === 3) {
                Yp(t, e, n);
                break
            } else if (t.tag === 1) {
                var r = t.stateNode;
                if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (pr === null || !pr.has(r))) {
                    e = Ji(n, e),
                    e = Yv(t, e, 1),
                    t = hr(t, e, 1),
                    e = rt(),
                    t !== null && (jo(t, 1, e),
                    ft(t, e));
                    break
                }
            }
            t = t.return
        }
}
function uE(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t),
    t = rt(),
    e.pingedLanes |= e.suspendedLanes & n,
    Fe === e && (Be & n) === n && (De === 4 || De === 3 && (Be & 130023424) === Be && 500 > Te() - Of ? Yr(e, 0) : Df |= n),
    ft(e, t)
}
function m0(e, t) {
    t === 0 && (e.mode & 1 ? (t = ra,
    ra <<= 1,
    !(ra & 130023424) && (ra = 4194304)) : t = 1);
    var n = rt();
    e = Ln(e, t),
    e !== null && (jo(e, t, n),
    ft(e, n))
}
function cE(e) {
    var t = e.memoizedState
      , n = 0;
    t !== null && (n = t.retryLane),
    m0(e, n)
}
function dE(e, t) {
    var n = 0;
    switch (e.tag) {
    case 13:
        var r = e.stateNode
          , i = e.memoizedState;
        i !== null && (n = i.retryLane);
        break;
    case 19:
        r = e.stateNode;
        break;
    default:
        throw Error(j(314))
    }
    r !== null && r.delete(t),
    m0(e, n)
}
var g0;
g0 = function(e, t, n) {
    if (e !== null)
        if (e.memoizedProps !== t.pendingProps || ct.current)
            ut = !0;
        else {
            if (!(e.lanes & n) && !(t.flags & 128))
                return ut = !1,
                Zb(e, t, n);
            ut = !!(e.flags & 131072)
        }
    else
        ut = !1,
        pe && t.flags & 1048576 && wv(t, rl, t.index);
    switch (t.lanes = 0,
    t.tag) {
    case 2:
        var r = t.type;
        Ma(e, t),
        e = t.pendingProps;
        var i = Yi(t, Ye.current);
        Oi(t, n),
        i = Af(null, t, r, e, i, n);
        var s = Rf();
        return t.flags |= 1,
        typeof i == "object" && i !== null && typeof i.render == "function" && i.$$typeof === void 0 ? (t.tag = 1,
        t.memoizedState = null,
        t.updateQueue = null,
        dt(r) ? (s = !0,
        tl(t)) : s = !1,
        t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null,
        Ef(t),
        i.updater = zl,
        t.stateNode = i,
        i._reactInternals = t,
        Wc(t, r, e, n),
        t = Gc(null, t, r, !0, s, n)) : (t.tag = 0,
        pe && s && gf(t),
        Je(null, t, i, n),
        t = t.child),
        t;
    case 16:
        r = t.elementType;
        e: {
            switch (Ma(e, t),
            e = t.pendingProps,
            i = r._init,
            r = i(r._payload),
            t.type = r,
            i = t.tag = hE(r),
            e = Kt(r, e),
            i) {
            case 0:
                t = Kc(null, t, r, e, n);
                break e;
            case 1:
                t = _p(null, t, r, e, n);
                break e;
            case 11:
                t = Fp(null, t, r, e, n);
                break e;
            case 14:
                t = Vp(null, t, r, Kt(r.type, e), n);
                break e
            }
            throw Error(j(306, r, ""))
        }
        return t;
    case 0:
        return r = t.type,
        i = t.pendingProps,
        i = t.elementType === r ? i : Kt(r, i),
        Kc(e, t, r, i, n);
    case 1:
        return r = t.type,
        i = t.pendingProps,
        i = t.elementType === r ? i : Kt(r, i),
        _p(e, t, r, i, n);
    case 3:
        e: {
            if (Jv(t),
            e === null)
                throw Error(j(387));
            r = t.pendingProps,
            s = t.memoizedState,
            i = s.element,
            Pv(e, t),
            ol(t, r, null, n);
            var o = t.memoizedState;
            if (r = o.element,
            s.isDehydrated)
                if (s = {
                    element: r,
                    isDehydrated: !1,
                    cache: o.cache,
                    pendingSuspenseBoundaries: o.pendingSuspenseBoundaries,
                    transitions: o.transitions
                },
                t.updateQueue.baseState = s,
                t.memoizedState = s,
                t.flags & 256) {
                    i = Ji(Error(j(423)), t),
                    t = zp(e, t, r, n, i);
                    break e
                } else if (r !== i) {
                    i = Ji(Error(j(424)), t),
                    t = zp(e, t, r, n, i);
                    break e
                } else
                    for (vt = fr(t.stateNode.containerInfo.firstChild),
                    xt = t,
                    pe = !0,
                    qt = null,
                    n = Cv(t, null, r, n),
                    t.child = n; n; )
                        n.flags = n.flags & -3 | 4096,
                        n = n.sibling;
            else {
                if (Xi(),
                r === i) {
                    t = Dn(e, t, n);
                    break e
                }
                Je(e, t, r, n)
            }
            t = t.child
        }
        return t;
    case 5:
        return kv(t),
        e === null && Bc(t),
        r = t.type,
        i = t.pendingProps,
        s = e !== null ? e.memoizedProps : null,
        o = i.children,
        Ic(r, i) ? o = null : s !== null && Ic(r, s) && (t.flags |= 32),
        Zv(e, t),
        Je(e, t, o, n),
        t.child;
    case 6:
        return e === null && Bc(t),
        null;
    case 13:
        return e0(e, t, n);
    case 4:
        return Cf(t, t.stateNode.containerInfo),
        r = t.pendingProps,
        e === null ? t.child = qi(t, null, r, n) : Je(e, t, r, n),
        t.child;
    case 11:
        return r = t.type,
        i = t.pendingProps,
        i = t.elementType === r ? i : Kt(r, i),
        Fp(e, t, r, i, n);
    case 7:
        return Je(e, t, t.pendingProps, n),
        t.child;
    case 8:
        return Je(e, t, t.pendingProps.children, n),
        t.child;
    case 12:
        return Je(e, t, t.pendingProps.children, n),
        t.child;
    case 10:
        e: {
            if (r = t.type._context,
            i = t.pendingProps,
            s = t.memoizedProps,
            o = i.value,
            le(il, r._currentValue),
            r._currentValue = o,
            s !== null)
                if (nn(s.value, o)) {
                    if (s.children === i.children && !ct.current) {
                        t = Dn(e, t, n);
                        break e
                    }
                } else
                    for (s = t.child,
                    s !== null && (s.return = t); s !== null; ) {
                        var a = s.dependencies;
                        if (a !== null) {
                            o = s.child;
                            for (var l = a.firstContext; l !== null; ) {
                                if (l.context === r) {
                                    if (s.tag === 1) {
                                        l = Nn(-1, n & -n),
                                        l.tag = 2;
                                        var u = s.updateQueue;
                                        if (u !== null) {
                                            u = u.shared;
                                            var c = u.pending;
                                            c === null ? l.next = l : (l.next = c.next,
                                            c.next = l),
                                            u.pending = l
                                        }
                                    }
                                    s.lanes |= n,
                                    l = s.alternate,
                                    l !== null && (l.lanes |= n),
                                    $c(s.return, n, t),
                                    a.lanes |= n;
                                    break
                                }
                                l = l.next
                            }
                        } else if (s.tag === 10)
                            o = s.type === t.type ? null : s.child;
                        else if (s.tag === 18) {
                            if (o = s.return,
                            o === null)
                                throw Error(j(341));
                            o.lanes |= n,
                            a = o.alternate,
                            a !== null && (a.lanes |= n),
                            $c(o, n, t),
                            o = s.sibling
                        } else
                            o = s.child;
                        if (o !== null)
                            o.return = s;
                        else
                            for (o = s; o !== null; ) {
                                if (o === t) {
                                    o = null;
                                    break
                                }
                                if (s = o.sibling,
                                s !== null) {
                                    s.return = o.return,
                                    o = s;
                                    break
                                }
                                o = o.return
                            }
                        s = o
                    }
            Je(e, t, i.children, n),
            t = t.child
        }
        return t;
    case 9:
        return i = t.type,
        r = t.pendingProps.children,
        Oi(t, n),
        i = Lt(i),
        r = r(i),
        t.flags |= 1,
        Je(e, t, r, n),
        t.child;
    case 14:
        return r = t.type,
        i = Kt(r, t.pendingProps),
        i = Kt(r.type, i),
        Vp(e, t, r, i, n);
    case 15:
        return Xv(e, t, t.type, t.pendingProps, n);
    case 17:
        return r = t.type,
        i = t.pendingProps,
        i = t.elementType === r ? i : Kt(r, i),
        Ma(e, t),
        t.tag = 1,
        dt(r) ? (e = !0,
        tl(t)) : e = !1,
        Oi(t, n),
        Gv(t, r, i),
        Wc(t, r, i, n),
        Gc(null, t, r, !0, e, n);
    case 19:
        return t0(e, t, n);
    case 22:
        return qv(e, t, n)
    }
    throw Error(j(156, t.tag))
}
;
function y0(e, t) {
    return Wy(e, t)
}
function fE(e, t, n, r) {
    this.tag = e,
    this.key = n,
    this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null,
    this.index = 0,
    this.ref = null,
    this.pendingProps = t,
    this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null,
    this.mode = r,
    this.subtreeFlags = this.flags = 0,
    this.deletions = null,
    this.childLanes = this.lanes = 0,
    this.alternate = null
}
function kt(e, t, n, r) {
    return new fE(e,t,n,r)
}
function _f(e) {
    return e = e.prototype,
    !(!e || !e.isReactComponent)
}
function hE(e) {
    if (typeof e == "function")
        return _f(e) ? 1 : 0;
    if (e != null) {
        if (e = e.$$typeof,
        e === rf)
            return 11;
        if (e === sf)
            return 14
    }
    return 2
}
function gr(e, t) {
    var n = e.alternate;
    return n === null ? (n = kt(e.tag, t, e.key, e.mode),
    n.elementType = e.elementType,
    n.type = e.type,
    n.stateNode = e.stateNode,
    n.alternate = e,
    e.alternate = n) : (n.pendingProps = t,
    n.type = e.type,
    n.flags = 0,
    n.subtreeFlags = 0,
    n.deletions = null),
    n.flags = e.flags & 14680064,
    n.childLanes = e.childLanes,
    n.lanes = e.lanes,
    n.child = e.child,
    n.memoizedProps = e.memoizedProps,
    n.memoizedState = e.memoizedState,
    n.updateQueue = e.updateQueue,
    t = e.dependencies,
    n.dependencies = t === null ? null : {
        lanes: t.lanes,
        firstContext: t.firstContext
    },
    n.sibling = e.sibling,
    n.index = e.index,
    n.ref = e.ref,
    n
}
function Da(e, t, n, r, i, s) {
    var o = 2;
    if (r = e,
    typeof e == "function")
        _f(e) && (o = 1);
    else if (typeof e == "string")
        o = 5;
    else
        e: switch (e) {
        case mi:
            return Xr(n.children, i, s, t);
        case nf:
            o = 8,
            i |= 8;
            break;
        case pc:
            return e = kt(12, n, t, i | 2),
            e.elementType = pc,
            e.lanes = s,
            e;
        case mc:
            return e = kt(13, n, t, i),
            e.elementType = mc,
            e.lanes = s,
            e;
        case gc:
            return e = kt(19, n, t, i),
            e.elementType = gc,
            e.lanes = s,
            e;
        case ky:
            return Ul(n, i, s, t);
        default:
            if (typeof e == "object" && e !== null)
                switch (e.$$typeof) {
                case Ty:
                    o = 10;
                    break e;
                case Py:
                    o = 9;
                    break e;
                case rf:
                    o = 11;
                    break e;
                case sf:
                    o = 14;
                    break e;
                case Xn:
                    o = 16,
                    r = null;
                    break e
                }
            throw Error(j(130, e == null ? e : typeof e, ""))
        }
    return t = kt(o, n, t, i),
    t.elementType = e,
    t.type = r,
    t.lanes = s,
    t
}
function Xr(e, t, n, r) {
    return e = kt(7, e, r, t),
    e.lanes = n,
    e
}
function Ul(e, t, n, r) {
    return e = kt(22, e, r, t),
    e.elementType = ky,
    e.lanes = n,
    e.stateNode = {
        isHidden: !1
    },
    e
}
function zu(e, t, n) {
    return e = kt(6, e, null, t),
    e.lanes = n,
    e
}
function Bu(e, t, n) {
    return t = kt(4, e.children !== null ? e.children : [], e.key, t),
    t.lanes = n,
    t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation
    },
    t
}
function pE(e, t, n, r, i) {
    this.tag = t,
    this.containerInfo = e,
    this.finishedWork = this.pingCache = this.current = this.pendingChildren = null,
    this.timeoutHandle = -1,
    this.callbackNode = this.pendingContext = this.context = null,
    this.callbackPriority = 0,
    this.eventTimes = Su(0),
    this.expirationTimes = Su(-1),
    this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0,
    this.entanglements = Su(0),
    this.identifierPrefix = r,
    this.onRecoverableError = i,
    this.mutableSourceEagerHydrationData = null
}
function zf(e, t, n, r, i, s, o, a, l) {
    return e = new pE(e,t,n,a,l),
    t === 1 ? (t = 1,
    s === !0 && (t |= 8)) : t = 0,
    s = kt(3, null, null, t),
    e.current = s,
    s.stateNode = e,
    s.memoizedState = {
        element: r,
        isDehydrated: n,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null
    },
    Ef(s),
    e
}
function mE(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
        $$typeof: pi,
        key: r == null ? null : "" + r,
        children: e,
        containerInfo: t,
        implementation: n
    }
}
function v0(e) {
    if (!e)
        return xr;
    e = e._reactInternals;
    e: {
        if (ai(e) !== e || e.tag !== 1)
            throw Error(j(170));
        var t = e;
        do {
            switch (t.tag) {
            case 3:
                t = t.stateNode.context;
                break e;
            case 1:
                if (dt(t.type)) {
                    t = t.stateNode.__reactInternalMemoizedMergedChildContext;
                    break e
                }
            }
            t = t.return
        } while (t !== null);
        throw Error(j(171))
    }
    if (e.tag === 1) {
        var n = e.type;
        if (dt(n))
            return vv(e, n, t)
    }
    return t
}
function x0(e, t, n, r, i, s, o, a, l) {
    return e = zf(n, r, !0, e, i, s, o, a, l),
    e.context = v0(null),
    n = e.current,
    r = rt(),
    i = mr(n),
    s = Nn(r, i),
    s.callback = t ?? null,
    hr(n, s, i),
    e.current.lanes = i,
    jo(e, i, r),
    ft(e, r),
    e
}
function Wl(e, t, n, r) {
    var i = t.current
      , s = rt()
      , o = mr(i);
    return n = v0(n),
    t.context === null ? t.context = n : t.pendingContext = n,
    t = Nn(s, o),
    t.payload = {
        element: e
    },
    r = r === void 0 ? null : r,
    r !== null && (t.callback = r),
    e = hr(i, t, o),
    e !== null && (Jt(e, i, o, s),
    Aa(e, i, o)),
    o
}
function pl(e) {
    if (e = e.current,
    !e.child)
        return null;
    switch (e.child.tag) {
    case 5:
        return e.child.stateNode;
    default:
        return e.child.stateNode
    }
}
function Xp(e, t) {
    if (e = e.memoizedState,
    e !== null && e.dehydrated !== null) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t
    }
}
function Bf(e, t) {
    Xp(e, t),
    (e = e.alternate) && Xp(e, t)
}
function gE() {
    return null
}
var w0 = typeof reportError == "function" ? reportError : function(e) {
    console.error(e)
}
;
function $f(e) {
    this._internalRoot = e
}
Hl.prototype.render = $f.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null)
        throw Error(j(409));
    Wl(e, t, null, null)
}
;
Hl.prototype.unmount = $f.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        ri(function() {
            Wl(null, e, null, null)
        }),
        t[jn] = null
    }
}
;
function Hl(e) {
    this._internalRoot = e
}
Hl.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
        var t = qy();
        e = {
            blockedOn: null,
            target: e,
            priority: t
        };
        for (var n = 0; n < Zn.length && t !== 0 && t < Zn[n].priority; n++)
            ;
        Zn.splice(n, 0, e),
        n === 0 && Jy(e)
    }
}
;
function Uf(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
}
function Kl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
}
function qp() {}
function yE(e, t, n, r, i) {
    if (i) {
        if (typeof r == "function") {
            var s = r;
            r = function() {
                var u = pl(o);
                s.call(u)
            }
        }
        var o = x0(t, r, e, 0, null, !1, !1, "", qp);
        return e._reactRootContainer = o,
        e[jn] = o.current,
        so(e.nodeType === 8 ? e.parentNode : e),
        ri(),
        o
    }
    for (; i = e.lastChild; )
        e.removeChild(i);
    if (typeof r == "function") {
        var a = r;
        r = function() {
            var u = pl(l);
            a.call(u)
        }
    }
    var l = zf(e, 0, !1, null, null, !1, !1, "", qp);
    return e._reactRootContainer = l,
    e[jn] = l.current,
    so(e.nodeType === 8 ? e.parentNode : e),
    ri(function() {
        Wl(t, l, n, r)
    }),
    l
}
function Gl(e, t, n, r, i) {
    var s = n._reactRootContainer;
    if (s) {
        var o = s;
        if (typeof i == "function") {
            var a = i;
            i = function() {
                var l = pl(o);
                a.call(l)
            }
        }
        Wl(t, o, e, i)
    } else
        o = yE(n, t, e, i, r);
    return pl(o)
}
Yy = function(e) {
    switch (e.tag) {
    case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
            var n = js(t.pendingLanes);
            n !== 0 && (lf(t, n | 1),
            ft(t, Te()),
            !(te & 6) && (es = Te() + 500,
            Rr()))
        }
        break;
    case 13:
        ri(function() {
            var r = Ln(e, 1);
            if (r !== null) {
                var i = rt();
                Jt(r, e, 1, i)
            }
        }),
        Bf(e, 1)
    }
}
;
uf = function(e) {
    if (e.tag === 13) {
        var t = Ln(e, 134217728);
        if (t !== null) {
            var n = rt();
            Jt(t, e, 134217728, n)
        }
        Bf(e, 134217728)
    }
}
;
Xy = function(e) {
    if (e.tag === 13) {
        var t = mr(e)
          , n = Ln(e, t);
        if (n !== null) {
            var r = rt();
            Jt(n, e, t, r)
        }
        Bf(e, t)
    }
}
;
qy = function() {
    return se
}
;
Zy = function(e, t) {
    var n = se;
    try {
        return se = e,
        t()
    } finally {
        se = n
    }
}
;
Pc = function(e, t, n) {
    switch (t) {
    case "input":
        if (xc(e, n),
        t = n.name,
        n.type === "radio" && t != null) {
            for (n = e; n.parentNode; )
                n = n.parentNode;
            for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'),
            t = 0; t < n.length; t++) {
                var r = n[t];
                if (r !== e && r.form === e.form) {
                    var i = Fl(r);
                    if (!i)
                        throw Error(j(90));
                    Ry(r),
                    xc(r, i)
                }
            }
        }
        break;
    case "textarea":
        My(e, n);
        break;
    case "select":
        t = n.value,
        t != null && Mi(e, !!n.multiple, t, !1)
    }
}
;
Vy = If;
_y = ri;
var vE = {
    usingClientEntryPoint: !1,
    Events: [Do, xi, Fl, Iy, Fy, If]
}
  , Ps = {
    findFiberByHostInstance: Vr,
    bundleType: 0,
    version: "18.3.1",
    rendererPackageName: "react-dom"
}
  , xE = {
    bundleType: Ps.bundleType,
    version: Ps.version,
    rendererPackageName: Ps.rendererPackageName,
    rendererConfig: Ps.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: Vn.ReactCurrentDispatcher,
    findHostInstanceByFiber: function(e) {
        return e = $y(e),
        e === null ? null : e.stateNode
    },
    findFiberByHostInstance: Ps.findFiberByHostInstance || gE,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.3.1-next-f1338f8080-20240426"
};
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var pa = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!pa.isDisabled && pa.supportsFiber)
        try {
            Ll = pa.inject(xE),
            mn = pa
        } catch {}
}
bt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = vE;
bt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Uf(t))
        throw Error(j(200));
    return mE(e, t, null, n)
}
;
bt.createRoot = function(e, t) {
    if (!Uf(e))
        throw Error(j(299));
    var n = !1
      , r = ""
      , i = w0;
    return t != null && (t.unstable_strictMode === !0 && (n = !0),
    t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
    t.onRecoverableError !== void 0 && (i = t.onRecoverableError)),
    t = zf(e, 1, !1, null, null, n, !1, r, i),
    e[jn] = t.current,
    so(e.nodeType === 8 ? e.parentNode : e),
    new $f(t)
}
;
bt.findDOMNode = function(e) {
    if (e == null)
        return null;
    if (e.nodeType === 1)
        return e;
    var t = e._reactInternals;
    if (t === void 0)
        throw typeof e.render == "function" ? Error(j(188)) : (e = Object.keys(e).join(","),
        Error(j(268, e)));
    return e = $y(t),
    e = e === null ? null : e.stateNode,
    e
}
;
bt.flushSync = function(e) {
    return ri(e)
}
;
bt.hydrate = function(e, t, n) {
    if (!Kl(t))
        throw Error(j(200));
    return Gl(null, e, t, !0, n)
}
;
bt.hydrateRoot = function(e, t, n) {
    if (!Uf(e))
        throw Error(j(405));
    var r = n != null && n.hydratedSources || null
      , i = !1
      , s = ""
      , o = w0;
    if (n != null && (n.unstable_strictMode === !0 && (i = !0),
    n.identifierPrefix !== void 0 && (s = n.identifierPrefix),
    n.onRecoverableError !== void 0 && (o = n.onRecoverableError)),
    t = x0(t, null, e, 1, n ?? null, i, !1, s, o),
    e[jn] = t.current,
    so(e),
    r)
        for (e = 0; e < r.length; e++)
            n = r[e],
            i = n._getVersion,
            i = i(n._source),
            t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, i] : t.mutableSourceEagerHydrationData.push(n, i);
    return new Hl(t)
}
;
bt.render = function(e, t, n) {
    if (!Kl(t))
        throw Error(j(200));
    return Gl(null, e, t, !1, n)
}
;
bt.unmountComponentAtNode = function(e) {
    if (!Kl(e))
        throw Error(j(40));
    return e._reactRootContainer ? (ri(function() {
        Gl(null, null, e, !1, function() {
            e._reactRootContainer = null,
            e[jn] = null
        })
    }),
    !0) : !1
}
;
bt.unstable_batchedUpdates = If;
bt.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!Kl(n))
        throw Error(j(200));
    if (e == null || e._reactInternals === void 0)
        throw Error(j(38));
    return Gl(e, t, n, !1, r)
}
;
bt.version = "18.3.1-next-f1338f8080-20240426";
function S0() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
        try {
            __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(S0)
        } catch (e) {
            console.error(e)
        }
}
S0(),
Sy.exports = bt;
var Io = Sy.exports;
const b0 = ly(Io);
var E0, Zp = Io;
E0 = Zp.createRoot,
Zp.hydrateRoot;
const wE = 1
  , SE = 1e6;
let $u = 0;
function bE() {
    return $u = ($u + 1) % Number.MAX_SAFE_INTEGER,
    $u.toString()
}
const Uu = new Map
  , Jp = e => {
    if (Uu.has(e))
        return;
    const t = setTimeout( () => {
        Uu.delete(e),
        Hs({
            type: "REMOVE_TOAST",
            toastId: e
        })
    }
    , SE);
    Uu.set(e, t)
}
  , EE = (e, t) => {
    switch (t.type) {
    case "ADD_TOAST":
        return {
            ...e,
            toasts: [t.toast, ...e.toasts].slice(0, wE)
        };
    case "UPDATE_TOAST":
        return {
            ...e,
            toasts: e.toasts.map(n => n.id === t.toast.id ? {
                ...n,
                ...t.toast
            } : n)
        };
    case "DISMISS_TOAST":
        {
            const {toastId: n} = t;
            return n ? Jp(n) : e.toasts.forEach(r => {
                Jp(r.id)
            }
            ),
            {
                ...e,
                toasts: e.toasts.map(r => r.id === n || n === void 0 ? {
                    ...r,
                    open: !1
                } : r)
            }
        }
    case "REMOVE_TOAST":
        return t.toastId === void 0 ? {
            ...e,
            toasts: []
        } : {
            ...e,
            toasts: e.toasts.filter(n => n.id !== t.toastId)
        }
    }
}
  , Oa = [];
let Ia = {
    toasts: []
};
function Hs(e) {
    Ia = EE(Ia, e),
    Oa.forEach(t => {
        t(Ia)
    }
    )
}
function CE({...e}) {
    const t = bE()
      , n = i => Hs({
        type: "UPDATE_TOAST",
        toast: {
            ...i,
            id: t
        }
    })
      , r = () => Hs({
        type: "DISMISS_TOAST",
        toastId: t
    });
    return Hs({
        type: "ADD_TOAST",
        toast: {
            ...e,
            id: t,
            open: !0,
            onOpenChange: i => {
                i || r()
            }
        }
    }),
    {
        id: t,
        dismiss: r,
        update: n
    }
}
function TE() {
    const [e,t] = S.useState(Ia);
    return S.useEffect( () => (Oa.push(t),
    () => {
        const n = Oa.indexOf(t);
        n > -1 && Oa.splice(n, 1)
    }
    ), [e]),
    {
        ...e,
        toast: CE,
        dismiss: n => Hs({
            type: "DISMISS_TOAST",
            toastId: n
        })
    }
}
function Le(e, t, {checkForDefaultPrevented: n=!0}={}) {
    return function(i) {
        if (e == null || e(i),
        n === !1 || !i.defaultPrevented)
            return t == null ? void 0 : t(i)
    }
}
function em(e, t) {
    if (typeof e == "function")
        return e(t);
    e != null && (e.current = t)
}
function C0(...e) {
    return t => {
        let n = !1;
        const r = e.map(i => {
            const s = em(i, t);
            return !n && typeof s == "function" && (n = !0),
            s
        }
        );
        if (n)
            return () => {
                for (let i = 0; i < r.length; i++) {
                    const s = r[i];
                    typeof s == "function" ? s() : em(e[i], null)
                }
            }
    }
}
function rn(...e) {
    return S.useCallback(C0(...e), e)
}
function Ql(e, t=[]) {
    let n = [];
    function r(s, o) {
        const a = S.createContext(o)
          , l = n.length;
        n = [...n, o];
        const u = d => {
            var p;
            const {scope: f, children: h, ...y} = d
              , g = ((p = f == null ? void 0 : f[e]) == null ? void 0 : p[l]) || a
              , x = S.useMemo( () => y, Object.values(y));
            return w.jsx(g.Provider, {
                value: x,
                children: h
            })
        }
        ;
        u.displayName = s + "Provider";
        function c(d, f) {
            var g;
            const h = ((g = f == null ? void 0 : f[e]) == null ? void 0 : g[l]) || a
              , y = S.useContext(h);
            if (y)
                return y;
            if (o !== void 0)
                return o;
            throw new Error(`\`${d}\` must be used within \`${s}\``)
        }
        return [u, c]
    }
    const i = () => {
        const s = n.map(o => S.createContext(o));
        return function(a) {
            const l = (a == null ? void 0 : a[e]) || s;
            return S.useMemo( () => ({
                [`__scope${e}`]: {
                    ...a,
                    [e]: l
                }
            }), [a, l])
        }
    }
    ;
    return i.scopeName = e,
    [r, PE(i, ...t)]
}
function PE(...e) {
    const t = e[0];
    if (e.length === 1)
        return t;
    const n = () => {
        const r = e.map(i => ({
            useScope: i(),
            scopeName: i.scopeName
        }));
        return function(s) {
            const o = r.reduce( (a, {useScope: l, scopeName: u}) => {
                const d = l(s)[`__scope${u}`];
                return {
                    ...a,
                    ...d
                }
            }
            , {});
            return S.useMemo( () => ({
                [`__scope${t.scopeName}`]: o
            }), [o])
        }
    }
    ;
    return n.scopeName = t.scopeName,
    n
}
function ml(e) {
    const t = AE(e)
      , n = S.forwardRef( (r, i) => {
        const {children: s, ...o} = r
          , a = S.Children.toArray(s)
          , l = a.find(NE);
        if (l) {
            const u = l.props.children
              , c = a.map(d => d === l ? S.Children.count(u) > 1 ? S.Children.only(null) : S.isValidElement(u) ? u.props.children : null : d);
            return w.jsx(t, {
                ...o,
                ref: i,
                children: S.isValidElement(u) ? S.cloneElement(u, void 0, c) : null
            })
        }
        return w.jsx(t, {
            ...o,
            ref: i,
            children: s
        })
    }
    );
    return n.displayName = `${e}.Slot`,
    n
}
var kE = ml("Slot");
function AE(e) {
    const t = S.forwardRef( (n, r) => {
        const {children: i, ...s} = n;
        if (S.isValidElement(i)) {
            const o = jE(i)
              , a = ME(s, i.props);
            return i.type !== S.Fragment && (a.ref = r ? C0(r, o) : o),
            S.cloneElement(i, a)
        }
        return S.Children.count(i) > 1 ? S.Children.only(null) : null
    }
    );
    return t.displayName = `${e}.SlotClone`,
    t
}
var T0 = Symbol("radix.slottable");
function RE(e) {
    const t = ({children: n}) => w.jsx(w.Fragment, {
        children: n
    });
    return t.displayName = `${e}.Slottable`,
    t.__radixId = T0,
    t
}
function NE(e) {
    return S.isValidElement(e) && typeof e.type == "function" && "__radixId"in e.type && e.type.__radixId === T0
}
function ME(e, t) {
    const n = {
        ...t
    };
    for (const r in t) {
        const i = e[r]
          , s = t[r];
        /^on[A-Z]/.test(r) ? i && s ? n[r] = (...a) => {
            const l = s(...a);
            return i(...a),
            l
        }
        : i && (n[r] = i) : r === "style" ? n[r] = {
            ...i,
            ...s
        } : r === "className" && (n[r] = [i, s].filter(Boolean).join(" "))
    }
    return {
        ...e,
        ...n
    }
}
function jE(e) {
    var r, i;
    let t = (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : r.get
      , n = t && "isReactWarning"in t && t.isReactWarning;
    return n ? e.ref : (t = (i = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : i.get,
    n = t && "isReactWarning"in t && t.isReactWarning,
    n ? e.props.ref : e.props.ref || e.ref)
}
function LE(e) {
    const t = e + "CollectionProvider"
      , [n,r] = Ql(t)
      , [i,s] = n(t, {
        collectionRef: {
            current: null
        },
        itemMap: new Map
    })
      , o = g => {
        const {scope: x, children: p} = g
          , m = O.useRef(null)
          , v = O.useRef(new Map).current;
        return w.jsx(i, {
            scope: x,
            itemMap: v,
            collectionRef: m,
            children: p
        })
    }
    ;
    o.displayName = t;
    const a = e + "CollectionSlot"
      , l = ml(a)
      , u = O.forwardRef( (g, x) => {
        const {scope: p, children: m} = g
          , v = s(a, p)
          , b = rn(x, v.collectionRef);
        return w.jsx(l, {
            ref: b,
            children: m
        })
    }
    );
    u.displayName = a;
    const c = e + "CollectionItemSlot"
      , d = "data-radix-collection-item"
      , f = ml(c)
      , h = O.forwardRef( (g, x) => {
        const {scope: p, children: m, ...v} = g
          , b = O.useRef(null)
          , E = rn(x, b)
          , C = s(c, p);
        return O.useEffect( () => (C.itemMap.set(b, {
            ref: b,
            ...v
        }),
        () => void C.itemMap.delete(b))),
        w.jsx(f, {
            [d]: "",
            ref: E,
            children: m
        })
    }
    );
    h.displayName = c;
    function y(g) {
        const x = s(e + "CollectionConsumer", g);
        return O.useCallback( () => {
            const m = x.collectionRef.current;
            if (!m)
                return [];
            const v = Array.from(m.querySelectorAll(`[${d}]`));
            return Array.from(x.itemMap.values()).sort( (C, T) => v.indexOf(C.ref.current) - v.indexOf(T.ref.current))
        }
        , [x.collectionRef, x.itemMap])
    }
    return [{
        Provider: o,
        Slot: u,
        ItemSlot: h
    }, y, r]
}
var DE = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"]
  , ht = DE.reduce( (e, t) => {
    const n = ml(`Primitive.${t}`)
      , r = S.forwardRef( (i, s) => {
        const {asChild: o, ...a} = i
          , l = o ? n : t;
        return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0),
        w.jsx(l, {
            ...a,
            ref: s
        })
    }
    );
    return r.displayName = `Primitive.${t}`,
    {
        ...e,
        [t]: r
    }
}
, {});
function P0(e, t) {
    e && Io.flushSync( () => e.dispatchEvent(t))
}
function wr(e) {
    const t = S.useRef(e);
    return S.useEffect( () => {
        t.current = e
    }
    ),
    S.useMemo( () => (...n) => {
        var r;
        return (r = t.current) == null ? void 0 : r.call(t, ...n)
    }
    , [])
}
function OE(e, t=globalThis == null ? void 0 : globalThis.document) {
    const n = wr(e);
    S.useEffect( () => {
        const r = i => {
            i.key === "Escape" && n(i)
        }
        ;
        return t.addEventListener("keydown", r, {
            capture: !0
        }),
        () => t.removeEventListener("keydown", r, {
            capture: !0
        })
    }
    , [n, t])
}
var IE = "DismissableLayer", sd = "dismissableLayer.update", FE = "dismissableLayer.pointerDownOutside", VE = "dismissableLayer.focusOutside", tm, k0 = S.createContext({
    layers: new Set,
    layersWithOutsidePointerEventsDisabled: new Set,
    branches: new Set
}), Wf = S.forwardRef( (e, t) => {
    const {disableOutsidePointerEvents: n=!1, onEscapeKeyDown: r, onPointerDownOutside: i, onFocusOutside: s, onInteractOutside: o, onDismiss: a, ...l} = e
      , u = S.useContext(k0)
      , [c,d] = S.useState(null)
      , f = (c == null ? void 0 : c.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document)
      , [,h] = S.useState({})
      , y = rn(t, T => d(T))
      , g = Array.from(u.layers)
      , [x] = [...u.layersWithOutsidePointerEventsDisabled].slice(-1)
      , p = g.indexOf(x)
      , m = c ? g.indexOf(c) : -1
      , v = u.layersWithOutsidePointerEventsDisabled.size > 0
      , b = m >= p
      , E = zE(T => {
        const P = T.target
          , R = [...u.branches].some(M => M.contains(P));
        !b || R || (i == null || i(T),
        o == null || o(T),
        T.defaultPrevented || a == null || a())
    }
    , f)
      , C = BE(T => {
        const P = T.target;
        [...u.branches].some(M => M.contains(P)) || (s == null || s(T),
        o == null || o(T),
        T.defaultPrevented || a == null || a())
    }
    , f);
    return OE(T => {
        m === u.layers.size - 1 && (r == null || r(T),
        !T.defaultPrevented && a && (T.preventDefault(),
        a()))
    }
    , f),
    S.useEffect( () => {
        if (c)
            return n && (u.layersWithOutsidePointerEventsDisabled.size === 0 && (tm = f.body.style.pointerEvents,
            f.body.style.pointerEvents = "none"),
            u.layersWithOutsidePointerEventsDisabled.add(c)),
            u.layers.add(c),
            nm(),
            () => {
                n && u.layersWithOutsidePointerEventsDisabled.size === 1 && (f.body.style.pointerEvents = tm)
            }
    }
    , [c, f, n, u]),
    S.useEffect( () => () => {
        c && (u.layers.delete(c),
        u.layersWithOutsidePointerEventsDisabled.delete(c),
        nm())
    }
    , [c, u]),
    S.useEffect( () => {
        const T = () => h({});
        return document.addEventListener(sd, T),
        () => document.removeEventListener(sd, T)
    }
    , []),
    w.jsx(ht.div, {
        ...l,
        ref: y,
        style: {
            pointerEvents: v ? b ? "auto" : "none" : void 0,
            ...e.style
        },
        onFocusCapture: Le(e.onFocusCapture, C.onFocusCapture),
        onBlurCapture: Le(e.onBlurCapture, C.onBlurCapture),
        onPointerDownCapture: Le(e.onPointerDownCapture, E.onPointerDownCapture)
    })
}
);
Wf.displayName = IE;
var _E = "DismissableLayerBranch"
  , A0 = S.forwardRef( (e, t) => {
    const n = S.useContext(k0)
      , r = S.useRef(null)
      , i = rn(t, r);
    return S.useEffect( () => {
        const s = r.current;
        if (s)
            return n.branches.add(s),
            () => {
                n.branches.delete(s)
            }
    }
    , [n.branches]),
    w.jsx(ht.div, {
        ...e,
        ref: i
    })
}
);
A0.displayName = _E;
function zE(e, t=globalThis == null ? void 0 : globalThis.document) {
    const n = wr(e)
      , r = S.useRef(!1)
      , i = S.useRef( () => {}
    );
    return S.useEffect( () => {
        const s = a => {
            if (a.target && !r.current) {
                let l = function() {
                    R0(FE, n, u, {
                        discrete: !0
                    })
                };
                const u = {
                    originalEvent: a
                };
                a.pointerType === "touch" ? (t.removeEventListener("click", i.current),
                i.current = l,
                t.addEventListener("click", i.current, {
                    once: !0
                })) : l()
            } else
                t.removeEventListener("click", i.current);
            r.current = !1
        }
          , o = window.setTimeout( () => {
            t.addEventListener("pointerdown", s)
        }
        , 0);
        return () => {
            window.clearTimeout(o),
            t.removeEventListener("pointerdown", s),
            t.removeEventListener("click", i.current)
        }
    }
    , [t, n]),
    {
        onPointerDownCapture: () => r.current = !0
    }
}
function BE(e, t=globalThis == null ? void 0 : globalThis.document) {
    const n = wr(e)
      , r = S.useRef(!1);
    return S.useEffect( () => {
        const i = s => {
            s.target && !r.current && R0(VE, n, {
                originalEvent: s
            }, {
                discrete: !1
            })
        }
        ;
        return t.addEventListener("focusin", i),
        () => t.removeEventListener("focusin", i)
    }
    , [t, n]),
    {
        onFocusCapture: () => r.current = !0,
        onBlurCapture: () => r.current = !1
    }
}
function nm() {
    const e = new CustomEvent(sd);
    document.dispatchEvent(e)
}
function R0(e, t, n, {discrete: r}) {
    const i = n.originalEvent.target
      , s = new CustomEvent(e,{
        bubbles: !1,
        cancelable: !0,
        detail: n
    });
    t && i.addEventListener(e, t, {
        once: !0
    }),
    r ? P0(i, s) : i.dispatchEvent(s)
}
var $E = Wf
  , UE = A0
  , Sr = globalThis != null && globalThis.document ? S.useLayoutEffect : () => {}
  , WE = "Portal"
  , N0 = S.forwardRef( (e, t) => {
    var a;
    const {container: n, ...r} = e
      , [i,s] = S.useState(!1);
    Sr( () => s(!0), []);
    const o = n || i && ((a = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : a.body);
    return o ? b0.createPortal(w.jsx(ht.div, {
        ...r,
        ref: t
    }), o) : null
}
);
N0.displayName = WE;
function HE(e, t) {
    return S.useReducer( (n, r) => t[n][r] ?? n, e)
}
var Hf = e => {
    const {present: t, children: n} = e
      , r = KE(t)
      , i = typeof n == "function" ? n({
        present: r.isPresent
    }) : S.Children.only(n)
      , s = rn(r.ref, GE(i));
    return typeof n == "function" || r.isPresent ? S.cloneElement(i, {
        ref: s
    }) : null
}
;
Hf.displayName = "Presence";
function KE(e) {
    const [t,n] = S.useState()
      , r = S.useRef(null)
      , i = S.useRef(e)
      , s = S.useRef("none")
      , o = e ? "mounted" : "unmounted"
      , [a,l] = HE(o, {
        mounted: {
            UNMOUNT: "unmounted",
            ANIMATION_OUT: "unmountSuspended"
        },
        unmountSuspended: {
            MOUNT: "mounted",
            ANIMATION_END: "unmounted"
        },
        unmounted: {
            MOUNT: "mounted"
        }
    });
    return S.useEffect( () => {
        const u = ma(r.current);
        s.current = a === "mounted" ? u : "none"
    }
    , [a]),
    Sr( () => {
        const u = r.current
          , c = i.current;
        if (c !== e) {
            const f = s.current
              , h = ma(u);
            e ? l("MOUNT") : h === "none" || (u == null ? void 0 : u.display) === "none" ? l("UNMOUNT") : l(c && f !== h ? "ANIMATION_OUT" : "UNMOUNT"),
            i.current = e
        }
    }
    , [e, l]),
    Sr( () => {
        if (t) {
            let u;
            const c = t.ownerDocument.defaultView ?? window
              , d = h => {
                const g = ma(r.current).includes(h.animationName);
                if (h.target === t && g && (l("ANIMATION_END"),
                !i.current)) {
                    const x = t.style.animationFillMode;
                    t.style.animationFillMode = "forwards",
                    u = c.setTimeout( () => {
                        t.style.animationFillMode === "forwards" && (t.style.animationFillMode = x)
                    }
                    )
                }
            }
              , f = h => {
                h.target === t && (s.current = ma(r.current))
            }
            ;
            return t.addEventListener("animationstart", f),
            t.addEventListener("animationcancel", d),
            t.addEventListener("animationend", d),
            () => {
                c.clearTimeout(u),
                t.removeEventListener("animationstart", f),
                t.removeEventListener("animationcancel", d),
                t.removeEventListener("animationend", d)
            }
        } else
            l("ANIMATION_END")
    }
    , [t, l]),
    {
        isPresent: ["mounted", "unmountSuspended"].includes(a),
        ref: S.useCallback(u => {
            r.current = u ? getComputedStyle(u) : null,
            n(u)
        }
        , [])
    }
}
function ma(e) {
    return (e == null ? void 0 : e.animationName) || "none"
}
function GE(e) {
    var r, i;
    let t = (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : r.get
      , n = t && "isReactWarning"in t && t.isReactWarning;
    return n ? e.ref : (t = (i = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : i.get,
    n = t && "isReactWarning"in t && t.isReactWarning,
    n ? e.props.ref : e.props.ref || e.ref)
}
var QE = xy[" useInsertionEffect ".trim().toString()] || Sr;
function YE({prop: e, defaultProp: t, onChange: n= () => {}
, caller: r}) {
    const [i,s,o] = XE({
        defaultProp: t,
        onChange: n
    })
      , a = e !== void 0
      , l = a ? e : i;
    {
        const c = S.useRef(e !== void 0);
        S.useEffect( () => {
            const d = c.current;
            d !== a && console.warn(`${r} is changing from ${d ? "controlled" : "uncontrolled"} to ${a ? "controlled" : "uncontrolled"}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`),
            c.current = a
        }
        , [a, r])
    }
    const u = S.useCallback(c => {
        var d;
        if (a) {
            const f = qE(c) ? c(e) : c;
            f !== e && ((d = o.current) == null || d.call(o, f))
        } else
            s(c)
    }
    , [a, e, s, o]);
    return [l, u]
}
function XE({defaultProp: e, onChange: t}) {
    const [n,r] = S.useState(e)
      , i = S.useRef(n)
      , s = S.useRef(t);
    return QE( () => {
        s.current = t
    }
    , [t]),
    S.useEffect( () => {
        var o;
        i.current !== n && ((o = s.current) == null || o.call(s, n),
        i.current = n)
    }
    , [n, i]),
    [n, r, s]
}
function qE(e) {
    return typeof e == "function"
}
var ZE = Object.freeze({
    position: "absolute",
    border: 0,
    width: 1,
    height: 1,
    padding: 0,
    margin: -1,
    overflow: "hidden",
    clip: "rect(0, 0, 0, 0)",
    whiteSpace: "nowrap",
    wordWrap: "normal"
})
  , JE = "VisuallyHidden"
  , Yl = S.forwardRef( (e, t) => w.jsx(ht.span, {
    ...e,
    ref: t,
    style: {
        ...ZE,
        ...e.style
    }
}));
Yl.displayName = JE;
var eC = Yl
  , Kf = "ToastProvider"
  , [Gf,tC,nC] = LE("Toast")
  , [M0,KL] = Ql("Toast", [nC])
  , [rC,Xl] = M0(Kf)
  , j0 = e => {
    const {__scopeToast: t, label: n="Notification", duration: r=5e3, swipeDirection: i="right", swipeThreshold: s=50, children: o} = e
      , [a,l] = S.useState(null)
      , [u,c] = S.useState(0)
      , d = S.useRef(!1)
      , f = S.useRef(!1);
    return n.trim() || console.error(`Invalid prop \`label\` supplied to \`${Kf}\`. Expected non-empty \`string\`.`),
    w.jsx(Gf.Provider, {
        scope: t,
        children: w.jsx(rC, {
            scope: t,
            label: n,
            duration: r,
            swipeDirection: i,
            swipeThreshold: s,
            toastCount: u,
            viewport: a,
            onViewportChange: l,
            onToastAdd: S.useCallback( () => c(h => h + 1), []),
            onToastRemove: S.useCallback( () => c(h => h - 1), []),
            isFocusedToastEscapeKeyDownRef: d,
            isClosePausedRef: f,
            children: o
        })
    })
}
;
j0.displayName = Kf;
var L0 = "ToastViewport"
  , iC = ["F8"]
  , od = "toast.viewportPause"
  , ad = "toast.viewportResume"
  , D0 = S.forwardRef( (e, t) => {
    const {__scopeToast: n, hotkey: r=iC, label: i="Notifications ({hotkey})", ...s} = e
      , o = Xl(L0, n)
      , a = tC(n)
      , l = S.useRef(null)
      , u = S.useRef(null)
      , c = S.useRef(null)
      , d = S.useRef(null)
      , f = rn(t, d, o.onViewportChange)
      , h = r.join("+").replace(/Key/g, "").replace(/Digit/g, "")
      , y = o.toastCount > 0;
    S.useEffect( () => {
        const x = p => {
            var v;
            r.length !== 0 && r.every(b => p[b] || p.code === b) && ((v = d.current) == null || v.focus())
        }
        ;
        return document.addEventListener("keydown", x),
        () => document.removeEventListener("keydown", x)
    }
    , [r]),
    S.useEffect( () => {
        const x = l.current
          , p = d.current;
        if (y && x && p) {
            const m = () => {
                if (!o.isClosePausedRef.current) {
                    const C = new CustomEvent(od);
                    p.dispatchEvent(C),
                    o.isClosePausedRef.current = !0
                }
            }
              , v = () => {
                if (o.isClosePausedRef.current) {
                    const C = new CustomEvent(ad);
                    p.dispatchEvent(C),
                    o.isClosePausedRef.current = !1
                }
            }
              , b = C => {
                !x.contains(C.relatedTarget) && v()
            }
              , E = () => {
                x.contains(document.activeElement) || v()
            }
            ;
            return x.addEventListener("focusin", m),
            x.addEventListener("focusout", b),
            x.addEventListener("pointermove", m),
            x.addEventListener("pointerleave", E),
            window.addEventListener("blur", m),
            window.addEventListener("focus", v),
            () => {
                x.removeEventListener("focusin", m),
                x.removeEventListener("focusout", b),
                x.removeEventListener("pointermove", m),
                x.removeEventListener("pointerleave", E),
                window.removeEventListener("blur", m),
                window.removeEventListener("focus", v)
            }
        }
    }
    , [y, o.isClosePausedRef]);
    const g = S.useCallback( ({tabbingDirection: x}) => {
        const m = a().map(v => {
            const b = v.ref.current
              , E = [b, ...yC(b)];
            return x === "forwards" ? E : E.reverse()
        }
        );
        return (x === "forwards" ? m.reverse() : m).flat()
    }
    , [a]);
    return S.useEffect( () => {
        const x = d.current;
        if (x) {
            const p = m => {
                var E, C, T;
                const v = m.altKey || m.ctrlKey || m.metaKey;
                if (m.key === "Tab" && !v) {
                    const P = document.activeElement
                      , R = m.shiftKey;
                    if (m.target === x && R) {
                        (E = u.current) == null || E.focus();
                        return
                    }
                    const L = g({
                        tabbingDirection: R ? "backwards" : "forwards"
                    })
                      , W = L.findIndex(D => D === P);
                    Wu(L.slice(W + 1)) ? m.preventDefault() : R ? (C = u.current) == null || C.focus() : (T = c.current) == null || T.focus()
                }
            }
            ;
            return x.addEventListener("keydown", p),
            () => x.removeEventListener("keydown", p)
        }
    }
    , [a, g]),
    w.jsxs(UE, {
        ref: l,
        role: "region",
        "aria-label": i.replace("{hotkey}", h),
        tabIndex: -1,
        style: {
            pointerEvents: y ? void 0 : "none"
        },
        children: [y && w.jsx(ld, {
            ref: u,
            onFocusFromOutsideViewport: () => {
                const x = g({
                    tabbingDirection: "forwards"
                });
                Wu(x)
            }
        }), w.jsx(Gf.Slot, {
            scope: n,
            children: w.jsx(ht.ol, {
                tabIndex: -1,
                ...s,
                ref: f
            })
        }), y && w.jsx(ld, {
            ref: c,
            onFocusFromOutsideViewport: () => {
                const x = g({
                    tabbingDirection: "backwards"
                });
                Wu(x)
            }
        })]
    })
}
);
D0.displayName = L0;
var O0 = "ToastFocusProxy"
  , ld = S.forwardRef( (e, t) => {
    const {__scopeToast: n, onFocusFromOutsideViewport: r, ...i} = e
      , s = Xl(O0, n);
    return w.jsx(Yl, {
        "aria-hidden": !0,
        tabIndex: 0,
        ...i,
        ref: t,
        style: {
            position: "fixed"
        },
        onFocus: o => {
            var u;
            const a = o.relatedTarget;
            !((u = s.viewport) != null && u.contains(a)) && r()
        }
    })
}
);
ld.displayName = O0;
var Fo = "Toast"
  , sC = "toast.swipeStart"
  , oC = "toast.swipeMove"
  , aC = "toast.swipeCancel"
  , lC = "toast.swipeEnd"
  , I0 = S.forwardRef( (e, t) => {
    const {forceMount: n, open: r, defaultOpen: i, onOpenChange: s, ...o} = e
      , [a,l] = YE({
        prop: r,
        defaultProp: i ?? !0,
        onChange: s,
        caller: Fo
    });
    return w.jsx(Hf, {
        present: n || a,
        children: w.jsx(dC, {
            open: a,
            ...o,
            ref: t,
            onClose: () => l(!1),
            onPause: wr(e.onPause),
            onResume: wr(e.onResume),
            onSwipeStart: Le(e.onSwipeStart, u => {
                u.currentTarget.setAttribute("data-swipe", "start")
            }
            ),
            onSwipeMove: Le(e.onSwipeMove, u => {
                const {x: c, y: d} = u.detail.delta;
                u.currentTarget.setAttribute("data-swipe", "move"),
                u.currentTarget.style.setProperty("--radix-toast-swipe-move-x", `${c}px`),
                u.currentTarget.style.setProperty("--radix-toast-swipe-move-y", `${d}px`)
            }
            ),
            onSwipeCancel: Le(e.onSwipeCancel, u => {
                u.currentTarget.setAttribute("data-swipe", "cancel"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-end-x"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-end-y")
            }
            ),
            onSwipeEnd: Le(e.onSwipeEnd, u => {
                const {x: c, y: d} = u.detail.delta;
                u.currentTarget.setAttribute("data-swipe", "end"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
                u.currentTarget.style.setProperty("--radix-toast-swipe-end-x", `${c}px`),
                u.currentTarget.style.setProperty("--radix-toast-swipe-end-y", `${d}px`),
                l(!1)
            }
            )
        })
    })
}
);
I0.displayName = Fo;
var [uC,cC] = M0(Fo, {
    onClose() {}
})
  , dC = S.forwardRef( (e, t) => {
    const {__scopeToast: n, type: r="foreground", duration: i, open: s, onClose: o, onEscapeKeyDown: a, onPause: l, onResume: u, onSwipeStart: c, onSwipeMove: d, onSwipeCancel: f, onSwipeEnd: h, ...y} = e
      , g = Xl(Fo, n)
      , [x,p] = S.useState(null)
      , m = rn(t, D => p(D))
      , v = S.useRef(null)
      , b = S.useRef(null)
      , E = i || g.duration
      , C = S.useRef(0)
      , T = S.useRef(E)
      , P = S.useRef(0)
      , {onToastAdd: R, onToastRemove: M} = g
      , F = wr( () => {
        var K;
        (x == null ? void 0 : x.contains(document.activeElement)) && ((K = g.viewport) == null || K.focus()),
        o()
    }
    )
      , L = S.useCallback(D => {
        !D || D === 1 / 0 || (window.clearTimeout(P.current),
        C.current = new Date().getTime(),
        P.current = window.setTimeout(F, D))
    }
    , [F]);
    S.useEffect( () => {
        const D = g.viewport;
        if (D) {
            const K = () => {
                L(T.current),
                u == null || u()
            }
              , U = () => {
                const H = new Date().getTime() - C.current;
                T.current = T.current - H,
                window.clearTimeout(P.current),
                l == null || l()
            }
            ;
            return D.addEventListener(od, U),
            D.addEventListener(ad, K),
            () => {
                D.removeEventListener(od, U),
                D.removeEventListener(ad, K)
            }
        }
    }
    , [g.viewport, E, l, u, L]),
    S.useEffect( () => {
        s && !g.isClosePausedRef.current && L(E)
    }
    , [s, E, g.isClosePausedRef, L]),
    S.useEffect( () => (R(),
    () => M()), [R, M]);
    const W = S.useMemo( () => x ? U0(x) : null, [x]);
    return g.viewport ? w.jsxs(w.Fragment, {
        children: [W && w.jsx(fC, {
            __scopeToast: n,
            role: "status",
            "aria-live": r === "foreground" ? "assertive" : "polite",
            "aria-atomic": !0,
            children: W
        }), w.jsx(uC, {
            scope: n,
            onClose: F,
            children: Io.createPortal(w.jsx(Gf.ItemSlot, {
                scope: n,
                children: w.jsx($E, {
                    asChild: !0,
                    onEscapeKeyDown: Le(a, () => {
                        g.isFocusedToastEscapeKeyDownRef.current || F(),
                        g.isFocusedToastEscapeKeyDownRef.current = !1
                    }
                    ),
                    children: w.jsx(ht.li, {
                        role: "status",
                        "aria-live": "off",
                        "aria-atomic": !0,
                        tabIndex: 0,
                        "data-state": s ? "open" : "closed",
                        "data-swipe-direction": g.swipeDirection,
                        ...y,
                        ref: m,
                        style: {
                            userSelect: "none",
                            touchAction: "none",
                            ...e.style
                        },
                        onKeyDown: Le(e.onKeyDown, D => {
                            D.key === "Escape" && (a == null || a(D.nativeEvent),
                            D.nativeEvent.defaultPrevented || (g.isFocusedToastEscapeKeyDownRef.current = !0,
                            F()))
                        }
                        ),
                        onPointerDown: Le(e.onPointerDown, D => {
                            D.button === 0 && (v.current = {
                                x: D.clientX,
                                y: D.clientY
                            })
                        }
                        ),
                        onPointerMove: Le(e.onPointerMove, D => {
                            if (!v.current)
                                return;
                            const K = D.clientX - v.current.x
                              , U = D.clientY - v.current.y
                              , H = !!b.current
                              , k = ["left", "right"].includes(g.swipeDirection)
                              , A = ["left", "up"].includes(g.swipeDirection) ? Math.min : Math.max
                              , I = k ? A(0, K) : 0
                              , $ = k ? 0 : A(0, U)
                              , B = D.pointerType === "touch" ? 10 : 2
                              , Y = {
                                x: I,
                                y: $
                            }
                              , G = {
                                originalEvent: D,
                                delta: Y
                            };
                            H ? (b.current = Y,
                            ga(oC, d, G, {
                                discrete: !1
                            })) : rm(Y, g.swipeDirection, B) ? (b.current = Y,
                            ga(sC, c, G, {
                                discrete: !1
                            }),
                            D.target.setPointerCapture(D.pointerId)) : (Math.abs(K) > B || Math.abs(U) > B) && (v.current = null)
                        }
                        ),
                        onPointerUp: Le(e.onPointerUp, D => {
                            const K = b.current
                              , U = D.target;
                            if (U.hasPointerCapture(D.pointerId) && U.releasePointerCapture(D.pointerId),
                            b.current = null,
                            v.current = null,
                            K) {
                                const H = D.currentTarget
                                  , k = {
                                    originalEvent: D,
                                    delta: K
                                };
                                rm(K, g.swipeDirection, g.swipeThreshold) ? ga(lC, h, k, {
                                    discrete: !0
                                }) : ga(aC, f, k, {
                                    discrete: !0
                                }),
                                H.addEventListener("click", A => A.preventDefault(), {
                                    once: !0
                                })
                            }
                        }
                        )
                    })
                })
            }), g.viewport)
        })]
    }) : null
}
)
  , fC = e => {
    const {__scopeToast: t, children: n, ...r} = e
      , i = Xl(Fo, t)
      , [s,o] = S.useState(!1)
      , [a,l] = S.useState(!1);
    return mC( () => o(!0)),
    S.useEffect( () => {
        const u = window.setTimeout( () => l(!0), 1e3);
        return () => window.clearTimeout(u)
    }
    , []),
    a ? null : w.jsx(N0, {
        asChild: !0,
        children: w.jsx(Yl, {
            ...r,
            children: s && w.jsxs(w.Fragment, {
                children: [i.label, " ", n]
            })
        })
    })
}
  , hC = "ToastTitle"
  , F0 = S.forwardRef( (e, t) => {
    const {__scopeToast: n, ...r} = e;
    return w.jsx(ht.div, {
        ...r,
        ref: t
    })
}
);
F0.displayName = hC;
var pC = "ToastDescription"
  , V0 = S.forwardRef( (e, t) => {
    const {__scopeToast: n, ...r} = e;
    return w.jsx(ht.div, {
        ...r,
        ref: t
    })
}
);
V0.displayName = pC;
var _0 = "ToastAction"
  , z0 = S.forwardRef( (e, t) => {
    const {altText: n, ...r} = e;
    return n.trim() ? w.jsx($0, {
        altText: n,
        asChild: !0,
        children: w.jsx(Qf, {
            ...r,
            ref: t
        })
    }) : (console.error(`Invalid prop \`altText\` supplied to \`${_0}\`. Expected non-empty \`string\`.`),
    null)
}
);
z0.displayName = _0;
var B0 = "ToastClose"
  , Qf = S.forwardRef( (e, t) => {
    const {__scopeToast: n, ...r} = e
      , i = cC(B0, n);
    return w.jsx($0, {
        asChild: !0,
        children: w.jsx(ht.button, {
            type: "button",
            ...r,
            ref: t,
            onClick: Le(e.onClick, i.onClose)
        })
    })
}
);
Qf.displayName = B0;
var $0 = S.forwardRef( (e, t) => {
    const {__scopeToast: n, altText: r, ...i} = e;
    return w.jsx(ht.div, {
        "data-radix-toast-announce-exclude": "",
        "data-radix-toast-announce-alt": r || void 0,
        ...i,
        ref: t
    })
}
);
function U0(e) {
    const t = [];
    return Array.from(e.childNodes).forEach(r => {
        if (r.nodeType === r.TEXT_NODE && r.textContent && t.push(r.textContent),
        gC(r)) {
            const i = r.ariaHidden || r.hidden || r.style.display === "none"
              , s = r.dataset.radixToastAnnounceExclude === "";
            if (!i)
                if (s) {
                    const o = r.dataset.radixToastAnnounceAlt;
                    o && t.push(o)
                } else
                    t.push(...U0(r))
        }
    }
    ),
    t
}
function ga(e, t, n, {discrete: r}) {
    const i = n.originalEvent.currentTarget
      , s = new CustomEvent(e,{
        bubbles: !0,
        cancelable: !0,
        detail: n
    });
    t && i.addEventListener(e, t, {
        once: !0
    }),
    r ? P0(i, s) : i.dispatchEvent(s)
}
var rm = (e, t, n=0) => {
    const r = Math.abs(e.x)
      , i = Math.abs(e.y)
      , s = r > i;
    return t === "left" || t === "right" ? s && r > n : !s && i > n
}
;
function mC(e= () => {}
) {
    const t = wr(e);
    Sr( () => {
        let n = 0
          , r = 0;
        return n = window.requestAnimationFrame( () => r = window.requestAnimationFrame(t)),
        () => {
            window.cancelAnimationFrame(n),
            window.cancelAnimationFrame(r)
        }
    }
    , [t])
}
function gC(e) {
    return e.nodeType === e.ELEMENT_NODE
}
function yC(e) {
    const t = []
      , n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
        acceptNode: r => {
            const i = r.tagName === "INPUT" && r.type === "hidden";
            return r.disabled || r.hidden || i ? NodeFilter.FILTER_SKIP : r.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
        }
    });
    for (; n.nextNode(); )
        t.push(n.currentNode);
    return t
}
function Wu(e) {
    const t = document.activeElement;
    return e.some(n => n === t ? !0 : (n.focus(),
    document.activeElement !== t))
}
var vC = j0
  , W0 = D0
  , H0 = I0
  , K0 = F0
  , G0 = V0
  , Q0 = z0
  , Y0 = Qf;
function X0(e) {
    var t, n, r = "";
    if (typeof e == "string" || typeof e == "number")
        r += e;
    else if (typeof e == "object")
        if (Array.isArray(e)) {
            var i = e.length;
            for (t = 0; t < i; t++)
                e[t] && (n = X0(e[t])) && (r && (r += " "),
                r += n)
        } else
            for (n in e)
                e[n] && (r && (r += " "),
                r += n);
    return r
}
function q0() {
    for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++)
        (e = arguments[n]) && (t = X0(e)) && (r && (r += " "),
        r += t);
    return r
}
const im = e => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e
  , sm = q0
  , Z0 = (e, t) => n => {
    var r;
    if ((t == null ? void 0 : t.variants) == null)
        return sm(e, n == null ? void 0 : n.class, n == null ? void 0 : n.className);
    const {variants: i, defaultVariants: s} = t
      , o = Object.keys(i).map(u => {
        const c = n == null ? void 0 : n[u]
          , d = s == null ? void 0 : s[u];
        if (c === null)
            return null;
        const f = im(c) || im(d);
        return i[u][f]
    }
    )
      , a = n && Object.entries(n).reduce( (u, c) => {
        let[d,f] = c;
        return f === void 0 || (u[d] = f),
        u
    }
    , {})
      , l = t == null || (r = t.compoundVariants) === null || r === void 0 ? void 0 : r.reduce( (u, c) => {
        let {class: d, className: f, ...h} = c;
        return Object.entries(h).every(y => {
            let[g,x] = y;
            return Array.isArray(x) ? x.includes({
                ...s,
                ...a
            }[g]) : {
                ...s,
                ...a
            }[g] === x
        }
        ) ? [...u, d, f] : u
    }
    , []);
    return sm(e, o, l, n == null ? void 0 : n.class, n == null ? void 0 : n.className)
}
;
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xC = e => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()
  , J0 = (...e) => e.filter( (t, n, r) => !!t && t.trim() !== "" && r.indexOf(t) === n).join(" ").trim();
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var wC = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const SC = S.forwardRef( ({color: e="currentColor", size: t=24, strokeWidth: n=2, absoluteStrokeWidth: r, className: i="", children: s, iconNode: o, ...a}, l) => S.createElement("svg", {
    ref: l,
    ...wC,
    width: t,
    height: t,
    stroke: e,
    strokeWidth: r ? Number(n) * 24 / Number(t) : n,
    className: J0("lucide", i),
    ...a
}, [...o.map( ([u,c]) => S.createElement(u, c)), ...Array.isArray(s) ? s : [s]]));
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ve = (e, t) => {
    const n = S.forwardRef( ({className: r, ...i}, s) => S.createElement(SC, {
        ref: s,
        iconNode: t,
        className: J0(`lucide-${xC(e)}`, r),
        ...i
    }));
    return n.displayName = `${e}`,
    n
}
;
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bC = Ve("ArrowLeft", [["path", {
    d: "m12 19-7-7 7-7",
    key: "1l729n"
}], ["path", {
    d: "M19 12H5",
    key: "x3x0zl"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const EC = Ve("ArrowRight", [["path", {
    d: "M5 12h14",
    key: "1ays0h"
}], ["path", {
    d: "m12 5 7 7-7 7",
    key: "xquz4c"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const CC = Ve("Award", [["path", {
    d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
    key: "1yiouv"
}], ["circle", {
    cx: "12",
    cy: "8",
    r: "6",
    key: "1vp47v"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const TC = Ve("Check", [["path", {
    d: "M20 6 9 17l-5-5",
    key: "1gmf2c"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const PC = Ve("ChevronLeft", [["path", {
    d: "m15 18-6-6 6-6",
    key: "1wnfg3"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const kC = Ve("ChevronRight", [["path", {
    d: "m9 18 6-6-6-6",
    key: "mthhwq"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ex = Ve("FlaskConical", [["path", {
    d: "M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2",
    key: "pzvekw"
}], ["path", {
    d: "M8.5 2h7",
    key: "csnxdl"
}], ["path", {
    d: "M7 16h10",
    key: "wp8him"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const AC = Ve("Lock", [["rect", {
    width: "18",
    height: "11",
    x: "3",
    y: "11",
    rx: "2",
    ry: "2",
    key: "1w4ew1"
}], ["path", {
    d: "M7 11V7a5 5 0 0 1 10 0v4",
    key: "fwvmzm"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const RC = Ve("Mail", [["rect", {
    width: "20",
    height: "16",
    x: "2",
    y: "4",
    rx: "2",
    key: "18n3k1"
}], ["path", {
    d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",
    key: "1ocrg3"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const NC = Ve("Menu", [["line", {
    x1: "4",
    x2: "20",
    y1: "12",
    y2: "12",
    key: "1e0a9i"
}], ["line", {
    x1: "4",
    x2: "20",
    y1: "6",
    y2: "6",
    key: "1owob3"
}], ["line", {
    x1: "4",
    x2: "20",
    y1: "18",
    y2: "18",
    key: "yk5zj1"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const tx = Ve("Minus", [["path", {
    d: "M5 12h14",
    key: "1ays0h"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const nx = Ve("Plus", [["path", {
    d: "M5 12h14",
    key: "1ays0h"
}], ["path", {
    d: "M12 5v14",
    key: "s699le"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const MC = Ve("Search", [["circle", {
    cx: "11",
    cy: "11",
    r: "8",
    key: "4ej97u"
}], ["path", {
    d: "m21 21-4.3-4.3",
    key: "1qie3q"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Yf = Ve("Shield", [["path", {
    d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
    key: "oel41y"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ql = Ve("ShoppingCart", [["circle", {
    cx: "8",
    cy: "21",
    r: "1",
    key: "jimo8o"
}], ["circle", {
    cx: "19",
    cy: "21",
    r: "1",
    key: "13723u"
}], ["path", {
    d: "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",
    key: "9zh506"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ud = Ve("Star", [["path", {
    d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
    key: "r04s7s"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const rx = Ve("Truck", [["path", {
    d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2",
    key: "wrbu53"
}], ["path", {
    d: "M15 18H9",
    key: "1lyqi6"
}], ["path", {
    d: "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",
    key: "lysw3i"
}], ["circle", {
    cx: "17",
    cy: "18",
    r: "2",
    key: "332jqn"
}], ["circle", {
    cx: "7",
    cy: "18",
    r: "2",
    key: "19iecd"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ix = Ve("X", [["path", {
    d: "M18 6 6 18",
    key: "1bl5f8"
}], ["path", {
    d: "m6 6 12 12",
    key: "d8bk6v"
}]])
  , Xf = "-"
  , jC = e => {
    const t = DC(e)
      , {conflictingClassGroups: n, conflictingClassGroupModifiers: r} = e;
    return {
        getClassGroupId: o => {
            const a = o.split(Xf);
            return a[0] === "" && a.length !== 1 && a.shift(),
            sx(a, t) || LC(o)
        }
        ,
        getConflictingClassGroupIds: (o, a) => {
            const l = n[o] || [];
            return a && r[o] ? [...l, ...r[o]] : l
        }
    }
}
  , sx = (e, t) => {
    var o;
    if (e.length === 0)
        return t.classGroupId;
    const n = e[0]
      , r = t.nextPart.get(n)
      , i = r ? sx(e.slice(1), r) : void 0;
    if (i)
        return i;
    if (t.validators.length === 0)
        return;
    const s = e.join(Xf);
    return (o = t.validators.find( ({validator: a}) => a(s))) == null ? void 0 : o.classGroupId
}
  , om = /^\[(.+)\]$/
  , LC = e => {
    if (om.test(e)) {
        const t = om.exec(e)[1]
          , n = t == null ? void 0 : t.substring(0, t.indexOf(":"));
        if (n)
            return "arbitrary.." + n
    }
}
  , DC = e => {
    const {theme: t, prefix: n} = e
      , r = {
        nextPart: new Map,
        validators: []
    };
    return IC(Object.entries(e.classGroups), n).forEach( ([s,o]) => {
        cd(o, r, s, t)
    }
    ),
    r
}
  , cd = (e, t, n, r) => {
    e.forEach(i => {
        if (typeof i == "string") {
            const s = i === "" ? t : am(t, i);
            s.classGroupId = n;
            return
        }
        if (typeof i == "function") {
            if (OC(i)) {
                cd(i(r), t, n, r);
                return
            }
            t.validators.push({
                validator: i,
                classGroupId: n
            });
            return
        }
        Object.entries(i).forEach( ([s,o]) => {
            cd(o, am(t, s), n, r)
        }
        )
    }
    )
}
  , am = (e, t) => {
    let n = e;
    return t.split(Xf).forEach(r => {
        n.nextPart.has(r) || n.nextPart.set(r, {
            nextPart: new Map,
            validators: []
        }),
        n = n.nextPart.get(r)
    }
    ),
    n
}
  , OC = e => e.isThemeGetter
  , IC = (e, t) => t ? e.map( ([n,r]) => {
    const i = r.map(s => typeof s == "string" ? t + s : typeof s == "object" ? Object.fromEntries(Object.entries(s).map( ([o,a]) => [t + o, a])) : s);
    return [n, i]
}
) : e
  , FC = e => {
    if (e < 1)
        return {
            get: () => {}
            ,
            set: () => {}
        };
    let t = 0
      , n = new Map
      , r = new Map;
    const i = (s, o) => {
        n.set(s, o),
        t++,
        t > e && (t = 0,
        r = n,
        n = new Map)
    }
    ;
    return {
        get(s) {
            let o = n.get(s);
            if (o !== void 0)
                return o;
            if ((o = r.get(s)) !== void 0)
                return i(s, o),
                o
        },
        set(s, o) {
            n.has(s) ? n.set(s, o) : i(s, o)
        }
    }
}
  , ox = "!"
  , VC = e => {
    const {separator: t, experimentalParseClassName: n} = e
      , r = t.length === 1
      , i = t[0]
      , s = t.length
      , o = a => {
        const l = [];
        let u = 0, c = 0, d;
        for (let x = 0; x < a.length; x++) {
            let p = a[x];
            if (u === 0) {
                if (p === i && (r || a.slice(x, x + s) === t)) {
                    l.push(a.slice(c, x)),
                    c = x + s;
                    continue
                }
                if (p === "/") {
                    d = x;
                    continue
                }
            }
            p === "[" ? u++ : p === "]" && u--
        }
        const f = l.length === 0 ? a : a.substring(c)
          , h = f.startsWith(ox)
          , y = h ? f.substring(1) : f
          , g = d && d > c ? d - c : void 0;
        return {
            modifiers: l,
            hasImportantModifier: h,
            baseClassName: y,
            maybePostfixModifierPosition: g
        }
    }
    ;
    return n ? a => n({
        className: a,
        parseClassName: o
    }) : o
}
  , _C = e => {
    if (e.length <= 1)
        return e;
    const t = [];
    let n = [];
    return e.forEach(r => {
        r[0] === "[" ? (t.push(...n.sort(), r),
        n = []) : n.push(r)
    }
    ),
    t.push(...n.sort()),
    t
}
  , zC = e => ({
    cache: FC(e.cacheSize),
    parseClassName: VC(e),
    ...jC(e)
})
  , BC = /\s+/
  , $C = (e, t) => {
    const {parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i} = t
      , s = []
      , o = e.trim().split(BC);
    let a = "";
    for (let l = o.length - 1; l >= 0; l -= 1) {
        const u = o[l]
          , {modifiers: c, hasImportantModifier: d, baseClassName: f, maybePostfixModifierPosition: h} = n(u);
        let y = !!h
          , g = r(y ? f.substring(0, h) : f);
        if (!g) {
            if (!y) {
                a = u + (a.length > 0 ? " " + a : a);
                continue
            }
            if (g = r(f),
            !g) {
                a = u + (a.length > 0 ? " " + a : a);
                continue
            }
            y = !1
        }
        const x = _C(c).join(":")
          , p = d ? x + ox : x
          , m = p + g;
        if (s.includes(m))
            continue;
        s.push(m);
        const v = i(g, y);
        for (let b = 0; b < v.length; ++b) {
            const E = v[b];
            s.push(p + E)
        }
        a = u + (a.length > 0 ? " " + a : a)
    }
    return a
}
;
function UC() {
    let e = 0, t, n, r = "";
    for (; e < arguments.length; )
        (t = arguments[e++]) && (n = ax(t)) && (r && (r += " "),
        r += n);
    return r
}
const ax = e => {
    if (typeof e == "string")
        return e;
    let t, n = "";
    for (let r = 0; r < e.length; r++)
        e[r] && (t = ax(e[r])) && (n && (n += " "),
        n += t);
    return n
}
;
function WC(e, ...t) {
    let n, r, i, s = o;
    function o(l) {
        const u = t.reduce( (c, d) => d(c), e());
        return n = zC(u),
        r = n.cache.get,
        i = n.cache.set,
        s = a,
        a(l)
    }
    function a(l) {
        const u = r(l);
        if (u)
            return u;
        const c = $C(l, n);
        return i(l, c),
        c
    }
    return function() {
        return s(UC.apply(null, arguments))
    }
}
const de = e => {
    const t = n => n[e] || [];
    return t.isThemeGetter = !0,
    t
}
  , lx = /^\[(?:([a-z-]+):)?(.+)\]$/i
  , HC = /^\d+\/\d+$/
  , KC = new Set(["px", "full", "screen"])
  , GC = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/
  , QC = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/
  , YC = /^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/
  , XC = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/
  , qC = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/
  , bn = e => Fi(e) || KC.has(e) || HC.test(e)
  , Hn = e => us(e, "length", sT)
  , Fi = e => !!e && !Number.isNaN(Number(e))
  , Hu = e => us(e, "number", Fi)
  , ks = e => !!e && Number.isInteger(Number(e))
  , ZC = e => e.endsWith("%") && Fi(e.slice(0, -1))
  , Z = e => lx.test(e)
  , Kn = e => GC.test(e)
  , JC = new Set(["length", "size", "percentage"])
  , eT = e => us(e, JC, ux)
  , tT = e => us(e, "position", ux)
  , nT = new Set(["image", "url"])
  , rT = e => us(e, nT, aT)
  , iT = e => us(e, "", oT)
  , As = () => !0
  , us = (e, t, n) => {
    const r = lx.exec(e);
    return r ? r[1] ? typeof t == "string" ? r[1] === t : t.has(r[1]) : n(r[2]) : !1
}
  , sT = e => QC.test(e) && !YC.test(e)
  , ux = () => !1
  , oT = e => XC.test(e)
  , aT = e => qC.test(e)
  , lT = () => {
    const e = de("colors")
      , t = de("spacing")
      , n = de("blur")
      , r = de("brightness")
      , i = de("borderColor")
      , s = de("borderRadius")
      , o = de("borderSpacing")
      , a = de("borderWidth")
      , l = de("contrast")
      , u = de("grayscale")
      , c = de("hueRotate")
      , d = de("invert")
      , f = de("gap")
      , h = de("gradientColorStops")
      , y = de("gradientColorStopPositions")
      , g = de("inset")
      , x = de("margin")
      , p = de("opacity")
      , m = de("padding")
      , v = de("saturate")
      , b = de("scale")
      , E = de("sepia")
      , C = de("skew")
      , T = de("space")
      , P = de("translate")
      , R = () => ["auto", "contain", "none"]
      , M = () => ["auto", "hidden", "clip", "visible", "scroll"]
      , F = () => ["auto", Z, t]
      , L = () => [Z, t]
      , W = () => ["", bn, Hn]
      , D = () => ["auto", Fi, Z]
      , K = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"]
      , U = () => ["solid", "dashed", "dotted", "double", "none"]
      , H = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"]
      , k = () => ["start", "end", "center", "between", "around", "evenly", "stretch"]
      , A = () => ["", "0", Z]
      , I = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"]
      , $ = () => [Fi, Z];
    return {
        cacheSize: 500,
        separator: ":",
        theme: {
            colors: [As],
            spacing: [bn, Hn],
            blur: ["none", "", Kn, Z],
            brightness: $(),
            borderColor: [e],
            borderRadius: ["none", "", "full", Kn, Z],
            borderSpacing: L(),
            borderWidth: W(),
            contrast: $(),
            grayscale: A(),
            hueRotate: $(),
            invert: A(),
            gap: L(),
            gradientColorStops: [e],
            gradientColorStopPositions: [ZC, Hn],
            inset: F(),
            margin: F(),
            opacity: $(),
            padding: L(),
            saturate: $(),
            scale: $(),
            sepia: A(),
            skew: $(),
            space: L(),
            translate: L()
        },
        classGroups: {
            aspect: [{
                aspect: ["auto", "square", "video", Z]
            }],
            container: ["container"],
            columns: [{
                columns: [Kn]
            }],
            "break-after": [{
                "break-after": I()
            }],
            "break-before": [{
                "break-before": I()
            }],
            "break-inside": [{
                "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
            }],
            "box-decoration": [{
                "box-decoration": ["slice", "clone"]
            }],
            box: [{
                box: ["border", "content"]
            }],
            display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
            float: [{
                float: ["right", "left", "none", "start", "end"]
            }],
            clear: [{
                clear: ["left", "right", "both", "none", "start", "end"]
            }],
            isolation: ["isolate", "isolation-auto"],
            "object-fit": [{
                object: ["contain", "cover", "fill", "none", "scale-down"]
            }],
            "object-position": [{
                object: [...K(), Z]
            }],
            overflow: [{
                overflow: M()
            }],
            "overflow-x": [{
                "overflow-x": M()
            }],
            "overflow-y": [{
                "overflow-y": M()
            }],
            overscroll: [{
                overscroll: R()
            }],
            "overscroll-x": [{
                "overscroll-x": R()
            }],
            "overscroll-y": [{
                "overscroll-y": R()
            }],
            position: ["static", "fixed", "absolute", "relative", "sticky"],
            inset: [{
                inset: [g]
            }],
            "inset-x": [{
                "inset-x": [g]
            }],
            "inset-y": [{
                "inset-y": [g]
            }],
            start: [{
                start: [g]
            }],
            end: [{
                end: [g]
            }],
            top: [{
                top: [g]
            }],
            right: [{
                right: [g]
            }],
            bottom: [{
                bottom: [g]
            }],
            left: [{
                left: [g]
            }],
            visibility: ["visible", "invisible", "collapse"],
            z: [{
                z: ["auto", ks, Z]
            }],
            basis: [{
                basis: F()
            }],
            "flex-direction": [{
                flex: ["row", "row-reverse", "col", "col-reverse"]
            }],
            "flex-wrap": [{
                flex: ["wrap", "wrap-reverse", "nowrap"]
            }],
            flex: [{
                flex: ["1", "auto", "initial", "none", Z]
            }],
            grow: [{
                grow: A()
            }],
            shrink: [{
                shrink: A()
            }],
            order: [{
                order: ["first", "last", "none", ks, Z]
            }],
            "grid-cols": [{
                "grid-cols": [As]
            }],
            "col-start-end": [{
                col: ["auto", {
                    span: ["full", ks, Z]
                }, Z]
            }],
            "col-start": [{
                "col-start": D()
            }],
            "col-end": [{
                "col-end": D()
            }],
            "grid-rows": [{
                "grid-rows": [As]
            }],
            "row-start-end": [{
                row: ["auto", {
                    span: [ks, Z]
                }, Z]
            }],
            "row-start": [{
                "row-start": D()
            }],
            "row-end": [{
                "row-end": D()
            }],
            "grid-flow": [{
                "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
            }],
            "auto-cols": [{
                "auto-cols": ["auto", "min", "max", "fr", Z]
            }],
            "auto-rows": [{
                "auto-rows": ["auto", "min", "max", "fr", Z]
            }],
            gap: [{
                gap: [f]
            }],
            "gap-x": [{
                "gap-x": [f]
            }],
            "gap-y": [{
                "gap-y": [f]
            }],
            "justify-content": [{
                justify: ["normal", ...k()]
            }],
            "justify-items": [{
                "justify-items": ["start", "end", "center", "stretch"]
            }],
            "justify-self": [{
                "justify-self": ["auto", "start", "end", "center", "stretch"]
            }],
            "align-content": [{
                content: ["normal", ...k(), "baseline"]
            }],
            "align-items": [{
                items: ["start", "end", "center", "baseline", "stretch"]
            }],
            "align-self": [{
                self: ["auto", "start", "end", "center", "stretch", "baseline"]
            }],
            "place-content": [{
                "place-content": [...k(), "baseline"]
            }],
            "place-items": [{
                "place-items": ["start", "end", "center", "baseline", "stretch"]
            }],
            "place-self": [{
                "place-self": ["auto", "start", "end", "center", "stretch"]
            }],
            p: [{
                p: [m]
            }],
            px: [{
                px: [m]
            }],
            py: [{
                py: [m]
            }],
            ps: [{
                ps: [m]
            }],
            pe: [{
                pe: [m]
            }],
            pt: [{
                pt: [m]
            }],
            pr: [{
                pr: [m]
            }],
            pb: [{
                pb: [m]
            }],
            pl: [{
                pl: [m]
            }],
            m: [{
                m: [x]
            }],
            mx: [{
                mx: [x]
            }],
            my: [{
                my: [x]
            }],
            ms: [{
                ms: [x]
            }],
            me: [{
                me: [x]
            }],
            mt: [{
                mt: [x]
            }],
            mr: [{
                mr: [x]
            }],
            mb: [{
                mb: [x]
            }],
            ml: [{
                ml: [x]
            }],
            "space-x": [{
                "space-x": [T]
            }],
            "space-x-reverse": ["space-x-reverse"],
            "space-y": [{
                "space-y": [T]
            }],
            "space-y-reverse": ["space-y-reverse"],
            w: [{
                w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", Z, t]
            }],
            "min-w": [{
                "min-w": [Z, t, "min", "max", "fit"]
            }],
            "max-w": [{
                "max-w": [Z, t, "none", "full", "min", "max", "fit", "prose", {
                    screen: [Kn]
                }, Kn]
            }],
            h: [{
                h: [Z, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
            }],
            "min-h": [{
                "min-h": [Z, t, "min", "max", "fit", "svh", "lvh", "dvh"]
            }],
            "max-h": [{
                "max-h": [Z, t, "min", "max", "fit", "svh", "lvh", "dvh"]
            }],
            size: [{
                size: [Z, t, "auto", "min", "max", "fit"]
            }],
            "font-size": [{
                text: ["base", Kn, Hn]
            }],
            "font-smoothing": ["antialiased", "subpixel-antialiased"],
            "font-style": ["italic", "not-italic"],
            "font-weight": [{
                font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", Hu]
            }],
            "font-family": [{
                font: [As]
            }],
            "fvn-normal": ["normal-nums"],
            "fvn-ordinal": ["ordinal"],
            "fvn-slashed-zero": ["slashed-zero"],
            "fvn-figure": ["lining-nums", "oldstyle-nums"],
            "fvn-spacing": ["proportional-nums", "tabular-nums"],
            "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
            tracking: [{
                tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", Z]
            }],
            "line-clamp": [{
                "line-clamp": ["none", Fi, Hu]
            }],
            leading: [{
                leading: ["none", "tight", "snug", "normal", "relaxed", "loose", bn, Z]
            }],
            "list-image": [{
                "list-image": ["none", Z]
            }],
            "list-style-type": [{
                list: ["none", "disc", "decimal", Z]
            }],
            "list-style-position": [{
                list: ["inside", "outside"]
            }],
            "placeholder-color": [{
                placeholder: [e]
            }],
            "placeholder-opacity": [{
                "placeholder-opacity": [p]
            }],
            "text-alignment": [{
                text: ["left", "center", "right", "justify", "start", "end"]
            }],
            "text-color": [{
                text: [e]
            }],
            "text-opacity": [{
                "text-opacity": [p]
            }],
            "text-decoration": ["underline", "overline", "line-through", "no-underline"],
            "text-decoration-style": [{
                decoration: [...U(), "wavy"]
            }],
            "text-decoration-thickness": [{
                decoration: ["auto", "from-font", bn, Hn]
            }],
            "underline-offset": [{
                "underline-offset": ["auto", bn, Z]
            }],
            "text-decoration-color": [{
                decoration: [e]
            }],
            "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
            "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
            "text-wrap": [{
                text: ["wrap", "nowrap", "balance", "pretty"]
            }],
            indent: [{
                indent: L()
            }],
            "vertical-align": [{
                align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", Z]
            }],
            whitespace: [{
                whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
            }],
            break: [{
                break: ["normal", "words", "all", "keep"]
            }],
            hyphens: [{
                hyphens: ["none", "manual", "auto"]
            }],
            content: [{
                content: ["none", Z]
            }],
            "bg-attachment": [{
                bg: ["fixed", "local", "scroll"]
            }],
            "bg-clip": [{
                "bg-clip": ["border", "padding", "content", "text"]
            }],
            "bg-opacity": [{
                "bg-opacity": [p]
            }],
            "bg-origin": [{
                "bg-origin": ["border", "padding", "content"]
            }],
            "bg-position": [{
                bg: [...K(), tT]
            }],
            "bg-repeat": [{
                bg: ["no-repeat", {
                    repeat: ["", "x", "y", "round", "space"]
                }]
            }],
            "bg-size": [{
                bg: ["auto", "cover", "contain", eT]
            }],
            "bg-image": [{
                bg: ["none", {
                    "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
                }, rT]
            }],
            "bg-color": [{
                bg: [e]
            }],
            "gradient-from-pos": [{
                from: [y]
            }],
            "gradient-via-pos": [{
                via: [y]
            }],
            "gradient-to-pos": [{
                to: [y]
            }],
            "gradient-from": [{
                from: [h]
            }],
            "gradient-via": [{
                via: [h]
            }],
            "gradient-to": [{
                to: [h]
            }],
            rounded: [{
                rounded: [s]
            }],
            "rounded-s": [{
                "rounded-s": [s]
            }],
            "rounded-e": [{
                "rounded-e": [s]
            }],
            "rounded-t": [{
                "rounded-t": [s]
            }],
            "rounded-r": [{
                "rounded-r": [s]
            }],
            "rounded-b": [{
                "rounded-b": [s]
            }],
            "rounded-l": [{
                "rounded-l": [s]
            }],
            "rounded-ss": [{
                "rounded-ss": [s]
            }],
            "rounded-se": [{
                "rounded-se": [s]
            }],
            "rounded-ee": [{
                "rounded-ee": [s]
            }],
            "rounded-es": [{
                "rounded-es": [s]
            }],
            "rounded-tl": [{
                "rounded-tl": [s]
            }],
            "rounded-tr": [{
                "rounded-tr": [s]
            }],
            "rounded-br": [{
                "rounded-br": [s]
            }],
            "rounded-bl": [{
                "rounded-bl": [s]
            }],
            "border-w": [{
                border: [a]
            }],
            "border-w-x": [{
                "border-x": [a]
            }],
            "border-w-y": [{
                "border-y": [a]
            }],
            "border-w-s": [{
                "border-s": [a]
            }],
            "border-w-e": [{
                "border-e": [a]
            }],
            "border-w-t": [{
                "border-t": [a]
            }],
            "border-w-r": [{
                "border-r": [a]
            }],
            "border-w-b": [{
                "border-b": [a]
            }],
            "border-w-l": [{
                "border-l": [a]
            }],
            "border-opacity": [{
                "border-opacity": [p]
            }],
            "border-style": [{
                border: [...U(), "hidden"]
            }],
            "divide-x": [{
                "divide-x": [a]
            }],
            "divide-x-reverse": ["divide-x-reverse"],
            "divide-y": [{
                "divide-y": [a]
            }],
            "divide-y-reverse": ["divide-y-reverse"],
            "divide-opacity": [{
                "divide-opacity": [p]
            }],
            "divide-style": [{
                divide: U()
            }],
            "border-color": [{
                border: [i]
            }],
            "border-color-x": [{
                "border-x": [i]
            }],
            "border-color-y": [{
                "border-y": [i]
            }],
            "border-color-s": [{
                "border-s": [i]
            }],
            "border-color-e": [{
                "border-e": [i]
            }],
            "border-color-t": [{
                "border-t": [i]
            }],
            "border-color-r": [{
                "border-r": [i]
            }],
            "border-color-b": [{
                "border-b": [i]
            }],
            "border-color-l": [{
                "border-l": [i]
            }],
            "divide-color": [{
                divide: [i]
            }],
            "outline-style": [{
                outline: ["", ...U()]
            }],
            "outline-offset": [{
                "outline-offset": [bn, Z]
            }],
            "outline-w": [{
                outline: [bn, Hn]
            }],
            "outline-color": [{
                outline: [e]
            }],
            "ring-w": [{
                ring: W()
            }],
            "ring-w-inset": ["ring-inset"],
            "ring-color": [{
                ring: [e]
            }],
            "ring-opacity": [{
                "ring-opacity": [p]
            }],
            "ring-offset-w": [{
                "ring-offset": [bn, Hn]
            }],
            "ring-offset-color": [{
                "ring-offset": [e]
            }],
            shadow: [{
                shadow: ["", "inner", "none", Kn, iT]
            }],
            "shadow-color": [{
                shadow: [As]
            }],
            opacity: [{
                opacity: [p]
            }],
            "mix-blend": [{
                "mix-blend": [...H(), "plus-lighter", "plus-darker"]
            }],
            "bg-blend": [{
                "bg-blend": H()
            }],
            filter: [{
                filter: ["", "none"]
            }],
            blur: [{
                blur: [n]
            }],
            brightness: [{
                brightness: [r]
            }],
            contrast: [{
                contrast: [l]
            }],
            "drop-shadow": [{
                "drop-shadow": ["", "none", Kn, Z]
            }],
            grayscale: [{
                grayscale: [u]
            }],
            "hue-rotate": [{
                "hue-rotate": [c]
            }],
            invert: [{
                invert: [d]
            }],
            saturate: [{
                saturate: [v]
            }],
            sepia: [{
                sepia: [E]
            }],
            "backdrop-filter": [{
                "backdrop-filter": ["", "none"]
            }],
            "backdrop-blur": [{
                "backdrop-blur": [n]
            }],
            "backdrop-brightness": [{
                "backdrop-brightness": [r]
            }],
            "backdrop-contrast": [{
                "backdrop-contrast": [l]
            }],
            "backdrop-grayscale": [{
                "backdrop-grayscale": [u]
            }],
            "backdrop-hue-rotate": [{
                "backdrop-hue-rotate": [c]
            }],
            "backdrop-invert": [{
                "backdrop-invert": [d]
            }],
            "backdrop-opacity": [{
                "backdrop-opacity": [p]
            }],
            "backdrop-saturate": [{
                "backdrop-saturate": [v]
            }],
            "backdrop-sepia": [{
                "backdrop-sepia": [E]
            }],
            "border-collapse": [{
                border: ["collapse", "separate"]
            }],
            "border-spacing": [{
                "border-spacing": [o]
            }],
            "border-spacing-x": [{
                "border-spacing-x": [o]
            }],
            "border-spacing-y": [{
                "border-spacing-y": [o]
            }],
            "table-layout": [{
                table: ["auto", "fixed"]
            }],
            caption: [{
                caption: ["top", "bottom"]
            }],
            transition: [{
                transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", Z]
            }],
            duration: [{
                duration: $()
            }],
            ease: [{
                ease: ["linear", "in", "out", "in-out", Z]
            }],
            delay: [{
                delay: $()
            }],
            animate: [{
                animate: ["none", "spin", "ping", "pulse", "bounce", Z]
            }],
            transform: [{
                transform: ["", "gpu", "none"]
            }],
            scale: [{
                scale: [b]
            }],
            "scale-x": [{
                "scale-x": [b]
            }],
            "scale-y": [{
                "scale-y": [b]
            }],
            rotate: [{
                rotate: [ks, Z]
            }],
            "translate-x": [{
                "translate-x": [P]
            }],
            "translate-y": [{
                "translate-y": [P]
            }],
            "skew-x": [{
                "skew-x": [C]
            }],
            "skew-y": [{
                "skew-y": [C]
            }],
            "transform-origin": [{
                origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", Z]
            }],
            accent: [{
                accent: ["auto", e]
            }],
            appearance: [{
                appearance: ["none", "auto"]
            }],
            cursor: [{
                cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", Z]
            }],
            "caret-color": [{
                caret: [e]
            }],
            "pointer-events": [{
                "pointer-events": ["none", "auto"]
            }],
            resize: [{
                resize: ["none", "y", "x", ""]
            }],
            "scroll-behavior": [{
                scroll: ["auto", "smooth"]
            }],
            "scroll-m": [{
                "scroll-m": L()
            }],
            "scroll-mx": [{
                "scroll-mx": L()
            }],
            "scroll-my": [{
                "scroll-my": L()
            }],
            "scroll-ms": [{
                "scroll-ms": L()
            }],
            "scroll-me": [{
                "scroll-me": L()
            }],
            "scroll-mt": [{
                "scroll-mt": L()
            }],
            "scroll-mr": [{
                "scroll-mr": L()
            }],
            "scroll-mb": [{
                "scroll-mb": L()
            }],
            "scroll-ml": [{
                "scroll-ml": L()
            }],
            "scroll-p": [{
                "scroll-p": L()
            }],
            "scroll-px": [{
                "scroll-px": L()
            }],
            "scroll-py": [{
                "scroll-py": L()
            }],
            "scroll-ps": [{
                "scroll-ps": L()
            }],
            "scroll-pe": [{
                "scroll-pe": L()
            }],
            "scroll-pt": [{
                "scroll-pt": L()
            }],
            "scroll-pr": [{
                "scroll-pr": L()
            }],
            "scroll-pb": [{
                "scroll-pb": L()
            }],
            "scroll-pl": [{
                "scroll-pl": L()
            }],
            "snap-align": [{
                snap: ["start", "end", "center", "align-none"]
            }],
            "snap-stop": [{
                snap: ["normal", "always"]
            }],
            "snap-type": [{
                snap: ["none", "x", "y", "both"]
            }],
            "snap-strictness": [{
                snap: ["mandatory", "proximity"]
            }],
            touch: [{
                touch: ["auto", "none", "manipulation"]
            }],
            "touch-x": [{
                "touch-pan": ["x", "left", "right"]
            }],
            "touch-y": [{
                "touch-pan": ["y", "up", "down"]
            }],
            "touch-pz": ["touch-pinch-zoom"],
            select: [{
                select: ["none", "text", "all", "auto"]
            }],
            "will-change": [{
                "will-change": ["auto", "scroll", "contents", "transform", Z]
            }],
            fill: [{
                fill: [e, "none"]
            }],
            "stroke-w": [{
                stroke: [bn, Hn, Hu]
            }],
            stroke: [{
                stroke: [e, "none"]
            }],
            sr: ["sr-only", "not-sr-only"],
            "forced-color-adjust": [{
                "forced-color-adjust": ["auto", "none"]
            }]
        },
        conflictingClassGroups: {
            overflow: ["overflow-x", "overflow-y"],
            overscroll: ["overscroll-x", "overscroll-y"],
            inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
            "inset-x": ["right", "left"],
            "inset-y": ["top", "bottom"],
            flex: ["basis", "grow", "shrink"],
            gap: ["gap-x", "gap-y"],
            p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
            px: ["pr", "pl"],
            py: ["pt", "pb"],
            m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
            mx: ["mr", "ml"],
            my: ["mt", "mb"],
            size: ["w", "h"],
            "font-size": ["leading"],
            "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
            "fvn-ordinal": ["fvn-normal"],
            "fvn-slashed-zero": ["fvn-normal"],
            "fvn-figure": ["fvn-normal"],
            "fvn-spacing": ["fvn-normal"],
            "fvn-fraction": ["fvn-normal"],
            "line-clamp": ["display", "overflow"],
            rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
            "rounded-s": ["rounded-ss", "rounded-es"],
            "rounded-e": ["rounded-se", "rounded-ee"],
            "rounded-t": ["rounded-tl", "rounded-tr"],
            "rounded-r": ["rounded-tr", "rounded-br"],
            "rounded-b": ["rounded-br", "rounded-bl"],
            "rounded-l": ["rounded-tl", "rounded-bl"],
            "border-spacing": ["border-spacing-x", "border-spacing-y"],
            "border-w": ["border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
            "border-w-x": ["border-w-r", "border-w-l"],
            "border-w-y": ["border-w-t", "border-w-b"],
            "border-color": ["border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
            "border-color-x": ["border-color-r", "border-color-l"],
            "border-color-y": ["border-color-t", "border-color-b"],
            "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
            "scroll-mx": ["scroll-mr", "scroll-ml"],
            "scroll-my": ["scroll-mt", "scroll-mb"],
            "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
            "scroll-px": ["scroll-pr", "scroll-pl"],
            "scroll-py": ["scroll-pt", "scroll-pb"],
            touch: ["touch-x", "touch-y", "touch-pz"],
            "touch-x": ["touch"],
            "touch-y": ["touch"],
            "touch-pz": ["touch"]
        },
        conflictingClassGroupModifiers: {
            "font-size": ["leading"]
        }
    }
}
  , uT = WC(lT);
function Nr(...e) {
    return uT(q0(e))
}
const cT = vC
  , cx = S.forwardRef( ({className: e, ...t}, n) => w.jsx(W0, {
    ref: n,
    className: Nr("fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]", e),
    ...t
}));
cx.displayName = W0.displayName;
const dT = Z0("group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full", {
    variants: {
        variant: {
            default: "border bg-background text-foreground",
            destructive: "destructive group border-destructive bg-destructive text-destructive-foreground"
        }
    },
    defaultVariants: {
        variant: "default"
    }
})
  , dx = S.forwardRef( ({className: e, variant: t, ...n}, r) => w.jsx(H0, {
    ref: r,
    className: Nr(dT({
        variant: t
    }), e),
    ...n
}));
dx.displayName = H0.displayName;
const fT = S.forwardRef( ({className: e, ...t}, n) => w.jsx(Q0, {
    ref: n,
    className: Nr("inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors group-[.destructive]:border-muted/40 hover:bg-secondary group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 group-[.destructive]:focus:ring-destructive disabled:pointer-events-none disabled:opacity-50", e),
    ...t
}));
fT.displayName = Q0.displayName;
const fx = S.forwardRef( ({className: e, ...t}, n) => w.jsx(Y0, {
    ref: n,
    className: Nr("absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity group-hover:opacity-100 group-[.destructive]:text-red-300 hover:text-foreground group-[.destructive]:hover:text-red-50 focus:opacity-100 focus:outline-none focus:ring-2 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600", e),
    "toast-close": "",
    ...t,
    children: w.jsx(ix, {
        className: "h-4 w-4"
    })
}));
fx.displayName = Y0.displayName;
const hx = S.forwardRef( ({className: e, ...t}, n) => w.jsx(K0, {
    ref: n,
    className: Nr("text-sm font-semibold", e),
    ...t
}));
hx.displayName = K0.displayName;
const px = S.forwardRef( ({className: e, ...t}, n) => w.jsx(G0, {
    ref: n,
    className: Nr("text-sm opacity-90", e),
    ...t
}));
px.displayName = G0.displayName;
function hT() {
    const {toasts: e} = TE();
    return w.jsxs(cT, {
        children: [e.map(function({id: t, title: n, description: r, action: i, ...s}) {
            return w.jsxs(dx, {
                ...s,
                children: [w.jsxs("div", {
                    className: "grid gap-1",
                    children: [n && w.jsx(hx, {
                        children: n
                    }), r && w.jsx(px, {
                        children: r
                    })]
                }), i, w.jsx(fx, {})]
            }, t)
        }), w.jsx(cx, {})]
    })
}
var lm = ["light", "dark"]
  , pT = "(prefers-color-scheme: dark)"
  , mT = S.createContext(void 0)
  , gT = {
    setTheme: e => {}
    ,
    themes: []
}
  , yT = () => {
    var e;
    return (e = S.useContext(mT)) != null ? e : gT
}
;
S.memo( ({forcedTheme: e, storageKey: t, attribute: n, enableSystem: r, enableColorScheme: i, defaultTheme: s, value: o, attrs: a, nonce: l}) => {
    let u = s === "system"
      , c = n === "class" ? `var d=document.documentElement,c=d.classList;${`c.remove(${a.map(y => `'${y}'`).join(",")})`};` : `var d=document.documentElement,n='${n}',s='setAttribute';`
      , d = i ? lm.includes(s) && s ? `if(e==='light'||e==='dark'||!e)d.style.colorScheme=e||'${s}'` : "if(e==='light'||e==='dark')d.style.colorScheme=e" : ""
      , f = (y, g=!1, x=!0) => {
        let p = o ? o[y] : y
          , m = g ? y + "|| ''" : `'${p}'`
          , v = "";
        return i && x && !g && lm.includes(y) && (v += `d.style.colorScheme = '${y}';`),
        n === "class" ? g || p ? v += `c.add(${m})` : v += "null" : p && (v += `d[s](n,${m})`),
        v
    }
      , h = e ? `!function(){${c}${f(e)}}()` : r ? `!function(){try{${c}var e=localStorage.getItem('${t}');if('system'===e||(!e&&${u})){var t='${pT}',m=window.matchMedia(t);if(m.media!==t||m.matches){${f("dark")}}else{${f("light")}}}else if(e){${o ? `var x=${JSON.stringify(o)};` : ""}${f(o ? "x[e]" : "e", !0)}}${u ? "" : "else{" + f(s, !1, !1) + "}"}${d}}catch(e){}}()` : `!function(){try{${c}var e=localStorage.getItem('${t}');if(e){${o ? `var x=${JSON.stringify(o)};` : ""}${f(o ? "x[e]" : "e", !0)}}else{${f(s, !1, !1)};}${d}}catch(t){}}();`;
    return S.createElement("script", {
        nonce: l,
        dangerouslySetInnerHTML: {
            __html: h
        }
    })
}
);
var vT = e => {
    switch (e) {
    case "success":
        return ST;
    case "info":
        return ET;
    case "warning":
        return bT;
    case "error":
        return CT;
    default:
        return null
    }
}
  , xT = Array(12).fill(0)
  , wT = ({visible: e, className: t}) => O.createElement("div", {
    className: ["sonner-loading-wrapper", t].filter(Boolean).join(" "),
    "data-visible": e
}, O.createElement("div", {
    className: "sonner-spinner"
}, xT.map( (n, r) => O.createElement("div", {
    className: "sonner-loading-bar",
    key: `spinner-bar-${r}`
}))))
  , ST = O.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    height: "20",
    width: "20"
}, O.createElement("path", {
    fillRule: "evenodd",
    d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
    clipRule: "evenodd"
}))
  , bT = O.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    height: "20",
    width: "20"
}, O.createElement("path", {
    fillRule: "evenodd",
    d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
    clipRule: "evenodd"
}))
  , ET = O.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    height: "20",
    width: "20"
}, O.createElement("path", {
    fillRule: "evenodd",
    d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
    clipRule: "evenodd"
}))
  , CT = O.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    height: "20",
    width: "20"
}, O.createElement("path", {
    fillRule: "evenodd",
    d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
    clipRule: "evenodd"
}))
  , TT = O.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "12",
    height: "12",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
}, O.createElement("line", {
    x1: "18",
    y1: "6",
    x2: "6",
    y2: "18"
}), O.createElement("line", {
    x1: "6",
    y1: "6",
    x2: "18",
    y2: "18"
}))
  , PT = () => {
    let[e,t] = O.useState(document.hidden);
    return O.useEffect( () => {
        let n = () => {
            t(document.hidden)
        }
        ;
        return document.addEventListener("visibilitychange", n),
        () => window.removeEventListener("visibilitychange", n)
    }
    , []),
    e
}
  , dd = 1
  , kT = class {
    constructor() {
        this.subscribe = e => (this.subscribers.push(e),
        () => {
            let t = this.subscribers.indexOf(e);
            this.subscribers.splice(t, 1)
        }
        ),
        this.publish = e => {
            this.subscribers.forEach(t => t(e))
        }
        ,
        this.addToast = e => {
            this.publish(e),
            this.toasts = [...this.toasts, e]
        }
        ,
        this.create = e => {
            var t;
            let {message: n, ...r} = e
              , i = typeof (e == null ? void 0 : e.id) == "number" || ((t = e.id) == null ? void 0 : t.length) > 0 ? e.id : dd++
              , s = this.toasts.find(a => a.id === i)
              , o = e.dismissible === void 0 ? !0 : e.dismissible;
            return this.dismissedToasts.has(i) && this.dismissedToasts.delete(i),
            s ? this.toasts = this.toasts.map(a => a.id === i ? (this.publish({
                ...a,
                ...e,
                id: i,
                title: n
            }),
            {
                ...a,
                ...e,
                id: i,
                dismissible: o,
                title: n
            }) : a) : this.addToast({
                title: n,
                ...r,
                dismissible: o,
                id: i
            }),
            i
        }
        ,
        this.dismiss = e => (this.dismissedToasts.add(e),
        e || this.toasts.forEach(t => {
            this.subscribers.forEach(n => n({
                id: t.id,
                dismiss: !0
            }))
        }
        ),
        this.subscribers.forEach(t => t({
            id: e,
            dismiss: !0
        })),
        e),
        this.message = (e, t) => this.create({
            ...t,
            message: e
        }),
        this.error = (e, t) => this.create({
            ...t,
            message: e,
            type: "error"
        }),
        this.success = (e, t) => this.create({
            ...t,
            type: "success",
            message: e
        }),
        this.info = (e, t) => this.create({
            ...t,
            type: "info",
            message: e
        }),
        this.warning = (e, t) => this.create({
            ...t,
            type: "warning",
            message: e
        }),
        this.loading = (e, t) => this.create({
            ...t,
            type: "loading",
            message: e
        }),
        this.promise = (e, t) => {
            if (!t)
                return;
            let n;
            t.loading !== void 0 && (n = this.create({
                ...t,
                promise: e,
                type: "loading",
                message: t.loading,
                description: typeof t.description != "function" ? t.description : void 0
            }));
            let r = e instanceof Promise ? e : e(), i = n !== void 0, s, o = r.then(async l => {
                if (s = ["resolve", l],
                O.isValidElement(l))
                    i = !1,
                    this.create({
                        id: n,
                        type: "default",
                        message: l
                    });
                else if (RT(l) && !l.ok) {
                    i = !1;
                    let u = typeof t.error == "function" ? await t.error(`HTTP error! status: ${l.status}`) : t.error
                      , c = typeof t.description == "function" ? await t.description(`HTTP error! status: ${l.status}`) : t.description;
                    this.create({
                        id: n,
                        type: "error",
                        message: u,
                        description: c
                    })
                } else if (t.success !== void 0) {
                    i = !1;
                    let u = typeof t.success == "function" ? await t.success(l) : t.success
                      , c = typeof t.description == "function" ? await t.description(l) : t.description;
                    this.create({
                        id: n,
                        type: "success",
                        message: u,
                        description: c
                    })
                }
            }
            ).catch(async l => {
                if (s = ["reject", l],
                t.error !== void 0) {
                    i = !1;
                    let u = typeof t.error == "function" ? await t.error(l) : t.error
                      , c = typeof t.description == "function" ? await t.description(l) : t.description;
                    this.create({
                        id: n,
                        type: "error",
                        message: u,
                        description: c
                    })
                }
            }
            ).finally( () => {
                var l;
                i && (this.dismiss(n),
                n = void 0),
                (l = t.finally) == null || l.call(t)
            }
            ), a = () => new Promise( (l, u) => o.then( () => s[0] === "reject" ? u(s[1]) : l(s[1])).catch(u));
            return typeof n != "string" && typeof n != "number" ? {
                unwrap: a
            } : Object.assign(n, {
                unwrap: a
            })
        }
        ,
        this.custom = (e, t) => {
            let n = (t == null ? void 0 : t.id) || dd++;
            return this.create({
                jsx: e(n),
                id: n,
                ...t
            }),
            n
        }
        ,
        this.getActiveToasts = () => this.toasts.filter(e => !this.dismissedToasts.has(e.id)),
        this.subscribers = [],
        this.toasts = [],
        this.dismissedToasts = new Set
    }
}
  , at = new kT
  , AT = (e, t) => {
    let n = (t == null ? void 0 : t.id) || dd++;
    return at.addToast({
        title: e,
        ...t,
        id: n
    }),
    n
}
  , RT = e => e && typeof e == "object" && "ok"in e && typeof e.ok == "boolean" && "status"in e && typeof e.status == "number"
  , NT = AT
  , MT = () => at.toasts
  , jT = () => at.getActiveToasts();
Object.assign(NT, {
    success: at.success,
    info: at.info,
    warning: at.warning,
    error: at.error,
    custom: at.custom,
    message: at.message,
    promise: at.promise,
    dismiss: at.dismiss,
    loading: at.loading
}, {
    getHistory: MT,
    getToasts: jT
});
function LT(e, {insertAt: t}={}) {
    if (typeof document > "u")
        return;
    let n = document.head || document.getElementsByTagName("head")[0]
      , r = document.createElement("style");
    r.type = "text/css",
    t === "top" && n.firstChild ? n.insertBefore(r, n.firstChild) : n.appendChild(r),
    r.styleSheet ? r.styleSheet.cssText = e : r.appendChild(document.createTextNode(e))
}
LT(`:where(html[dir="ltr"]),:where([data-sonner-toaster][dir="ltr"]){--toast-icon-margin-start: -3px;--toast-icon-margin-end: 4px;--toast-svg-margin-start: -1px;--toast-svg-margin-end: 0px;--toast-button-margin-start: auto;--toast-button-margin-end: 0;--toast-close-button-start: 0;--toast-close-button-end: unset;--toast-close-button-transform: translate(-35%, -35%)}:where(html[dir="rtl"]),:where([data-sonner-toaster][dir="rtl"]){--toast-icon-margin-start: 4px;--toast-icon-margin-end: -3px;--toast-svg-margin-start: 0px;--toast-svg-margin-end: -1px;--toast-button-margin-start: 0;--toast-button-margin-end: auto;--toast-close-button-start: unset;--toast-close-button-end: 0;--toast-close-button-transform: translate(35%, -35%)}:where([data-sonner-toaster]){position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1: hsl(0, 0%, 99%);--gray2: hsl(0, 0%, 97.3%);--gray3: hsl(0, 0%, 95.1%);--gray4: hsl(0, 0%, 93%);--gray5: hsl(0, 0%, 90.9%);--gray6: hsl(0, 0%, 88.7%);--gray7: hsl(0, 0%, 85.8%);--gray8: hsl(0, 0%, 78%);--gray9: hsl(0, 0%, 56.1%);--gray10: hsl(0, 0%, 52.3%);--gray11: hsl(0, 0%, 43.5%);--gray12: hsl(0, 0%, 9%);--border-radius: 8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:none;z-index:999999999;transition:transform .4s ease}:where([data-sonner-toaster][data-lifted="true"]){transform:translateY(-10px)}@media (hover: none) and (pointer: coarse){:where([data-sonner-toaster][data-lifted="true"]){transform:none}}:where([data-sonner-toaster][data-x-position="right"]){right:var(--offset-right)}:where([data-sonner-toaster][data-x-position="left"]){left:var(--offset-left)}:where([data-sonner-toaster][data-x-position="center"]){left:50%;transform:translate(-50%)}:where([data-sonner-toaster][data-y-position="top"]){top:var(--offset-top)}:where([data-sonner-toaster][data-y-position="bottom"]){bottom:var(--offset-bottom)}:where([data-sonner-toast]){--y: translateY(100%);--lift-amount: calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);filter:blur(0);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:none;overflow-wrap:anywhere}:where([data-sonner-toast][data-styled="true"]){padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px #0000001a;width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}:where([data-sonner-toast]:focus-visible){box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast][data-y-position="top"]){top:0;--y: translateY(-100%);--lift: 1;--lift-amount: calc(1 * var(--gap))}:where([data-sonner-toast][data-y-position="bottom"]){bottom:0;--y: translateY(100%);--lift: -1;--lift-amount: calc(var(--lift) * var(--gap))}:where([data-sonner-toast]) :where([data-description]){font-weight:400;line-height:1.4;color:inherit}:where([data-sonner-toast]) :where([data-title]){font-weight:500;line-height:1.5;color:inherit}:where([data-sonner-toast]) :where([data-icon]){display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}:where([data-sonner-toast][data-promise="true"]) :where([data-icon])>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}:where([data-sonner-toast]) :where([data-icon])>*{flex-shrink:0}:where([data-sonner-toast]) :where([data-icon]) svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}:where([data-sonner-toast]) :where([data-content]){display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;cursor:pointer;outline:none;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}:where([data-sonner-toast]) :where([data-button]):focus-visible{box-shadow:0 0 0 2px #0006}:where([data-sonner-toast]) :where([data-button]):first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}:where([data-sonner-toast]) :where([data-cancel]){color:var(--normal-text);background:rgba(0,0,0,.08)}:where([data-sonner-toast][data-theme="dark"]) :where([data-cancel]){background:rgba(255,255,255,.3)}:where([data-sonner-toast]) :where([data-close-button]){position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast] [data-close-button]{background:var(--gray1)}:where([data-sonner-toast]) :where([data-close-button]):focus-visible{box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast]) :where([data-disabled="true"]){cursor:not-allowed}:where([data-sonner-toast]):hover :where([data-close-button]):hover{background:var(--gray2);border-color:var(--gray5)}:where([data-sonner-toast][data-swiping="true"]):before{content:"";position:absolute;left:-50%;right:-50%;height:100%;z-index:-1}:where([data-sonner-toast][data-y-position="top"][data-swiping="true"]):before{bottom:50%;transform:scaleY(3) translateY(50%)}:where([data-sonner-toast][data-y-position="bottom"][data-swiping="true"]):before{top:50%;transform:scaleY(3) translateY(-50%)}:where([data-sonner-toast][data-swiping="false"][data-removed="true"]):before{content:"";position:absolute;inset:0;transform:scaleY(2)}:where([data-sonner-toast]):after{content:"";position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}:where([data-sonner-toast][data-mounted="true"]){--y: translateY(0);opacity:1}:where([data-sonner-toast][data-expanded="false"][data-front="false"]){--scale: var(--toasts-before) * .05 + 1;--y: translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}:where([data-sonner-toast])>*{transition:opacity .4s}:where([data-sonner-toast][data-expanded="false"][data-front="false"][data-styled="true"])>*{opacity:0}:where([data-sonner-toast][data-visible="false"]){opacity:0;pointer-events:none}:where([data-sonner-toast][data-mounted="true"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}:where([data-sonner-toast][data-removed="true"][data-front="true"][data-swipe-out="false"]){--y: translateY(calc(var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="false"]){--y: translateY(40%);opacity:0;transition:transform .5s,opacity .2s}:where([data-sonner-toast][data-removed="true"][data-front="false"]):before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y, 0px)) translate(var(--swipe-amount-x, 0px));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width: 600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-theme=light]{--normal-bg: #fff;--normal-border: var(--gray4);--normal-text: var(--gray12);--success-bg: hsl(143, 85%, 96%);--success-border: hsl(145, 92%, 91%);--success-text: hsl(140, 100%, 27%);--info-bg: hsl(208, 100%, 97%);--info-border: hsl(221, 91%, 91%);--info-text: hsl(210, 92%, 45%);--warning-bg: hsl(49, 100%, 97%);--warning-border: hsl(49, 91%, 91%);--warning-text: hsl(31, 92%, 45%);--error-bg: hsl(359, 100%, 97%);--error-border: hsl(359, 100%, 94%);--error-text: hsl(360, 100%, 45%)}[data-sonner-toaster][data-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg: #000;--normal-border: hsl(0, 0%, 20%);--normal-text: var(--gray1)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg: #fff;--normal-border: var(--gray3);--normal-text: var(--gray12)}[data-sonner-toaster][data-theme=dark]{--normal-bg: #000;--normal-bg-hover: hsl(0, 0%, 12%);--normal-border: hsl(0, 0%, 20%);--normal-border-hover: hsl(0, 0%, 25%);--normal-text: var(--gray1);--success-bg: hsl(150, 100%, 6%);--success-border: hsl(147, 100%, 12%);--success-text: hsl(150, 86%, 65%);--info-bg: hsl(215, 100%, 6%);--info-border: hsl(223, 100%, 12%);--info-text: hsl(216, 87%, 65%);--warning-bg: hsl(64, 100%, 6%);--warning-border: hsl(60, 100%, 12%);--warning-text: hsl(46, 87%, 65%);--error-bg: hsl(358, 76%, 10%);--error-border: hsl(357, 89%, 16%);--error-text: hsl(358, 100%, 81%)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success],[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info],[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning],[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error],[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size: 16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:nth-child(1){animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}to{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}to{opacity:.15}}@media (prefers-reduced-motion){[data-sonner-toast],[data-sonner-toast]>*,.sonner-loading-bar{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}
`);
function ya(e) {
    return e.label !== void 0
}
var DT = 3
  , OT = "32px"
  , IT = "16px"
  , um = 4e3
  , FT = 356
  , VT = 14
  , _T = 20
  , zT = 200;
function Ut(...e) {
    return e.filter(Boolean).join(" ")
}
function BT(e) {
    let[t,n] = e.split("-")
      , r = [];
    return t && r.push(t),
    n && r.push(n),
    r
}
var $T = e => {
    var t, n, r, i, s, o, a, l, u, c, d;
    let {invert: f, toast: h, unstyled: y, interacting: g, setHeights: x, visibleToasts: p, heights: m, index: v, toasts: b, expanded: E, removeToast: C, defaultRichColors: T, closeButton: P, style: R, cancelButtonStyle: M, actionButtonStyle: F, className: L="", descriptionClassName: W="", duration: D, position: K, gap: U, loadingIcon: H, expandByDefault: k, classNames: A, icons: I, closeButtonAriaLabel: $="Close toast", pauseWhenPageIsHidden: B} = e
      , [Y,G] = O.useState(null)
      , [oe,Se] = O.useState(null)
      , [X,be] = O.useState(!1)
      , [Oe,Pe] = O.useState(!1)
      , [ne,z] = O.useState(!1)
      , [ee,ce] = O.useState(!1)
      , [Ne,Xe] = O.useState(!1)
      , [pt,mt] = O.useState(0)
      , [qe,an] = O.useState(0)
      , Ot = O.useRef(h.duration || D || um)
      , ui = O.useRef(null)
      , It = O.useRef(null)
      , Ko = v === 0
      , Go = v + 1 <= p
      , ot = h.type
      , Sn = h.dismissible !== !1
      , du = h.className || ""
      , gs = h.descriptionClassName || ""
      , Ft = O.useMemo( () => m.findIndex(Q => Q.toastId === h.id) || 0, [m, h.id])
      , ys = O.useMemo( () => {
        var Q;
        return (Q = h.closeButton) != null ? Q : P
    }
    , [h.closeButton, P])
      , ci = O.useMemo( () => h.duration || D || um, [h.duration, D])
      , _n = O.useRef(0)
      , zn = O.useRef(0)
      , Qo = O.useRef(0)
      , Bn = O.useRef(null)
      , [fu,hu] = K.split("-")
      , vs = O.useMemo( () => m.reduce( (Q, ie, ae) => ae >= Ft ? Q : Q + ie.height, 0), [m, Ft])
      , Yo = PT()
      , Xo = h.invert || f
      , di = ot === "loading";
    zn.current = O.useMemo( () => Ft * U + vs, [Ft, vs]),
    O.useEffect( () => {
        Ot.current = ci
    }
    , [ci]),
    O.useEffect( () => {
        be(!0)
    }
    , []),
    O.useEffect( () => {
        let Q = It.current;
        if (Q) {
            let ie = Q.getBoundingClientRect().height;
            return an(ie),
            x(ae => [{
                toastId: h.id,
                height: ie,
                position: h.position
            }, ...ae]),
            () => x(ae => ae.filter(_t => _t.toastId !== h.id))
        }
    }
    , [x, h.id]),
    O.useLayoutEffect( () => {
        if (!X)
            return;
        let Q = It.current
          , ie = Q.style.height;
        Q.style.height = "auto";
        let ae = Q.getBoundingClientRect().height;
        Q.style.height = ie,
        an(ae),
        x(_t => _t.find(zt => zt.toastId === h.id) ? _t.map(zt => zt.toastId === h.id ? {
            ...zt,
            height: ae
        } : zt) : [{
            toastId: h.id,
            height: ae,
            position: h.position
        }, ..._t])
    }
    , [X, h.title, h.description, x, h.id]);
    let Vt = O.useCallback( () => {
        Pe(!0),
        mt(zn.current),
        x(Q => Q.filter(ie => ie.toastId !== h.id)),
        setTimeout( () => {
            C(h)
        }
        , zT)
    }
    , [h, C, x, zn]);
    O.useEffect( () => {
        if (h.promise && ot === "loading" || h.duration === 1 / 0 || h.type === "loading")
            return;
        let Q;
        return E || g || B && Yo ? ( () => {
            if (Qo.current < _n.current) {
                let ie = new Date().getTime() - _n.current;
                Ot.current = Ot.current - ie
            }
            Qo.current = new Date().getTime()
        }
        )() : Ot.current !== 1 / 0 && (_n.current = new Date().getTime(),
        Q = setTimeout( () => {
            var ie;
            (ie = h.onAutoClose) == null || ie.call(h, h),
            Vt()
        }
        , Ot.current)),
        () => clearTimeout(Q)
    }
    , [E, g, h, ot, B, Yo, Vt]),
    O.useEffect( () => {
        h.delete && Vt()
    }
    , [Vt, h.delete]);
    function pu() {
        var Q, ie, ae;
        return I != null && I.loading ? O.createElement("div", {
            className: Ut(A == null ? void 0 : A.loader, (Q = h == null ? void 0 : h.classNames) == null ? void 0 : Q.loader, "sonner-loader"),
            "data-visible": ot === "loading"
        }, I.loading) : H ? O.createElement("div", {
            className: Ut(A == null ? void 0 : A.loader, (ie = h == null ? void 0 : h.classNames) == null ? void 0 : ie.loader, "sonner-loader"),
            "data-visible": ot === "loading"
        }, H) : O.createElement(wT, {
            className: Ut(A == null ? void 0 : A.loader, (ae = h == null ? void 0 : h.classNames) == null ? void 0 : ae.loader),
            visible: ot === "loading"
        })
    }
    return O.createElement("li", {
        tabIndex: 0,
        ref: It,
        className: Ut(L, du, A == null ? void 0 : A.toast, (t = h == null ? void 0 : h.classNames) == null ? void 0 : t.toast, A == null ? void 0 : A.default, A == null ? void 0 : A[ot], (n = h == null ? void 0 : h.classNames) == null ? void 0 : n[ot]),
        "data-sonner-toast": "",
        "data-rich-colors": (r = h.richColors) != null ? r : T,
        "data-styled": !(h.jsx || h.unstyled || y),
        "data-mounted": X,
        "data-promise": !!h.promise,
        "data-swiped": Ne,
        "data-removed": Oe,
        "data-visible": Go,
        "data-y-position": fu,
        "data-x-position": hu,
        "data-index": v,
        "data-front": Ko,
        "data-swiping": ne,
        "data-dismissible": Sn,
        "data-type": ot,
        "data-invert": Xo,
        "data-swipe-out": ee,
        "data-swipe-direction": oe,
        "data-expanded": !!(E || k && X),
        style: {
            "--index": v,
            "--toasts-before": v,
            "--z-index": b.length - v,
            "--offset": `${Oe ? pt : zn.current}px`,
            "--initial-height": k ? "auto" : `${qe}px`,
            ...R,
            ...h.style
        },
        onDragEnd: () => {
            z(!1),
            G(null),
            Bn.current = null
        }
        ,
        onPointerDown: Q => {
            di || !Sn || (ui.current = new Date,
            mt(zn.current),
            Q.target.setPointerCapture(Q.pointerId),
            Q.target.tagName !== "BUTTON" && (z(!0),
            Bn.current = {
                x: Q.clientX,
                y: Q.clientY
            }))
        }
        ,
        onPointerUp: () => {
            var Q, ie, ae, _t;
            if (ee || !Sn)
                return;
            Bn.current = null;
            let zt = Number(((Q = It.current) == null ? void 0 : Q.style.getPropertyValue("--swipe-amount-x").replace("px", "")) || 0)
              , $n = Number(((ie = It.current) == null ? void 0 : ie.style.getPropertyValue("--swipe-amount-y").replace("px", "")) || 0)
              , Lr = new Date().getTime() - ((ae = ui.current) == null ? void 0 : ae.getTime())
              , Bt = Y === "x" ? zt : $n
              , Un = Math.abs(Bt) / Lr;
            if (Math.abs(Bt) >= _T || Un > .11) {
                mt(zn.current),
                (_t = h.onDismiss) == null || _t.call(h, h),
                Se(Y === "x" ? zt > 0 ? "right" : "left" : $n > 0 ? "down" : "up"),
                Vt(),
                ce(!0),
                Xe(!1);
                return
            }
            z(!1),
            G(null)
        }
        ,
        onPointerMove: Q => {
            var ie, ae, _t, zt;
            if (!Bn.current || !Sn || ((ie = window.getSelection()) == null ? void 0 : ie.toString().length) > 0)
                return;
            let $n = Q.clientY - Bn.current.y
              , Lr = Q.clientX - Bn.current.x
              , Bt = (ae = e.swipeDirections) != null ? ae : BT(K);
            !Y && (Math.abs(Lr) > 1 || Math.abs($n) > 1) && G(Math.abs(Lr) > Math.abs($n) ? "x" : "y");
            let Un = {
                x: 0,
                y: 0
            };
            Y === "y" ? (Bt.includes("top") || Bt.includes("bottom")) && (Bt.includes("top") && $n < 0 || Bt.includes("bottom") && $n > 0) && (Un.y = $n) : Y === "x" && (Bt.includes("left") || Bt.includes("right")) && (Bt.includes("left") && Lr < 0 || Bt.includes("right") && Lr > 0) && (Un.x = Lr),
            (Math.abs(Un.x) > 0 || Math.abs(Un.y) > 0) && Xe(!0),
            (_t = It.current) == null || _t.style.setProperty("--swipe-amount-x", `${Un.x}px`),
            (zt = It.current) == null || zt.style.setProperty("--swipe-amount-y", `${Un.y}px`)
        }
    }, ys && !h.jsx ? O.createElement("button", {
        "aria-label": $,
        "data-disabled": di,
        "data-close-button": !0,
        onClick: di || !Sn ? () => {}
        : () => {
            var Q;
            Vt(),
            (Q = h.onDismiss) == null || Q.call(h, h)
        }
        ,
        className: Ut(A == null ? void 0 : A.closeButton, (i = h == null ? void 0 : h.classNames) == null ? void 0 : i.closeButton)
    }, (s = I == null ? void 0 : I.close) != null ? s : TT) : null, h.jsx || S.isValidElement(h.title) ? h.jsx ? h.jsx : typeof h.title == "function" ? h.title() : h.title : O.createElement(O.Fragment, null, ot || h.icon || h.promise ? O.createElement("div", {
        "data-icon": "",
        className: Ut(A == null ? void 0 : A.icon, (o = h == null ? void 0 : h.classNames) == null ? void 0 : o.icon)
    }, h.promise || h.type === "loading" && !h.icon ? h.icon || pu() : null, h.type !== "loading" ? h.icon || (I == null ? void 0 : I[ot]) || vT(ot) : null) : null, O.createElement("div", {
        "data-content": "",
        className: Ut(A == null ? void 0 : A.content, (a = h == null ? void 0 : h.classNames) == null ? void 0 : a.content)
    }, O.createElement("div", {
        "data-title": "",
        className: Ut(A == null ? void 0 : A.title, (l = h == null ? void 0 : h.classNames) == null ? void 0 : l.title)
    }, typeof h.title == "function" ? h.title() : h.title), h.description ? O.createElement("div", {
        "data-description": "",
        className: Ut(W, gs, A == null ? void 0 : A.description, (u = h == null ? void 0 : h.classNames) == null ? void 0 : u.description)
    }, typeof h.description == "function" ? h.description() : h.description) : null), S.isValidElement(h.cancel) ? h.cancel : h.cancel && ya(h.cancel) ? O.createElement("button", {
        "data-button": !0,
        "data-cancel": !0,
        style: h.cancelButtonStyle || M,
        onClick: Q => {
            var ie, ae;
            ya(h.cancel) && Sn && ((ae = (ie = h.cancel).onClick) == null || ae.call(ie, Q),
            Vt())
        }
        ,
        className: Ut(A == null ? void 0 : A.cancelButton, (c = h == null ? void 0 : h.classNames) == null ? void 0 : c.cancelButton)
    }, h.cancel.label) : null, S.isValidElement(h.action) ? h.action : h.action && ya(h.action) ? O.createElement("button", {
        "data-button": !0,
        "data-action": !0,
        style: h.actionButtonStyle || F,
        onClick: Q => {
            var ie, ae;
            ya(h.action) && ((ae = (ie = h.action).onClick) == null || ae.call(ie, Q),
            !Q.defaultPrevented && Vt())
        }
        ,
        className: Ut(A == null ? void 0 : A.actionButton, (d = h == null ? void 0 : h.classNames) == null ? void 0 : d.actionButton)
    }, h.action.label) : null))
}
;
function cm() {
    if (typeof window > "u" || typeof document > "u")
        return "ltr";
    let e = document.documentElement.getAttribute("dir");
    return e === "auto" || !e ? window.getComputedStyle(document.documentElement).direction : e
}
function UT(e, t) {
    let n = {};
    return [e, t].forEach( (r, i) => {
        let s = i === 1
          , o = s ? "--mobile-offset" : "--offset"
          , a = s ? IT : OT;
        function l(u) {
            ["top", "right", "bottom", "left"].forEach(c => {
                n[`${o}-${c}`] = typeof u == "number" ? `${u}px` : u
            }
            )
        }
        typeof r == "number" || typeof r == "string" ? l(r) : typeof r == "object" ? ["top", "right", "bottom", "left"].forEach(u => {
            r[u] === void 0 ? n[`${o}-${u}`] = a : n[`${o}-${u}`] = typeof r[u] == "number" ? `${r[u]}px` : r[u]
        }
        ) : l(a)
    }
    ),
    n
}
var WT = S.forwardRef(function(e, t) {
    let {invert: n, position: r="bottom-right", hotkey: i=["altKey", "KeyT"], expand: s, closeButton: o, className: a, offset: l, mobileOffset: u, theme: c="light", richColors: d, duration: f, style: h, visibleToasts: y=DT, toastOptions: g, dir: x=cm(), gap: p=VT, loadingIcon: m, icons: v, containerAriaLabel: b="Notifications", pauseWhenPageIsHidden: E} = e
      , [C,T] = O.useState([])
      , P = O.useMemo( () => Array.from(new Set([r].concat(C.filter(B => B.position).map(B => B.position)))), [C, r])
      , [R,M] = O.useState([])
      , [F,L] = O.useState(!1)
      , [W,D] = O.useState(!1)
      , [K,U] = O.useState(c !== "system" ? c : typeof window < "u" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
      , H = O.useRef(null)
      , k = i.join("+").replace(/Key/g, "").replace(/Digit/g, "")
      , A = O.useRef(null)
      , I = O.useRef(!1)
      , $ = O.useCallback(B => {
        T(Y => {
            var G;
            return (G = Y.find(oe => oe.id === B.id)) != null && G.delete || at.dismiss(B.id),
            Y.filter( ({id: oe}) => oe !== B.id)
        }
        )
    }
    , []);
    return O.useEffect( () => at.subscribe(B => {
        if (B.dismiss) {
            T(Y => Y.map(G => G.id === B.id ? {
                ...G,
                delete: !0
            } : G));
            return
        }
        setTimeout( () => {
            b0.flushSync( () => {
                T(Y => {
                    let G = Y.findIndex(oe => oe.id === B.id);
                    return G !== -1 ? [...Y.slice(0, G), {
                        ...Y[G],
                        ...B
                    }, ...Y.slice(G + 1)] : [B, ...Y]
                }
                )
            }
            )
        }
        )
    }
    ), []),
    O.useEffect( () => {
        if (c !== "system") {
            U(c);
            return
        }
        if (c === "system" && (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? U("dark") : U("light")),
        typeof window > "u")
            return;
        let B = window.matchMedia("(prefers-color-scheme: dark)");
        try {
            B.addEventListener("change", ({matches: Y}) => {
                U(Y ? "dark" : "light")
            }
            )
        } catch {
            B.addListener( ({matches: G}) => {
                try {
                    U(G ? "dark" : "light")
                } catch (oe) {
                    console.error(oe)
                }
            }
            )
        }
    }
    , [c]),
    O.useEffect( () => {
        C.length <= 1 && L(!1)
    }
    , [C]),
    O.useEffect( () => {
        let B = Y => {
            var G, oe;
            i.every(Se => Y[Se] || Y.code === Se) && (L(!0),
            (G = H.current) == null || G.focus()),
            Y.code === "Escape" && (document.activeElement === H.current || (oe = H.current) != null && oe.contains(document.activeElement)) && L(!1)
        }
        ;
        return document.addEventListener("keydown", B),
        () => document.removeEventListener("keydown", B)
    }
    , [i]),
    O.useEffect( () => {
        if (H.current)
            return () => {
                A.current && (A.current.focus({
                    preventScroll: !0
                }),
                A.current = null,
                I.current = !1)
            }
    }
    , [H.current]),
    O.createElement("section", {
        ref: t,
        "aria-label": `${b} ${k}`,
        tabIndex: -1,
        "aria-live": "polite",
        "aria-relevant": "additions text",
        "aria-atomic": "false",
        suppressHydrationWarning: !0
    }, P.map( (B, Y) => {
        var G;
        let[oe,Se] = B.split("-");
        return C.length ? O.createElement("ol", {
            key: B,
            dir: x === "auto" ? cm() : x,
            tabIndex: -1,
            ref: H,
            className: a,
            "data-sonner-toaster": !0,
            "data-theme": K,
            "data-y-position": oe,
            "data-lifted": F && C.length > 1 && !s,
            "data-x-position": Se,
            style: {
                "--front-toast-height": `${((G = R[0]) == null ? void 0 : G.height) || 0}px`,
                "--width": `${FT}px`,
                "--gap": `${p}px`,
                ...h,
                ...UT(l, u)
            },
            onBlur: X => {
                I.current && !X.currentTarget.contains(X.relatedTarget) && (I.current = !1,
                A.current && (A.current.focus({
                    preventScroll: !0
                }),
                A.current = null))
            }
            ,
            onFocus: X => {
                X.target instanceof HTMLElement && X.target.dataset.dismissible === "false" || I.current || (I.current = !0,
                A.current = X.relatedTarget)
            }
            ,
            onMouseEnter: () => L(!0),
            onMouseMove: () => L(!0),
            onMouseLeave: () => {
                W || L(!1)
            }
            ,
            onDragEnd: () => L(!1),
            onPointerDown: X => {
                X.target instanceof HTMLElement && X.target.dataset.dismissible === "false" || D(!0)
            }
            ,
            onPointerUp: () => D(!1)
        }, C.filter(X => !X.position && Y === 0 || X.position === B).map( (X, be) => {
            var Oe, Pe;
            return O.createElement($T, {
                key: X.id,
                icons: v,
                index: be,
                toast: X,
                defaultRichColors: d,
                duration: (Oe = g == null ? void 0 : g.duration) != null ? Oe : f,
                className: g == null ? void 0 : g.className,
                descriptionClassName: g == null ? void 0 : g.descriptionClassName,
                invert: n,
                visibleToasts: y,
                closeButton: (Pe = g == null ? void 0 : g.closeButton) != null ? Pe : o,
                interacting: W,
                position: B,
                style: g == null ? void 0 : g.style,
                unstyled: g == null ? void 0 : g.unstyled,
                classNames: g == null ? void 0 : g.classNames,
                cancelButtonStyle: g == null ? void 0 : g.cancelButtonStyle,
                actionButtonStyle: g == null ? void 0 : g.actionButtonStyle,
                removeToast: $,
                toasts: C.filter(ne => ne.position == X.position),
                heights: R.filter(ne => ne.position == X.position),
                setHeights: M,
                expandByDefault: s,
                gap: p,
                loadingIcon: m,
                expanded: F,
                pauseWhenPageIsHidden: E,
                swipeDirections: e.swipeDirections
            })
        }
        )) : null
    }
    ))
});
const HT = ({...e}) => {
    const {theme: t="system"} = yT();
    return w.jsx(WT, {
        theme: t,
        className: "toaster group",
        toastOptions: {
            classNames: {
                toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
                description: "group-[.toast]:text-muted-foreground",
                actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
                cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
            }
        },
        ...e
    })
}
  , KT = ["top", "right", "bottom", "left"]
  , br = Math.min
  , yt = Math.max
  , gl = Math.round
  , va = Math.floor
  , Er = e => ({
    x: e,
    y: e
})
  , GT = {
    left: "right",
    right: "left",
    bottom: "top",
    top: "bottom"
}
  , QT = {
    start: "end",
    end: "start"
};
function fd(e, t, n) {
    return yt(e, br(t, n))
}
function On(e, t) {
    return typeof e == "function" ? e(t) : e
}
function In(e) {
    return e.split("-")[0]
}
function cs(e) {
    return e.split("-")[1]
}
function qf(e) {
    return e === "x" ? "y" : "x"
}
function Zf(e) {
    return e === "y" ? "height" : "width"
}
function Cr(e) {
    return ["top", "bottom"].includes(In(e)) ? "y" : "x"
}
function Jf(e) {
    return qf(Cr(e))
}
function YT(e, t, n) {
    n === void 0 && (n = !1);
    const r = cs(e)
      , i = Jf(e)
      , s = Zf(i);
    let o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
    return t.reference[s] > t.floating[s] && (o = yl(o)),
    [o, yl(o)]
}
function XT(e) {
    const t = yl(e);
    return [hd(e), t, hd(t)]
}
function hd(e) {
    return e.replace(/start|end/g, t => QT[t])
}
function qT(e, t, n) {
    const r = ["left", "right"]
      , i = ["right", "left"]
      , s = ["top", "bottom"]
      , o = ["bottom", "top"];
    switch (e) {
    case "top":
    case "bottom":
        return n ? t ? i : r : t ? r : i;
    case "left":
    case "right":
        return t ? s : o;
    default:
        return []
    }
}
function ZT(e, t, n, r) {
    const i = cs(e);
    let s = qT(In(e), n === "start", r);
    return i && (s = s.map(o => o + "-" + i),
    t && (s = s.concat(s.map(hd)))),
    s
}
function yl(e) {
    return e.replace(/left|right|bottom|top/g, t => GT[t])
}
function JT(e) {
    return {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        ...e
    }
}
function mx(e) {
    return typeof e != "number" ? JT(e) : {
        top: e,
        right: e,
        bottom: e,
        left: e
    }
}
function vl(e) {
    const {x: t, y: n, width: r, height: i} = e;
    return {
        width: r,
        height: i,
        top: n,
        left: t,
        right: t + r,
        bottom: n + i,
        x: t,
        y: n
    }
}
function dm(e, t, n) {
    let {reference: r, floating: i} = e;
    const s = Cr(t)
      , o = Jf(t)
      , a = Zf(o)
      , l = In(t)
      , u = s === "y"
      , c = r.x + r.width / 2 - i.width / 2
      , d = r.y + r.height / 2 - i.height / 2
      , f = r[a] / 2 - i[a] / 2;
    let h;
    switch (l) {
    case "top":
        h = {
            x: c,
            y: r.y - i.height
        };
        break;
    case "bottom":
        h = {
            x: c,
            y: r.y + r.height
        };
        break;
    case "right":
        h = {
            x: r.x + r.width,
            y: d
        };
        break;
    case "left":
        h = {
            x: r.x - i.width,
            y: d
        };
        break;
    default:
        h = {
            x: r.x,
            y: r.y
        }
    }
    switch (cs(t)) {
    case "start":
        h[o] -= f * (n && u ? -1 : 1);
        break;
    case "end":
        h[o] += f * (n && u ? -1 : 1);
        break
    }
    return h
}
const eP = async (e, t, n) => {
    const {placement: r="bottom", strategy: i="absolute", middleware: s=[], platform: o} = n
      , a = s.filter(Boolean)
      , l = await (o.isRTL == null ? void 0 : o.isRTL(t));
    let u = await o.getElementRects({
        reference: e,
        floating: t,
        strategy: i
    })
      , {x: c, y: d} = dm(u, r, l)
      , f = r
      , h = {}
      , y = 0;
    for (let g = 0; g < a.length; g++) {
        const {name: x, fn: p} = a[g]
          , {x: m, y: v, data: b, reset: E} = await p({
            x: c,
            y: d,
            initialPlacement: r,
            placement: f,
            strategy: i,
            middlewareData: h,
            rects: u,
            platform: o,
            elements: {
                reference: e,
                floating: t
            }
        });
        c = m ?? c,
        d = v ?? d,
        h = {
            ...h,
            [x]: {
                ...h[x],
                ...b
            }
        },
        E && y <= 50 && (y++,
        typeof E == "object" && (E.placement && (f = E.placement),
        E.rects && (u = E.rects === !0 ? await o.getElementRects({
            reference: e,
            floating: t,
            strategy: i
        }) : E.rects),
        {x: c, y: d} = dm(u, f, l)),
        g = -1)
    }
    return {
        x: c,
        y: d,
        placement: f,
        strategy: i,
        middlewareData: h
    }
}
;
async function mo(e, t) {
    var n;
    t === void 0 && (t = {});
    const {x: r, y: i, platform: s, rects: o, elements: a, strategy: l} = e
      , {boundary: u="clippingAncestors", rootBoundary: c="viewport", elementContext: d="floating", altBoundary: f=!1, padding: h=0} = On(t, e)
      , y = mx(h)
      , x = a[f ? d === "floating" ? "reference" : "floating" : d]
      , p = vl(await s.getClippingRect({
        element: (n = await (s.isElement == null ? void 0 : s.isElement(x))) == null || n ? x : x.contextElement || await (s.getDocumentElement == null ? void 0 : s.getDocumentElement(a.floating)),
        boundary: u,
        rootBoundary: c,
        strategy: l
    }))
      , m = d === "floating" ? {
        x: r,
        y: i,
        width: o.floating.width,
        height: o.floating.height
    } : o.reference
      , v = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(a.floating))
      , b = await (s.isElement == null ? void 0 : s.isElement(v)) ? await (s.getScale == null ? void 0 : s.getScale(v)) || {
        x: 1,
        y: 1
    } : {
        x: 1,
        y: 1
    }
      , E = vl(s.convertOffsetParentRelativeRectToViewportRelativeRect ? await s.convertOffsetParentRelativeRectToViewportRelativeRect({
        elements: a,
        rect: m,
        offsetParent: v,
        strategy: l
    }) : m);
    return {
        top: (p.top - E.top + y.top) / b.y,
        bottom: (E.bottom - p.bottom + y.bottom) / b.y,
        left: (p.left - E.left + y.left) / b.x,
        right: (E.right - p.right + y.right) / b.x
    }
}
const tP = e => ({
    name: "arrow",
    options: e,
    async fn(t) {
        const {x: n, y: r, placement: i, rects: s, platform: o, elements: a, middlewareData: l} = t
          , {element: u, padding: c=0} = On(e, t) || {};
        if (u == null)
            return {};
        const d = mx(c)
          , f = {
            x: n,
            y: r
        }
          , h = Jf(i)
          , y = Zf(h)
          , g = await o.getDimensions(u)
          , x = h === "y"
          , p = x ? "top" : "left"
          , m = x ? "bottom" : "right"
          , v = x ? "clientHeight" : "clientWidth"
          , b = s.reference[y] + s.reference[h] - f[h] - s.floating[y]
          , E = f[h] - s.reference[h]
          , C = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(u));
        let T = C ? C[v] : 0;
        (!T || !await (o.isElement == null ? void 0 : o.isElement(C))) && (T = a.floating[v] || s.floating[y]);
        const P = b / 2 - E / 2
          , R = T / 2 - g[y] / 2 - 1
          , M = br(d[p], R)
          , F = br(d[m], R)
          , L = M
          , W = T - g[y] - F
          , D = T / 2 - g[y] / 2 + P
          , K = fd(L, D, W)
          , U = !l.arrow && cs(i) != null && D !== K && s.reference[y] / 2 - (D < L ? M : F) - g[y] / 2 < 0
          , H = U ? D < L ? D - L : D - W : 0;
        return {
            [h]: f[h] + H,
            data: {
                [h]: K,
                centerOffset: D - K - H,
                ...U && {
                    alignmentOffset: H
                }
            },
            reset: U
        }
    }
})
  , nP = function(e) {
    return e === void 0 && (e = {}),
    {
        name: "flip",
        options: e,
        async fn(t) {
            var n, r;
            const {placement: i, middlewareData: s, rects: o, initialPlacement: a, platform: l, elements: u} = t
              , {mainAxis: c=!0, crossAxis: d=!0, fallbackPlacements: f, fallbackStrategy: h="bestFit", fallbackAxisSideDirection: y="none", flipAlignment: g=!0, ...x} = On(e, t);
            if ((n = s.arrow) != null && n.alignmentOffset)
                return {};
            const p = In(i)
              , m = Cr(a)
              , v = In(a) === a
              , b = await (l.isRTL == null ? void 0 : l.isRTL(u.floating))
              , E = f || (v || !g ? [yl(a)] : XT(a))
              , C = y !== "none";
            !f && C && E.push(...ZT(a, g, y, b));
            const T = [a, ...E]
              , P = await mo(t, x)
              , R = [];
            let M = ((r = s.flip) == null ? void 0 : r.overflows) || [];
            if (c && R.push(P[p]),
            d) {
                const D = YT(i, o, b);
                R.push(P[D[0]], P[D[1]])
            }
            if (M = [...M, {
                placement: i,
                overflows: R
            }],
            !R.every(D => D <= 0)) {
                var F, L;
                const D = (((F = s.flip) == null ? void 0 : F.index) || 0) + 1
                  , K = T[D];
                if (K)
                    return {
                        data: {
                            index: D,
                            overflows: M
                        },
                        reset: {
                            placement: K
                        }
                    };
                let U = (L = M.filter(H => H.overflows[0] <= 0).sort( (H, k) => H.overflows[1] - k.overflows[1])[0]) == null ? void 0 : L.placement;
                if (!U)
                    switch (h) {
                    case "bestFit":
                        {
                            var W;
                            const H = (W = M.filter(k => {
                                if (C) {
                                    const A = Cr(k.placement);
                                    return A === m || A === "y"
                                }
                                return !0
                            }
                            ).map(k => [k.placement, k.overflows.filter(A => A > 0).reduce( (A, I) => A + I, 0)]).sort( (k, A) => k[1] - A[1])[0]) == null ? void 0 : W[0];
                            H && (U = H);
                            break
                        }
                    case "initialPlacement":
                        U = a;
                        break
                    }
                if (i !== U)
                    return {
                        reset: {
                            placement: U
                        }
                    }
            }
            return {}
        }
    }
};
function fm(e, t) {
    return {
        top: e.top - t.height,
        right: e.right - t.width,
        bottom: e.bottom - t.height,
        left: e.left - t.width
    }
}
function hm(e) {
    return KT.some(t => e[t] >= 0)
}
const rP = function(e) {
    return e === void 0 && (e = {}),
    {
        name: "hide",
        options: e,
        async fn(t) {
            const {rects: n} = t
              , {strategy: r="referenceHidden", ...i} = On(e, t);
            switch (r) {
            case "referenceHidden":
                {
                    const s = await mo(t, {
                        ...i,
                        elementContext: "reference"
                    })
                      , o = fm(s, n.reference);
                    return {
                        data: {
                            referenceHiddenOffsets: o,
                            referenceHidden: hm(o)
                        }
                    }
                }
            case "escaped":
                {
                    const s = await mo(t, {
                        ...i,
                        altBoundary: !0
                    })
                      , o = fm(s, n.floating);
                    return {
                        data: {
                            escapedOffsets: o,
                            escaped: hm(o)
                        }
                    }
                }
            default:
                return {}
            }
        }
    }
};
async function iP(e, t) {
    const {placement: n, platform: r, elements: i} = e
      , s = await (r.isRTL == null ? void 0 : r.isRTL(i.floating))
      , o = In(n)
      , a = cs(n)
      , l = Cr(n) === "y"
      , u = ["left", "top"].includes(o) ? -1 : 1
      , c = s && l ? -1 : 1
      , d = On(t, e);
    let {mainAxis: f, crossAxis: h, alignmentAxis: y} = typeof d == "number" ? {
        mainAxis: d,
        crossAxis: 0,
        alignmentAxis: null
    } : {
        mainAxis: d.mainAxis || 0,
        crossAxis: d.crossAxis || 0,
        alignmentAxis: d.alignmentAxis
    };
    return a && typeof y == "number" && (h = a === "end" ? y * -1 : y),
    l ? {
        x: h * c,
        y: f * u
    } : {
        x: f * u,
        y: h * c
    }
}
const sP = function(e) {
    return e === void 0 && (e = 0),
    {
        name: "offset",
        options: e,
        async fn(t) {
            var n, r;
            const {x: i, y: s, placement: o, middlewareData: a} = t
              , l = await iP(t, e);
            return o === ((n = a.offset) == null ? void 0 : n.placement) && (r = a.arrow) != null && r.alignmentOffset ? {} : {
                x: i + l.x,
                y: s + l.y,
                data: {
                    ...l,
                    placement: o
                }
            }
        }
    }
}
  , oP = function(e) {
    return e === void 0 && (e = {}),
    {
        name: "shift",
        options: e,
        async fn(t) {
            const {x: n, y: r, placement: i} = t
              , {mainAxis: s=!0, crossAxis: o=!1, limiter: a={
                fn: x => {
                    let {x: p, y: m} = x;
                    return {
                        x: p,
                        y: m
                    }
                }
            }, ...l} = On(e, t)
              , u = {
                x: n,
                y: r
            }
              , c = await mo(t, l)
              , d = Cr(In(i))
              , f = qf(d);
            let h = u[f]
              , y = u[d];
            if (s) {
                const x = f === "y" ? "top" : "left"
                  , p = f === "y" ? "bottom" : "right"
                  , m = h + c[x]
                  , v = h - c[p];
                h = fd(m, h, v)
            }
            if (o) {
                const x = d === "y" ? "top" : "left"
                  , p = d === "y" ? "bottom" : "right"
                  , m = y + c[x]
                  , v = y - c[p];
                y = fd(m, y, v)
            }
            const g = a.fn({
                ...t,
                [f]: h,
                [d]: y
            });
            return {
                ...g,
                data: {
                    x: g.x - n,
                    y: g.y - r,
                    enabled: {
                        [f]: s,
                        [d]: o
                    }
                }
            }
        }
    }
}
  , aP = function(e) {
    return e === void 0 && (e = {}),
    {
        options: e,
        fn(t) {
            const {x: n, y: r, placement: i, rects: s, middlewareData: o} = t
              , {offset: a=0, mainAxis: l=!0, crossAxis: u=!0} = On(e, t)
              , c = {
                x: n,
                y: r
            }
              , d = Cr(i)
              , f = qf(d);
            let h = c[f]
              , y = c[d];
            const g = On(a, t)
              , x = typeof g == "number" ? {
                mainAxis: g,
                crossAxis: 0
            } : {
                mainAxis: 0,
                crossAxis: 0,
                ...g
            };
            if (l) {
                const v = f === "y" ? "height" : "width"
                  , b = s.reference[f] - s.floating[v] + x.mainAxis
                  , E = s.reference[f] + s.reference[v] - x.mainAxis;
                h < b ? h = b : h > E && (h = E)
            }
            if (u) {
                var p, m;
                const v = f === "y" ? "width" : "height"
                  , b = ["top", "left"].includes(In(i))
                  , E = s.reference[d] - s.floating[v] + (b && ((p = o.offset) == null ? void 0 : p[d]) || 0) + (b ? 0 : x.crossAxis)
                  , C = s.reference[d] + s.reference[v] + (b ? 0 : ((m = o.offset) == null ? void 0 : m[d]) || 0) - (b ? x.crossAxis : 0);
                y < E ? y = E : y > C && (y = C)
            }
            return {
                [f]: h,
                [d]: y
            }
        }
    }
}
  , lP = function(e) {
    return e === void 0 && (e = {}),
    {
        name: "size",
        options: e,
        async fn(t) {
            var n, r;
            const {placement: i, rects: s, platform: o, elements: a} = t
              , {apply: l= () => {}
            , ...u} = On(e, t)
              , c = await mo(t, u)
              , d = In(i)
              , f = cs(i)
              , h = Cr(i) === "y"
              , {width: y, height: g} = s.floating;
            let x, p;
            d === "top" || d === "bottom" ? (x = d,
            p = f === (await (o.isRTL == null ? void 0 : o.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (p = d,
            x = f === "end" ? "top" : "bottom");
            const m = g - c.top - c.bottom
              , v = y - c.left - c.right
              , b = br(g - c[x], m)
              , E = br(y - c[p], v)
              , C = !t.middlewareData.shift;
            let T = b
              , P = E;
            if ((n = t.middlewareData.shift) != null && n.enabled.x && (P = v),
            (r = t.middlewareData.shift) != null && r.enabled.y && (T = m),
            C && !f) {
                const M = yt(c.left, 0)
                  , F = yt(c.right, 0)
                  , L = yt(c.top, 0)
                  , W = yt(c.bottom, 0);
                h ? P = y - 2 * (M !== 0 || F !== 0 ? M + F : yt(c.left, c.right)) : T = g - 2 * (L !== 0 || W !== 0 ? L + W : yt(c.top, c.bottom))
            }
            await l({
                ...t,
                availableWidth: P,
                availableHeight: T
            });
            const R = await o.getDimensions(a.floating);
            return y !== R.width || g !== R.height ? {
                reset: {
                    rects: !0
                }
            } : {}
        }
    }
};
function Zl() {
    return typeof window < "u"
}
function ds(e) {
    return gx(e) ? (e.nodeName || "").toLowerCase() : "#document"
}
function wt(e) {
    var t;
    return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window
}
function wn(e) {
    var t;
    return (t = (gx(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement
}
function gx(e) {
    return Zl() ? e instanceof Node || e instanceof wt(e).Node : !1
}
function sn(e) {
    return Zl() ? e instanceof Element || e instanceof wt(e).Element : !1
}
function vn(e) {
    return Zl() ? e instanceof HTMLElement || e instanceof wt(e).HTMLElement : !1
}
function pm(e) {
    return !Zl() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof wt(e).ShadowRoot
}
function Vo(e) {
    const {overflow: t, overflowX: n, overflowY: r, display: i} = on(e);
    return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && !["inline", "contents"].includes(i)
}
function uP(e) {
    return ["table", "td", "th"].includes(ds(e))
}
function Jl(e) {
    return [":popover-open", ":modal"].some(t => {
        try {
            return e.matches(t)
        } catch {
            return !1
        }
    }
    )
}
function eh(e) {
    const t = th()
      , n = sn(e) ? on(e) : e;
    return n.transform !== "none" || n.perspective !== "none" || (n.containerType ? n.containerType !== "normal" : !1) || !t && (n.backdropFilter ? n.backdropFilter !== "none" : !1) || !t && (n.filter ? n.filter !== "none" : !1) || ["transform", "perspective", "filter"].some(r => (n.willChange || "").includes(r)) || ["paint", "layout", "strict", "content"].some(r => (n.contain || "").includes(r))
}
function cP(e) {
    let t = Tr(e);
    for (; vn(t) && !ts(t); ) {
        if (eh(t))
            return t;
        if (Jl(t))
            return null;
        t = Tr(t)
    }
    return null
}
function th() {
    return typeof CSS > "u" || !CSS.supports ? !1 : CSS.supports("-webkit-backdrop-filter", "none")
}
function ts(e) {
    return ["html", "body", "#document"].includes(ds(e))
}
function on(e) {
    return wt(e).getComputedStyle(e)
}
function eu(e) {
    return sn(e) ? {
        scrollLeft: e.scrollLeft,
        scrollTop: e.scrollTop
    } : {
        scrollLeft: e.scrollX,
        scrollTop: e.scrollY
    }
}
function Tr(e) {
    if (ds(e) === "html")
        return e;
    const t = e.assignedSlot || e.parentNode || pm(e) && e.host || wn(e);
    return pm(t) ? t.host : t
}
function yx(e) {
    const t = Tr(e);
    return ts(t) ? e.ownerDocument ? e.ownerDocument.body : e.body : vn(t) && Vo(t) ? t : yx(t)
}
function go(e, t, n) {
    var r;
    t === void 0 && (t = []),
    n === void 0 && (n = !0);
    const i = yx(e)
      , s = i === ((r = e.ownerDocument) == null ? void 0 : r.body)
      , o = wt(i);
    if (s) {
        const a = pd(o);
        return t.concat(o, o.visualViewport || [], Vo(i) ? i : [], a && n ? go(a) : [])
    }
    return t.concat(i, go(i, [], n))
}
function pd(e) {
    return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null
}
function vx(e) {
    const t = on(e);
    let n = parseFloat(t.width) || 0
      , r = parseFloat(t.height) || 0;
    const i = vn(e)
      , s = i ? e.offsetWidth : n
      , o = i ? e.offsetHeight : r
      , a = gl(n) !== s || gl(r) !== o;
    return a && (n = s,
    r = o),
    {
        width: n,
        height: r,
        $: a
    }
}
function nh(e) {
    return sn(e) ? e : e.contextElement
}
function Vi(e) {
    const t = nh(e);
    if (!vn(t))
        return Er(1);
    const n = t.getBoundingClientRect()
      , {width: r, height: i, $: s} = vx(t);
    let o = (s ? gl(n.width) : n.width) / r
      , a = (s ? gl(n.height) : n.height) / i;
    return (!o || !Number.isFinite(o)) && (o = 1),
    (!a || !Number.isFinite(a)) && (a = 1),
    {
        x: o,
        y: a
    }
}
const dP = Er(0);
function xx(e) {
    const t = wt(e);
    return !th() || !t.visualViewport ? dP : {
        x: t.visualViewport.offsetLeft,
        y: t.visualViewport.offsetTop
    }
}
function fP(e, t, n) {
    return t === void 0 && (t = !1),
    !n || t && n !== wt(e) ? !1 : t
}
function ii(e, t, n, r) {
    t === void 0 && (t = !1),
    n === void 0 && (n = !1);
    const i = e.getBoundingClientRect()
      , s = nh(e);
    let o = Er(1);
    t && (r ? sn(r) && (o = Vi(r)) : o = Vi(e));
    const a = fP(s, n, r) ? xx(s) : Er(0);
    let l = (i.left + a.x) / o.x
      , u = (i.top + a.y) / o.y
      , c = i.width / o.x
      , d = i.height / o.y;
    if (s) {
        const f = wt(s)
          , h = r && sn(r) ? wt(r) : r;
        let y = f
          , g = pd(y);
        for (; g && r && h !== y; ) {
            const x = Vi(g)
              , p = g.getBoundingClientRect()
              , m = on(g)
              , v = p.left + (g.clientLeft + parseFloat(m.paddingLeft)) * x.x
              , b = p.top + (g.clientTop + parseFloat(m.paddingTop)) * x.y;
            l *= x.x,
            u *= x.y,
            c *= x.x,
            d *= x.y,
            l += v,
            u += b,
            y = wt(g),
            g = pd(y)
        }
    }
    return vl({
        width: c,
        height: d,
        x: l,
        y: u
    })
}
function hP(e) {
    let {elements: t, rect: n, offsetParent: r, strategy: i} = e;
    const s = i === "fixed"
      , o = wn(r)
      , a = t ? Jl(t.floating) : !1;
    if (r === o || a && s)
        return n;
    let l = {
        scrollLeft: 0,
        scrollTop: 0
    }
      , u = Er(1);
    const c = Er(0)
      , d = vn(r);
    if ((d || !d && !s) && ((ds(r) !== "body" || Vo(o)) && (l = eu(r)),
    vn(r))) {
        const f = ii(r);
        u = Vi(r),
        c.x = f.x + r.clientLeft,
        c.y = f.y + r.clientTop
    }
    return {
        width: n.width * u.x,
        height: n.height * u.y,
        x: n.x * u.x - l.scrollLeft * u.x + c.x,
        y: n.y * u.y - l.scrollTop * u.y + c.y
    }
}
function pP(e) {
    return Array.from(e.getClientRects())
}
function md(e, t) {
    const n = eu(e).scrollLeft;
    return t ? t.left + n : ii(wn(e)).left + n
}
function mP(e) {
    const t = wn(e)
      , n = eu(e)
      , r = e.ownerDocument.body
      , i = yt(t.scrollWidth, t.clientWidth, r.scrollWidth, r.clientWidth)
      , s = yt(t.scrollHeight, t.clientHeight, r.scrollHeight, r.clientHeight);
    let o = -n.scrollLeft + md(e);
    const a = -n.scrollTop;
    return on(r).direction === "rtl" && (o += yt(t.clientWidth, r.clientWidth) - i),
    {
        width: i,
        height: s,
        x: o,
        y: a
    }
}
function gP(e, t) {
    const n = wt(e)
      , r = wn(e)
      , i = n.visualViewport;
    let s = r.clientWidth
      , o = r.clientHeight
      , a = 0
      , l = 0;
    if (i) {
        s = i.width,
        o = i.height;
        const u = th();
        (!u || u && t === "fixed") && (a = i.offsetLeft,
        l = i.offsetTop)
    }
    return {
        width: s,
        height: o,
        x: a,
        y: l
    }
}
function yP(e, t) {
    const n = ii(e, !0, t === "fixed")
      , r = n.top + e.clientTop
      , i = n.left + e.clientLeft
      , s = vn(e) ? Vi(e) : Er(1)
      , o = e.clientWidth * s.x
      , a = e.clientHeight * s.y
      , l = i * s.x
      , u = r * s.y;
    return {
        width: o,
        height: a,
        x: l,
        y: u
    }
}
function mm(e, t, n) {
    let r;
    if (t === "viewport")
        r = gP(e, n);
    else if (t === "document")
        r = mP(wn(e));
    else if (sn(t))
        r = yP(t, n);
    else {
        const i = xx(e);
        r = {
            ...t,
            x: t.x - i.x,
            y: t.y - i.y
        }
    }
    return vl(r)
}
function wx(e, t) {
    const n = Tr(e);
    return n === t || !sn(n) || ts(n) ? !1 : on(n).position === "fixed" || wx(n, t)
}
function vP(e, t) {
    const n = t.get(e);
    if (n)
        return n;
    let r = go(e, [], !1).filter(a => sn(a) && ds(a) !== "body")
      , i = null;
    const s = on(e).position === "fixed";
    let o = s ? Tr(e) : e;
    for (; sn(o) && !ts(o); ) {
        const a = on(o)
          , l = eh(o);
        !l && a.position === "fixed" && (i = null),
        (s ? !l && !i : !l && a.position === "static" && !!i && ["absolute", "fixed"].includes(i.position) || Vo(o) && !l && wx(e, o)) ? r = r.filter(c => c !== o) : i = a,
        o = Tr(o)
    }
    return t.set(e, r),
    r
}
function xP(e) {
    let {element: t, boundary: n, rootBoundary: r, strategy: i} = e;
    const o = [...n === "clippingAncestors" ? Jl(t) ? [] : vP(t, this._c) : [].concat(n), r]
      , a = o[0]
      , l = o.reduce( (u, c) => {
        const d = mm(t, c, i);
        return u.top = yt(d.top, u.top),
        u.right = br(d.right, u.right),
        u.bottom = br(d.bottom, u.bottom),
        u.left = yt(d.left, u.left),
        u
    }
    , mm(t, a, i));
    return {
        width: l.right - l.left,
        height: l.bottom - l.top,
        x: l.left,
        y: l.top
    }
}
function wP(e) {
    const {width: t, height: n} = vx(e);
    return {
        width: t,
        height: n
    }
}
function SP(e, t, n) {
    const r = vn(t)
      , i = wn(t)
      , s = n === "fixed"
      , o = ii(e, !0, s, t);
    let a = {
        scrollLeft: 0,
        scrollTop: 0
    };
    const l = Er(0);
    if (r || !r && !s)
        if ((ds(t) !== "body" || Vo(i)) && (a = eu(t)),
        r) {
            const h = ii(t, !0, s, t);
            l.x = h.x + t.clientLeft,
            l.y = h.y + t.clientTop
        } else
            i && (l.x = md(i));
    let u = 0
      , c = 0;
    if (i && !r && !s) {
        const h = i.getBoundingClientRect();
        c = h.top + a.scrollTop,
        u = h.left + a.scrollLeft - md(i, h)
    }
    const d = o.left + a.scrollLeft - l.x - u
      , f = o.top + a.scrollTop - l.y - c;
    return {
        x: d,
        y: f,
        width: o.width,
        height: o.height
    }
}
function Ku(e) {
    return on(e).position === "static"
}
function gm(e, t) {
    if (!vn(e) || on(e).position === "fixed")
        return null;
    if (t)
        return t(e);
    let n = e.offsetParent;
    return wn(e) === n && (n = n.ownerDocument.body),
    n
}
function Sx(e, t) {
    const n = wt(e);
    if (Jl(e))
        return n;
    if (!vn(e)) {
        let i = Tr(e);
        for (; i && !ts(i); ) {
            if (sn(i) && !Ku(i))
                return i;
            i = Tr(i)
        }
        return n
    }
    let r = gm(e, t);
    for (; r && uP(r) && Ku(r); )
        r = gm(r, t);
    return r && ts(r) && Ku(r) && !eh(r) ? n : r || cP(e) || n
}
const bP = async function(e) {
    const t = this.getOffsetParent || Sx
      , n = this.getDimensions
      , r = await n(e.floating);
    return {
        reference: SP(e.reference, await t(e.floating), e.strategy),
        floating: {
            x: 0,
            y: 0,
            width: r.width,
            height: r.height
        }
    }
};
function EP(e) {
    return on(e).direction === "rtl"
}
const CP = {
    convertOffsetParentRelativeRectToViewportRelativeRect: hP,
    getDocumentElement: wn,
    getClippingRect: xP,
    getOffsetParent: Sx,
    getElementRects: bP,
    getClientRects: pP,
    getDimensions: wP,
    getScale: Vi,
    isElement: sn,
    isRTL: EP
};
function TP(e, t) {
    let n = null, r;
    const i = wn(e);
    function s() {
        var a;
        clearTimeout(r),
        (a = n) == null || a.disconnect(),
        n = null
    }
    function o(a, l) {
        a === void 0 && (a = !1),
        l === void 0 && (l = 1),
        s();
        const {left: u, top: c, width: d, height: f} = e.getBoundingClientRect();
        if (a || t(),
        !d || !f)
            return;
        const h = va(c)
          , y = va(i.clientWidth - (u + d))
          , g = va(i.clientHeight - (c + f))
          , x = va(u)
          , m = {
            rootMargin: -h + "px " + -y + "px " + -g + "px " + -x + "px",
            threshold: yt(0, br(1, l)) || 1
        };
        let v = !0;
        function b(E) {
            const C = E[0].intersectionRatio;
            if (C !== l) {
                if (!v)
                    return o();
                C ? o(!1, C) : r = setTimeout( () => {
                    o(!1, 1e-7)
                }
                , 1e3)
            }
            v = !1
        }
        try {
            n = new IntersectionObserver(b,{
                ...m,
                root: i.ownerDocument
            })
        } catch {
            n = new IntersectionObserver(b,m)
        }
        n.observe(e)
    }
    return o(!0),
    s
}
function PP(e, t, n, r) {
    r === void 0 && (r = {});
    const {ancestorScroll: i=!0, ancestorResize: s=!0, elementResize: o=typeof ResizeObserver == "function", layoutShift: a=typeof IntersectionObserver == "function", animationFrame: l=!1} = r
      , u = nh(e)
      , c = i || s ? [...u ? go(u) : [], ...go(t)] : [];
    c.forEach(p => {
        i && p.addEventListener("scroll", n, {
            passive: !0
        }),
        s && p.addEventListener("resize", n)
    }
    );
    const d = u && a ? TP(u, n) : null;
    let f = -1
      , h = null;
    o && (h = new ResizeObserver(p => {
        let[m] = p;
        m && m.target === u && h && (h.unobserve(t),
        cancelAnimationFrame(f),
        f = requestAnimationFrame( () => {
            var v;
            (v = h) == null || v.observe(t)
        }
        )),
        n()
    }
    ),
    u && !l && h.observe(u),
    h.observe(t));
    let y, g = l ? ii(e) : null;
    l && x();
    function x() {
        const p = ii(e);
        g && (p.x !== g.x || p.y !== g.y || p.width !== g.width || p.height !== g.height) && n(),
        g = p,
        y = requestAnimationFrame(x)
    }
    return n(),
    () => {
        var p;
        c.forEach(m => {
            i && m.removeEventListener("scroll", n),
            s && m.removeEventListener("resize", n)
        }
        ),
        d == null || d(),
        (p = h) == null || p.disconnect(),
        h = null,
        l && cancelAnimationFrame(y)
    }
}
const kP = sP
  , AP = oP
  , RP = nP
  , NP = lP
  , MP = rP
  , ym = tP
  , jP = aP
  , LP = (e, t, n) => {
    const r = new Map
      , i = {
        platform: CP,
        ...n
    }
      , s = {
        ...i.platform,
        _c: r
    };
    return eP(e, t, {
        ...i,
        platform: s
    })
}
;
var Fa = typeof document < "u" ? S.useLayoutEffect : S.useEffect;
function xl(e, t) {
    if (e === t)
        return !0;
    if (typeof e != typeof t)
        return !1;
    if (typeof e == "function" && e.toString() === t.toString())
        return !0;
    let n, r, i;
    if (e && t && typeof e == "object") {
        if (Array.isArray(e)) {
            if (n = e.length,
            n !== t.length)
                return !1;
            for (r = n; r-- !== 0; )
                if (!xl(e[r], t[r]))
                    return !1;
            return !0
        }
        if (i = Object.keys(e),
        n = i.length,
        n !== Object.keys(t).length)
            return !1;
        for (r = n; r-- !== 0; )
            if (!{}.hasOwnProperty.call(t, i[r]))
                return !1;
        for (r = n; r-- !== 0; ) {
            const s = i[r];
            if (!(s === "_owner" && e.$$typeof) && !xl(e[s], t[s]))
                return !1
        }
        return !0
    }
    return e !== e && t !== t
}
function bx(e) {
    return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1
}
function vm(e, t) {
    const n = bx(e);
    return Math.round(t * n) / n
}
function Gu(e) {
    const t = S.useRef(e);
    return Fa( () => {
        t.current = e
    }
    ),
    t
}
function DP(e) {
    e === void 0 && (e = {});
    const {placement: t="bottom", strategy: n="absolute", middleware: r=[], platform: i, elements: {reference: s, floating: o}={}, transform: a=!0, whileElementsMounted: l, open: u} = e
      , [c,d] = S.useState({
        x: 0,
        y: 0,
        strategy: n,
        placement: t,
        middlewareData: {},
        isPositioned: !1
    })
      , [f,h] = S.useState(r);
    xl(f, r) || h(r);
    const [y,g] = S.useState(null)
      , [x,p] = S.useState(null)
      , m = S.useCallback(k => {
        k !== C.current && (C.current = k,
        g(k))
    }
    , [])
      , v = S.useCallback(k => {
        k !== T.current && (T.current = k,
        p(k))
    }
    , [])
      , b = s || y
      , E = o || x
      , C = S.useRef(null)
      , T = S.useRef(null)
      , P = S.useRef(c)
      , R = l != null
      , M = Gu(l)
      , F = Gu(i)
      , L = Gu(u)
      , W = S.useCallback( () => {
        if (!C.current || !T.current)
            return;
        const k = {
            placement: t,
            strategy: n,
            middleware: f
        };
        F.current && (k.platform = F.current),
        LP(C.current, T.current, k).then(A => {
            const I = {
                ...A,
                isPositioned: L.current !== !1
            };
            D.current && !xl(P.current, I) && (P.current = I,
            Io.flushSync( () => {
                d(I)
            }
            ))
        }
        )
    }
    , [f, t, n, F, L]);
    Fa( () => {
        u === !1 && P.current.isPositioned && (P.current.isPositioned = !1,
        d(k => ({
            ...k,
            isPositioned: !1
        })))
    }
    , [u]);
    const D = S.useRef(!1);
    Fa( () => (D.current = !0,
    () => {
        D.current = !1
    }
    ), []),
    Fa( () => {
        if (b && (C.current = b),
        E && (T.current = E),
        b && E) {
            if (M.current)
                return M.current(b, E, W);
            W()
        }
    }
    , [b, E, W, M, R]);
    const K = S.useMemo( () => ({
        reference: C,
        floating: T,
        setReference: m,
        setFloating: v
    }), [m, v])
      , U = S.useMemo( () => ({
        reference: b,
        floating: E
    }), [b, E])
      , H = S.useMemo( () => {
        const k = {
            position: n,
            left: 0,
            top: 0
        };
        if (!U.floating)
            return k;
        const A = vm(U.floating, c.x)
          , I = vm(U.floating, c.y);
        return a ? {
            ...k,
            transform: "translate(" + A + "px, " + I + "px)",
            ...bx(U.floating) >= 1.5 && {
                willChange: "transform"
            }
        } : {
            position: n,
            left: A,
            top: I
        }
    }
    , [n, a, U.floating, c.x, c.y]);
    return S.useMemo( () => ({
        ...c,
        update: W,
        refs: K,
        elements: U,
        floatingStyles: H
    }), [c, W, K, U, H])
}
const OP = e => {
    function t(n) {
        return {}.hasOwnProperty.call(n, "current")
    }
    return {
        name: "arrow",
        options: e,
        fn(n) {
            const {element: r, padding: i} = typeof e == "function" ? e(n) : e;
            return r && t(r) ? r.current != null ? ym({
                element: r.current,
                padding: i
            }).fn(n) : {} : r ? ym({
                element: r,
                padding: i
            }).fn(n) : {}
        }
    }
}
  , IP = (e, t) => ({
    ...kP(e),
    options: [e, t]
})
  , FP = (e, t) => ({
    ...AP(e),
    options: [e, t]
})
  , VP = (e, t) => ({
    ...jP(e),
    options: [e, t]
})
  , _P = (e, t) => ({
    ...RP(e),
    options: [e, t]
})
  , zP = (e, t) => ({
    ...NP(e),
    options: [e, t]
})
  , BP = (e, t) => ({
    ...MP(e),
    options: [e, t]
})
  , $P = (e, t) => ({
    ...OP(e),
    options: [e, t]
});
var UP = "Arrow"
  , Ex = S.forwardRef( (e, t) => {
    const {children: n, width: r=10, height: i=5, ...s} = e;
    return w.jsx(ht.svg, {
        ...s,
        ref: t,
        width: r,
        height: i,
        viewBox: "0 0 30 10",
        preserveAspectRatio: "none",
        children: e.asChild ? n : w.jsx("polygon", {
            points: "0,0 30,0 15,10"
        })
    })
}
);
Ex.displayName = UP;
var WP = Ex;
function HP(e) {
    const [t,n] = S.useState(void 0);
    return Sr( () => {
        if (e) {
            n({
                width: e.offsetWidth,
                height: e.offsetHeight
            });
            const r = new ResizeObserver(i => {
                if (!Array.isArray(i) || !i.length)
                    return;
                const s = i[0];
                let o, a;
                if ("borderBoxSize"in s) {
                    const l = s.borderBoxSize
                      , u = Array.isArray(l) ? l[0] : l;
                    o = u.inlineSize,
                    a = u.blockSize
                } else
                    o = e.offsetWidth,
                    a = e.offsetHeight;
                n({
                    width: o,
                    height: a
                })
            }
            );
            return r.observe(e, {
                box: "border-box"
            }),
            () => r.unobserve(e)
        } else
            n(void 0)
    }
    , [e]),
    t
}
var Cx = "Popper"
  , [Tx,Px] = Ql(Cx)
  , [GL,kx] = Tx(Cx)
  , Ax = "PopperAnchor"
  , Rx = S.forwardRef( (e, t) => {
    const {__scopePopper: n, virtualRef: r, ...i} = e
      , s = kx(Ax, n)
      , o = S.useRef(null)
      , a = rn(t, o);
    return S.useEffect( () => {
        s.onAnchorChange((r == null ? void 0 : r.current) || o.current)
    }
    ),
    r ? null : w.jsx(ht.div, {
        ...i,
        ref: a
    })
}
);
Rx.displayName = Ax;
var rh = "PopperContent"
  , [KP,GP] = Tx(rh)
  , Nx = S.forwardRef( (e, t) => {
    var X, be, Oe, Pe, ne, z;
    const {__scopePopper: n, side: r="bottom", sideOffset: i=0, align: s="center", alignOffset: o=0, arrowPadding: a=0, avoidCollisions: l=!0, collisionBoundary: u=[], collisionPadding: c=0, sticky: d="partial", hideWhenDetached: f=!1, updatePositionStrategy: h="optimized", onPlaced: y, ...g} = e
      , x = kx(rh, n)
      , [p,m] = S.useState(null)
      , v = rn(t, ee => m(ee))
      , [b,E] = S.useState(null)
      , C = HP(b)
      , T = (C == null ? void 0 : C.width) ?? 0
      , P = (C == null ? void 0 : C.height) ?? 0
      , R = r + (s !== "center" ? "-" + s : "")
      , M = typeof c == "number" ? c : {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        ...c
    }
      , F = Array.isArray(u) ? u : [u]
      , L = F.length > 0
      , W = {
        padding: M,
        boundary: F.filter(YP),
        altBoundary: L
    }
      , {refs: D, floatingStyles: K, placement: U, isPositioned: H, middlewareData: k} = DP({
        strategy: "fixed",
        placement: R,
        whileElementsMounted: (...ee) => PP(...ee, {
            animationFrame: h === "always"
        }),
        elements: {
            reference: x.anchor
        },
        middleware: [IP({
            mainAxis: i + P,
            alignmentAxis: o
        }), l && FP({
            mainAxis: !0,
            crossAxis: !1,
            limiter: d === "partial" ? VP() : void 0,
            ...W
        }), l && _P({
            ...W
        }), zP({
            ...W,
            apply: ({elements: ee, rects: ce, availableWidth: Ne, availableHeight: Xe}) => {
                const {width: pt, height: mt} = ce.reference
                  , qe = ee.floating.style;
                qe.setProperty("--radix-popper-available-width", `${Ne}px`),
                qe.setProperty("--radix-popper-available-height", `${Xe}px`),
                qe.setProperty("--radix-popper-anchor-width", `${pt}px`),
                qe.setProperty("--radix-popper-anchor-height", `${mt}px`)
            }
        }), b && $P({
            element: b,
            padding: a
        }), XP({
            arrowWidth: T,
            arrowHeight: P
        }), f && BP({
            strategy: "referenceHidden",
            ...W
        })]
    })
      , [A,I] = Lx(U)
      , $ = wr(y);
    Sr( () => {
        H && ($ == null || $())
    }
    , [H, $]);
    const B = (X = k.arrow) == null ? void 0 : X.x
      , Y = (be = k.arrow) == null ? void 0 : be.y
      , G = ((Oe = k.arrow) == null ? void 0 : Oe.centerOffset) !== 0
      , [oe,Se] = S.useState();
    return Sr( () => {
        p && Se(window.getComputedStyle(p).zIndex)
    }
    , [p]),
    w.jsx("div", {
        ref: D.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
            ...K,
            transform: H ? K.transform : "translate(0, -200%)",
            minWidth: "max-content",
            zIndex: oe,
            "--radix-popper-transform-origin": [(Pe = k.transformOrigin) == null ? void 0 : Pe.x, (ne = k.transformOrigin) == null ? void 0 : ne.y].join(" "),
            ...((z = k.hide) == null ? void 0 : z.referenceHidden) && {
                visibility: "hidden",
                pointerEvents: "none"
            }
        },
        dir: e.dir,
        children: w.jsx(KP, {
            scope: n,
            placedSide: A,
            onArrowChange: E,
            arrowX: B,
            arrowY: Y,
            shouldHideArrow: G,
            children: w.jsx(ht.div, {
                "data-side": A,
                "data-align": I,
                ...g,
                ref: v,
                style: {
                    ...g.style,
                    animation: H ? void 0 : "none"
                }
            })
        })
    })
}
);
Nx.displayName = rh;
var Mx = "PopperArrow"
  , QP = {
    top: "bottom",
    right: "left",
    bottom: "top",
    left: "right"
}
  , jx = S.forwardRef(function(t, n) {
    const {__scopePopper: r, ...i} = t
      , s = GP(Mx, r)
      , o = QP[s.placedSide];
    return w.jsx("span", {
        ref: s.onArrowChange,
        style: {
            position: "absolute",
            left: s.arrowX,
            top: s.arrowY,
            [o]: 0,
            transformOrigin: {
                top: "",
                right: "0 0",
                bottom: "center 0",
                left: "100% 0"
            }[s.placedSide],
            transform: {
                top: "translateY(100%)",
                right: "translateY(50%) rotate(90deg) translateX(-50%)",
                bottom: "rotate(180deg)",
                left: "translateY(50%) rotate(-90deg) translateX(50%)"
            }[s.placedSide],
            visibility: s.shouldHideArrow ? "hidden" : void 0
        },
        children: w.jsx(WP, {
            ...i,
            ref: n,
            style: {
                ...i.style,
                display: "block"
            }
        })
    })
});
jx.displayName = Mx;
function YP(e) {
    return e !== null
}
var XP = e => ({
    name: "transformOrigin",
    options: e,
    fn(t) {
        var x, p, m;
        const {placement: n, rects: r, middlewareData: i} = t
          , o = ((x = i.arrow) == null ? void 0 : x.centerOffset) !== 0
          , a = o ? 0 : e.arrowWidth
          , l = o ? 0 : e.arrowHeight
          , [u,c] = Lx(n)
          , d = {
            start: "0%",
            center: "50%",
            end: "100%"
        }[c]
          , f = (((p = i.arrow) == null ? void 0 : p.x) ?? 0) + a / 2
          , h = (((m = i.arrow) == null ? void 0 : m.y) ?? 0) + l / 2;
        let y = ""
          , g = "";
        return u === "bottom" ? (y = o ? d : `${f}px`,
        g = `${-l}px`) : u === "top" ? (y = o ? d : `${f}px`,
        g = `${r.floating.height + l}px`) : u === "right" ? (y = `${-l}px`,
        g = o ? d : `${h}px`) : u === "left" && (y = `${r.floating.width + l}px`,
        g = o ? d : `${h}px`),
        {
            data: {
                x: y,
                y: g
            }
        }
    }
});
function Lx(e) {
    const [t,n="center"] = e.split("-");
    return [t, n]
}
var qP = Rx
  , ZP = Nx
  , JP = jx
  , [tu,QL] = Ql("Tooltip", [Px])
  , ih = Px()
  , Dx = "TooltipProvider"
  , ek = 700
  , xm = "tooltip.open"
  , [tk,Ox] = tu(Dx)
  , Ix = e => {
    const {__scopeTooltip: t, delayDuration: n=ek, skipDelayDuration: r=300, disableHoverableContent: i=!1, children: s} = e
      , o = S.useRef(!0)
      , a = S.useRef(!1)
      , l = S.useRef(0);
    return S.useEffect( () => {
        const u = l.current;
        return () => window.clearTimeout(u)
    }
    , []),
    w.jsx(tk, {
        scope: t,
        isOpenDelayedRef: o,
        delayDuration: n,
        onOpen: S.useCallback( () => {
            window.clearTimeout(l.current),
            o.current = !1
        }
        , []),
        onClose: S.useCallback( () => {
            window.clearTimeout(l.current),
            l.current = window.setTimeout( () => o.current = !0, r)
        }
        , [r]),
        isPointerInTransitRef: a,
        onPointerInTransitChange: S.useCallback(u => {
            a.current = u
        }
        , []),
        disableHoverableContent: i,
        children: s
    })
}
;
Ix.displayName = Dx;
var Fx = "Tooltip"
  , [YL,nu] = tu(Fx)
  , gd = "TooltipTrigger"
  , nk = S.forwardRef( (e, t) => {
    const {__scopeTooltip: n, ...r} = e
      , i = nu(gd, n)
      , s = Ox(gd, n)
      , o = ih(n)
      , a = S.useRef(null)
      , l = rn(t, a, i.onTriggerChange)
      , u = S.useRef(!1)
      , c = S.useRef(!1)
      , d = S.useCallback( () => u.current = !1, []);
    return S.useEffect( () => () => document.removeEventListener("pointerup", d), [d]),
    w.jsx(qP, {
        asChild: !0,
        ...o,
        children: w.jsx(ht.button, {
            "aria-describedby": i.open ? i.contentId : void 0,
            "data-state": i.stateAttribute,
            ...r,
            ref: l,
            onPointerMove: Le(e.onPointerMove, f => {
                f.pointerType !== "touch" && !c.current && !s.isPointerInTransitRef.current && (i.onTriggerEnter(),
                c.current = !0)
            }
            ),
            onPointerLeave: Le(e.onPointerLeave, () => {
                i.onTriggerLeave(),
                c.current = !1
            }
            ),
            onPointerDown: Le(e.onPointerDown, () => {
                i.open && i.onClose(),
                u.current = !0,
                document.addEventListener("pointerup", d, {
                    once: !0
                })
            }
            ),
            onFocus: Le(e.onFocus, () => {
                u.current || i.onOpen()
            }
            ),
            onBlur: Le(e.onBlur, i.onClose),
            onClick: Le(e.onClick, i.onClose)
        })
    })
}
);
nk.displayName = gd;
var rk = "TooltipPortal"
  , [XL,ik] = tu(rk, {
    forceMount: void 0
})
  , ns = "TooltipContent"
  , Vx = S.forwardRef( (e, t) => {
    const n = ik(ns, e.__scopeTooltip)
      , {forceMount: r=n.forceMount, side: i="top", ...s} = e
      , o = nu(ns, e.__scopeTooltip);
    return w.jsx(Hf, {
        present: r || o.open,
        children: o.disableHoverableContent ? w.jsx(_x, {
            side: i,
            ...s,
            ref: t
        }) : w.jsx(sk, {
            side: i,
            ...s,
            ref: t
        })
    })
}
)
  , sk = S.forwardRef( (e, t) => {
    const n = nu(ns, e.__scopeTooltip)
      , r = Ox(ns, e.__scopeTooltip)
      , i = S.useRef(null)
      , s = rn(t, i)
      , [o,a] = S.useState(null)
      , {trigger: l, onClose: u} = n
      , c = i.current
      , {onPointerInTransitChange: d} = r
      , f = S.useCallback( () => {
        a(null),
        d(!1)
    }
    , [d])
      , h = S.useCallback( (y, g) => {
        const x = y.currentTarget
          , p = {
            x: y.clientX,
            y: y.clientY
        }
          , m = ck(p, x.getBoundingClientRect())
          , v = dk(p, m)
          , b = fk(g.getBoundingClientRect())
          , E = pk([...v, ...b]);
        a(E),
        d(!0)
    }
    , [d]);
    return S.useEffect( () => () => f(), [f]),
    S.useEffect( () => {
        if (l && c) {
            const y = x => h(x, c)
              , g = x => h(x, l);
            return l.addEventListener("pointerleave", y),
            c.addEventListener("pointerleave", g),
            () => {
                l.removeEventListener("pointerleave", y),
                c.removeEventListener("pointerleave", g)
            }
        }
    }
    , [l, c, h, f]),
    S.useEffect( () => {
        if (o) {
            const y = g => {
                const x = g.target
                  , p = {
                    x: g.clientX,
                    y: g.clientY
                }
                  , m = (l == null ? void 0 : l.contains(x)) || (c == null ? void 0 : c.contains(x))
                  , v = !hk(p, o);
                m ? f() : v && (f(),
                u())
            }
            ;
            return document.addEventListener("pointermove", y),
            () => document.removeEventListener("pointermove", y)
        }
    }
    , [l, c, o, u, f]),
    w.jsx(_x, {
        ...e,
        ref: s
    })
}
)
  , [ok,ak] = tu(Fx, {
    isInside: !1
})
  , lk = RE("TooltipContent")
  , _x = S.forwardRef( (e, t) => {
    const {__scopeTooltip: n, children: r, "aria-label": i, onEscapeKeyDown: s, onPointerDownOutside: o, ...a} = e
      , l = nu(ns, n)
      , u = ih(n)
      , {onClose: c} = l;
    return S.useEffect( () => (document.addEventListener(xm, c),
    () => document.removeEventListener(xm, c)), [c]),
    S.useEffect( () => {
        if (l.trigger) {
            const d = f => {
                const h = f.target;
                h != null && h.contains(l.trigger) && c()
            }
            ;
            return window.addEventListener("scroll", d, {
                capture: !0
            }),
            () => window.removeEventListener("scroll", d, {
                capture: !0
            })
        }
    }
    , [l.trigger, c]),
    w.jsx(Wf, {
        asChild: !0,
        disableOutsidePointerEvents: !1,
        onEscapeKeyDown: s,
        onPointerDownOutside: o,
        onFocusOutside: d => d.preventDefault(),
        onDismiss: c,
        children: w.jsxs(ZP, {
            "data-state": l.stateAttribute,
            ...u,
            ...a,
            ref: t,
            style: {
                ...a.style,
                "--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)",
                "--radix-tooltip-content-available-width": "var(--radix-popper-available-width)",
                "--radix-tooltip-content-available-height": "var(--radix-popper-available-height)",
                "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
                "--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)"
            },
            children: [w.jsx(lk, {
                children: r
            }), w.jsx(ok, {
                scope: n,
                isInside: !0,
                children: w.jsx(eC, {
                    id: l.contentId,
                    role: "tooltip",
                    children: i || r
                })
            })]
        })
    })
}
);
Vx.displayName = ns;
var zx = "TooltipArrow"
  , uk = S.forwardRef( (e, t) => {
    const {__scopeTooltip: n, ...r} = e
      , i = ih(n);
    return ak(zx, n).isInside ? null : w.jsx(JP, {
        ...i,
        ...r,
        ref: t
    })
}
);
uk.displayName = zx;
function ck(e, t) {
    const n = Math.abs(t.top - e.y)
      , r = Math.abs(t.bottom - e.y)
      , i = Math.abs(t.right - e.x)
      , s = Math.abs(t.left - e.x);
    switch (Math.min(n, r, i, s)) {
    case s:
        return "left";
    case i:
        return "right";
    case n:
        return "top";
    case r:
        return "bottom";
    default:
        throw new Error("unreachable")
    }
}
function dk(e, t, n=5) {
    const r = [];
    switch (t) {
    case "top":
        r.push({
            x: e.x - n,
            y: e.y + n
        }, {
            x: e.x + n,
            y: e.y + n
        });
        break;
    case "bottom":
        r.push({
            x: e.x - n,
            y: e.y - n
        }, {
            x: e.x + n,
            y: e.y - n
        });
        break;
    case "left":
        r.push({
            x: e.x + n,
            y: e.y - n
        }, {
            x: e.x + n,
            y: e.y + n
        });
        break;
    case "right":
        r.push({
            x: e.x - n,
            y: e.y - n
        }, {
            x: e.x - n,
            y: e.y + n
        });
        break
    }
    return r
}
function fk(e) {
    const {top: t, right: n, bottom: r, left: i} = e;
    return [{
        x: i,
        y: t
    }, {
        x: n,
        y: t
    }, {
        x: n,
        y: r
    }, {
        x: i,
        y: r
    }]
}
function hk(e, t) {
    const {x: n, y: r} = e;
    let i = !1;
    for (let s = 0, o = t.length - 1; s < t.length; o = s++) {
        const a = t[s]
          , l = t[o]
          , u = a.x
          , c = a.y
          , d = l.x
          , f = l.y;
        c > r != f > r && n < (d - u) * (r - c) / (f - c) + u && (i = !i)
    }
    return i
}
function pk(e) {
    const t = e.slice();
    return t.sort( (n, r) => n.x < r.x ? -1 : n.x > r.x ? 1 : n.y < r.y ? -1 : n.y > r.y ? 1 : 0),
    mk(t)
}
function mk(e) {
    if (e.length <= 1)
        return e.slice();
    const t = [];
    for (let r = 0; r < e.length; r++) {
        const i = e[r];
        for (; t.length >= 2; ) {
            const s = t[t.length - 1]
              , o = t[t.length - 2];
            if ((s.x - o.x) * (i.y - o.y) >= (s.y - o.y) * (i.x - o.x))
                t.pop();
            else
                break
        }
        t.push(i)
    }
    t.pop();
    const n = [];
    for (let r = e.length - 1; r >= 0; r--) {
        const i = e[r];
        for (; n.length >= 2; ) {
            const s = n[n.length - 1]
              , o = n[n.length - 2];
            if ((s.x - o.x) * (i.y - o.y) >= (s.y - o.y) * (i.x - o.x))
                n.pop();
            else
                break
        }
        n.push(i)
    }
    return n.pop(),
    t.length === 1 && n.length === 1 && t[0].x === n[0].x && t[0].y === n[0].y ? t : t.concat(n)
}
var gk = Ix
  , Bx = Vx;
const yk = gk
  , vk = S.forwardRef( ({className: e, sideOffset: t=4, ...n}, r) => w.jsx(Bx, {
    ref: r,
    sideOffset: t,
    className: Nr("z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", e),
    ...n
}));
vk.displayName = Bx.displayName;
var ru = class {
    constructor() {
        this.listeners = new Set,
        this.subscribe = this.subscribe.bind(this)
    }
    subscribe(e) {
        return this.listeners.add(e),
        this.onSubscribe(),
        () => {
            this.listeners.delete(e),
            this.onUnsubscribe()
        }
    }
    hasListeners() {
        return this.listeners.size > 0
    }
    onSubscribe() {}
    onUnsubscribe() {}
}
  , iu = typeof window > "u" || "Deno"in globalThis;
function Gt() {}
function xk(e, t) {
    return typeof e == "function" ? e(t) : e
}
function wk(e) {
    return typeof e == "number" && e >= 0 && e !== 1 / 0
}
function Sk(e, t) {
    return Math.max(e + (t || 0) - Date.now(), 0)
}
function yd(e, t) {
    return typeof e == "function" ? e(t) : e
}
function bk(e, t) {
    return typeof e == "function" ? e(t) : e
}
function wm(e, t) {
    const {type: n="all", exact: r, fetchStatus: i, predicate: s, queryKey: o, stale: a} = e;
    if (o) {
        if (r) {
            if (t.queryHash !== sh(o, t.options))
                return !1
        } else if (!vo(t.queryKey, o))
            return !1
    }
    if (n !== "all") {
        const l = t.isActive();
        if (n === "active" && !l || n === "inactive" && l)
            return !1
    }
    return !(typeof a == "boolean" && t.isStale() !== a || i && i !== t.state.fetchStatus || s && !s(t))
}
function Sm(e, t) {
    const {exact: n, status: r, predicate: i, mutationKey: s} = e;
    if (s) {
        if (!t.options.mutationKey)
            return !1;
        if (n) {
            if (yo(t.options.mutationKey) !== yo(s))
                return !1
        } else if (!vo(t.options.mutationKey, s))
            return !1
    }
    return !(r && t.state.status !== r || i && !i(t))
}
function sh(e, t) {
    return ((t == null ? void 0 : t.queryKeyHashFn) || yo)(e)
}
function yo(e) {
    return JSON.stringify(e, (t, n) => vd(n) ? Object.keys(n).sort().reduce( (r, i) => (r[i] = n[i],
    r), {}) : n)
}
function vo(e, t) {
    return e === t ? !0 : typeof e != typeof t ? !1 : e && t && typeof e == "object" && typeof t == "object" ? Object.keys(t).every(n => vo(e[n], t[n])) : !1
}
function $x(e, t) {
    if (e === t)
        return e;
    const n = bm(e) && bm(t);
    if (n || vd(e) && vd(t)) {
        const r = n ? e : Object.keys(e)
          , i = r.length
          , s = n ? t : Object.keys(t)
          , o = s.length
          , a = n ? [] : {}
          , l = new Set(r);
        let u = 0;
        for (let c = 0; c < o; c++) {
            const d = n ? c : s[c];
            (!n && l.has(d) || n) && e[d] === void 0 && t[d] === void 0 ? (a[d] = void 0,
            u++) : (a[d] = $x(e[d], t[d]),
            a[d] === e[d] && e[d] !== void 0 && u++)
        }
        return i === o && u === i ? e : a
    }
    return t
}
function bm(e) {
    return Array.isArray(e) && e.length === Object.keys(e).length
}
function vd(e) {
    if (!Em(e))
        return !1;
    const t = e.constructor;
    if (t === void 0)
        return !0;
    const n = t.prototype;
    return !(!Em(n) || !n.hasOwnProperty("isPrototypeOf") || Object.getPrototypeOf(e) !== Object.prototype)
}
function Em(e) {
    return Object.prototype.toString.call(e) === "[object Object]"
}
function Ek(e) {
    return new Promise(t => {
        setTimeout(t, e)
    }
    )
}
function Ck(e, t, n) {
    return typeof n.structuralSharing == "function" ? n.structuralSharing(e, t) : n.structuralSharing !== !1 ? $x(e, t) : t
}
function Tk(e, t, n=0) {
    const r = [...e, t];
    return n && r.length > n ? r.slice(1) : r
}
function Pk(e, t, n=0) {
    const r = [t, ...e];
    return n && r.length > n ? r.slice(0, -1) : r
}
var oh = Symbol();
function Ux(e, t) {
    return !e.queryFn && (t != null && t.initialPromise) ? () => t.initialPromise : !e.queryFn || e.queryFn === oh ? () => Promise.reject(new Error(`Missing queryFn: '${e.queryHash}'`)) : e.queryFn
}
var Ur, er, zi, ey, kk = (ey = class extends ru {
    constructor() {
        super();
        re(this, Ur);
        re(this, er);
        re(this, zi);
        q(this, zi, t => {
            if (!iu && window.addEventListener) {
                const n = () => t();
                return window.addEventListener("visibilitychange", n, !1),
                () => {
                    window.removeEventListener("visibilitychange", n)
                }
            }
        }
        )
    }
    onSubscribe() {
        N(this, er) || this.setEventListener(N(this, zi))
    }
    onUnsubscribe() {
        var t;
        this.hasListeners() || ((t = N(this, er)) == null || t.call(this),
        q(this, er, void 0))
    }
    setEventListener(t) {
        var n;
        q(this, zi, t),
        (n = N(this, er)) == null || n.call(this),
        q(this, er, t(r => {
            typeof r == "boolean" ? this.setFocused(r) : this.onFocus()
        }
        ))
    }
    setFocused(t) {
        N(this, Ur) !== t && (q(this, Ur, t),
        this.onFocus())
    }
    onFocus() {
        const t = this.isFocused();
        this.listeners.forEach(n => {
            n(t)
        }
        )
    }
    isFocused() {
        var t;
        return typeof N(this, Ur) == "boolean" ? N(this, Ur) : ((t = globalThis.document) == null ? void 0 : t.visibilityState) !== "hidden"
    }
}
,
Ur = new WeakMap,
er = new WeakMap,
zi = new WeakMap,
ey), Wx = new kk, Bi, tr, $i, ty, Ak = (ty = class extends ru {
    constructor() {
        super();
        re(this, Bi, !0);
        re(this, tr);
        re(this, $i);
        q(this, $i, t => {
            if (!iu && window.addEventListener) {
                const n = () => t(!0)
                  , r = () => t(!1);
                return window.addEventListener("online", n, !1),
                window.addEventListener("offline", r, !1),
                () => {
                    window.removeEventListener("online", n),
                    window.removeEventListener("offline", r)
                }
            }
        }
        )
    }
    onSubscribe() {
        N(this, tr) || this.setEventListener(N(this, $i))
    }
    onUnsubscribe() {
        var t;
        this.hasListeners() || ((t = N(this, tr)) == null || t.call(this),
        q(this, tr, void 0))
    }
    setEventListener(t) {
        var n;
        q(this, $i, t),
        (n = N(this, tr)) == null || n.call(this),
        q(this, tr, t(this.setOnline.bind(this)))
    }
    setOnline(t) {
        N(this, Bi) !== t && (q(this, Bi, t),
        this.listeners.forEach(r => {
            r(t)
        }
        ))
    }
    isOnline() {
        return N(this, Bi)
    }
}
,
Bi = new WeakMap,
tr = new WeakMap,
$i = new WeakMap,
ty), wl = new Ak;
function Rk() {
    let e, t;
    const n = new Promise( (i, s) => {
        e = i,
        t = s
    }
    );
    n.status = "pending",
    n.catch( () => {}
    );
    function r(i) {
        Object.assign(n, i),
        delete n.resolve,
        delete n.reject
    }
    return n.resolve = i => {
        r({
            status: "fulfilled",
            value: i
        }),
        e(i)
    }
    ,
    n.reject = i => {
        r({
            status: "rejected",
            reason: i
        }),
        t(i)
    }
    ,
    n
}
function Nk(e) {
    return Math.min(1e3 * 2 ** e, 3e4)
}
function Hx(e) {
    return (e ?? "online") === "online" ? wl.isOnline() : !0
}
var Kx = class extends Error {
    constructor(e) {
        super("CancelledError"),
        this.revert = e == null ? void 0 : e.revert,
        this.silent = e == null ? void 0 : e.silent
    }
}
;
function Qu(e) {
    return e instanceof Kx
}
function Gx(e) {
    let t = !1, n = 0, r = !1, i;
    const s = Rk()
      , o = g => {
        var x;
        r || (f(new Kx(g)),
        (x = e.abort) == null || x.call(e))
    }
      , a = () => {
        t = !0
    }
      , l = () => {
        t = !1
    }
      , u = () => Wx.isFocused() && (e.networkMode === "always" || wl.isOnline()) && e.canRun()
      , c = () => Hx(e.networkMode) && e.canRun()
      , d = g => {
        var x;
        r || (r = !0,
        (x = e.onSuccess) == null || x.call(e, g),
        i == null || i(),
        s.resolve(g))
    }
      , f = g => {
        var x;
        r || (r = !0,
        (x = e.onError) == null || x.call(e, g),
        i == null || i(),
        s.reject(g))
    }
      , h = () => new Promise(g => {
        var x;
        i = p => {
            (r || u()) && g(p)
        }
        ,
        (x = e.onPause) == null || x.call(e)
    }
    ).then( () => {
        var g;
        i = void 0,
        r || (g = e.onContinue) == null || g.call(e)
    }
    )
      , y = () => {
        if (r)
            return;
        let g;
        const x = n === 0 ? e.initialPromise : void 0;
        try {
            g = x ?? e.fn()
        } catch (p) {
            g = Promise.reject(p)
        }
        Promise.resolve(g).then(d).catch(p => {
            var C;
            if (r)
                return;
            const m = e.retry ?? (iu ? 0 : 3)
              , v = e.retryDelay ?? Nk
              , b = typeof v == "function" ? v(n, p) : v
              , E = m === !0 || typeof m == "number" && n < m || typeof m == "function" && m(n, p);
            if (t || !E) {
                f(p);
                return
            }
            n++,
            (C = e.onFail) == null || C.call(e, n, p),
            Ek(b).then( () => u() ? void 0 : h()).then( () => {
                t ? f(p) : y()
            }
            )
        }
        )
    }
    ;
    return {
        promise: s,
        cancel: o,
        continue: () => (i == null || i(),
        s),
        cancelRetry: a,
        continueRetry: l,
        canStart: c,
        start: () => (c() ? y() : h().then(y),
        s)
    }
}
var Mk = e => setTimeout(e, 0);
function jk() {
    let e = []
      , t = 0
      , n = a => {
        a()
    }
      , r = a => {
        a()
    }
      , i = Mk;
    const s = a => {
        t ? e.push(a) : i( () => {
            n(a)
        }
        )
    }
      , o = () => {
        const a = e;
        e = [],
        a.length && i( () => {
            r( () => {
                a.forEach(l => {
                    n(l)
                }
                )
            }
            )
        }
        )
    }
    ;
    return {
        batch: a => {
            let l;
            t++;
            try {
                l = a()
            } finally {
                t--,
                t || o()
            }
            return l
        }
        ,
        batchCalls: a => (...l) => {
            s( () => {
                a(...l)
            }
            )
        }
        ,
        schedule: s,
        setNotifyFunction: a => {
            n = a
        }
        ,
        setBatchNotifyFunction: a => {
            r = a
        }
        ,
        setScheduler: a => {
            i = a
        }
    }
}
var et = jk(), Wr, ny, Qx = (ny = class {
    constructor() {
        re(this, Wr)
    }
    destroy() {
        this.clearGcTimeout()
    }
    scheduleGc() {
        this.clearGcTimeout(),
        wk(this.gcTime) && q(this, Wr, setTimeout( () => {
            this.optionalRemove()
        }
        , this.gcTime))
    }
    updateGcTime(e) {
        this.gcTime = Math.max(this.gcTime || 0, e ?? (iu ? 1 / 0 : 5 * 60 * 1e3))
    }
    clearGcTimeout() {
        N(this, Wr) && (clearTimeout(N(this, Wr)),
        q(this, Wr, void 0))
    }
}
,
Wr = new WeakMap,
ny), Ui, Hr, Ct, Kr, Ke, Ro, Gr, Qt, En, ry, Lk = (ry = class extends Qx {
    constructor(t) {
        super();
        re(this, Qt);
        re(this, Ui);
        re(this, Hr);
        re(this, Ct);
        re(this, Kr);
        re(this, Ke);
        re(this, Ro);
        re(this, Gr);
        q(this, Gr, !1),
        q(this, Ro, t.defaultOptions),
        this.setOptions(t.options),
        this.observers = [],
        q(this, Kr, t.client),
        q(this, Ct, N(this, Kr).getQueryCache()),
        this.queryKey = t.queryKey,
        this.queryHash = t.queryHash,
        q(this, Ui, Ok(this.options)),
        this.state = t.state ?? N(this, Ui),
        this.scheduleGc()
    }
    get meta() {
        return this.options.meta
    }
    get promise() {
        var t;
        return (t = N(this, Ke)) == null ? void 0 : t.promise
    }
    setOptions(t) {
        this.options = {
            ...N(this, Ro),
            ...t
        },
        this.updateGcTime(this.options.gcTime)
    }
    optionalRemove() {
        !this.observers.length && this.state.fetchStatus === "idle" && N(this, Ct).remove(this)
    }
    setData(t, n) {
        const r = Ck(this.state.data, t, this.options);
        return Ue(this, Qt, En).call(this, {
            data: r,
            type: "success",
            dataUpdatedAt: n == null ? void 0 : n.updatedAt,
            manual: n == null ? void 0 : n.manual
        }),
        r
    }
    setState(t, n) {
        Ue(this, Qt, En).call(this, {
            type: "setState",
            state: t,
            setStateOptions: n
        })
    }
    cancel(t) {
        var r, i;
        const n = (r = N(this, Ke)) == null ? void 0 : r.promise;
        return (i = N(this, Ke)) == null || i.cancel(t),
        n ? n.then(Gt).catch(Gt) : Promise.resolve()
    }
    destroy() {
        super.destroy(),
        this.cancel({
            silent: !0
        })
    }
    reset() {
        this.destroy(),
        this.setState(N(this, Ui))
    }
    isActive() {
        return this.observers.some(t => bk(t.options.enabled, this) !== !1)
    }
    isDisabled() {
        return this.getObserversCount() > 0 ? !this.isActive() : this.options.queryFn === oh || this.state.dataUpdateCount + this.state.errorUpdateCount === 0
    }
    isStatic() {
        return this.getObserversCount() > 0 ? this.observers.some(t => yd(t.options.staleTime, this) === "static") : !1
    }
    isStale() {
        return this.getObserversCount() > 0 ? this.observers.some(t => t.getCurrentResult().isStale) : this.state.data === void 0 || this.state.isInvalidated
    }
    isStaleByTime(t=0) {
        return this.state.data === void 0 ? !0 : t === "static" ? !1 : this.state.isInvalidated ? !0 : !Sk(this.state.dataUpdatedAt, t)
    }
    onFocus() {
        var n;
        const t = this.observers.find(r => r.shouldFetchOnWindowFocus());
        t == null || t.refetch({
            cancelRefetch: !1
        }),
        (n = N(this, Ke)) == null || n.continue()
    }
    onOnline() {
        var n;
        const t = this.observers.find(r => r.shouldFetchOnReconnect());
        t == null || t.refetch({
            cancelRefetch: !1
        }),
        (n = N(this, Ke)) == null || n.continue()
    }
    addObserver(t) {
        this.observers.includes(t) || (this.observers.push(t),
        this.clearGcTimeout(),
        N(this, Ct).notify({
            type: "observerAdded",
            query: this,
            observer: t
        }))
    }
    removeObserver(t) {
        this.observers.includes(t) && (this.observers = this.observers.filter(n => n !== t),
        this.observers.length || (N(this, Ke) && (N(this, Gr) ? N(this, Ke).cancel({
            revert: !0
        }) : N(this, Ke).cancelRetry()),
        this.scheduleGc()),
        N(this, Ct).notify({
            type: "observerRemoved",
            query: this,
            observer: t
        }))
    }
    getObserversCount() {
        return this.observers.length
    }
    invalidate() {
        this.state.isInvalidated || Ue(this, Qt, En).call(this, {
            type: "invalidate"
        })
    }
    fetch(t, n) {
        var u, c, d;
        if (this.state.fetchStatus !== "idle") {
            if (this.state.data !== void 0 && (n != null && n.cancelRefetch))
                this.cancel({
                    silent: !0
                });
            else if (N(this, Ke))
                return N(this, Ke).continueRetry(),
                N(this, Ke).promise
        }
        if (t && this.setOptions(t),
        !this.options.queryFn) {
            const f = this.observers.find(h => h.options.queryFn);
            f && this.setOptions(f.options)
        }
        const r = new AbortController
          , i = f => {
            Object.defineProperty(f, "signal", {
                enumerable: !0,
                get: () => (q(this, Gr, !0),
                r.signal)
            })
        }
          , s = () => {
            const f = Ux(this.options, n)
              , y = ( () => {
                const g = {
                    client: N(this, Kr),
                    queryKey: this.queryKey,
                    meta: this.meta
                };
                return i(g),
                g
            }
            )();
            return q(this, Gr, !1),
            this.options.persister ? this.options.persister(f, y, this) : f(y)
        }
          , a = ( () => {
            const f = {
                fetchOptions: n,
                options: this.options,
                queryKey: this.queryKey,
                client: N(this, Kr),
                state: this.state,
                fetchFn: s
            };
            return i(f),
            f
        }
        )();
        (u = this.options.behavior) == null || u.onFetch(a, this),
        q(this, Hr, this.state),
        (this.state.fetchStatus === "idle" || this.state.fetchMeta !== ((c = a.fetchOptions) == null ? void 0 : c.meta)) && Ue(this, Qt, En).call(this, {
            type: "fetch",
            meta: (d = a.fetchOptions) == null ? void 0 : d.meta
        });
        const l = f => {
            var h, y, g, x;
            Qu(f) && f.silent || Ue(this, Qt, En).call(this, {
                type: "error",
                error: f
            }),
            Qu(f) || ((y = (h = N(this, Ct).config).onError) == null || y.call(h, f, this),
            (x = (g = N(this, Ct).config).onSettled) == null || x.call(g, this.state.data, f, this)),
            this.scheduleGc()
        }
        ;
        return q(this, Ke, Gx({
            initialPromise: n == null ? void 0 : n.initialPromise,
            fn: a.fetchFn,
            abort: r.abort.bind(r),
            onSuccess: f => {
                var h, y, g, x;
                if (f === void 0) {
                    l(new Error(`${this.queryHash} data is undefined`));
                    return
                }
                try {
                    this.setData(f)
                } catch (p) {
                    l(p);
                    return
                }
                (y = (h = N(this, Ct).config).onSuccess) == null || y.call(h, f, this),
                (x = (g = N(this, Ct).config).onSettled) == null || x.call(g, f, this.state.error, this),
                this.scheduleGc()
            }
            ,
            onError: l,
            onFail: (f, h) => {
                Ue(this, Qt, En).call(this, {
                    type: "failed",
                    failureCount: f,
                    error: h
                })
            }
            ,
            onPause: () => {
                Ue(this, Qt, En).call(this, {
                    type: "pause"
                })
            }
            ,
            onContinue: () => {
                Ue(this, Qt, En).call(this, {
                    type: "continue"
                })
            }
            ,
            retry: a.options.retry,
            retryDelay: a.options.retryDelay,
            networkMode: a.options.networkMode,
            canRun: () => !0
        })),
        N(this, Ke).start()
    }
}
,
Ui = new WeakMap,
Hr = new WeakMap,
Ct = new WeakMap,
Kr = new WeakMap,
Ke = new WeakMap,
Ro = new WeakMap,
Gr = new WeakMap,
Qt = new WeakSet,
En = function(t) {
    const n = r => {
        switch (t.type) {
        case "failed":
            return {
                ...r,
                fetchFailureCount: t.failureCount,
                fetchFailureReason: t.error
            };
        case "pause":
            return {
                ...r,
                fetchStatus: "paused"
            };
        case "continue":
            return {
                ...r,
                fetchStatus: "fetching"
            };
        case "fetch":
            return {
                ...r,
                ...Dk(r.data, this.options),
                fetchMeta: t.meta ?? null
            };
        case "success":
            return q(this, Hr, void 0),
            {
                ...r,
                data: t.data,
                dataUpdateCount: r.dataUpdateCount + 1,
                dataUpdatedAt: t.dataUpdatedAt ?? Date.now(),
                error: null,
                isInvalidated: !1,
                status: "success",
                ...!t.manual && {
                    fetchStatus: "idle",
                    fetchFailureCount: 0,
                    fetchFailureReason: null
                }
            };
        case "error":
            const i = t.error;
            return Qu(i) && i.revert && N(this, Hr) ? {
                ...N(this, Hr),
                fetchStatus: "idle"
            } : {
                ...r,
                error: i,
                errorUpdateCount: r.errorUpdateCount + 1,
                errorUpdatedAt: Date.now(),
                fetchFailureCount: r.fetchFailureCount + 1,
                fetchFailureReason: i,
                fetchStatus: "idle",
                status: "error"
            };
        case "invalidate":
            return {
                ...r,
                isInvalidated: !0
            };
        case "setState":
            return {
                ...r,
                ...t.state
            }
        }
    }
    ;
    this.state = n(this.state),
    et.batch( () => {
        this.observers.forEach(r => {
            r.onQueryUpdate()
        }
        ),
        N(this, Ct).notify({
            query: this,
            type: "updated",
            action: t
        })
    }
    )
}
,
ry);
function Dk(e, t) {
    return {
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchStatus: Hx(t.networkMode) ? "fetching" : "paused",
        ...e === void 0 && {
            error: null,
            status: "pending"
        }
    }
}
function Ok(e) {
    const t = typeof e.initialData == "function" ? e.initialData() : e.initialData
      , n = t !== void 0
      , r = n ? typeof e.initialDataUpdatedAt == "function" ? e.initialDataUpdatedAt() : e.initialDataUpdatedAt : 0;
    return {
        data: t,
        dataUpdateCount: 0,
        dataUpdatedAt: n ? r ?? Date.now() : 0,
        error: null,
        errorUpdateCount: 0,
        errorUpdatedAt: 0,
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchMeta: null,
        isInvalidated: !1,
        status: n ? "success" : "pending",
        fetchStatus: "idle"
    }
}
var dn, iy, Ik = (iy = class extends ru {
    constructor(t={}) {
        super();
        re(this, dn);
        this.config = t,
        q(this, dn, new Map)
    }
    build(t, n, r) {
        const i = n.queryKey
          , s = n.queryHash ?? sh(i, n);
        let o = this.get(s);
        return o || (o = new Lk({
            client: t,
            queryKey: i,
            queryHash: s,
            options: t.defaultQueryOptions(n),
            state: r,
            defaultOptions: t.getQueryDefaults(i)
        }),
        this.add(o)),
        o
    }
    add(t) {
        N(this, dn).has(t.queryHash) || (N(this, dn).set(t.queryHash, t),
        this.notify({
            type: "added",
            query: t
        }))
    }
    remove(t) {
        const n = N(this, dn).get(t.queryHash);
        n && (t.destroy(),
        n === t && N(this, dn).delete(t.queryHash),
        this.notify({
            type: "removed",
            query: t
        }))
    }
    clear() {
        et.batch( () => {
            this.getAll().forEach(t => {
                this.remove(t)
            }
            )
        }
        )
    }
    get(t) {
        return N(this, dn).get(t)
    }
    getAll() {
        return [...N(this, dn).values()]
    }
    find(t) {
        const n = {
            exact: !0,
            ...t
        };
        return this.getAll().find(r => wm(n, r))
    }
    findAll(t={}) {
        const n = this.getAll();
        return Object.keys(t).length > 0 ? n.filter(r => wm(t, r)) : n
    }
    notify(t) {
        et.batch( () => {
            this.listeners.forEach(n => {
                n(t)
            }
            )
        }
        )
    }
    onFocus() {
        et.batch( () => {
            this.getAll().forEach(t => {
                t.onFocus()
            }
            )
        }
        )
    }
    onOnline() {
        et.batch( () => {
            this.getAll().forEach(t => {
                t.onOnline()
            }
            )
        }
        )
    }
}
,
dn = new WeakMap,
iy), fn, Ze, Qr, hn, Gn, sy, Fk = (sy = class extends Qx {
    constructor(t) {
        super();
        re(this, hn);
        re(this, fn);
        re(this, Ze);
        re(this, Qr);
        this.mutationId = t.mutationId,
        q(this, Ze, t.mutationCache),
        q(this, fn, []),
        this.state = t.state || Vk(),
        this.setOptions(t.options),
        this.scheduleGc()
    }
    setOptions(t) {
        this.options = t,
        this.updateGcTime(this.options.gcTime)
    }
    get meta() {
        return this.options.meta
    }
    addObserver(t) {
        N(this, fn).includes(t) || (N(this, fn).push(t),
        this.clearGcTimeout(),
        N(this, Ze).notify({
            type: "observerAdded",
            mutation: this,
            observer: t
        }))
    }
    removeObserver(t) {
        q(this, fn, N(this, fn).filter(n => n !== t)),
        this.scheduleGc(),
        N(this, Ze).notify({
            type: "observerRemoved",
            mutation: this,
            observer: t
        })
    }
    optionalRemove() {
        N(this, fn).length || (this.state.status === "pending" ? this.scheduleGc() : N(this, Ze).remove(this))
    }
    continue() {
        var t;
        return ((t = N(this, Qr)) == null ? void 0 : t.continue()) ?? this.execute(this.state.variables)
    }
    async execute(t) {
        var s, o, a, l, u, c, d, f, h, y, g, x, p, m, v, b, E, C, T, P;
        const n = () => {
            Ue(this, hn, Gn).call(this, {
                type: "continue"
            })
        }
        ;
        q(this, Qr, Gx({
            fn: () => this.options.mutationFn ? this.options.mutationFn(t) : Promise.reject(new Error("No mutationFn found")),
            onFail: (R, M) => {
                Ue(this, hn, Gn).call(this, {
                    type: "failed",
                    failureCount: R,
                    error: M
                })
            }
            ,
            onPause: () => {
                Ue(this, hn, Gn).call(this, {
                    type: "pause"
                })
            }
            ,
            onContinue: n,
            retry: this.options.retry ?? 0,
            retryDelay: this.options.retryDelay,
            networkMode: this.options.networkMode,
            canRun: () => N(this, Ze).canRun(this)
        }));
        const r = this.state.status === "pending"
          , i = !N(this, Qr).canStart();
        try {
            if (r)
                n();
            else {
                Ue(this, hn, Gn).call(this, {
                    type: "pending",
                    variables: t,
                    isPaused: i
                }),
                await ((o = (s = N(this, Ze).config).onMutate) == null ? void 0 : o.call(s, t, this));
                const M = await ((l = (a = this.options).onMutate) == null ? void 0 : l.call(a, t));
                M !== this.state.context && Ue(this, hn, Gn).call(this, {
                    type: "pending",
                    context: M,
                    variables: t,
                    isPaused: i
                })
            }
            const R = await N(this, Qr).start();
            return await ((c = (u = N(this, Ze).config).onSuccess) == null ? void 0 : c.call(u, R, t, this.state.context, this)),
            await ((f = (d = this.options).onSuccess) == null ? void 0 : f.call(d, R, t, this.state.context)),
            await ((y = (h = N(this, Ze).config).onSettled) == null ? void 0 : y.call(h, R, null, this.state.variables, this.state.context, this)),
            await ((x = (g = this.options).onSettled) == null ? void 0 : x.call(g, R, null, t, this.state.context)),
            Ue(this, hn, Gn).call(this, {
                type: "success",
                data: R
            }),
            R
        } catch (R) {
            try {
                throw await ((m = (p = N(this, Ze).config).onError) == null ? void 0 : m.call(p, R, t, this.state.context, this)),
                await ((b = (v = this.options).onError) == null ? void 0 : b.call(v, R, t, this.state.context)),
                await ((C = (E = N(this, Ze).config).onSettled) == null ? void 0 : C.call(E, void 0, R, this.state.variables, this.state.context, this)),
                await ((P = (T = this.options).onSettled) == null ? void 0 : P.call(T, void 0, R, t, this.state.context)),
                R
            } finally {
                Ue(this, hn, Gn).call(this, {
                    type: "error",
                    error: R
                })
            }
        } finally {
            N(this, Ze).runNext(this)
        }
    }
}
,
fn = new WeakMap,
Ze = new WeakMap,
Qr = new WeakMap,
hn = new WeakSet,
Gn = function(t) {
    const n = r => {
        switch (t.type) {
        case "failed":
            return {
                ...r,
                failureCount: t.failureCount,
                failureReason: t.error
            };
        case "pause":
            return {
                ...r,
                isPaused: !0
            };
        case "continue":
            return {
                ...r,
                isPaused: !1
            };
        case "pending":
            return {
                ...r,
                context: t.context,
                data: void 0,
                failureCount: 0,
                failureReason: null,
                error: null,
                isPaused: t.isPaused,
                status: "pending",
                variables: t.variables,
                submittedAt: Date.now()
            };
        case "success":
            return {
                ...r,
                data: t.data,
                failureCount: 0,
                failureReason: null,
                error: null,
                status: "success",
                isPaused: !1
            };
        case "error":
            return {
                ...r,
                data: void 0,
                error: t.error,
                failureCount: r.failureCount + 1,
                failureReason: t.error,
                isPaused: !1,
                status: "error"
            }
        }
    }
    ;
    this.state = n(this.state),
    et.batch( () => {
        N(this, fn).forEach(r => {
            r.onMutationUpdate(t)
        }
        ),
        N(this, Ze).notify({
            mutation: this,
            type: "updated",
            action: t
        })
    }
    )
}
,
sy);
function Vk() {
    return {
        context: void 0,
        data: void 0,
        error: null,
        failureCount: 0,
        failureReason: null,
        isPaused: !1,
        status: "idle",
        variables: void 0,
        submittedAt: 0
    }
}
var Pn, Yt, No, oy, _k = (oy = class extends ru {
    constructor(t={}) {
        super();
        re(this, Pn);
        re(this, Yt);
        re(this, No);
        this.config = t,
        q(this, Pn, new Set),
        q(this, Yt, new Map),
        q(this, No, 0)
    }
    build(t, n, r) {
        const i = new Fk({
            mutationCache: this,
            mutationId: ++qo(this, No)._,
            options: t.defaultMutationOptions(n),
            state: r
        });
        return this.add(i),
        i
    }
    add(t) {
        N(this, Pn).add(t);
        const n = xa(t);
        if (typeof n == "string") {
            const r = N(this, Yt).get(n);
            r ? r.push(t) : N(this, Yt).set(n, [t])
        }
        this.notify({
            type: "added",
            mutation: t
        })
    }
    remove(t) {
        if (N(this, Pn).delete(t)) {
            const n = xa(t);
            if (typeof n == "string") {
                const r = N(this, Yt).get(n);
                if (r)
                    if (r.length > 1) {
                        const i = r.indexOf(t);
                        i !== -1 && r.splice(i, 1)
                    } else
                        r[0] === t && N(this, Yt).delete(n)
            }
        }
        this.notify({
            type: "removed",
            mutation: t
        })
    }
    canRun(t) {
        const n = xa(t);
        if (typeof n == "string") {
            const r = N(this, Yt).get(n)
              , i = r == null ? void 0 : r.find(s => s.state.status === "pending");
            return !i || i === t
        } else
            return !0
    }
    runNext(t) {
        var r;
        const n = xa(t);
        if (typeof n == "string") {
            const i = (r = N(this, Yt).get(n)) == null ? void 0 : r.find(s => s !== t && s.state.isPaused);
            return (i == null ? void 0 : i.continue()) ?? Promise.resolve()
        } else
            return Promise.resolve()
    }
    clear() {
        et.batch( () => {
            N(this, Pn).forEach(t => {
                this.notify({
                    type: "removed",
                    mutation: t
                })
            }
            ),
            N(this, Pn).clear(),
            N(this, Yt).clear()
        }
        )
    }
    getAll() {
        return Array.from(N(this, Pn))
    }
    find(t) {
        const n = {
            exact: !0,
            ...t
        };
        return this.getAll().find(r => Sm(n, r))
    }
    findAll(t={}) {
        return this.getAll().filter(n => Sm(t, n))
    }
    notify(t) {
        et.batch( () => {
            this.listeners.forEach(n => {
                n(t)
            }
            )
        }
        )
    }
    resumePausedMutations() {
        const t = this.getAll().filter(n => n.state.isPaused);
        return et.batch( () => Promise.all(t.map(n => n.continue().catch(Gt))))
    }
}
,
Pn = new WeakMap,
Yt = new WeakMap,
No = new WeakMap,
oy);
function xa(e) {
    var t;
    return (t = e.options.scope) == null ? void 0 : t.id
}
function Cm(e) {
    return {
        onFetch: (t, n) => {
            var c, d, f, h, y;
            const r = t.options
              , i = (f = (d = (c = t.fetchOptions) == null ? void 0 : c.meta) == null ? void 0 : d.fetchMore) == null ? void 0 : f.direction
              , s = ((h = t.state.data) == null ? void 0 : h.pages) || []
              , o = ((y = t.state.data) == null ? void 0 : y.pageParams) || [];
            let a = {
                pages: [],
                pageParams: []
            }
              , l = 0;
            const u = async () => {
                let g = !1;
                const x = v => {
                    Object.defineProperty(v, "signal", {
                        enumerable: !0,
                        get: () => (t.signal.aborted ? g = !0 : t.signal.addEventListener("abort", () => {
                            g = !0
                        }
                        ),
                        t.signal)
                    })
                }
                  , p = Ux(t.options, t.fetchOptions)
                  , m = async (v, b, E) => {
                    if (g)
                        return Promise.reject();
                    if (b == null && v.pages.length)
                        return Promise.resolve(v);
                    const T = ( () => {
                        const F = {
                            client: t.client,
                            queryKey: t.queryKey,
                            pageParam: b,
                            direction: E ? "backward" : "forward",
                            meta: t.options.meta
                        };
                        return x(F),
                        F
                    }
                    )()
                      , P = await p(T)
                      , {maxPages: R} = t.options
                      , M = E ? Pk : Tk;
                    return {
                        pages: M(v.pages, P, R),
                        pageParams: M(v.pageParams, b, R)
                    }
                }
                ;
                if (i && s.length) {
                    const v = i === "backward"
                      , b = v ? zk : Tm
                      , E = {
                        pages: s,
                        pageParams: o
                    }
                      , C = b(r, E);
                    a = await m(E, C, v)
                } else {
                    const v = e ?? s.length;
                    do {
                        const b = l === 0 ? o[0] ?? r.initialPageParam : Tm(r, a);
                        if (l > 0 && b == null)
                            break;
                        a = await m(a, b),
                        l++
                    } while (l < v)
                }
                return a
            }
            ;
            t.options.persister ? t.fetchFn = () => {
                var g, x;
                return (x = (g = t.options).persister) == null ? void 0 : x.call(g, u, {
                    client: t.client,
                    queryKey: t.queryKey,
                    meta: t.options.meta,
                    signal: t.signal
                }, n)
            }
            : t.fetchFn = u
        }
    }
}
function Tm(e, {pages: t, pageParams: n}) {
    const r = t.length - 1;
    return t.length > 0 ? e.getNextPageParam(t[r], t, n[r], n) : void 0
}
function zk(e, {pages: t, pageParams: n}) {
    var r;
    return t.length > 0 ? (r = e.getPreviousPageParam) == null ? void 0 : r.call(e, t[0], t, n[0], n) : void 0
}
var Ee, nr, rr, Wi, Hi, ir, Ki, Gi, ay, Bk = (ay = class {
    constructor(e={}) {
        re(this, Ee);
        re(this, nr);
        re(this, rr);
        re(this, Wi);
        re(this, Hi);
        re(this, ir);
        re(this, Ki);
        re(this, Gi);
        q(this, Ee, e.queryCache || new Ik),
        q(this, nr, e.mutationCache || new _k),
        q(this, rr, e.defaultOptions || {}),
        q(this, Wi, new Map),
        q(this, Hi, new Map),
        q(this, ir, 0)
    }
    mount() {
        qo(this, ir)._++,
        N(this, ir) === 1 && (q(this, Ki, Wx.subscribe(async e => {
            e && (await this.resumePausedMutations(),
            N(this, Ee).onFocus())
        }
        )),
        q(this, Gi, wl.subscribe(async e => {
            e && (await this.resumePausedMutations(),
            N(this, Ee).onOnline())
        }
        )))
    }
    unmount() {
        var e, t;
        qo(this, ir)._--,
        N(this, ir) === 0 && ((e = N(this, Ki)) == null || e.call(this),
        q(this, Ki, void 0),
        (t = N(this, Gi)) == null || t.call(this),
        q(this, Gi, void 0))
    }
    isFetching(e) {
        return N(this, Ee).findAll({
            ...e,
            fetchStatus: "fetching"
        }).length
    }
    isMutating(e) {
        return N(this, nr).findAll({
            ...e,
            status: "pending"
        }).length
    }
    getQueryData(e) {
        var n;
        const t = this.defaultQueryOptions({
            queryKey: e
        });
        return (n = N(this, Ee).get(t.queryHash)) == null ? void 0 : n.state.data
    }
    ensureQueryData(e) {
        const t = this.defaultQueryOptions(e)
          , n = N(this, Ee).build(this, t)
          , r = n.state.data;
        return r === void 0 ? this.fetchQuery(e) : (e.revalidateIfStale && n.isStaleByTime(yd(t.staleTime, n)) && this.prefetchQuery(t),
        Promise.resolve(r))
    }
    getQueriesData(e) {
        return N(this, Ee).findAll(e).map( ({queryKey: t, state: n}) => {
            const r = n.data;
            return [t, r]
        }
        )
    }
    setQueryData(e, t, n) {
        const r = this.defaultQueryOptions({
            queryKey: e
        })
          , i = N(this, Ee).get(r.queryHash)
          , s = i == null ? void 0 : i.state.data
          , o = xk(t, s);
        if (o !== void 0)
            return N(this, Ee).build(this, r).setData(o, {
                ...n,
                manual: !0
            })
    }
    setQueriesData(e, t, n) {
        return et.batch( () => N(this, Ee).findAll(e).map( ({queryKey: r}) => [r, this.setQueryData(r, t, n)]))
    }
    getQueryState(e) {
        var n;
        const t = this.defaultQueryOptions({
            queryKey: e
        });
        return (n = N(this, Ee).get(t.queryHash)) == null ? void 0 : n.state
    }
    removeQueries(e) {
        const t = N(this, Ee);
        et.batch( () => {
            t.findAll(e).forEach(n => {
                t.remove(n)
            }
            )
        }
        )
    }
    resetQueries(e, t) {
        const n = N(this, Ee);
        return et.batch( () => (n.findAll(e).forEach(r => {
            r.reset()
        }
        ),
        this.refetchQueries({
            type: "active",
            ...e
        }, t)))
    }
    cancelQueries(e, t={}) {
        const n = {
            revert: !0,
            ...t
        }
          , r = et.batch( () => N(this, Ee).findAll(e).map(i => i.cancel(n)));
        return Promise.all(r).then(Gt).catch(Gt)
    }
    invalidateQueries(e, t={}) {
        return et.batch( () => (N(this, Ee).findAll(e).forEach(n => {
            n.invalidate()
        }
        ),
        (e == null ? void 0 : e.refetchType) === "none" ? Promise.resolve() : this.refetchQueries({
            ...e,
            type: (e == null ? void 0 : e.refetchType) ?? (e == null ? void 0 : e.type) ?? "active"
        }, t)))
    }
    refetchQueries(e, t={}) {
        const n = {
            ...t,
            cancelRefetch: t.cancelRefetch ?? !0
        }
          , r = et.batch( () => N(this, Ee).findAll(e).filter(i => !i.isDisabled() && !i.isStatic()).map(i => {
            let s = i.fetch(void 0, n);
            return n.throwOnError || (s = s.catch(Gt)),
            i.state.fetchStatus === "paused" ? Promise.resolve() : s
        }
        ));
        return Promise.all(r).then(Gt)
    }
    fetchQuery(e) {
        const t = this.defaultQueryOptions(e);
        t.retry === void 0 && (t.retry = !1);
        const n = N(this, Ee).build(this, t);
        return n.isStaleByTime(yd(t.staleTime, n)) ? n.fetch(t) : Promise.resolve(n.state.data)
    }
    prefetchQuery(e) {
        return this.fetchQuery(e).then(Gt).catch(Gt)
    }
    fetchInfiniteQuery(e) {
        return e.behavior = Cm(e.pages),
        this.fetchQuery(e)
    }
    prefetchInfiniteQuery(e) {
        return this.fetchInfiniteQuery(e).then(Gt).catch(Gt)
    }
    ensureInfiniteQueryData(e) {
        return e.behavior = Cm(e.pages),
        this.ensureQueryData(e)
    }
    resumePausedMutations() {
        return wl.isOnline() ? N(this, nr).resumePausedMutations() : Promise.resolve()
    }
    getQueryCache() {
        return N(this, Ee)
    }
    getMutationCache() {
        return N(this, nr)
    }
    getDefaultOptions() {
        return N(this, rr)
    }
    setDefaultOptions(e) {
        q(this, rr, e)
    }
    setQueryDefaults(e, t) {
        N(this, Wi).set(yo(e), {
            queryKey: e,
            defaultOptions: t
        })
    }
    getQueryDefaults(e) {
        const t = [...N(this, Wi).values()]
          , n = {};
        return t.forEach(r => {
            vo(e, r.queryKey) && Object.assign(n, r.defaultOptions)
        }
        ),
        n
    }
    setMutationDefaults(e, t) {
        N(this, Hi).set(yo(e), {
            mutationKey: e,
            defaultOptions: t
        })
    }
    getMutationDefaults(e) {
        const t = [...N(this, Hi).values()]
          , n = {};
        return t.forEach(r => {
            vo(e, r.mutationKey) && Object.assign(n, r.defaultOptions)
        }
        ),
        n
    }
    defaultQueryOptions(e) {
        if (e._defaulted)
            return e;
        const t = {
            ...N(this, rr).queries,
            ...this.getQueryDefaults(e.queryKey),
            ...e,
            _defaulted: !0
        };
        return t.queryHash || (t.queryHash = sh(t.queryKey, t)),
        t.refetchOnReconnect === void 0 && (t.refetchOnReconnect = t.networkMode !== "always"),
        t.throwOnError === void 0 && (t.throwOnError = !!t.suspense),
        !t.networkMode && t.persister && (t.networkMode = "offlineFirst"),
        t.queryFn === oh && (t.enabled = !1),
        t
    }
    defaultMutationOptions(e) {
        return e != null && e._defaulted ? e : {
            ...N(this, rr).mutations,
            ...(e == null ? void 0 : e.mutationKey) && this.getMutationDefaults(e.mutationKey),
            ...e,
            _defaulted: !0
        }
    }
    clear() {
        N(this, Ee).clear(),
        N(this, nr).clear()
    }
}
,
Ee = new WeakMap,
nr = new WeakMap,
rr = new WeakMap,
Wi = new WeakMap,
Hi = new WeakMap,
ir = new WeakMap,
Ki = new WeakMap,
Gi = new WeakMap,
ay), $k = S.createContext(void 0), Uk = ({client: e, children: t}) => (S.useEffect( () => (e.mount(),
() => {
    e.unmount()
}
), [e]),
w.jsx($k.Provider, {
    value: e,
    children: t
}));
/**
 * @remix-run/router v1.23.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function xo() {
    return xo = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    xo.apply(this, arguments)
}
var ar;
(function(e) {
    e.Pop = "POP",
    e.Push = "PUSH",
    e.Replace = "REPLACE"
}
)(ar || (ar = {}));
const Pm = "popstate";
function Wk(e) {
    e === void 0 && (e = {});
    function t(r, i) {
        let {pathname: s, search: o, hash: a} = r.location;
        return xd("", {
            pathname: s,
            search: o,
            hash: a
        }, i.state && i.state.usr || null, i.state && i.state.key || "default")
    }
    function n(r, i) {
        return typeof i == "string" ? i : Sl(i)
    }
    return Kk(t, n, null, e)
}
function Re(e, t) {
    if (e === !1 || e === null || typeof e > "u")
        throw new Error(t)
}
function Yx(e, t) {
    if (!e) {
        typeof console < "u" && console.warn(t);
        try {
            throw new Error(t)
        } catch {}
    }
}
function Hk() {
    return Math.random().toString(36).substr(2, 8)
}
function km(e, t) {
    return {
        usr: e.state,
        key: e.key,
        idx: t
    }
}
function xd(e, t, n, r) {
    return n === void 0 && (n = null),
    xo({
        pathname: typeof e == "string" ? e : e.pathname,
        search: "",
        hash: ""
    }, typeof t == "string" ? fs(t) : t, {
        state: n,
        key: t && t.key || r || Hk()
    })
}
function Sl(e) {
    let {pathname: t="/", search: n="", hash: r=""} = e;
    return n && n !== "?" && (t += n.charAt(0) === "?" ? n : "?" + n),
    r && r !== "#" && (t += r.charAt(0) === "#" ? r : "#" + r),
    t
}
function fs(e) {
    let t = {};
    if (e) {
        let n = e.indexOf("#");
        n >= 0 && (t.hash = e.substr(n),
        e = e.substr(0, n));
        let r = e.indexOf("?");
        r >= 0 && (t.search = e.substr(r),
        e = e.substr(0, r)),
        e && (t.pathname = e)
    }
    return t
}
function Kk(e, t, n, r) {
    r === void 0 && (r = {});
    let {window: i=document.defaultView, v5Compat: s=!1} = r
      , o = i.history
      , a = ar.Pop
      , l = null
      , u = c();
    u == null && (u = 0,
    o.replaceState(xo({}, o.state, {
        idx: u
    }), ""));
    function c() {
        return (o.state || {
            idx: null
        }).idx
    }
    function d() {
        a = ar.Pop;
        let x = c()
          , p = x == null ? null : x - u;
        u = x,
        l && l({
            action: a,
            location: g.location,
            delta: p
        })
    }
    function f(x, p) {
        a = ar.Push;
        let m = xd(g.location, x, p);
        u = c() + 1;
        let v = km(m, u)
          , b = g.createHref(m);
        try {
            o.pushState(v, "", b)
        } catch (E) {
            if (E instanceof DOMException && E.name === "DataCloneError")
                throw E;
            i.location.assign(b)
        }
        s && l && l({
            action: a,
            location: g.location,
            delta: 1
        })
    }
    function h(x, p) {
        a = ar.Replace;
        let m = xd(g.location, x, p);
        u = c();
        let v = km(m, u)
          , b = g.createHref(m);
        o.replaceState(v, "", b),
        s && l && l({
            action: a,
            location: g.location,
            delta: 0
        })
    }
    function y(x) {
        let p = i.location.origin !== "null" ? i.location.origin : i.location.href
          , m = typeof x == "string" ? x : Sl(x);
        return m = m.replace(/ $/, "%20"),
        Re(p, "No window.location.(origin|href) available to create URL for href: " + m),
        new URL(m,p)
    }
    let g = {
        get action() {
            return a
        },
        get location() {
            return e(i, o)
        },
        listen(x) {
            if (l)
                throw new Error("A history only accepts one active listener");
            return i.addEventListener(Pm, d),
            l = x,
            () => {
                i.removeEventListener(Pm, d),
                l = null
            }
        },
        createHref(x) {
            return t(i, x)
        },
        createURL: y,
        encodeLocation(x) {
            let p = y(x);
            return {
                pathname: p.pathname,
                search: p.search,
                hash: p.hash
            }
        },
        push: f,
        replace: h,
        go(x) {
            return o.go(x)
        }
    };
    return g
}
var Am;
(function(e) {
    e.data = "data",
    e.deferred = "deferred",
    e.redirect = "redirect",
    e.error = "error"
}
)(Am || (Am = {}));
function Gk(e, t, n) {
    return n === void 0 && (n = "/"),
    Qk(e, t, n, !1)
}
function Qk(e, t, n, r) {
    let i = typeof t == "string" ? fs(t) : t
      , s = ah(i.pathname || "/", n);
    if (s == null)
        return null;
    let o = Xx(e);
    Yk(o);
    let a = null;
    for (let l = 0; a == null && l < o.length; ++l) {
        let u = o2(s);
        a = i2(o[l], u, r)
    }
    return a
}
function Xx(e, t, n, r) {
    t === void 0 && (t = []),
    n === void 0 && (n = []),
    r === void 0 && (r = "");
    let i = (s, o, a) => {
        let l = {
            relativePath: a === void 0 ? s.path || "" : a,
            caseSensitive: s.caseSensitive === !0,
            childrenIndex: o,
            route: s
        };
        l.relativePath.startsWith("/") && (Re(l.relativePath.startsWith(r), 'Absolute route path "' + l.relativePath + '" nested under path ' + ('"' + r + '" is not valid. An absolute child route path ') + "must start with the combined path of all its parent routes."),
        l.relativePath = l.relativePath.slice(r.length));
        let u = yr([r, l.relativePath])
          , c = n.concat(l);
        s.children && s.children.length > 0 && (Re(s.index !== !0, "Index routes must not have child routes. Please remove " + ('all child routes from route path "' + u + '".')),
        Xx(s.children, t, c, u)),
        !(s.path == null && !s.index) && t.push({
            path: u,
            score: n2(u, s.index),
            routesMeta: c
        })
    }
    ;
    return e.forEach( (s, o) => {
        var a;
        if (s.path === "" || !((a = s.path) != null && a.includes("?")))
            i(s, o);
        else
            for (let l of qx(s.path))
                i(s, o, l)
    }
    ),
    t
}
function qx(e) {
    let t = e.split("/");
    if (t.length === 0)
        return [];
    let[n,...r] = t
      , i = n.endsWith("?")
      , s = n.replace(/\?$/, "");
    if (r.length === 0)
        return i ? [s, ""] : [s];
    let o = qx(r.join("/"))
      , a = [];
    return a.push(...o.map(l => l === "" ? s : [s, l].join("/"))),
    i && a.push(...o),
    a.map(l => e.startsWith("/") && l === "" ? "/" : l)
}
function Yk(e) {
    e.sort( (t, n) => t.score !== n.score ? n.score - t.score : r2(t.routesMeta.map(r => r.childrenIndex), n.routesMeta.map(r => r.childrenIndex)))
}
const Xk = /^:[\w-]+$/
  , qk = 3
  , Zk = 2
  , Jk = 1
  , e2 = 10
  , t2 = -2
  , Rm = e => e === "*";
function n2(e, t) {
    let n = e.split("/")
      , r = n.length;
    return n.some(Rm) && (r += t2),
    t && (r += Zk),
    n.filter(i => !Rm(i)).reduce( (i, s) => i + (Xk.test(s) ? qk : s === "" ? Jk : e2), r)
}
function r2(e, t) {
    return e.length === t.length && e.slice(0, -1).every( (r, i) => r === t[i]) ? e[e.length - 1] - t[t.length - 1] : 0
}
function i2(e, t, n) {
    let {routesMeta: r} = e
      , i = {}
      , s = "/"
      , o = [];
    for (let a = 0; a < r.length; ++a) {
        let l = r[a]
          , u = a === r.length - 1
          , c = s === "/" ? t : t.slice(s.length) || "/"
          , d = Nm({
            path: l.relativePath,
            caseSensitive: l.caseSensitive,
            end: u
        }, c)
          , f = l.route;
        if (!d && u && n && !r[r.length - 1].route.index && (d = Nm({
            path: l.relativePath,
            caseSensitive: l.caseSensitive,
            end: !1
        }, c)),
        !d)
            return null;
        Object.assign(i, d.params),
        o.push({
            params: i,
            pathname: yr([s, d.pathname]),
            pathnameBase: c2(yr([s, d.pathnameBase])),
            route: f
        }),
        d.pathnameBase !== "/" && (s = yr([s, d.pathnameBase]))
    }
    return o
}
function Nm(e, t) {
    typeof e == "string" && (e = {
        path: e,
        caseSensitive: !1,
        end: !0
    });
    let[n,r] = s2(e.path, e.caseSensitive, e.end)
      , i = t.match(n);
    if (!i)
        return null;
    let s = i[0]
      , o = s.replace(/(.)\/+$/, "$1")
      , a = i.slice(1);
    return {
        params: r.reduce( (u, c, d) => {
            let {paramName: f, isOptional: h} = c;
            if (f === "*") {
                let g = a[d] || "";
                o = s.slice(0, s.length - g.length).replace(/(.)\/+$/, "$1")
            }
            const y = a[d];
            return h && !y ? u[f] = void 0 : u[f] = (y || "").replace(/%2F/g, "/"),
            u
        }
        , {}),
        pathname: s,
        pathnameBase: o,
        pattern: e
    }
}
function s2(e, t, n) {
    t === void 0 && (t = !1),
    n === void 0 && (n = !0),
    Yx(e === "*" || !e.endsWith("*") || e.endsWith("/*"), 'Route path "' + e + '" will be treated as if it were ' + ('"' + e.replace(/\*$/, "/*") + '" because the `*` character must ') + "always follow a `/` in the pattern. To get rid of this warning, " + ('please change the route path to "' + e.replace(/\*$/, "/*") + '".'));
    let r = []
      , i = "^" + e.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(/\/:([\w-]+)(\?)?/g, (o, a, l) => (r.push({
        paramName: a,
        isOptional: l != null
    }),
    l ? "/?([^\\/]+)?" : "/([^\\/]+)"));
    return e.endsWith("*") ? (r.push({
        paramName: "*"
    }),
    i += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : n ? i += "\\/*$" : e !== "" && e !== "/" && (i += "(?:(?=\\/|$))"),
    [new RegExp(i,t ? void 0 : "i"), r]
}
function o2(e) {
    try {
        return e.split("/").map(t => decodeURIComponent(t).replace(/\//g, "%2F")).join("/")
    } catch (t) {
        return Yx(!1, 'The URL path "' + e + '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' + ("encoding (" + t + ").")),
        e
    }
}
function ah(e, t) {
    if (t === "/")
        return e;
    if (!e.toLowerCase().startsWith(t.toLowerCase()))
        return null;
    let n = t.endsWith("/") ? t.length - 1 : t.length
      , r = e.charAt(n);
    return r && r !== "/" ? null : e.slice(n) || "/"
}
function a2(e, t) {
    t === void 0 && (t = "/");
    let {pathname: n, search: r="", hash: i=""} = typeof e == "string" ? fs(e) : e;
    return {
        pathname: n ? n.startsWith("/") ? n : l2(n, t) : t,
        search: d2(r),
        hash: f2(i)
    }
}
function l2(e, t) {
    let n = t.replace(/\/+$/, "").split("/");
    return e.split("/").forEach(i => {
        i === ".." ? n.length > 1 && n.pop() : i !== "." && n.push(i)
    }
    ),
    n.length > 1 ? n.join("/") : "/"
}
function Yu(e, t, n, r) {
    return "Cannot include a '" + e + "' character in a manually specified " + ("`to." + t + "` field [" + JSON.stringify(r) + "].  Please separate it out to the ") + ("`to." + n + "` field. Alternatively you may provide the full path as ") + 'a string in <Link to="..."> and the router will parse it for you.'
}
function u2(e) {
    return e.filter( (t, n) => n === 0 || t.route.path && t.route.path.length > 0)
}
function Zx(e, t) {
    let n = u2(e);
    return t ? n.map( (r, i) => i === n.length - 1 ? r.pathname : r.pathnameBase) : n.map(r => r.pathnameBase)
}
function Jx(e, t, n, r) {
    r === void 0 && (r = !1);
    let i;
    typeof e == "string" ? i = fs(e) : (i = xo({}, e),
    Re(!i.pathname || !i.pathname.includes("?"), Yu("?", "pathname", "search", i)),
    Re(!i.pathname || !i.pathname.includes("#"), Yu("#", "pathname", "hash", i)),
    Re(!i.search || !i.search.includes("#"), Yu("#", "search", "hash", i)));
    let s = e === "" || i.pathname === "", o = s ? "/" : i.pathname, a;
    if (o == null)
        a = n;
    else {
        let d = t.length - 1;
        if (!r && o.startsWith("..")) {
            let f = o.split("/");
            for (; f[0] === ".."; )
                f.shift(),
                d -= 1;
            i.pathname = f.join("/")
        }
        a = d >= 0 ? t[d] : "/"
    }
    let l = a2(i, a)
      , u = o && o !== "/" && o.endsWith("/")
      , c = (s || o === ".") && n.endsWith("/");
    return !l.pathname.endsWith("/") && (u || c) && (l.pathname += "/"),
    l
}
const yr = e => e.join("/").replace(/\/\/+/g, "/")
  , c2 = e => e.replace(/\/+$/, "").replace(/^\/*/, "/")
  , d2 = e => !e || e === "?" ? "" : e.startsWith("?") ? e : "?" + e
  , f2 = e => !e || e === "#" ? "" : e.startsWith("#") ? e : "#" + e;
function h2(e) {
    return e != null && typeof e.status == "number" && typeof e.statusText == "string" && typeof e.internal == "boolean" && "data"in e
}
const ew = ["post", "put", "patch", "delete"];
new Set(ew);
const p2 = ["get", ...ew];
new Set(p2);
/**
 * React Router v6.30.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function wo() {
    return wo = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    wo.apply(this, arguments)
}
const lh = S.createContext(null)
  , m2 = S.createContext(null)
  , li = S.createContext(null)
  , su = S.createContext(null)
  , Mr = S.createContext({
    outlet: null,
    matches: [],
    isDataRoute: !1
})
  , tw = S.createContext(null);
function g2(e, t) {
    let {relative: n} = t === void 0 ? {} : t;
    _o() || Re(!1);
    let {basename: r, navigator: i} = S.useContext(li)
      , {hash: s, pathname: o, search: a} = rw(e, {
        relative: n
    })
      , l = o;
    return r !== "/" && (l = o === "/" ? r : yr([r, o])),
    i.createHref({
        pathname: l,
        search: a,
        hash: s
    })
}
function _o() {
    return S.useContext(su) != null
}
function zo() {
    return _o() || Re(!1),
    S.useContext(su).location
}
function nw(e) {
    S.useContext(li).static || S.useLayoutEffect(e)
}
function y2() {
    let {isDataRoute: e} = S.useContext(Mr);
    return e ? M2() : v2()
}
function v2() {
    _o() || Re(!1);
    let e = S.useContext(lh)
      , {basename: t, future: n, navigator: r} = S.useContext(li)
      , {matches: i} = S.useContext(Mr)
      , {pathname: s} = zo()
      , o = JSON.stringify(Zx(i, n.v7_relativeSplatPath))
      , a = S.useRef(!1);
    return nw( () => {
        a.current = !0
    }
    ),
    S.useCallback(function(u, c) {
        if (c === void 0 && (c = {}),
        !a.current)
            return;
        if (typeof u == "number") {
            r.go(u);
            return
        }
        let d = Jx(u, JSON.parse(o), s, c.relative === "path");
        e == null && t !== "/" && (d.pathname = d.pathname === "/" ? t : yr([t, d.pathname])),
        (c.replace ? r.replace : r.push)(d, c.state, c)
    }, [t, r, o, s, e])
}
function x2() {
    let {matches: e} = S.useContext(Mr)
      , t = e[e.length - 1];
    return t ? t.params : {}
}
function rw(e, t) {
    let {relative: n} = t === void 0 ? {} : t
      , {future: r} = S.useContext(li)
      , {matches: i} = S.useContext(Mr)
      , {pathname: s} = zo()
      , o = JSON.stringify(Zx(i, r.v7_relativeSplatPath));
    return S.useMemo( () => Jx(e, JSON.parse(o), s, n === "path"), [e, o, s, n])
}
function w2(e, t) {
    return S2(e, t)
}
function S2(e, t, n, r) {
    _o() || Re(!1);
    let {navigator: i} = S.useContext(li)
      , {matches: s} = S.useContext(Mr)
      , o = s[s.length - 1]
      , a = o ? o.params : {};
    o && o.pathname;
    let l = o ? o.pathnameBase : "/";
    o && o.route;
    let u = zo(), c;
    if (t) {
        var d;
        let x = typeof t == "string" ? fs(t) : t;
        l === "/" || (d = x.pathname) != null && d.startsWith(l) || Re(!1),
        c = x
    } else
        c = u;
    let f = c.pathname || "/"
      , h = f;
    if (l !== "/") {
        let x = l.replace(/^\//, "").split("/");
        h = "/" + f.replace(/^\//, "").split("/").slice(x.length).join("/")
    }
    let y = Gk(e, {
        pathname: h
    })
      , g = P2(y && y.map(x => Object.assign({}, x, {
        params: Object.assign({}, a, x.params),
        pathname: yr([l, i.encodeLocation ? i.encodeLocation(x.pathname).pathname : x.pathname]),
        pathnameBase: x.pathnameBase === "/" ? l : yr([l, i.encodeLocation ? i.encodeLocation(x.pathnameBase).pathname : x.pathnameBase])
    })), s, n, r);
    return t && g ? S.createElement(su.Provider, {
        value: {
            location: wo({
                pathname: "/",
                search: "",
                hash: "",
                state: null,
                key: "default"
            }, c),
            navigationType: ar.Pop
        }
    }, g) : g
}
function b2() {
    let e = N2()
      , t = h2(e) ? e.status + " " + e.statusText : e instanceof Error ? e.message : JSON.stringify(e)
      , n = e instanceof Error ? e.stack : null
      , i = {
        padding: "0.5rem",
        backgroundColor: "rgba(200,200,200, 0.5)"
    };
    return S.createElement(S.Fragment, null, S.createElement("h2", null, "Unexpected Application Error!"), S.createElement("h3", {
        style: {
            fontStyle: "italic"
        }
    }, t), n ? S.createElement("pre", {
        style: i
    }, n) : null, null)
}
const E2 = S.createElement(b2, null);
class C2 extends S.Component {
    constructor(t) {
        super(t),
        this.state = {
            location: t.location,
            revalidation: t.revalidation,
            error: t.error
        }
    }
    static getDerivedStateFromError(t) {
        return {
            error: t
        }
    }
    static getDerivedStateFromProps(t, n) {
        return n.location !== t.location || n.revalidation !== "idle" && t.revalidation === "idle" ? {
            error: t.error,
            location: t.location,
            revalidation: t.revalidation
        } : {
            error: t.error !== void 0 ? t.error : n.error,
            location: n.location,
            revalidation: t.revalidation || n.revalidation
        }
    }
    componentDidCatch(t, n) {
        console.error("React Router caught the following error during render", t, n)
    }
    render() {
        return this.state.error !== void 0 ? S.createElement(Mr.Provider, {
            value: this.props.routeContext
        }, S.createElement(tw.Provider, {
            value: this.state.error,
            children: this.props.component
        })) : this.props.children
    }
}
function T2(e) {
    let {routeContext: t, match: n, children: r} = e
      , i = S.useContext(lh);
    return i && i.static && i.staticContext && (n.route.errorElement || n.route.ErrorBoundary) && (i.staticContext._deepestRenderedBoundaryId = n.route.id),
    S.createElement(Mr.Provider, {
        value: t
    }, r)
}
function P2(e, t, n, r) {
    var i;
    if (t === void 0 && (t = []),
    n === void 0 && (n = null),
    r === void 0 && (r = null),
    e == null) {
        var s;
        if (!n)
            return null;
        if (n.errors)
            e = n.matches;
        else if ((s = r) != null && s.v7_partialHydration && t.length === 0 && !n.initialized && n.matches.length > 0)
            e = n.matches;
        else
            return null
    }
    let o = e
      , a = (i = n) == null ? void 0 : i.errors;
    if (a != null) {
        let c = o.findIndex(d => d.route.id && (a == null ? void 0 : a[d.route.id]) !== void 0);
        c >= 0 || Re(!1),
        o = o.slice(0, Math.min(o.length, c + 1))
    }
    let l = !1
      , u = -1;
    if (n && r && r.v7_partialHydration)
        for (let c = 0; c < o.length; c++) {
            let d = o[c];
            if ((d.route.HydrateFallback || d.route.hydrateFallbackElement) && (u = c),
            d.route.id) {
                let {loaderData: f, errors: h} = n
                  , y = d.route.loader && f[d.route.id] === void 0 && (!h || h[d.route.id] === void 0);
                if (d.route.lazy || y) {
                    l = !0,
                    u >= 0 ? o = o.slice(0, u + 1) : o = [o[0]];
                    break
                }
            }
        }
    return o.reduceRight( (c, d, f) => {
        let h, y = !1, g = null, x = null;
        n && (h = a && d.route.id ? a[d.route.id] : void 0,
        g = d.route.errorElement || E2,
        l && (u < 0 && f === 0 ? (y = !0,
        x = null) : u === f && (y = !0,
        x = d.route.hydrateFallbackElement || null)));
        let p = t.concat(o.slice(0, f + 1))
          , m = () => {
            let v;
            return h ? v = g : y ? v = x : d.route.Component ? v = S.createElement(d.route.Component, null) : d.route.element ? v = d.route.element : v = c,
            S.createElement(T2, {
                match: d,
                routeContext: {
                    outlet: c,
                    matches: p,
                    isDataRoute: n != null
                },
                children: v
            })
        }
        ;
        return n && (d.route.ErrorBoundary || d.route.errorElement || f === 0) ? S.createElement(C2, {
            location: n.location,
            revalidation: n.revalidation,
            component: g,
            error: h,
            children: m(),
            routeContext: {
                outlet: null,
                matches: p,
                isDataRoute: !0
            }
        }) : m()
    }
    , null)
}
var iw = function(e) {
    return e.UseBlocker = "useBlocker",
    e.UseRevalidator = "useRevalidator",
    e.UseNavigateStable = "useNavigate",
    e
}(iw || {})
  , bl = function(e) {
    return e.UseBlocker = "useBlocker",
    e.UseLoaderData = "useLoaderData",
    e.UseActionData = "useActionData",
    e.UseRouteError = "useRouteError",
    e.UseNavigation = "useNavigation",
    e.UseRouteLoaderData = "useRouteLoaderData",
    e.UseMatches = "useMatches",
    e.UseRevalidator = "useRevalidator",
    e.UseNavigateStable = "useNavigate",
    e.UseRouteId = "useRouteId",
    e
}(bl || {});
function k2(e) {
    let t = S.useContext(lh);
    return t || Re(!1),
    t
}
function A2(e) {
    let t = S.useContext(m2);
    return t || Re(!1),
    t
}
function R2(e) {
    let t = S.useContext(Mr);
    return t || Re(!1),
    t
}
function sw(e) {
    let t = R2()
      , n = t.matches[t.matches.length - 1];
    return n.route.id || Re(!1),
    n.route.id
}
function N2() {
    var e;
    let t = S.useContext(tw)
      , n = A2(bl.UseRouteError)
      , r = sw(bl.UseRouteError);
    return t !== void 0 ? t : (e = n.errors) == null ? void 0 : e[r]
}
function M2() {
    let {router: e} = k2(iw.UseNavigateStable)
      , t = sw(bl.UseNavigateStable)
      , n = S.useRef(!1);
    return nw( () => {
        n.current = !0
    }
    ),
    S.useCallback(function(i, s) {
        s === void 0 && (s = {}),
        n.current && (typeof i == "number" ? e.navigate(i) : e.navigate(i, wo({
            fromRouteId: t
        }, s)))
    }, [e, t])
}
function j2(e, t) {
    e == null || e.v7_startTransition,
    e == null || e.v7_relativeSplatPath
}
function Va(e) {
    Re(!1)
}
function L2(e) {
    let {basename: t="/", children: n=null, location: r, navigationType: i=ar.Pop, navigator: s, static: o=!1, future: a} = e;
    _o() && Re(!1);
    let l = t.replace(/^\/*/, "/")
      , u = S.useMemo( () => ({
        basename: l,
        navigator: s,
        static: o,
        future: wo({
            v7_relativeSplatPath: !1
        }, a)
    }), [l, a, s, o]);
    typeof r == "string" && (r = fs(r));
    let {pathname: c="/", search: d="", hash: f="", state: h=null, key: y="default"} = r
      , g = S.useMemo( () => {
        let x = ah(c, l);
        return x == null ? null : {
            location: {
                pathname: x,
                search: d,
                hash: f,
                state: h,
                key: y
            },
            navigationType: i
        }
    }
    , [l, c, d, f, h, y, i]);
    return g == null ? null : S.createElement(li.Provider, {
        value: u
    }, S.createElement(su.Provider, {
        children: n,
        value: g
    }))
}
function D2(e) {
    let {children: t, location: n} = e;
    return w2(wd(t), n)
}
new Promise( () => {}
);
function wd(e, t) {
    t === void 0 && (t = []);
    let n = [];
    return S.Children.forEach(e, (r, i) => {
        if (!S.isValidElement(r))
            return;
        let s = [...t, i];
        if (r.type === S.Fragment) {
            n.push.apply(n, wd(r.props.children, s));
            return
        }
        r.type !== Va && Re(!1),
        !r.props.index || !r.props.children || Re(!1);
        let o = {
            id: r.props.id || s.join("-"),
            caseSensitive: r.props.caseSensitive,
            element: r.props.element,
            Component: r.props.Component,
            index: r.props.index,
            path: r.props.path,
            loader: r.props.loader,
            action: r.props.action,
            errorElement: r.props.errorElement,
            ErrorBoundary: r.props.ErrorBoundary,
            hasErrorBoundary: r.props.ErrorBoundary != null || r.props.errorElement != null,
            shouldRevalidate: r.props.shouldRevalidate,
            handle: r.props.handle,
            lazy: r.props.lazy
        };
        r.props.children && (o.children = wd(r.props.children, s)),
        n.push(o)
    }
    ),
    n
}
/**
 * React Router DOM v6.30.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function Sd() {
    return Sd = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    Sd.apply(this, arguments)
}
function O2(e, t) {
    if (e == null)
        return {};
    var n = {}, r = Object.keys(e), i, s;
    for (s = 0; s < r.length; s++)
        i = r[s],
        !(t.indexOf(i) >= 0) && (n[i] = e[i]);
    return n
}
function I2(e) {
    return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey)
}
function F2(e, t) {
    return e.button === 0 && (!t || t === "_self") && !I2(e)
}
const V2 = ["onClick", "relative", "reloadDocument", "replace", "state", "target", "to", "preventScrollReset", "viewTransition"]
  , _2 = "6";
try {
    window.__reactRouterVersion = _2
} catch {}
const z2 = "startTransition"
  , Mm = xy[z2];
function B2(e) {
    let {basename: t, children: n, future: r, window: i} = e
      , s = S.useRef();
    s.current == null && (s.current = Wk({
        window: i,
        v5Compat: !0
    }));
    let o = s.current
      , [a,l] = S.useState({
        action: o.action,
        location: o.location
    })
      , {v7_startTransition: u} = r || {}
      , c = S.useCallback(d => {
        u && Mm ? Mm( () => l(d)) : l(d)
    }
    , [l, u]);
    return S.useLayoutEffect( () => o.listen(c), [o, c]),
    S.useEffect( () => j2(r), [r]),
    S.createElement(L2, {
        basename: t,
        children: n,
        location: a.location,
        navigationType: a.action,
        navigator: o,
        future: r
    })
}
const $2 = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u"
  , U2 = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i
  , Rn = S.forwardRef(function(t, n) {
    let {onClick: r, relative: i, reloadDocument: s, replace: o, state: a, target: l, to: u, preventScrollReset: c, viewTransition: d} = t, f = O2(t, V2), {basename: h} = S.useContext(li), y, g = !1;
    if (typeof u == "string" && U2.test(u) && (y = u,
    $2))
        try {
            let v = new URL(window.location.href)
              , b = u.startsWith("//") ? new URL(v.protocol + u) : new URL(u)
              , E = ah(b.pathname, h);
            b.origin === v.origin && E != null ? u = E + b.search + b.hash : g = !0
        } catch {}
    let x = g2(u, {
        relative: i
    })
      , p = W2(u, {
        replace: o,
        state: a,
        target: l,
        preventScrollReset: c,
        relative: i,
        viewTransition: d
    });
    function m(v) {
        r && r(v),
        v.defaultPrevented || p(v)
    }
    return S.createElement("a", Sd({}, f, {
        href: y || x,
        onClick: g || s ? r : m,
        ref: n,
        target: l
    }))
});
var jm;
(function(e) {
    e.UseScrollRestoration = "useScrollRestoration",
    e.UseSubmit = "useSubmit",
    e.UseSubmitFetcher = "useSubmitFetcher",
    e.UseFetcher = "useFetcher",
    e.useViewTransitionState = "useViewTransitionState"
}
)(jm || (jm = {}));
var Lm;
(function(e) {
    e.UseFetcher = "useFetcher",
    e.UseFetchers = "useFetchers",
    e.UseScrollRestoration = "useScrollRestoration"
}
)(Lm || (Lm = {}));
function W2(e, t) {
    let {target: n, replace: r, state: i, preventScrollReset: s, relative: o, viewTransition: a} = t === void 0 ? {} : t
      , l = y2()
      , u = zo()
      , c = rw(e, {
        relative: o
    });
    return S.useCallback(d => {
        if (F2(d, n)) {
            d.preventDefault();
            let f = r !== void 0 ? r : Sl(u) === Sl(c);
            l(e, {
                replace: f,
                state: i,
                preventScrollReset: s,
                relative: o,
                viewTransition: a
            })
        }
    }
    , [u, l, c, r, i, n, e, s, o, a])
}
const H2 = Z0("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold ring-offset-background transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
    variants: {
        variant: {
            default: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm",
            destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
            outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
            secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
            ghost: "hover:bg-accent hover:text-accent-foreground",
            link: "text-primary underline-offset-4 hover:underline",
            hero: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5",
            heroOutline: "border-2 border-primary/30 bg-background text-foreground hover:bg-primary/5 hover:border-primary/50",
            cart: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm hover:shadow-md hover:-translate-y-0.5"
        },
        size: {
            default: "h-10 px-4 py-2",
            sm: "h-9 rounded-md px-3",
            lg: "h-12 rounded-lg px-8 text-base",
            xl: "h-14 rounded-xl px-10 text-lg",
            icon: "h-10 w-10"
        }
    },
    defaultVariants: {
        variant: "default",
        size: "default"
    }
})
  , Nt = S.forwardRef( ({className: e, variant: t, size: n, asChild: r=!1, ...i}, s) => {
    const o = r ? kE : "button";
    return w.jsx(o, {
        className: Nr(H2({
            variant: t,
            size: n,
            className: e
        })),
        ref: s,
        ...i
    })
}
);
Nt.displayName = "Button";
const bd = () => {
    const [e,t] = S.useState(!1)
      , n = [{
        label: "Shop",
        href: "/#products"
    }, {
        label: "Research",
        href: "/#research"
    }, {
        label: "About",
        href: "/#about"
    }, {
        label: "Contact",
        href: "/#contact"
    }];
    return w.jsxs("header", {
        className: "sticky top-0 z-50 header-glass border-b border-border/50",
        children: [w.jsxs("div", {
            className: "container flex h-16 items-center justify-between",
            children: [w.jsxs(Rn, {
                to: "/",
                className: "flex items-center gap-2",
                children: [w.jsx(ex, {
                    className: "h-7 w-7 text-primary"
                }), w.jsxs("span", {
                    className: "text-xl font-extrabold tracking-tight text-foreground",
                    children: ["HELIX ", w.jsx("span", {
                        className: "text-primary",
                        children: "LABS"
                    })]
                })]
            }), w.jsx("nav", {
                className: "hidden md:flex items-center gap-8",
                children: n.map(r => w.jsx("a", {
                    href: r.href,
                    className: "text-sm font-medium text-muted-foreground hover:text-foreground transition-colors",
                    children: r.label
                }, r.label))
            }), w.jsxs("div", {
                className: "flex items-center gap-3",
                children: [w.jsx(Nt, {
                    variant: "ghost",
                    size: "icon",
                    className: "hidden md:flex",
                    children: w.jsx(MC, {
                        className: "h-5 w-5"
                    })
                }), w.jsxs(Nt, {
                    variant: "ghost",
                    size: "icon",
                    className: "relative",
                    children: [w.jsx(ql, {
                        className: "h-5 w-5"
                    }), w.jsx("span", {
                        className: "absolute -top-1 -right-1 h-4 w-4 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center",
                        children: "0"
                    })]
                }), w.jsx(Nt, {
                    variant: "ghost",
                    size: "icon",
                    className: "md:hidden",
                    onClick: () => t(!e),
                    children: e ? w.jsx(ix, {
                        className: "h-5 w-5"
                    }) : w.jsx(NC, {
                        className: "h-5 w-5"
                    })
                })]
            })]
        }), e && w.jsx("div", {
            className: "md:hidden border-t border-border bg-background",
            children: w.jsx("nav", {
                className: "container py-4 flex flex-col gap-3",
                children: n.map(r => w.jsx("a", {
                    href: r.href,
                    className: "text-sm font-medium text-muted-foreground hover:text-foreground py-2",
                    onClick: () => t(!1),
                    children: r.label
                }, r.label))
            })
        })]
    })
}
  , ow = S.createContext({});
function K2(e) {
    const t = S.useRef(null);
    return t.current === null && (t.current = e()),
    t.current
}
const G2 = typeof window < "u"
  , Q2 = G2 ? S.useLayoutEffect : S.useEffect
  , uh = S.createContext(null);
function ch(e, t) {
    e.indexOf(t) === -1 && e.push(t)
}
function El(e, t) {
    const n = e.indexOf(t);
    n > -1 && e.splice(n, 1)
}
const xn = (e, t, n) => n > t ? t : n < e ? e : n;
let ou = () => {}
  , rs = () => {}
;
const Fn = {}
  , aw = e => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e);
function lw(e) {
    return typeof e == "object" && e !== null
}
const uw = e => /^0[^.\s]+$/u.test(e);
function cw(e) {
    let t;
    return () => (t === void 0 && (t = e()),
    t)
}
const Mt = e => e
  , Y2 = (e, t) => n => t(e(n))
  , Bo = (...e) => e.reduce(Y2)
  , So = (e, t, n) => {
    const r = t - e;
    return r === 0 ? 1 : (n - e) / r
}
;
class dh {
    constructor() {
        this.subscriptions = []
    }
    add(t) {
        return ch(this.subscriptions, t),
        () => El(this.subscriptions, t)
    }
    notify(t, n, r) {
        const i = this.subscriptions.length;
        if (i)
            if (i === 1)
                this.subscriptions[0](t, n, r);
            else
                for (let s = 0; s < i; s++) {
                    const o = this.subscriptions[s];
                    o && o(t, n, r)
                }
    }
    getSize() {
        return this.subscriptions.length
    }
    clear() {
        this.subscriptions.length = 0
    }
}
const jt = e => e * 1e3
  , At = e => e / 1e3;
function dw(e, t) {
    return t ? e * (1e3 / t) : 0
}
const fw = (e, t, n) => (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e
  , X2 = 1e-7
  , q2 = 12;
function Z2(e, t, n, r, i) {
    let s, o, a = 0;
    do
        o = t + (n - t) / 2,
        s = fw(o, r, i) - e,
        s > 0 ? n = o : t = o;
    while (Math.abs(s) > X2 && ++a < q2);
    return o
}
function $o(e, t, n, r) {
    if (e === t && n === r)
        return Mt;
    const i = s => Z2(s, 0, 1, e, n);
    return s => s === 0 || s === 1 ? s : fw(i(s), t, r)
}
const hw = e => t => t <= .5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2
  , pw = e => t => 1 - e(1 - t)
  , mw = $o(.33, 1.53, .69, .99)
  , fh = pw(mw)
  , gw = hw(fh)
  , yw = e => (e *= 2) < 1 ? .5 * fh(e) : .5 * (2 - Math.pow(2, -10 * (e - 1)))
  , hh = e => 1 - Math.sin(Math.acos(e))
  , vw = pw(hh)
  , xw = hw(hh)
  , J2 = $o(.42, 0, 1, 1)
  , eA = $o(0, 0, .58, 1)
  , ww = $o(.42, 0, .58, 1)
  , tA = e => Array.isArray(e) && typeof e[0] != "number"
  , Sw = e => Array.isArray(e) && typeof e[0] == "number"
  , Dm = {
    linear: Mt,
    easeIn: J2,
    easeInOut: ww,
    easeOut: eA,
    circIn: hh,
    circInOut: xw,
    circOut: vw,
    backIn: fh,
    backInOut: gw,
    backOut: mw,
    anticipate: yw
}
  , nA = e => typeof e == "string"
  , Om = e => {
    if (Sw(e)) {
        rs(e.length === 4, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
        const [t,n,r,i] = e;
        return $o(t, n, r, i)
    } else if (nA(e))
        return rs(Dm[e] !== void 0, `Invalid easing type '${e}'`, "invalid-easing-type"),
        Dm[e];
    return e
}
  , wa = ["setup", "read", "resolveKeyframes", "preUpdate", "update", "preRender", "render", "postRender"]
  , Im = {
    value: null,
    addProjectionMetrics: null
};
function rA(e, t) {
    let n = new Set
      , r = new Set
      , i = !1
      , s = !1;
    const o = new WeakSet;
    let a = {
        delta: 0,
        timestamp: 0,
        isProcessing: !1
    }
      , l = 0;
    function u(d) {
        o.has(d) && (c.schedule(d),
        e()),
        l++,
        d(a)
    }
    const c = {
        schedule: (d, f=!1, h=!1) => {
            const g = h && i ? n : r;
            return f && o.add(d),
            g.has(d) || g.add(d),
            d
        }
        ,
        cancel: d => {
            r.delete(d),
            o.delete(d)
        }
        ,
        process: d => {
            if (a = d,
            i) {
                s = !0;
                return
            }
            i = !0,
            [n,r] = [r, n],
            n.forEach(u),
            t && Im.value && Im.value.frameloop[t].push(l),
            l = 0,
            n.clear(),
            i = !1,
            s && (s = !1,
            c.process(d))
        }
    };
    return c
}
const iA = 40;
function bw(e, t) {
    let n = !1
      , r = !0;
    const i = {
        delta: 0,
        timestamp: 0,
        isProcessing: !1
    }
      , s = () => n = !0
      , o = wa.reduce( (v, b) => (v[b] = rA(s, t ? b : void 0),
    v), {})
      , {setup: a, read: l, resolveKeyframes: u, preUpdate: c, update: d, preRender: f, render: h, postRender: y} = o
      , g = () => {
        const v = Fn.useManualTiming ? i.timestamp : performance.now();
        n = !1,
        Fn.useManualTiming || (i.delta = r ? 1e3 / 60 : Math.max(Math.min(v - i.timestamp, iA), 1)),
        i.timestamp = v,
        i.isProcessing = !0,
        a.process(i),
        l.process(i),
        u.process(i),
        c.process(i),
        d.process(i),
        f.process(i),
        h.process(i),
        y.process(i),
        i.isProcessing = !1,
        n && t && (r = !1,
        e(g))
    }
      , x = () => {
        n = !0,
        r = !0,
        i.isProcessing || e(g)
    }
    ;
    return {
        schedule: wa.reduce( (v, b) => {
            const E = o[b];
            return v[b] = (C, T=!1, P=!1) => (n || x(),
            E.schedule(C, T, P)),
            v
        }
        , {}),
        cancel: v => {
            for (let b = 0; b < wa.length; b++)
                o[wa[b]].cancel(v)
        }
        ,
        state: i,
        steps: o
    }
}
const {schedule: ue, cancel: Pr, state: ze, steps: Xu} = bw(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Mt, !0);
let _a;
function sA() {
    _a = void 0
}
const tt = {
    now: () => (_a === void 0 && tt.set(ze.isProcessing || Fn.useManualTiming ? ze.timestamp : performance.now()),
    _a),
    set: e => {
        _a = e,
        queueMicrotask(sA)
    }
}
  , Ew = e => t => typeof t == "string" && t.startsWith(e)
  , Cw = Ew("--")
  , oA = Ew("var(--")
  , ph = e => oA(e) ? aA.test(e.split("/*")[0].trim()) : !1
  , aA = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function Fm(e) {
    return typeof e != "string" ? !1 : e.split("/*")[0].includes("var(--")
}
const hs = {
    test: e => typeof e == "number",
    parse: parseFloat,
    transform: e => e
}
  , bo = {
    ...hs,
    transform: e => xn(0, 1, e)
}
  , Sa = {
    ...hs,
    default: 1
}
  , Ks = e => Math.round(e * 1e5) / 1e5
  , mh = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function lA(e) {
    return e == null
}
const uA = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu
  , gh = (e, t) => n => !!(typeof n == "string" && uA.test(n) && n.startsWith(e) || t && !lA(n) && Object.prototype.hasOwnProperty.call(n, t))
  , Tw = (e, t, n) => r => {
    if (typeof r != "string")
        return r;
    const [i,s,o,a] = r.match(mh);
    return {
        [e]: parseFloat(i),
        [t]: parseFloat(s),
        [n]: parseFloat(o),
        alpha: a !== void 0 ? parseFloat(a) : 1
    }
}
  , cA = e => xn(0, 255, e)
  , qu = {
    ...hs,
    transform: e => Math.round(cA(e))
}
  , Br = {
    test: gh("rgb", "red"),
    parse: Tw("red", "green", "blue"),
    transform: ({red: e, green: t, blue: n, alpha: r=1}) => "rgba(" + qu.transform(e) + ", " + qu.transform(t) + ", " + qu.transform(n) + ", " + Ks(bo.transform(r)) + ")"
};
function dA(e) {
    let t = ""
      , n = ""
      , r = ""
      , i = "";
    return e.length > 5 ? (t = e.substring(1, 3),
    n = e.substring(3, 5),
    r = e.substring(5, 7),
    i = e.substring(7, 9)) : (t = e.substring(1, 2),
    n = e.substring(2, 3),
    r = e.substring(3, 4),
    i = e.substring(4, 5),
    t += t,
    n += n,
    r += r,
    i += i),
    {
        red: parseInt(t, 16),
        green: parseInt(n, 16),
        blue: parseInt(r, 16),
        alpha: i ? parseInt(i, 16) / 255 : 1
    }
}
const Ed = {
    test: gh("#"),
    parse: dA,
    transform: Br.transform
}
  , Uo = e => ({
    test: t => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
    parse: parseFloat,
    transform: t => `${t}${e}`
})
  , Qn = Uo("deg")
  , yn = Uo("%")
  , _ = Uo("px")
  , fA = Uo("vh")
  , hA = Uo("vw")
  , Vm = {
    ...yn,
    parse: e => yn.parse(e) / 100,
    transform: e => yn.transform(e * 100)
}
  , Pi = {
    test: gh("hsl", "hue"),
    parse: Tw("hue", "saturation", "lightness"),
    transform: ({hue: e, saturation: t, lightness: n, alpha: r=1}) => "hsla(" + Math.round(e) + ", " + yn.transform(Ks(t)) + ", " + yn.transform(Ks(n)) + ", " + Ks(bo.transform(r)) + ")"
}
  , ke = {
    test: e => Br.test(e) || Ed.test(e) || Pi.test(e),
    parse: e => Br.test(e) ? Br.parse(e) : Pi.test(e) ? Pi.parse(e) : Ed.parse(e),
    transform: e => typeof e == "string" ? e : e.hasOwnProperty("red") ? Br.transform(e) : Pi.transform(e),
    getAnimatableNone: e => {
        const t = ke.parse(e);
        return t.alpha = 0,
        ke.transform(t)
    }
}
  , pA = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function mA(e) {
    var t, n;
    return isNaN(e) && typeof e == "string" && (((t = e.match(mh)) == null ? void 0 : t.length) || 0) + (((n = e.match(pA)) == null ? void 0 : n.length) || 0) > 0
}
const Pw = "number"
  , kw = "color"
  , gA = "var"
  , yA = "var("
  , _m = "${}"
  , vA = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function Eo(e) {
    const t = e.toString()
      , n = []
      , r = {
        color: [],
        number: [],
        var: []
    }
      , i = [];
    let s = 0;
    const a = t.replace(vA, l => (ke.test(l) ? (r.color.push(s),
    i.push(kw),
    n.push(ke.parse(l))) : l.startsWith(yA) ? (r.var.push(s),
    i.push(gA),
    n.push(l)) : (r.number.push(s),
    i.push(Pw),
    n.push(parseFloat(l))),
    ++s,
    _m)).split(_m);
    return {
        values: n,
        split: a,
        indexes: r,
        types: i
    }
}
function Aw(e) {
    return Eo(e).values
}
function Rw(e) {
    const {split: t, types: n} = Eo(e)
      , r = t.length;
    return i => {
        let s = "";
        for (let o = 0; o < r; o++)
            if (s += t[o],
            i[o] !== void 0) {
                const a = n[o];
                a === Pw ? s += Ks(i[o]) : a === kw ? s += ke.transform(i[o]) : s += i[o]
            }
        return s
    }
}
const xA = e => typeof e == "number" ? 0 : ke.test(e) ? ke.getAnimatableNone(e) : e;
function wA(e) {
    const t = Aw(e);
    return Rw(e)(t.map(xA))
}
const en = {
    test: mA,
    parse: Aw,
    createTransformer: Rw,
    getAnimatableNone: wA
};
function Zu(e, t, n) {
    return n < 0 && (n += 1),
    n > 1 && (n -= 1),
    n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
}
function SA({hue: e, saturation: t, lightness: n, alpha: r}) {
    e /= 360,
    t /= 100,
    n /= 100;
    let i = 0
      , s = 0
      , o = 0;
    if (!t)
        i = s = o = n;
    else {
        const a = n < .5 ? n * (1 + t) : n + t - n * t
          , l = 2 * n - a;
        i = Zu(l, a, e + 1 / 3),
        s = Zu(l, a, e),
        o = Zu(l, a, e - 1 / 3)
    }
    return {
        red: Math.round(i * 255),
        green: Math.round(s * 255),
        blue: Math.round(o * 255),
        alpha: r
    }
}
function Cl(e, t) {
    return n => n > 0 ? t : e
}
const ye = (e, t, n) => e + (t - e) * n
  , Ju = (e, t, n) => {
    const r = e * e
      , i = n * (t * t - r) + r;
    return i < 0 ? 0 : Math.sqrt(i)
}
  , bA = [Ed, Br, Pi]
  , EA = e => bA.find(t => t.test(e));
function zm(e) {
    const t = EA(e);
    if (ou(!!t, `'${e}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"),
    !t)
        return !1;
    let n = t.parse(e);
    return t === Pi && (n = SA(n)),
    n
}
const Bm = (e, t) => {
    const n = zm(e)
      , r = zm(t);
    if (!n || !r)
        return Cl(e, t);
    const i = {
        ...n
    };
    return s => (i.red = Ju(n.red, r.red, s),
    i.green = Ju(n.green, r.green, s),
    i.blue = Ju(n.blue, r.blue, s),
    i.alpha = ye(n.alpha, r.alpha, s),
    Br.transform(i))
}
  , Cd = new Set(["none", "hidden"]);
function CA(e, t) {
    return Cd.has(e) ? n => n <= 0 ? e : t : n => n >= 1 ? t : e
}
function TA(e, t) {
    return n => ye(e, t, n)
}
function yh(e) {
    return typeof e == "number" ? TA : typeof e == "string" ? ph(e) ? Cl : ke.test(e) ? Bm : AA : Array.isArray(e) ? Nw : typeof e == "object" ? ke.test(e) ? Bm : PA : Cl
}
function Nw(e, t) {
    const n = [...e]
      , r = n.length
      , i = e.map( (s, o) => yh(s)(s, t[o]));
    return s => {
        for (let o = 0; o < r; o++)
            n[o] = i[o](s);
        return n
    }
}
function PA(e, t) {
    const n = {
        ...e,
        ...t
    }
      , r = {};
    for (const i in n)
        e[i] !== void 0 && t[i] !== void 0 && (r[i] = yh(e[i])(e[i], t[i]));
    return i => {
        for (const s in r)
            n[s] = r[s](i);
        return n
    }
}
function kA(e, t) {
    const n = []
      , r = {
        color: 0,
        var: 0,
        number: 0
    };
    for (let i = 0; i < t.values.length; i++) {
        const s = t.types[i]
          , o = e.indexes[s][r[s]]
          , a = e.values[o] ?? 0;
        n[i] = a,
        r[s]++
    }
    return n
}
const AA = (e, t) => {
    const n = en.createTransformer(t)
      , r = Eo(e)
      , i = Eo(t);
    return r.indexes.var.length === i.indexes.var.length && r.indexes.color.length === i.indexes.color.length && r.indexes.number.length >= i.indexes.number.length ? Cd.has(e) && !i.values.length || Cd.has(t) && !r.values.length ? CA(e, t) : Bo(Nw(kA(r, i), i.values), n) : (ou(!0, `Complex values '${e}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"),
    Cl(e, t))
}
;
function Mw(e, t, n) {
    return typeof e == "number" && typeof t == "number" && typeof n == "number" ? ye(e, t, n) : yh(e)(e, t)
}
const RA = e => {
    const t = ({timestamp: n}) => e(n);
    return {
        start: (n=!0) => ue.update(t, n),
        stop: () => Pr(t),
        now: () => ze.isProcessing ? ze.timestamp : tt.now()
    }
}
  , jw = (e, t, n=10) => {
    let r = "";
    const i = Math.max(Math.round(t / n), 2);
    for (let s = 0; s < i; s++)
        r += Math.round(e(s / (i - 1)) * 1e4) / 1e4 + ", ";
    return `linear(${r.substring(0, r.length - 2)})`
}
  , Tl = 2e4;
function vh(e) {
    let t = 0;
    const n = 50;
    let r = e.next(t);
    for (; !r.done && t < Tl; )
        t += n,
        r = e.next(t);
    return t >= Tl ? 1 / 0 : t
}
function NA(e, t=100, n) {
    const r = n({
        ...e,
        keyframes: [0, t]
    })
      , i = Math.min(vh(r), Tl);
    return {
        type: "keyframes",
        ease: s => r.next(i * s).value / t,
        duration: At(i)
    }
}
const MA = 5;
function Lw(e, t, n) {
    const r = Math.max(t - MA, 0);
    return dw(n - e(r), t - r)
}
const me = {
    stiffness: 100,
    damping: 10,
    mass: 1,
    velocity: 0,
    duration: 800,
    bounce: .3,
    visualDuration: .3,
    restSpeed: {
        granular: .01,
        default: 2
    },
    restDelta: {
        granular: .005,
        default: .5
    },
    minDuration: .01,
    maxDuration: 10,
    minDamping: .05,
    maxDamping: 1
}
  , ec = .001;
function jA({duration: e=me.duration, bounce: t=me.bounce, velocity: n=me.velocity, mass: r=me.mass}) {
    let i, s;
    ou(e <= jt(me.maxDuration), "Spring duration must be 10 seconds or less", "spring-duration-limit");
    let o = 1 - t;
    o = xn(me.minDamping, me.maxDamping, o),
    e = xn(me.minDuration, me.maxDuration, At(e)),
    o < 1 ? (i = u => {
        const c = u * o
          , d = c * e
          , f = c - n
          , h = Td(u, o)
          , y = Math.exp(-d);
        return ec - f / h * y
    }
    ,
    s = u => {
        const d = u * o * e
          , f = d * n + n
          , h = Math.pow(o, 2) * Math.pow(u, 2) * e
          , y = Math.exp(-d)
          , g = Td(Math.pow(u, 2), o);
        return (-i(u) + ec > 0 ? -1 : 1) * ((f - h) * y) / g
    }
    ) : (i = u => {
        const c = Math.exp(-u * e)
          , d = (u - n) * e + 1;
        return -ec + c * d
    }
    ,
    s = u => {
        const c = Math.exp(-u * e)
          , d = (n - u) * (e * e);
        return c * d
    }
    );
    const a = 5 / e
      , l = DA(i, s, a);
    if (e = jt(e),
    isNaN(l))
        return {
            stiffness: me.stiffness,
            damping: me.damping,
            duration: e
        };
    {
        const u = Math.pow(l, 2) * r;
        return {
            stiffness: u,
            damping: o * 2 * Math.sqrt(r * u),
            duration: e
        }
    }
}
const LA = 12;
function DA(e, t, n) {
    let r = n;
    for (let i = 1; i < LA; i++)
        r = r - e(r) / t(r);
    return r
}
function Td(e, t) {
    return e * Math.sqrt(1 - t * t)
}
const OA = ["duration", "bounce"]
  , IA = ["stiffness", "damping", "mass"];
function $m(e, t) {
    return t.some(n => e[n] !== void 0)
}
function FA(e) {
    let t = {
        velocity: me.velocity,
        stiffness: me.stiffness,
        damping: me.damping,
        mass: me.mass,
        isResolvedFromDuration: !1,
        ...e
    };
    if (!$m(e, IA) && $m(e, OA))
        if (t.velocity = 0,
        e.visualDuration) {
            const n = e.visualDuration
              , r = 2 * Math.PI / (n * 1.2)
              , i = r * r
              , s = 2 * xn(.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(i);
            t = {
                ...t,
                mass: me.mass,
                stiffness: i,
                damping: s
            }
        } else {
            const n = jA({
                ...e,
                velocity: 0
            });
            t = {
                ...t,
                ...n,
                mass: me.mass
            },
            t.isResolvedFromDuration = !0
        }
    return t
}
function Pl(e=me.visualDuration, t=me.bounce) {
    const n = typeof e != "object" ? {
        visualDuration: e,
        keyframes: [0, 1],
        bounce: t
    } : e;
    let {restSpeed: r, restDelta: i} = n;
    const s = n.keyframes[0]
      , o = n.keyframes[n.keyframes.length - 1]
      , a = {
        done: !1,
        value: s
    }
      , {stiffness: l, damping: u, mass: c, duration: d, velocity: f, isResolvedFromDuration: h} = FA({
        ...n,
        velocity: -At(n.velocity || 0)
    })
      , y = f || 0
      , g = u / (2 * Math.sqrt(l * c))
      , x = o - s
      , p = At(Math.sqrt(l / c))
      , m = Math.abs(x) < 5;
    r || (r = m ? me.restSpeed.granular : me.restSpeed.default),
    i || (i = m ? me.restDelta.granular : me.restDelta.default);
    let v;
    if (g < 1) {
        const E = Td(p, g);
        v = C => {
            const T = Math.exp(-g * p * C);
            return o - T * ((y + g * p * x) / E * Math.sin(E * C) + x * Math.cos(E * C))
        }
    } else if (g === 1)
        v = E => o - Math.exp(-p * E) * (x + (y + p * x) * E);
    else {
        const E = p * Math.sqrt(g * g - 1);
        v = C => {
            const T = Math.exp(-g * p * C)
              , P = Math.min(E * C, 300);
            return o - T * ((y + g * p * x) * Math.sinh(P) + E * x * Math.cosh(P)) / E
        }
    }
    const b = {
        calculatedDuration: h && d || null,
        next: E => {
            const C = v(E);
            if (h)
                a.done = E >= d;
            else {
                let T = E === 0 ? y : 0;
                g < 1 && (T = E === 0 ? jt(y) : Lw(v, E, C));
                const P = Math.abs(T) <= r
                  , R = Math.abs(o - C) <= i;
                a.done = P && R
            }
            return a.value = a.done ? o : C,
            a
        }
        ,
        toString: () => {
            const E = Math.min(vh(b), Tl)
              , C = jw(T => b.next(E * T).value, E, 30);
            return E + "ms " + C
        }
        ,
        toTransition: () => {}
    };
    return b
}
Pl.applyToOptions = e => {
    const t = NA(e, 100, Pl);
    return e.ease = t.ease,
    e.duration = jt(t.duration),
    e.type = "keyframes",
    e
}
;
function Pd({keyframes: e, velocity: t=0, power: n=.8, timeConstant: r=325, bounceDamping: i=10, bounceStiffness: s=500, modifyTarget: o, min: a, max: l, restDelta: u=.5, restSpeed: c}) {
    const d = e[0]
      , f = {
        done: !1,
        value: d
    }
      , h = P => a !== void 0 && P < a || l !== void 0 && P > l
      , y = P => a === void 0 ? l : l === void 0 || Math.abs(a - P) < Math.abs(l - P) ? a : l;
    let g = n * t;
    const x = d + g
      , p = o === void 0 ? x : o(x);
    p !== x && (g = p - d);
    const m = P => -g * Math.exp(-P / r)
      , v = P => p + m(P)
      , b = P => {
        const R = m(P)
          , M = v(P);
        f.done = Math.abs(R) <= u,
        f.value = f.done ? p : M
    }
    ;
    let E, C;
    const T = P => {
        h(f.value) && (E = P,
        C = Pl({
            keyframes: [f.value, y(f.value)],
            velocity: Lw(v, P, f.value),
            damping: i,
            stiffness: s,
            restDelta: u,
            restSpeed: c
        }))
    }
    ;
    return T(0),
    {
        calculatedDuration: null,
        next: P => {
            let R = !1;
            return !C && E === void 0 && (R = !0,
            b(P),
            T(P)),
            E !== void 0 && P >= E ? C.next(P - E) : (!R && b(P),
            f)
        }
    }
}
function VA(e, t, n) {
    const r = []
      , i = n || Fn.mix || Mw
      , s = e.length - 1;
    for (let o = 0; o < s; o++) {
        let a = i(e[o], e[o + 1]);
        if (t) {
            const l = Array.isArray(t) ? t[o] || Mt : t;
            a = Bo(l, a)
        }
        r.push(a)
    }
    return r
}
function _A(e, t, {clamp: n=!0, ease: r, mixer: i}={}) {
    const s = e.length;
    if (rs(s === t.length, "Both input and output ranges must be the same length", "range-length"),
    s === 1)
        return () => t[0];
    if (s === 2 && t[0] === t[1])
        return () => t[1];
    const o = e[0] === e[1];
    e[0] > e[s - 1] && (e = [...e].reverse(),
    t = [...t].reverse());
    const a = VA(t, r, i)
      , l = a.length
      , u = c => {
        if (o && c < e[0])
            return t[0];
        let d = 0;
        if (l > 1)
            for (; d < e.length - 2 && !(c < e[d + 1]); d++)
                ;
        const f = So(e[d], e[d + 1], c);
        return a[d](f)
    }
    ;
    return n ? c => u(xn(e[0], e[s - 1], c)) : u
}
function zA(e, t) {
    const n = e[e.length - 1];
    for (let r = 1; r <= t; r++) {
        const i = So(0, t, r);
        e.push(ye(n, 1, i))
    }
}
function BA(e) {
    const t = [0];
    return zA(t, e.length - 1),
    t
}
function $A(e, t) {
    return e.map(n => n * t)
}
function UA(e, t) {
    return e.map( () => t || ww).splice(0, e.length - 1)
}
function Gs({duration: e=300, keyframes: t, times: n, ease: r="easeInOut"}) {
    const i = tA(r) ? r.map(Om) : Om(r)
      , s = {
        done: !1,
        value: t[0]
    }
      , o = $A(n && n.length === t.length ? n : BA(t), e)
      , a = _A(o, t, {
        ease: Array.isArray(i) ? i : UA(t, i)
    });
    return {
        calculatedDuration: e,
        next: l => (s.value = a(l),
        s.done = l >= e,
        s)
    }
}
const WA = e => e !== null;
function xh(e, {repeat: t, repeatType: n="loop"}, r, i=1) {
    const s = e.filter(WA)
      , a = i < 0 || t && n !== "loop" && t % 2 === 1 ? 0 : s.length - 1;
    return !a || r === void 0 ? s[a] : r
}
const HA = {
    decay: Pd,
    inertia: Pd,
    tween: Gs,
    keyframes: Gs,
    spring: Pl
};
function Dw(e) {
    typeof e.type == "string" && (e.type = HA[e.type])
}
class wh {
    constructor() {
        this.updateFinished()
    }
    get finished() {
        return this._finished
    }
    updateFinished() {
        this._finished = new Promise(t => {
            this.resolve = t
        }
        )
    }
    notifyFinished() {
        this.resolve()
    }
    then(t, n) {
        return this.finished.then(t, n)
    }
}
const KA = e => e / 100;
class Sh extends wh {
    constructor(t) {
        super(),
        this.state = "idle",
        this.startTime = null,
        this.isStopped = !1,
        this.currentTime = 0,
        this.holdTime = null,
        this.playbackSpeed = 1,
        this.stop = () => {
            var r, i;
            const {motionValue: n} = this.options;
            n && n.updatedAt !== tt.now() && this.tick(tt.now()),
            this.isStopped = !0,
            this.state !== "idle" && (this.teardown(),
            (i = (r = this.options).onStop) == null || i.call(r))
        }
        ,
        this.options = t,
        this.initAnimation(),
        this.play(),
        t.autoplay === !1 && this.pause()
    }
    initAnimation() {
        const {options: t} = this;
        Dw(t);
        const {type: n=Gs, repeat: r=0, repeatDelay: i=0, repeatType: s, velocity: o=0} = t;
        let {keyframes: a} = t;
        const l = n || Gs;
        l !== Gs && typeof a[0] != "number" && (this.mixKeyframes = Bo(KA, Mw(a[0], a[1])),
        a = [0, 100]);
        const u = l({
            ...t,
            keyframes: a
        });
        s === "mirror" && (this.mirroredGenerator = l({
            ...t,
            keyframes: [...a].reverse(),
            velocity: -o
        })),
        u.calculatedDuration === null && (u.calculatedDuration = vh(u));
        const {calculatedDuration: c} = u;
        this.calculatedDuration = c,
        this.resolvedDuration = c + i,
        this.totalDuration = this.resolvedDuration * (r + 1) - i,
        this.generator = u
    }
    updateTime(t) {
        const n = Math.round(t - this.startTime) * this.playbackSpeed;
        this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = n
    }
    tick(t, n=!1) {
        const {generator: r, totalDuration: i, mixKeyframes: s, mirroredGenerator: o, resolvedDuration: a, calculatedDuration: l} = this;
        if (this.startTime === null)
            return r.next(0);
        const {delay: u=0, keyframes: c, repeat: d, repeatType: f, repeatDelay: h, type: y, onUpdate: g, finalKeyframe: x} = this.options;
        this.speed > 0 ? this.startTime = Math.min(this.startTime, t) : this.speed < 0 && (this.startTime = Math.min(t - i / this.speed, this.startTime)),
        n ? this.currentTime = t : this.updateTime(t);
        const p = this.currentTime - u * (this.playbackSpeed >= 0 ? 1 : -1)
          , m = this.playbackSpeed >= 0 ? p < 0 : p > i;
        this.currentTime = Math.max(p, 0),
        this.state === "finished" && this.holdTime === null && (this.currentTime = i);
        let v = this.currentTime
          , b = r;
        if (d) {
            const P = Math.min(this.currentTime, i) / a;
            let R = Math.floor(P)
              , M = P % 1;
            !M && P >= 1 && (M = 1),
            M === 1 && R--,
            R = Math.min(R, d + 1),
            !!(R % 2) && (f === "reverse" ? (M = 1 - M,
            h && (M -= h / a)) : f === "mirror" && (b = o)),
            v = xn(0, 1, M) * a
        }
        const E = m ? {
            done: !1,
            value: c[0]
        } : b.next(v);
        s && (E.value = s(E.value));
        let {done: C} = E;
        !m && l !== null && (C = this.playbackSpeed >= 0 ? this.currentTime >= i : this.currentTime <= 0);
        const T = this.holdTime === null && (this.state === "finished" || this.state === "running" && C);
        return T && y !== Pd && (E.value = xh(c, this.options, x, this.speed)),
        g && g(E.value),
        T && this.finish(),
        E
    }
    then(t, n) {
        return this.finished.then(t, n)
    }
    get duration() {
        return At(this.calculatedDuration)
    }
    get iterationDuration() {
        const {delay: t=0} = this.options || {};
        return this.duration + At(t)
    }
    get time() {
        return At(this.currentTime)
    }
    set time(t) {
        var n;
        t = jt(t),
        this.currentTime = t,
        this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = t : this.driver && (this.startTime = this.driver.now() - t / this.playbackSpeed),
        (n = this.driver) == null || n.start(!1)
    }
    get speed() {
        return this.playbackSpeed
    }
    set speed(t) {
        this.updateTime(tt.now());
        const n = this.playbackSpeed !== t;
        this.playbackSpeed = t,
        n && (this.time = At(this.currentTime))
    }
    play() {
        var i, s;
        if (this.isStopped)
            return;
        const {driver: t=RA, startTime: n} = this.options;
        this.driver || (this.driver = t(o => this.tick(o))),
        (s = (i = this.options).onPlay) == null || s.call(i);
        const r = this.driver.now();
        this.state === "finished" ? (this.updateFinished(),
        this.startTime = r) : this.holdTime !== null ? this.startTime = r - this.holdTime : this.startTime || (this.startTime = n ?? r),
        this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration),
        this.holdTime = null,
        this.state = "running",
        this.driver.start()
    }
    pause() {
        this.state = "paused",
        this.updateTime(tt.now()),
        this.holdTime = this.currentTime
    }
    complete() {
        this.state !== "running" && this.play(),
        this.state = "finished",
        this.holdTime = null
    }
    finish() {
        var t, n;
        this.notifyFinished(),
        this.teardown(),
        this.state = "finished",
        (n = (t = this.options).onComplete) == null || n.call(t)
    }
    cancel() {
        var t, n;
        this.holdTime = null,
        this.startTime = 0,
        this.tick(0),
        this.teardown(),
        (n = (t = this.options).onCancel) == null || n.call(t)
    }
    teardown() {
        this.state = "idle",
        this.stopDriver(),
        this.startTime = this.holdTime = null
    }
    stopDriver() {
        this.driver && (this.driver.stop(),
        this.driver = void 0)
    }
    sample(t) {
        return this.startTime = 0,
        this.tick(t, !0)
    }
    attachTimeline(t) {
        var n;
        return this.options.allowFlatten && (this.options.type = "keyframes",
        this.options.ease = "linear",
        this.initAnimation()),
        (n = this.driver) == null || n.stop(),
        t.observe(this)
    }
}
function GA(e) {
    for (let t = 1; t < e.length; t++)
        e[t] ?? (e[t] = e[t - 1])
}
const $r = e => e * 180 / Math.PI
  , kd = e => {
    const t = $r(Math.atan2(e[1], e[0]));
    return Ad(t)
}
  , QA = {
    x: 4,
    y: 5,
    translateX: 4,
    translateY: 5,
    scaleX: 0,
    scaleY: 3,
    scale: e => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
    rotate: kd,
    rotateZ: kd,
    skewX: e => $r(Math.atan(e[1])),
    skewY: e => $r(Math.atan(e[2])),
    skew: e => (Math.abs(e[1]) + Math.abs(e[2])) / 2
}
  , Ad = e => (e = e % 360,
e < 0 && (e += 360),
e)
  , Um = kd
  , Wm = e => Math.sqrt(e[0] * e[0] + e[1] * e[1])
  , Hm = e => Math.sqrt(e[4] * e[4] + e[5] * e[5])
  , YA = {
    x: 12,
    y: 13,
    z: 14,
    translateX: 12,
    translateY: 13,
    translateZ: 14,
    scaleX: Wm,
    scaleY: Hm,
    scale: e => (Wm(e) + Hm(e)) / 2,
    rotateX: e => Ad($r(Math.atan2(e[6], e[5]))),
    rotateY: e => Ad($r(Math.atan2(-e[2], e[0]))),
    rotateZ: Um,
    rotate: Um,
    skewX: e => $r(Math.atan(e[4])),
    skewY: e => $r(Math.atan(e[1])),
    skew: e => (Math.abs(e[1]) + Math.abs(e[4])) / 2
};
function Rd(e) {
    return e.includes("scale") ? 1 : 0
}
function Nd(e, t) {
    if (!e || e === "none")
        return Rd(t);
    const n = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
    let r, i;
    if (n)
        r = YA,
        i = n;
    else {
        const a = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
        r = QA,
        i = a
    }
    if (!i)
        return Rd(t);
    const s = r[t]
      , o = i[1].split(",").map(qA);
    return typeof s == "function" ? s(o) : o[s]
}
const XA = (e, t) => {
    const {transform: n="none"} = getComputedStyle(e);
    return Nd(n, t)
}
;
function qA(e) {
    return parseFloat(e.trim())
}
const ps = ["transformPerspective", "x", "y", "z", "translateX", "translateY", "translateZ", "scale", "scaleX", "scaleY", "rotate", "rotateX", "rotateY", "rotateZ", "skew", "skewX", "skewY"]
  , ms = new Set(ps)
  , Km = e => e === hs || e === _
  , ZA = new Set(["x", "y", "z"])
  , JA = ps.filter(e => !ZA.has(e));
function eR(e) {
    const t = [];
    return JA.forEach(n => {
        const r = e.getValue(n);
        r !== void 0 && (t.push([n, r.get()]),
        r.set(n.startsWith("scale") ? 1 : 0))
    }
    ),
    t
}
const lr = {
    width: ({x: e}, {paddingLeft: t="0", paddingRight: n="0"}) => e.max - e.min - parseFloat(t) - parseFloat(n),
    height: ({y: e}, {paddingTop: t="0", paddingBottom: n="0"}) => e.max - e.min - parseFloat(t) - parseFloat(n),
    top: (e, {top: t}) => parseFloat(t),
    left: (e, {left: t}) => parseFloat(t),
    bottom: ({y: e}, {top: t}) => parseFloat(t) + (e.max - e.min),
    right: ({x: e}, {left: t}) => parseFloat(t) + (e.max - e.min),
    x: (e, {transform: t}) => Nd(t, "x"),
    y: (e, {transform: t}) => Nd(t, "y")
};
lr.translateX = lr.x;
lr.translateY = lr.y;
const qr = new Set;
let Md = !1
  , jd = !1
  , Ld = !1;
function Ow() {
    if (jd) {
        const e = Array.from(qr).filter(r => r.needsMeasurement)
          , t = new Set(e.map(r => r.element))
          , n = new Map;
        t.forEach(r => {
            const i = eR(r);
            i.length && (n.set(r, i),
            r.render())
        }
        ),
        e.forEach(r => r.measureInitialState()),
        t.forEach(r => {
            r.render();
            const i = n.get(r);
            i && i.forEach( ([s,o]) => {
                var a;
                (a = r.getValue(s)) == null || a.set(o)
            }
            )
        }
        ),
        e.forEach(r => r.measureEndState()),
        e.forEach(r => {
            r.suspendedScrollY !== void 0 && window.scrollTo(0, r.suspendedScrollY)
        }
        )
    }
    jd = !1,
    Md = !1,
    qr.forEach(e => e.complete(Ld)),
    qr.clear()
}
function Iw() {
    qr.forEach(e => {
        e.readKeyframes(),
        e.needsMeasurement && (jd = !0)
    }
    )
}
function tR() {
    Ld = !0,
    Iw(),
    Ow(),
    Ld = !1
}
class bh {
    constructor(t, n, r, i, s, o=!1) {
        this.state = "pending",
        this.isAsync = !1,
        this.needsMeasurement = !1,
        this.unresolvedKeyframes = [...t],
        this.onComplete = n,
        this.name = r,
        this.motionValue = i,
        this.element = s,
        this.isAsync = o
    }
    scheduleResolve() {
        this.state = "scheduled",
        this.isAsync ? (qr.add(this),
        Md || (Md = !0,
        ue.read(Iw),
        ue.resolveKeyframes(Ow))) : (this.readKeyframes(),
        this.complete())
    }
    readKeyframes() {
        const {unresolvedKeyframes: t, name: n, element: r, motionValue: i} = this;
        if (t[0] === null) {
            const s = i == null ? void 0 : i.get()
              , o = t[t.length - 1];
            if (s !== void 0)
                t[0] = s;
            else if (r && n) {
                const a = r.readValue(n, o);
                a != null && (t[0] = a)
            }
            t[0] === void 0 && (t[0] = o),
            i && s === void 0 && i.set(t[0])
        }
        GA(t)
    }
    setFinalKeyframe() {}
    measureInitialState() {}
    renderEndStyles() {}
    measureEndState() {}
    complete(t=!1) {
        this.state = "complete",
        this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, t),
        qr.delete(this)
    }
    cancel() {
        this.state === "scheduled" && (qr.delete(this),
        this.state = "pending")
    }
    resume() {
        this.state === "pending" && this.scheduleResolve()
    }
}
const nR = e => e.startsWith("--");
function rR(e, t, n) {
    nR(t) ? e.style.setProperty(t, n) : e.style[t] = n
}
const iR = {};
function Fw(e, t) {
    const n = cw(e);
    return () => iR[t] ?? n()
}
const sR = Fw( () => window.ScrollTimeline !== void 0, "scrollTimeline")
  , Vw = Fw( () => {
    try {
        document.createElement("div").animate({
            opacity: 0
        }, {
            easing: "linear(0, 1)"
        })
    } catch {
        return !1
    }
    return !0
}
, "linearEasing")
  , Ds = ([e,t,n,r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`
  , Gm = {
    linear: "linear",
    ease: "ease",
    easeIn: "ease-in",
    easeOut: "ease-out",
    easeInOut: "ease-in-out",
    circIn: Ds([0, .65, .55, 1]),
    circOut: Ds([.55, 0, 1, .45]),
    backIn: Ds([.31, .01, .66, -.59]),
    backOut: Ds([.33, 1.53, .69, .99])
};
function _w(e, t) {
    if (e)
        return typeof e == "function" ? Vw() ? jw(e, t) : "ease-out" : Sw(e) ? Ds(e) : Array.isArray(e) ? e.map(n => _w(n, t) || Gm.easeOut) : Gm[e]
}
function oR(e, t, n, {delay: r=0, duration: i=300, repeat: s=0, repeatType: o="loop", ease: a="easeOut", times: l}={}, u=void 0) {
    const c = {
        [t]: n
    };
    l && (c.offset = l);
    const d = _w(a, i);
    Array.isArray(d) && (c.easing = d);
    const f = {
        delay: r,
        duration: i,
        easing: Array.isArray(d) ? "linear" : d,
        fill: "both",
        iterations: s + 1,
        direction: o === "reverse" ? "alternate" : "normal"
    };
    return u && (f.pseudoElement = u),
    e.animate(c, f)
}
function zw(e) {
    return typeof e == "function" && "applyToOptions"in e
}
function aR({type: e, ...t}) {
    return zw(e) && Vw() ? e.applyToOptions(t) : (t.duration ?? (t.duration = 300),
    t.ease ?? (t.ease = "easeOut"),
    t)
}
class Bw extends wh {
    constructor(t) {
        if (super(),
        this.finishedTime = null,
        this.isStopped = !1,
        this.manualStartTime = null,
        !t)
            return;
        const {element: n, name: r, keyframes: i, pseudoElement: s, allowFlatten: o=!1, finalKeyframe: a, onComplete: l} = t;
        this.isPseudoElement = !!s,
        this.allowFlatten = o,
        this.options = t,
        rs(typeof t.type != "string", `Mini animate() doesn't support "type" as a string.`, "mini-spring");
        const u = aR(t);
        this.animation = oR(n, r, i, u, s),
        u.autoplay === !1 && this.animation.pause(),
        this.animation.onfinish = () => {
            if (this.finishedTime = this.time,
            !s) {
                const c = xh(i, this.options, a, this.speed);
                this.updateMotionValue && this.updateMotionValue(c),
                rR(n, r, c),
                this.animation.cancel()
            }
            l == null || l(),
            this.notifyFinished()
        }
    }
    play() {
        this.isStopped || (this.manualStartTime = null,
        this.animation.play(),
        this.state === "finished" && this.updateFinished())
    }
    pause() {
        this.animation.pause()
    }
    complete() {
        var t, n;
        (n = (t = this.animation).finish) == null || n.call(t)
    }
    cancel() {
        try {
            this.animation.cancel()
        } catch {}
    }
    stop() {
        if (this.isStopped)
            return;
        this.isStopped = !0;
        const {state: t} = this;
        t === "idle" || t === "finished" || (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(),
        this.isPseudoElement || this.cancel())
    }
    commitStyles() {
        var n, r, i;
        const t = (n = this.options) == null ? void 0 : n.element;
        !this.isPseudoElement && (t != null && t.isConnected) && ((i = (r = this.animation).commitStyles) == null || i.call(r))
    }
    get duration() {
        var n, r;
        const t = ((r = (n = this.animation.effect) == null ? void 0 : n.getComputedTiming) == null ? void 0 : r.call(n).duration) || 0;
        return At(Number(t))
    }
    get iterationDuration() {
        const {delay: t=0} = this.options || {};
        return this.duration + At(t)
    }
    get time() {
        return At(Number(this.animation.currentTime) || 0)
    }
    set time(t) {
        this.manualStartTime = null,
        this.finishedTime = null,
        this.animation.currentTime = jt(t)
    }
    get speed() {
        return this.animation.playbackRate
    }
    set speed(t) {
        t < 0 && (this.finishedTime = null),
        this.animation.playbackRate = t
    }
    get state() {
        return this.finishedTime !== null ? "finished" : this.animation.playState
    }
    get startTime() {
        return this.manualStartTime ?? Number(this.animation.startTime)
    }
    set startTime(t) {
        this.manualStartTime = this.animation.startTime = t
    }
    attachTimeline({timeline: t, observe: n}) {
        var r;
        return this.allowFlatten && ((r = this.animation.effect) == null || r.updateTiming({
            easing: "linear"
        })),
        this.animation.onfinish = null,
        t && sR() ? (this.animation.timeline = t,
        Mt) : n(this)
    }
}
const $w = {
    anticipate: yw,
    backInOut: gw,
    circInOut: xw
};
function lR(e) {
    return e in $w
}
function uR(e) {
    typeof e.ease == "string" && lR(e.ease) && (e.ease = $w[e.ease])
}
const tc = 10;
class cR extends Bw {
    constructor(t) {
        uR(t),
        Dw(t),
        super(t),
        t.startTime !== void 0 && (this.startTime = t.startTime),
        this.options = t
    }
    updateMotionValue(t) {
        const {motionValue: n, onUpdate: r, onComplete: i, element: s, ...o} = this.options;
        if (!n)
            return;
        if (t !== void 0) {
            n.set(t);
            return
        }
        const a = new Sh({
            ...o,
            autoplay: !1
        })
          , l = Math.max(tc, tt.now() - this.startTime)
          , u = xn(0, tc, l - tc);
        n.setWithVelocity(a.sample(Math.max(0, l - u)).value, a.sample(l).value, u),
        a.stop()
    }
}
const Qm = (e, t) => t === "zIndex" ? !1 : !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && (en.test(e) || e === "0") && !e.startsWith("url("));
function dR(e) {
    const t = e[0];
    if (e.length === 1)
        return !0;
    for (let n = 0; n < e.length; n++)
        if (e[n] !== t)
            return !0
}
function fR(e, t, n, r) {
    const i = e[0];
    if (i === null)
        return !1;
    if (t === "display" || t === "visibility")
        return !0;
    const s = e[e.length - 1]
      , o = Qm(i, t)
      , a = Qm(s, t);
    return ou(o === a, `You are trying to animate ${t} from "${i}" to "${s}". "${o ? s : i}" is not an animatable value.`, "value-not-animatable"),
    !o || !a ? !1 : dR(e) || (n === "spring" || zw(n)) && r
}
function Dd(e) {
    e.duration = 0,
    e.type = "keyframes"
}
const hR = new Set(["opacity", "clipPath", "filter", "transform"])
  , pR = cw( () => Object.hasOwnProperty.call(Element.prototype, "animate"));
function mR(e) {
    var c;
    const {motionValue: t, name: n, repeatDelay: r, repeatType: i, damping: s, type: o} = e;
    if (!(((c = t == null ? void 0 : t.owner) == null ? void 0 : c.current)instanceof HTMLElement))
        return !1;
    const {onUpdate: l, transformTemplate: u} = t.owner.getProps();
    return pR() && n && hR.has(n) && (n !== "transform" || !u) && !l && !r && i !== "mirror" && s !== 0 && o !== "inertia"
}
const gR = 40;
class yR extends wh {
    constructor({autoplay: t=!0, delay: n=0, type: r="keyframes", repeat: i=0, repeatDelay: s=0, repeatType: o="loop", keyframes: a, name: l, motionValue: u, element: c, ...d}) {
        var y;
        super(),
        this.stop = () => {
            var g, x;
            this._animation && (this._animation.stop(),
            (g = this.stopTimeline) == null || g.call(this)),
            (x = this.keyframeResolver) == null || x.cancel()
        }
        ,
        this.createdAt = tt.now();
        const f = {
            autoplay: t,
            delay: n,
            type: r,
            repeat: i,
            repeatDelay: s,
            repeatType: o,
            name: l,
            motionValue: u,
            element: c,
            ...d
        }
          , h = (c == null ? void 0 : c.KeyframeResolver) || bh;
        this.keyframeResolver = new h(a, (g, x, p) => this.onKeyframesResolved(g, x, f, !p),l,u,c),
        (y = this.keyframeResolver) == null || y.scheduleResolve()
    }
    onKeyframesResolved(t, n, r, i) {
        var x, p;
        this.keyframeResolver = void 0;
        const {name: s, type: o, velocity: a, delay: l, isHandoff: u, onUpdate: c} = r;
        this.resolvedAt = tt.now(),
        fR(t, s, o, a) || ((Fn.instantAnimations || !l) && (c == null || c(xh(t, r, n))),
        t[0] = t[t.length - 1],
        Dd(r),
        r.repeat = 0);
        const f = {
            startTime: i ? this.resolvedAt ? this.resolvedAt - this.createdAt > gR ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
            finalKeyframe: n,
            ...r,
            keyframes: t
        }
          , h = !u && mR(f)
          , y = (p = (x = f.motionValue) == null ? void 0 : x.owner) == null ? void 0 : p.current
          , g = h ? new cR({
            ...f,
            element: y
        }) : new Sh(f);
        g.finished.then( () => {
            this.notifyFinished()
        }
        ).catch(Mt),
        this.pendingTimeline && (this.stopTimeline = g.attachTimeline(this.pendingTimeline),
        this.pendingTimeline = void 0),
        this._animation = g
    }
    get finished() {
        return this._animation ? this.animation.finished : this._finished
    }
    then(t, n) {
        return this.finished.finally(t).then( () => {}
        )
    }
    get animation() {
        var t;
        return this._animation || ((t = this.keyframeResolver) == null || t.resume(),
        tR()),
        this._animation
    }
    get duration() {
        return this.animation.duration
    }
    get iterationDuration() {
        return this.animation.iterationDuration
    }
    get time() {
        return this.animation.time
    }
    set time(t) {
        this.animation.time = t
    }
    get speed() {
        return this.animation.speed
    }
    get state() {
        return this.animation.state
    }
    set speed(t) {
        this.animation.speed = t
    }
    get startTime() {
        return this.animation.startTime
    }
    attachTimeline(t) {
        return this._animation ? this.stopTimeline = this.animation.attachTimeline(t) : this.pendingTimeline = t,
        () => this.stop()
    }
    play() {
        this.animation.play()
    }
    pause() {
        this.animation.pause()
    }
    complete() {
        this.animation.complete()
    }
    cancel() {
        var t;
        this._animation && this.animation.cancel(),
        (t = this.keyframeResolver) == null || t.cancel()
    }
}
function Uw(e, t, n, r=0, i=1) {
    const s = Array.from(e).sort( (u, c) => u.sortNodePosition(c)).indexOf(t)
      , o = e.size
      , a = (o - 1) * r;
    return typeof n == "function" ? n(s, o) : i === 1 ? s * r : a - s * r
}
const vR = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function xR(e) {
    const t = vR.exec(e);
    if (!t)
        return [, ];
    const [,n,r,i] = t;
    return [`--${n ?? r}`, i]
}
const wR = 4;
function Ww(e, t, n=1) {
    rs(n <= wR, `Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
    const [r,i] = xR(e);
    if (!r)
        return;
    const s = window.getComputedStyle(t).getPropertyValue(r);
    if (s) {
        const o = s.trim();
        return aw(o) ? parseFloat(o) : o
    }
    return ph(i) ? Ww(i, t, n + 1) : i
}
const SR = {
    type: "spring",
    stiffness: 500,
    damping: 25,
    restSpeed: 10
}
  , bR = e => ({
    type: "spring",
    stiffness: 550,
    damping: e === 0 ? 2 * Math.sqrt(550) : 30,
    restSpeed: 10
})
  , ER = {
    type: "keyframes",
    duration: .8
}
  , CR = {
    type: "keyframes",
    ease: [.25, .1, .35, 1],
    duration: .3
}
  , TR = (e, {keyframes: t}) => t.length > 2 ? ER : ms.has(e) ? e.startsWith("scale") ? bR(t[1]) : SR : CR
  , PR = e => e !== null;
function kR(e, {repeat: t, repeatType: n="loop"}, r) {
    const i = e.filter(PR)
      , s = t && n !== "loop" && t % 2 === 1 ? 0 : i.length - 1;
    return !s || r === void 0 ? i[s] : r
}
function Hw(e, t) {
    if (e != null && e.inherit && t) {
        const {inherit: n, ...r} = e;
        return {
            ...t,
            ...r
        }
    }
    return e
}
function Eh(e, t) {
    const n = (e == null ? void 0 : e[t]) ?? (e == null ? void 0 : e.default) ?? e;
    return n !== e ? Hw(n, e) : n
}
function AR({when: e, delay: t, delayChildren: n, staggerChildren: r, staggerDirection: i, repeat: s, repeatType: o, repeatDelay: a, from: l, elapsed: u, ...c}) {
    return !!Object.keys(c).length
}
const Ch = (e, t, n, r={}, i, s) => o => {
    const a = Eh(r, e) || {}
      , l = a.delay || r.delay || 0;
    let {elapsed: u=0} = r;
    u = u - jt(l);
    const c = {
        keyframes: Array.isArray(n) ? n : [null, n],
        ease: "easeOut",
        velocity: t.getVelocity(),
        ...a,
        delay: -u,
        onUpdate: f => {
            t.set(f),
            a.onUpdate && a.onUpdate(f)
        }
        ,
        onComplete: () => {
            o(),
            a.onComplete && a.onComplete()
        }
        ,
        name: e,
        motionValue: t,
        element: s ? void 0 : i
    };
    AR(a) || Object.assign(c, TR(e, c)),
    c.duration && (c.duration = jt(c.duration)),
    c.repeatDelay && (c.repeatDelay = jt(c.repeatDelay)),
    c.from !== void 0 && (c.keyframes[0] = c.from);
    let d = !1;
    if ((c.type === !1 || c.duration === 0 && !c.repeatDelay) && (Dd(c),
    c.delay === 0 && (d = !0)),
    (Fn.instantAnimations || Fn.skipAnimations || i != null && i.shouldSkipAnimations) && (d = !0,
    Dd(c),
    c.delay = 0),
    c.allowFlatten = !a.type && !a.ease,
    d && !s && t.get() !== void 0) {
        const f = kR(c.keyframes, a);
        if (f !== void 0) {
            ue.update( () => {
                c.onUpdate(f),
                c.onComplete()
            }
            );
            return
        }
    }
    return a.isSync ? new Sh(c) : new yR(c)
}
;
function Ym(e) {
    const t = [{}, {}];
    return e == null || e.values.forEach( (n, r) => {
        t[0][r] = n.get(),
        t[1][r] = n.getVelocity()
    }
    ),
    t
}
function Th(e, t, n, r) {
    if (typeof t == "function") {
        const [i,s] = Ym(r);
        t = t(n !== void 0 ? n : e.custom, i, s)
    }
    if (typeof t == "string" && (t = e.variants && e.variants[t]),
    typeof t == "function") {
        const [i,s] = Ym(r);
        t = t(n !== void 0 ? n : e.custom, i, s)
    }
    return t
}
function _i(e, t, n) {
    const r = e.getProps();
    return Th(r, t, n !== void 0 ? n : r.custom, e)
}
const Kw = new Set(["width", "height", "top", "left", "right", "bottom", ...ps])
  , Xm = 30
  , RR = e => !isNaN(parseFloat(e));
class NR {
    constructor(t, n={}) {
        this.canTrackVelocity = null,
        this.events = {},
        this.updateAndNotify = r => {
            var s;
            const i = tt.now();
            if (this.updatedAt !== i && this.setPrevFrameValue(),
            this.prev = this.current,
            this.setCurrent(r),
            this.current !== this.prev && ((s = this.events.change) == null || s.notify(this.current),
            this.dependents))
                for (const o of this.dependents)
                    o.dirty()
        }
        ,
        this.hasAnimated = !1,
        this.setCurrent(t),
        this.owner = n.owner
    }
    setCurrent(t) {
        this.current = t,
        this.updatedAt = tt.now(),
        this.canTrackVelocity === null && t !== void 0 && (this.canTrackVelocity = RR(this.current))
    }
    setPrevFrameValue(t=this.current) {
        this.prevFrameValue = t,
        this.prevUpdatedAt = this.updatedAt
    }
    onChange(t) {
        return this.on("change", t)
    }
    on(t, n) {
        this.events[t] || (this.events[t] = new dh);
        const r = this.events[t].add(n);
        return t === "change" ? () => {
            r(),
            ue.read( () => {
                this.events.change.getSize() || this.stop()
            }
            )
        }
        : r
    }
    clearListeners() {
        for (const t in this.events)
            this.events[t].clear()
    }
    attach(t, n) {
        this.passiveEffect = t,
        this.stopPassiveEffect = n
    }
    set(t) {
        this.passiveEffect ? this.passiveEffect(t, this.updateAndNotify) : this.updateAndNotify(t)
    }
    setWithVelocity(t, n, r) {
        this.set(n),
        this.prev = void 0,
        this.prevFrameValue = t,
        this.prevUpdatedAt = this.updatedAt - r
    }
    jump(t, n=!0) {
        this.updateAndNotify(t),
        this.prev = t,
        this.prevUpdatedAt = this.prevFrameValue = void 0,
        n && this.stop(),
        this.stopPassiveEffect && this.stopPassiveEffect()
    }
    dirty() {
        var t;
        (t = this.events.change) == null || t.notify(this.current)
    }
    addDependent(t) {
        this.dependents || (this.dependents = new Set),
        this.dependents.add(t)
    }
    removeDependent(t) {
        this.dependents && this.dependents.delete(t)
    }
    get() {
        return this.current
    }
    getPrevious() {
        return this.prev
    }
    getVelocity() {
        const t = tt.now();
        if (!this.canTrackVelocity || this.prevFrameValue === void 0 || t - this.updatedAt > Xm)
            return 0;
        const n = Math.min(this.updatedAt - this.prevUpdatedAt, Xm);
        return dw(parseFloat(this.current) - parseFloat(this.prevFrameValue), n)
    }
    start(t) {
        return this.stop(),
        new Promise(n => {
            this.hasAnimated = !0,
            this.animation = t(n),
            this.events.animationStart && this.events.animationStart.notify()
        }
        ).then( () => {
            this.events.animationComplete && this.events.animationComplete.notify(),
            this.clearAnimation()
        }
        )
    }
    stop() {
        this.animation && (this.animation.stop(),
        this.events.animationCancel && this.events.animationCancel.notify()),
        this.clearAnimation()
    }
    isAnimating() {
        return !!this.animation
    }
    clearAnimation() {
        delete this.animation
    }
    destroy() {
        var t, n;
        (t = this.dependents) == null || t.clear(),
        (n = this.events.destroy) == null || n.notify(),
        this.clearListeners(),
        this.stop(),
        this.stopPassiveEffect && this.stopPassiveEffect()
    }
}
function is(e, t) {
    return new NR(e,t)
}
const Od = e => Array.isArray(e);
function MR(e, t, n) {
    e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, is(n))
}
function jR(e) {
    return Od(e) ? e[e.length - 1] || 0 : e
}
function LR(e, t) {
    const n = _i(e, t);
    let {transitionEnd: r={}, transition: i={}, ...s} = n || {};
    s = {
        ...s,
        ...r
    };
    for (const o in s) {
        const a = jR(s[o]);
        MR(e, o, a)
    }
}
const Qe = e => !!(e && e.getVelocity);
function DR(e) {
    return !!(Qe(e) && e.add)
}
function Id(e, t) {
    const n = e.getValue("willChange");
    if (DR(n))
        return n.add(t);
    if (!n && Fn.WillChange) {
        const r = new Fn.WillChange("auto");
        e.addValue("willChange", r),
        r.add(t)
    }
}
function Ph(e) {
    return e.replace(/([A-Z])/g, t => `-${t.toLowerCase()}`)
}
const OR = "framerAppearId"
  , Gw = "data-" + Ph(OR);
function Qw(e) {
    return e.props[Gw]
}
function IR({protectedKeys: e, needsAnimating: t}, n) {
    const r = e.hasOwnProperty(n) && t[n] !== !0;
    return t[n] = !1,
    r
}
function Yw(e, t, {delay: n=0, transitionOverride: r, type: i}={}) {
    let {transition: s, transitionEnd: o, ...a} = t;
    const l = e.getDefaultTransition();
    s = s ? Hw(s, l) : l;
    const u = s == null ? void 0 : s.reduceMotion;
    r && (s = r);
    const c = []
      , d = i && e.animationState && e.animationState.getState()[i];
    for (const f in a) {
        const h = e.getValue(f, e.latestValues[f] ?? null)
          , y = a[f];
        if (y === void 0 || d && IR(d, f))
            continue;
        const g = {
            delay: n,
            ...Eh(s || {}, f)
        }
          , x = h.get();
        if (x !== void 0 && !h.isAnimating && !Array.isArray(y) && y === x && !g.velocity)
            continue;
        let p = !1;
        if (window.MotionHandoffAnimation) {
            const b = Qw(e);
            if (b) {
                const E = window.MotionHandoffAnimation(b, f, ue);
                E !== null && (g.startTime = E,
                p = !0)
            }
        }
        Id(e, f);
        const m = u ?? e.shouldReduceMotion;
        h.start(Ch(f, h, y, m && Kw.has(f) ? {
            type: !1
        } : g, e, p));
        const v = h.animation;
        v && c.push(v)
    }
    if (o) {
        const f = () => ue.update( () => {
            o && LR(e, o)
        }
        );
        c.length ? Promise.all(c).then(f) : f()
    }
    return c
}
function Fd(e, t, n={}) {
    var l;
    const r = _i(e, t, n.type === "exit" ? (l = e.presenceContext) == null ? void 0 : l.custom : void 0);
    let {transition: i=e.getDefaultTransition() || {}} = r || {};
    n.transitionOverride && (i = n.transitionOverride);
    const s = r ? () => Promise.all(Yw(e, r, n)) : () => Promise.resolve()
      , o = e.variantChildren && e.variantChildren.size ? (u=0) => {
        const {delayChildren: c=0, staggerChildren: d, staggerDirection: f} = i;
        return FR(e, t, u, c, d, f, n)
    }
    : () => Promise.resolve()
      , {when: a} = i;
    if (a) {
        const [u,c] = a === "beforeChildren" ? [s, o] : [o, s];
        return u().then( () => c())
    } else
        return Promise.all([s(), o(n.delay)])
}
function FR(e, t, n=0, r=0, i=0, s=1, o) {
    const a = [];
    for (const l of e.variantChildren)
        l.notify("AnimationStart", t),
        a.push(Fd(l, t, {
            ...o,
            delay: n + (typeof r == "function" ? 0 : r) + Uw(e.variantChildren, l, r, i, s)
        }).then( () => l.notify("AnimationComplete", t)));
    return Promise.all(a)
}
function VR(e, t, n={}) {
    e.notify("AnimationStart", t);
    let r;
    if (Array.isArray(t)) {
        const i = t.map(s => Fd(e, s, n));
        r = Promise.all(i)
    } else if (typeof t == "string")
        r = Fd(e, t, n);
    else {
        const i = typeof t == "function" ? _i(e, t, n.custom) : t;
        r = Promise.all(Yw(e, i, n))
    }
    return r.then( () => {
        e.notify("AnimationComplete", t)
    }
    )
}
const _R = {
    test: e => e === "auto",
    parse: e => e
}
  , Xw = e => t => t.test(e)
  , qw = [hs, _, yn, Qn, hA, fA, _R]
  , qm = e => qw.find(Xw(e));
function zR(e) {
    return typeof e == "number" ? e === 0 : e !== null ? e === "none" || e === "0" || uw(e) : !0
}
const BR = new Set(["brightness", "contrast", "saturate", "opacity"]);
function $R(e) {
    const [t,n] = e.slice(0, -1).split("(");
    if (t === "drop-shadow")
        return e;
    const [r] = n.match(mh) || [];
    if (!r)
        return e;
    const i = n.replace(r, "");
    let s = BR.has(t) ? 1 : 0;
    return r !== n && (s *= 100),
    t + "(" + s + i + ")"
}
const UR = /\b([a-z-]*)\(.*?\)/gu
  , Vd = {
    ...en,
    getAnimatableNone: e => {
        const t = e.match(UR);
        return t ? t.map($R).join(" ") : e
    }
}
  , _d = {
    ...en,
    getAnimatableNone: e => {
        const t = en.parse(e);
        return en.createTransformer(e)(t.map(r => typeof r == "number" ? 0 : typeof r == "object" ? {
            ...r,
            alpha: 1
        } : r))
    }
}
  , Zm = {
    ...hs,
    transform: Math.round
}
  , WR = {
    rotate: Qn,
    rotateX: Qn,
    rotateY: Qn,
    rotateZ: Qn,
    scale: Sa,
    scaleX: Sa,
    scaleY: Sa,
    scaleZ: Sa,
    skew: Qn,
    skewX: Qn,
    skewY: Qn,
    distance: _,
    translateX: _,
    translateY: _,
    translateZ: _,
    x: _,
    y: _,
    z: _,
    perspective: _,
    transformPerspective: _,
    opacity: bo,
    originX: Vm,
    originY: Vm,
    originZ: _
}
  , kh = {
    borderWidth: _,
    borderTopWidth: _,
    borderRightWidth: _,
    borderBottomWidth: _,
    borderLeftWidth: _,
    borderRadius: _,
    borderTopLeftRadius: _,
    borderTopRightRadius: _,
    borderBottomRightRadius: _,
    borderBottomLeftRadius: _,
    width: _,
    maxWidth: _,
    height: _,
    maxHeight: _,
    top: _,
    right: _,
    bottom: _,
    left: _,
    inset: _,
    insetBlock: _,
    insetBlockStart: _,
    insetBlockEnd: _,
    insetInline: _,
    insetInlineStart: _,
    insetInlineEnd: _,
    padding: _,
    paddingTop: _,
    paddingRight: _,
    paddingBottom: _,
    paddingLeft: _,
    paddingBlock: _,
    paddingBlockStart: _,
    paddingBlockEnd: _,
    paddingInline: _,
    paddingInlineStart: _,
    paddingInlineEnd: _,
    margin: _,
    marginTop: _,
    marginRight: _,
    marginBottom: _,
    marginLeft: _,
    marginBlock: _,
    marginBlockStart: _,
    marginBlockEnd: _,
    marginInline: _,
    marginInlineStart: _,
    marginInlineEnd: _,
    fontSize: _,
    backgroundPositionX: _,
    backgroundPositionY: _,
    ...WR,
    zIndex: Zm,
    fillOpacity: bo,
    strokeOpacity: bo,
    numOctaves: Zm
}
  , HR = {
    ...kh,
    color: ke,
    backgroundColor: ke,
    outlineColor: ke,
    fill: ke,
    stroke: ke,
    borderColor: ke,
    borderTopColor: ke,
    borderRightColor: ke,
    borderBottomColor: ke,
    borderLeftColor: ke,
    filter: Vd,
    WebkitFilter: Vd,
    mask: _d,
    WebkitMask: _d
}
  , Zw = e => HR[e]
  , KR = new Set([Vd, _d]);
function Jw(e, t) {
    let n = Zw(e);
    return KR.has(n) || (n = en),
    n.getAnimatableNone ? n.getAnimatableNone(t) : void 0
}
const GR = new Set(["auto", "none", "0"]);
function QR(e, t, n) {
    let r = 0, i;
    for (; r < e.length && !i; ) {
        const s = e[r];
        typeof s == "string" && !GR.has(s) && Eo(s).values.length && (i = e[r]),
        r++
    }
    if (i && n)
        for (const s of t)
            e[s] = Jw(n, i)
}
class YR extends bh {
    constructor(t, n, r, i, s) {
        super(t, n, r, i, s, !0)
    }
    readKeyframes() {
        const {unresolvedKeyframes: t, element: n, name: r} = this;
        if (!n || !n.current)
            return;
        super.readKeyframes();
        for (let c = 0; c < t.length; c++) {
            let d = t[c];
            if (typeof d == "string" && (d = d.trim(),
            ph(d))) {
                const f = Ww(d, n.current);
                f !== void 0 && (t[c] = f),
                c === t.length - 1 && (this.finalKeyframe = d)
            }
        }
        if (this.resolveNoneKeyframes(),
        !Kw.has(r) || t.length !== 2)
            return;
        const [i,s] = t
          , o = qm(i)
          , a = qm(s)
          , l = Fm(i)
          , u = Fm(s);
        if (l !== u && lr[r]) {
            this.needsMeasurement = !0;
            return
        }
        if (o !== a)
            if (Km(o) && Km(a))
                for (let c = 0; c < t.length; c++) {
                    const d = t[c];
                    typeof d == "string" && (t[c] = parseFloat(d))
                }
            else
                lr[r] && (this.needsMeasurement = !0)
    }
    resolveNoneKeyframes() {
        const {unresolvedKeyframes: t, name: n} = this
          , r = [];
        for (let i = 0; i < t.length; i++)
            (t[i] === null || zR(t[i])) && r.push(i);
        r.length && QR(t, r, n)
    }
    measureInitialState() {
        const {element: t, unresolvedKeyframes: n, name: r} = this;
        if (!t || !t.current)
            return;
        r === "height" && (this.suspendedScrollY = window.pageYOffset),
        this.measuredOrigin = lr[r](t.measureViewportBox(), window.getComputedStyle(t.current)),
        n[0] = this.measuredOrigin;
        const i = n[n.length - 1];
        i !== void 0 && t.getValue(r, i).jump(i, !1)
    }
    measureEndState() {
        var a;
        const {element: t, name: n, unresolvedKeyframes: r} = this;
        if (!t || !t.current)
            return;
        const i = t.getValue(n);
        i && i.jump(this.measuredOrigin, !1);
        const s = r.length - 1
          , o = r[s];
        r[s] = lr[n](t.measureViewportBox(), window.getComputedStyle(t.current)),
        o !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = o),
        (a = this.removedTransforms) != null && a.length && this.removedTransforms.forEach( ([l,u]) => {
            t.getValue(l).set(u)
        }
        ),
        this.resolveNoneKeyframes()
    }
}
const XR = new Set(["opacity", "clipPath", "filter", "transform"]);
function e1(e, t, n) {
    if (e == null)
        return [];
    if (e instanceof EventTarget)
        return [e];
    if (typeof e == "string") {
        const i = document.querySelectorAll(e);
        return i ? Array.from(i) : []
    }
    return Array.from(e).filter(r => r != null)
}
const t1 = (e, t) => t && typeof e == "number" ? t.transform(e) : e;
function qR(e) {
    return lw(e) && "offsetHeight"in e
}
const {schedule: Ah, cancel: qL} = bw(queueMicrotask, !1)
  , Ht = {
    x: !1,
    y: !1
};
function n1() {
    return Ht.x || Ht.y
}
function ZR(e) {
    return e === "x" || e === "y" ? Ht[e] ? null : (Ht[e] = !0,
    () => {
        Ht[e] = !1
    }
    ) : Ht.x || Ht.y ? null : (Ht.x = Ht.y = !0,
    () => {
        Ht.x = Ht.y = !1
    }
    )
}
function r1(e, t) {
    const n = e1(e)
      , r = new AbortController
      , i = {
        passive: !0,
        ...t,
        signal: r.signal
    };
    return [n, i, () => r.abort()]
}
function JR(e) {
    return !(e.pointerType === "touch" || n1())
}
function eN(e, t, n={}) {
    const [r,i,s] = r1(e, n);
    return r.forEach(o => {
        let a = !1, l = !1, u;
        const c = () => {
            o.removeEventListener("pointerleave", y)
        }
          , d = x => {
            u && (u(x),
            u = void 0),
            c()
        }
          , f = x => {
            a = !1,
            window.removeEventListener("pointerup", f),
            window.removeEventListener("pointercancel", f),
            l && (l = !1,
            d(x))
        }
          , h = () => {
            a = !0,
            window.addEventListener("pointerup", f, i),
            window.addEventListener("pointercancel", f, i)
        }
          , y = x => {
            if (x.pointerType !== "touch") {
                if (a) {
                    l = !0;
                    return
                }
                d(x)
            }
        }
          , g = x => {
            if (!JR(x))
                return;
            l = !1;
            const p = t(o, x);
            typeof p == "function" && (u = p,
            o.addEventListener("pointerleave", y, i))
        }
        ;
        o.addEventListener("pointerenter", g, i),
        o.addEventListener("pointerdown", h, i)
    }
    ),
    s
}
const i1 = (e, t) => t ? e === t ? !0 : i1(e, t.parentElement) : !1
  , Rh = e => e.pointerType === "mouse" ? typeof e.button != "number" || e.button <= 0 : e.isPrimary !== !1
  , tN = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);
function nN(e) {
    return tN.has(e.tagName) || e.isContentEditable === !0
}
const rN = new Set(["INPUT", "SELECT", "TEXTAREA"]);
function iN(e) {
    return rN.has(e.tagName) || e.isContentEditable === !0
}
const za = new WeakSet;
function Jm(e) {
    return t => {
        t.key === "Enter" && e(t)
    }
}
function nc(e, t) {
    e.dispatchEvent(new PointerEvent("pointer" + t,{
        isPrimary: !0,
        bubbles: !0
    }))
}
const sN = (e, t) => {
    const n = e.currentTarget;
    if (!n)
        return;
    const r = Jm( () => {
        if (za.has(n))
            return;
        nc(n, "down");
        const i = Jm( () => {
            nc(n, "up")
        }
        )
          , s = () => nc(n, "cancel");
        n.addEventListener("keyup", i, t),
        n.addEventListener("blur", s, t)
    }
    );
    n.addEventListener("keydown", r, t),
    n.addEventListener("blur", () => n.removeEventListener("keydown", r), t)
}
;
function eg(e) {
    return Rh(e) && !n1()
}
const tg = new WeakSet;
function oN(e, t, n={}) {
    const [r,i,s] = r1(e, n)
      , o = a => {
        const l = a.currentTarget;
        if (!eg(a) || tg.has(a))
            return;
        za.add(l),
        n.stopPropagation && tg.add(a);
        const u = t(l, a)
          , c = (h, y) => {
            window.removeEventListener("pointerup", d),
            window.removeEventListener("pointercancel", f),
            za.has(l) && za.delete(l),
            eg(h) && typeof u == "function" && u(h, {
                success: y
            })
        }
          , d = h => {
            c(h, l === window || l === document || n.useGlobalTarget || i1(l, h.target))
        }
          , f = h => {
            c(h, !1)
        }
        ;
        window.addEventListener("pointerup", d, i),
        window.addEventListener("pointercancel", f, i)
    }
    ;
    return r.forEach(a => {
        (n.useGlobalTarget ? window : a).addEventListener("pointerdown", o, i),
        qR(a) && (a.addEventListener("focus", u => sN(u, i)),
        !nN(a) && !a.hasAttribute("tabindex") && (a.tabIndex = 0))
    }
    ),
    s
}
function Nh(e) {
    return lw(e) && "ownerSVGElement"in e
}
const Ba = new WeakMap;
let Yn;
const s1 = (e, t, n) => (r, i) => i && i[0] ? i[0][e + "Size"] : Nh(r) && "getBBox"in r ? r.getBBox()[t] : r[n]
  , aN = s1("inline", "width", "offsetWidth")
  , lN = s1("block", "height", "offsetHeight");
function uN({target: e, borderBoxSize: t}) {
    var n;
    (n = Ba.get(e)) == null || n.forEach(r => {
        r(e, {
            get width() {
                return aN(e, t)
            },
            get height() {
                return lN(e, t)
            }
        })
    }
    )
}
function cN(e) {
    e.forEach(uN)
}
function dN() {
    typeof ResizeObserver > "u" || (Yn = new ResizeObserver(cN))
}
function fN(e, t) {
    Yn || dN();
    const n = e1(e);
    return n.forEach(r => {
        let i = Ba.get(r);
        i || (i = new Set,
        Ba.set(r, i)),
        i.add(t),
        Yn == null || Yn.observe(r)
    }
    ),
    () => {
        n.forEach(r => {
            const i = Ba.get(r);
            i == null || i.delete(t),
            i != null && i.size || Yn == null || Yn.unobserve(r)
        }
        )
    }
}
const $a = new Set;
let ki;
function hN() {
    ki = () => {
        const e = {
            get width() {
                return window.innerWidth
            },
            get height() {
                return window.innerHeight
            }
        };
        $a.forEach(t => t(e))
    }
    ,
    window.addEventListener("resize", ki)
}
function pN(e) {
    return $a.add(e),
    ki || hN(),
    () => {
        $a.delete(e),
        !$a.size && typeof ki == "function" && (window.removeEventListener("resize", ki),
        ki = void 0)
    }
}
function ng(e, t) {
    return typeof e == "function" ? pN(e) : fN(e, t)
}
function mN(e) {
    return Nh(e) && e.tagName === "svg"
}
const gN = [...qw, ke, en]
  , yN = e => gN.find(Xw(e))
  , rg = () => ({
    translate: 0,
    scale: 1,
    origin: 0,
    originPoint: 0
})
  , Ai = () => ({
    x: rg(),
    y: rg()
})
  , ig = () => ({
    min: 0,
    max: 0
})
  , Me = () => ({
    x: ig(),
    y: ig()
})
  , vN = new WeakMap;
function au(e) {
    return e !== null && typeof e == "object" && typeof e.start == "function"
}
function Co(e) {
    return typeof e == "string" || Array.isArray(e)
}
const Mh = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"]
  , jh = ["initial", ...Mh];
function lu(e) {
    return au(e.animate) || jh.some(t => Co(e[t]))
}
function o1(e) {
    return !!(lu(e) || e.variants)
}
function xN(e, t, n) {
    for (const r in t) {
        const i = t[r]
          , s = n[r];
        if (Qe(i))
            e.addValue(r, i);
        else if (Qe(s))
            e.addValue(r, is(i, {
                owner: e
            }));
        else if (s !== i)
            if (e.hasValue(r)) {
                const o = e.getValue(r);
                o.liveStyle === !0 ? o.jump(i) : o.hasAnimated || o.set(i)
            } else {
                const o = e.getStaticValue(r);
                e.addValue(r, is(o !== void 0 ? o : i, {
                    owner: e
                }))
            }
    }
    for (const r in n)
        t[r] === void 0 && e.removeValue(r);
    return t
}
const zd = {
    current: null
}
  , a1 = {
    current: !1
}
  , wN = typeof window < "u";
function SN() {
    if (a1.current = !0,
    !!wN)
        if (window.matchMedia) {
            const e = window.matchMedia("(prefers-reduced-motion)")
              , t = () => zd.current = e.matches;
            e.addEventListener("change", t),
            t()
        } else
            zd.current = !1
}
const sg = ["AnimationStart", "AnimationComplete", "Update", "BeforeLayoutMeasure", "LayoutMeasure", "LayoutAnimationStart", "LayoutAnimationComplete"];
let kl = {};
function l1(e) {
    kl = e
}
function bN() {
    return kl
}
class EN {
    scrapeMotionValuesFromProps(t, n, r) {
        return {}
    }
    constructor({parent: t, props: n, presenceContext: r, reducedMotionConfig: i, skipAnimations: s, blockInitialAnimation: o, visualState: a}, l={}) {
        this.current = null,
        this.children = new Set,
        this.isVariantNode = !1,
        this.isControllingVariants = !1,
        this.shouldReduceMotion = null,
        this.shouldSkipAnimations = !1,
        this.values = new Map,
        this.KeyframeResolver = bh,
        this.features = {},
        this.valueSubscriptions = new Map,
        this.prevMotionValues = {},
        this.hasBeenMounted = !1,
        this.events = {},
        this.propEventSubscriptions = {},
        this.notifyUpdate = () => this.notify("Update", this.latestValues),
        this.render = () => {
            this.current && (this.triggerBuild(),
            this.renderInstance(this.current, this.renderState, this.props.style, this.projection))
        }
        ,
        this.renderScheduledAt = 0,
        this.scheduleRender = () => {
            const h = tt.now();
            this.renderScheduledAt < h && (this.renderScheduledAt = h,
            ue.render(this.render, !1, !0))
        }
        ;
        const {latestValues: u, renderState: c} = a;
        this.latestValues = u,
        this.baseTarget = {
            ...u
        },
        this.initialValues = n.initial ? {
            ...u
        } : {},
        this.renderState = c,
        this.parent = t,
        this.props = n,
        this.presenceContext = r,
        this.depth = t ? t.depth + 1 : 0,
        this.reducedMotionConfig = i,
        this.skipAnimationsConfig = s,
        this.options = l,
        this.blockInitialAnimation = !!o,
        this.isControllingVariants = lu(n),
        this.isVariantNode = o1(n),
        this.isVariantNode && (this.variantChildren = new Set),
        this.manuallyAnimateOnMount = !!(t && t.current);
        const {willChange: d, ...f} = this.scrapeMotionValuesFromProps(n, {}, this);
        for (const h in f) {
            const y = f[h];
            u[h] !== void 0 && Qe(y) && y.set(u[h])
        }
    }
    mount(t) {
        var n, r;
        if (this.hasBeenMounted)
            for (const i in this.initialValues)
                (n = this.values.get(i)) == null || n.jump(this.initialValues[i]),
                this.latestValues[i] = this.initialValues[i];
        this.current = t,
        vN.set(t, this),
        this.projection && !this.projection.instance && this.projection.mount(t),
        this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)),
        this.values.forEach( (i, s) => this.bindToMotionValue(s, i)),
        this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (a1.current || SN(),
        this.shouldReduceMotion = zd.current),
        this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1,
        (r = this.parent) == null || r.addChild(this),
        this.update(this.props, this.presenceContext),
        this.hasBeenMounted = !0
    }
    unmount() {
        var t;
        this.projection && this.projection.unmount(),
        Pr(this.notifyUpdate),
        Pr(this.render),
        this.valueSubscriptions.forEach(n => n()),
        this.valueSubscriptions.clear(),
        this.removeFromVariantTree && this.removeFromVariantTree(),
        (t = this.parent) == null || t.removeChild(this);
        for (const n in this.events)
            this.events[n].clear();
        for (const n in this.features) {
            const r = this.features[n];
            r && (r.unmount(),
            r.isMounted = !1)
        }
        this.current = null
    }
    addChild(t) {
        this.children.add(t),
        this.enteringChildren ?? (this.enteringChildren = new Set),
        this.enteringChildren.add(t)
    }
    removeChild(t) {
        this.children.delete(t),
        this.enteringChildren && this.enteringChildren.delete(t)
    }
    bindToMotionValue(t, n) {
        if (this.valueSubscriptions.has(t) && this.valueSubscriptions.get(t)(),
        n.accelerate && XR.has(t) && this.current instanceof HTMLElement) {
            const {factory: o, keyframes: a, times: l, ease: u, duration: c} = n.accelerate
              , d = new Bw({
                element: this.current,
                name: t,
                keyframes: a,
                times: l,
                ease: u,
                duration: jt(c)
            })
              , f = o(d);
            this.valueSubscriptions.set(t, () => {
                f(),
                d.cancel()
            }
            );
            return
        }
        const r = ms.has(t);
        r && this.onBindTransform && this.onBindTransform();
        const i = n.on("change", o => {
            this.latestValues[t] = o,
            this.props.onUpdate && ue.preRender(this.notifyUpdate),
            r && this.projection && (this.projection.isTransformDirty = !0),
            this.scheduleRender()
        }
        );
        let s;
        typeof window < "u" && window.MotionCheckAppearSync && (s = window.MotionCheckAppearSync(this, t, n)),
        this.valueSubscriptions.set(t, () => {
            i(),
            s && s(),
            n.owner && n.stop()
        }
        )
    }
    sortNodePosition(t) {
        return !this.current || !this.sortInstanceNodePosition || this.type !== t.type ? 0 : this.sortInstanceNodePosition(this.current, t.current)
    }
    updateFeatures() {
        let t = "animation";
        for (t in kl) {
            const n = kl[t];
            if (!n)
                continue;
            const {isEnabled: r, Feature: i} = n;
            if (!this.features[t] && i && r(this.props) && (this.features[t] = new i(this)),
            this.features[t]) {
                const s = this.features[t];
                s.isMounted ? s.update() : (s.mount(),
                s.isMounted = !0)
            }
        }
    }
    triggerBuild() {
        this.build(this.renderState, this.latestValues, this.props)
    }
    measureViewportBox() {
        return this.current ? this.measureInstanceViewportBox(this.current, this.props) : Me()
    }
    getStaticValue(t) {
        return this.latestValues[t]
    }
    setStaticValue(t, n) {
        this.latestValues[t] = n
    }
    update(t, n) {
        (t.transformTemplate || this.props.transformTemplate) && this.scheduleRender(),
        this.prevProps = this.props,
        this.props = t,
        this.prevPresenceContext = this.presenceContext,
        this.presenceContext = n;
        for (let r = 0; r < sg.length; r++) {
            const i = sg[r];
            this.propEventSubscriptions[i] && (this.propEventSubscriptions[i](),
            delete this.propEventSubscriptions[i]);
            const s = "on" + i
              , o = t[s];
            o && (this.propEventSubscriptions[i] = this.on(i, o))
        }
        this.prevMotionValues = xN(this, this.scrapeMotionValuesFromProps(t, this.prevProps || {}, this), this.prevMotionValues),
        this.handleChildMotionValue && this.handleChildMotionValue()
    }
    getProps() {
        return this.props
    }
    getVariant(t) {
        return this.props.variants ? this.props.variants[t] : void 0
    }
    getDefaultTransition() {
        return this.props.transition
    }
    getTransformPagePoint() {
        return this.props.transformPagePoint
    }
    getClosestVariantNode() {
        return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0
    }
    addVariantChild(t) {
        const n = this.getClosestVariantNode();
        if (n)
            return n.variantChildren && n.variantChildren.add(t),
            () => n.variantChildren.delete(t)
    }
    addValue(t, n) {
        const r = this.values.get(t);
        n !== r && (r && this.removeValue(t),
        this.bindToMotionValue(t, n),
        this.values.set(t, n),
        this.latestValues[t] = n.get())
    }
    removeValue(t) {
        this.values.delete(t);
        const n = this.valueSubscriptions.get(t);
        n && (n(),
        this.valueSubscriptions.delete(t)),
        delete this.latestValues[t],
        this.removeValueFromRenderState(t, this.renderState)
    }
    hasValue(t) {
        return this.values.has(t)
    }
    getValue(t, n) {
        if (this.props.values && this.props.values[t])
            return this.props.values[t];
        let r = this.values.get(t);
        return r === void 0 && n !== void 0 && (r = is(n === null ? void 0 : n, {
            owner: this
        }),
        this.addValue(t, r)),
        r
    }
    readValue(t, n) {
        let r = this.latestValues[t] !== void 0 || !this.current ? this.latestValues[t] : this.getBaseTargetFromProps(this.props, t) ?? this.readValueFromInstance(this.current, t, this.options);
        return r != null && (typeof r == "string" && (aw(r) || uw(r)) ? r = parseFloat(r) : !yN(r) && en.test(n) && (r = Jw(t, n)),
        this.setBaseTarget(t, Qe(r) ? r.get() : r)),
        Qe(r) ? r.get() : r
    }
    setBaseTarget(t, n) {
        this.baseTarget[t] = n
    }
    getBaseTarget(t) {
        var s;
        const {initial: n} = this.props;
        let r;
        if (typeof n == "string" || typeof n == "object") {
            const o = Th(this.props, n, (s = this.presenceContext) == null ? void 0 : s.custom);
            o && (r = o[t])
        }
        if (n && r !== void 0)
            return r;
        const i = this.getBaseTargetFromProps(this.props, t);
        return i !== void 0 && !Qe(i) ? i : this.initialValues[t] !== void 0 && r === void 0 ? void 0 : this.baseTarget[t]
    }
    on(t, n) {
        return this.events[t] || (this.events[t] = new dh),
        this.events[t].add(n)
    }
    notify(t, ...n) {
        this.events[t] && this.events[t].notify(...n)
    }
    scheduleRenderMicrotask() {
        Ah.render(this.render)
    }
}
class u1 extends EN {
    constructor() {
        super(...arguments),
        this.KeyframeResolver = YR
    }
    sortInstanceNodePosition(t, n) {
        return t.compareDocumentPosition(n) & 2 ? 1 : -1
    }
    getBaseTargetFromProps(t, n) {
        const r = t.style;
        return r ? r[n] : void 0
    }
    removeValueFromRenderState(t, {vars: n, style: r}) {
        delete n[t],
        delete r[t]
    }
    handleChildMotionValue() {
        this.childSubscription && (this.childSubscription(),
        delete this.childSubscription);
        const {children: t} = this.props;
        Qe(t) && (this.childSubscription = t.on("change", n => {
            this.current && (this.current.textContent = `${n}`)
        }
        ))
    }
}
class jr {
    constructor(t) {
        this.isMounted = !1,
        this.node = t
    }
    update() {}
}
function c1({top: e, left: t, right: n, bottom: r}) {
    return {
        x: {
            min: t,
            max: n
        },
        y: {
            min: e,
            max: r
        }
    }
}
function CN({x: e, y: t}) {
    return {
        top: t.min,
        right: e.max,
        bottom: t.max,
        left: e.min
    }
}
function TN(e, t) {
    if (!t)
        return e;
    const n = t({
        x: e.left,
        y: e.top
    })
      , r = t({
        x: e.right,
        y: e.bottom
    });
    return {
        top: n.y,
        left: n.x,
        bottom: r.y,
        right: r.x
    }
}
function rc(e) {
    return e === void 0 || e === 1
}
function Bd({scale: e, scaleX: t, scaleY: n}) {
    return !rc(e) || !rc(t) || !rc(n)
}
function Fr(e) {
    return Bd(e) || d1(e) || e.z || e.rotate || e.rotateX || e.rotateY || e.skewX || e.skewY
}
function d1(e) {
    return og(e.x) || og(e.y)
}
function og(e) {
    return e && e !== "0%"
}
function Al(e, t, n) {
    const r = e - n
      , i = t * r;
    return n + i
}
function ag(e, t, n, r, i) {
    return i !== void 0 && (e = Al(e, i, r)),
    Al(e, n, r) + t
}
function $d(e, t=0, n=1, r, i) {
    e.min = ag(e.min, t, n, r, i),
    e.max = ag(e.max, t, n, r, i)
}
function f1(e, {x: t, y: n}) {
    $d(e.x, t.translate, t.scale, t.originPoint),
    $d(e.y, n.translate, n.scale, n.originPoint)
}
const lg = .999999999999
  , ug = 1.0000000000001;
function PN(e, t, n, r=!1) {
    const i = n.length;
    if (!i)
        return;
    t.x = t.y = 1;
    let s, o;
    for (let a = 0; a < i; a++) {
        s = n[a],
        o = s.projectionDelta;
        const {visualElement: l} = s.options;
        l && l.props.style && l.props.style.display === "contents" || (r && s.options.layoutScroll && s.scroll && s !== s.root && Ni(e, {
            x: -s.scroll.offset.x,
            y: -s.scroll.offset.y
        }),
        o && (t.x *= o.x.scale,
        t.y *= o.y.scale,
        f1(e, o)),
        r && Fr(s.latestValues) && Ni(e, s.latestValues))
    }
    t.x < ug && t.x > lg && (t.x = 1),
    t.y < ug && t.y > lg && (t.y = 1)
}
function Ri(e, t) {
    e.min = e.min + t,
    e.max = e.max + t
}
function cg(e, t, n, r, i=.5) {
    const s = ye(e.min, e.max, i);
    $d(e, t, n, s, r)
}
function Ni(e, t) {
    cg(e.x, t.x, t.scaleX, t.scale, t.originX),
    cg(e.y, t.y, t.scaleY, t.scale, t.originY)
}
function h1(e, t) {
    return c1(TN(e.getBoundingClientRect(), t))
}
function kN(e, t, n) {
    const r = h1(e, n)
      , {scroll: i} = t;
    return i && (Ri(r.x, i.offset.x),
    Ri(r.y, i.offset.y)),
    r
}
const AN = {
    x: "translateX",
    y: "translateY",
    z: "translateZ",
    transformPerspective: "perspective"
}
  , RN = ps.length;
function NN(e, t, n) {
    let r = ""
      , i = !0;
    for (let s = 0; s < RN; s++) {
        const o = ps[s]
          , a = e[o];
        if (a === void 0)
            continue;
        let l = !0;
        if (typeof a == "number")
            l = a === (o.startsWith("scale") ? 1 : 0);
        else {
            const u = parseFloat(a);
            l = o.startsWith("scale") ? u === 1 : u === 0
        }
        if (!l || n) {
            const u = t1(a, kh[o]);
            if (!l) {
                i = !1;
                const c = AN[o] || o;
                r += `${c}(${u}) `
            }
            n && (t[o] = u)
        }
    }
    return r = r.trim(),
    n ? r = n(t, i ? "" : r) : i && (r = "none"),
    r
}
function Lh(e, t, n) {
    const {style: r, vars: i, transformOrigin: s} = e;
    let o = !1
      , a = !1;
    for (const l in t) {
        const u = t[l];
        if (ms.has(l)) {
            o = !0;
            continue
        } else if (Cw(l)) {
            i[l] = u;
            continue
        } else {
            const c = t1(u, kh[l]);
            l.startsWith("origin") ? (a = !0,
            s[l] = c) : r[l] = c
        }
    }
    if (t.transform || (o || n ? r.transform = NN(t, e.transform, n) : r.transform && (r.transform = "none")),
    a) {
        const {originX: l="50%", originY: u="50%", originZ: c=0} = s;
        r.transformOrigin = `${l} ${u} ${c}`
    }
}
function p1(e, {style: t, vars: n}, r, i) {
    const s = e.style;
    let o;
    for (o in t)
        s[o] = t[o];
    i == null || i.applyProjectionStyles(s, r);
    for (o in n)
        s.setProperty(o, n[o])
}
function dg(e, t) {
    return t.max === t.min ? 0 : e / (t.max - t.min) * 100
}
const Rs = {
    correct: (e, t) => {
        if (!t.target)
            return e;
        if (typeof e == "string")
            if (_.test(e))
                e = parseFloat(e);
            else
                return e;
        const n = dg(e, t.target.x)
          , r = dg(e, t.target.y);
        return `${n}% ${r}%`
    }
}
  , MN = {
    correct: (e, {treeScale: t, projectionDelta: n}) => {
        const r = e
          , i = en.parse(e);
        if (i.length > 5)
            return r;
        const s = en.createTransformer(e)
          , o = typeof i[0] != "number" ? 1 : 0
          , a = n.x.scale * t.x
          , l = n.y.scale * t.y;
        i[0 + o] /= a,
        i[1 + o] /= l;
        const u = ye(a, l, .5);
        return typeof i[2 + o] == "number" && (i[2 + o] /= u),
        typeof i[3 + o] == "number" && (i[3 + o] /= u),
        s(i)
    }
}
  , Ud = {
    borderRadius: {
        ...Rs,
        applyTo: ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"]
    },
    borderTopLeftRadius: Rs,
    borderTopRightRadius: Rs,
    borderBottomLeftRadius: Rs,
    borderBottomRightRadius: Rs,
    boxShadow: MN
};
function m1(e, {layout: t, layoutId: n}) {
    return ms.has(e) || e.startsWith("origin") || (t || n !== void 0) && (!!Ud[e] || e === "opacity")
}
function Dh(e, t, n) {
    var o;
    const r = e.style
      , i = t == null ? void 0 : t.style
      , s = {};
    if (!r)
        return s;
    for (const a in r)
        (Qe(r[a]) || i && Qe(i[a]) || m1(a, e) || ((o = n == null ? void 0 : n.getValue(a)) == null ? void 0 : o.liveStyle) !== void 0) && (s[a] = r[a]);
    return s
}
function jN(e) {
    return window.getComputedStyle(e)
}
class LN extends u1 {
    constructor() {
        super(...arguments),
        this.type = "html",
        this.renderInstance = p1
    }
    readValueFromInstance(t, n) {
        var r;
        if (ms.has(n))
            return (r = this.projection) != null && r.isProjecting ? Rd(n) : XA(t, n);
        {
            const i = jN(t)
              , s = (Cw(n) ? i.getPropertyValue(n) : i[n]) || 0;
            return typeof s == "string" ? s.trim() : s
        }
    }
    measureInstanceViewportBox(t, {transformPagePoint: n}) {
        return h1(t, n)
    }
    build(t, n, r) {
        Lh(t, n, r.transformTemplate)
    }
    scrapeMotionValuesFromProps(t, n, r) {
        return Dh(t, n, r)
    }
}
const DN = {
    offset: "stroke-dashoffset",
    array: "stroke-dasharray"
}
  , ON = {
    offset: "strokeDashoffset",
    array: "strokeDasharray"
};
function IN(e, t, n=1, r=0, i=!0) {
    e.pathLength = 1;
    const s = i ? DN : ON;
    e[s.offset] = `${-r}`,
    e[s.array] = `${t} ${n}`
}
const FN = ["offsetDistance", "offsetPath", "offsetRotate", "offsetAnchor"];
function g1(e, {attrX: t, attrY: n, attrScale: r, pathLength: i, pathSpacing: s=1, pathOffset: o=0, ...a}, l, u, c) {
    if (Lh(e, a, u),
    l) {
        e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
        return
    }
    e.attrs = e.style,
    e.style = {};
    const {attrs: d, style: f} = e;
    d.transform && (f.transform = d.transform,
    delete d.transform),
    (f.transform || d.transformOrigin) && (f.transformOrigin = d.transformOrigin ?? "50% 50%",
    delete d.transformOrigin),
    f.transform && (f.transformBox = (c == null ? void 0 : c.transformBox) ?? "fill-box",
    delete d.transformBox);
    for (const h of FN)
        d[h] !== void 0 && (f[h] = d[h],
        delete d[h]);
    t !== void 0 && (d.x = t),
    n !== void 0 && (d.y = n),
    r !== void 0 && (d.scale = r),
    i !== void 0 && IN(d, i, s, o, !1)
}
const y1 = new Set(["baseFrequency", "diffuseConstant", "kernelMatrix", "kernelUnitLength", "keySplines", "keyTimes", "limitingConeAngle", "markerHeight", "markerWidth", "numOctaves", "targetX", "targetY", "surfaceScale", "specularConstant", "specularExponent", "stdDeviation", "tableValues", "viewBox", "gradientTransform", "pathLength", "startOffset", "textLength", "lengthAdjust"])
  , v1 = e => typeof e == "string" && e.toLowerCase() === "svg";
function VN(e, t, n, r) {
    p1(e, t, void 0, r);
    for (const i in t.attrs)
        e.setAttribute(y1.has(i) ? i : Ph(i), t.attrs[i])
}
function x1(e, t, n) {
    const r = Dh(e, t, n);
    for (const i in e)
        if (Qe(e[i]) || Qe(t[i])) {
            const s = ps.indexOf(i) !== -1 ? "attr" + i.charAt(0).toUpperCase() + i.substring(1) : i;
            r[s] = e[i]
        }
    return r
}
class _N extends u1 {
    constructor() {
        super(...arguments),
        this.type = "svg",
        this.isSVGTag = !1,
        this.measureInstanceViewportBox = Me
    }
    getBaseTargetFromProps(t, n) {
        return t[n]
    }
    readValueFromInstance(t, n) {
        if (ms.has(n)) {
            const r = Zw(n);
            return r && r.default || 0
        }
        return n = y1.has(n) ? n : Ph(n),
        t.getAttribute(n)
    }
    scrapeMotionValuesFromProps(t, n, r) {
        return x1(t, n, r)
    }
    build(t, n, r) {
        g1(t, n, this.isSVGTag, r.transformTemplate, r.style)
    }
    renderInstance(t, n, r, i) {
        VN(t, n, r, i)
    }
    mount(t) {
        this.isSVGTag = v1(t.tagName),
        super.mount(t)
    }
}
const zN = jh.length;
function w1(e) {
    if (!e)
        return;
    if (!e.isControllingVariants) {
        const n = e.parent ? w1(e.parent) || {} : {};
        return e.props.initial !== void 0 && (n.initial = e.props.initial),
        n
    }
    const t = {};
    for (let n = 0; n < zN; n++) {
        const r = jh[n]
          , i = e.props[r];
        (Co(i) || i === !1) && (t[r] = i)
    }
    return t
}
function S1(e, t) {
    if (!Array.isArray(t))
        return !1;
    const n = t.length;
    if (n !== e.length)
        return !1;
    for (let r = 0; r < n; r++)
        if (t[r] !== e[r])
            return !1;
    return !0
}
const BN = [...Mh].reverse()
  , $N = Mh.length;
function UN(e) {
    return t => Promise.all(t.map( ({animation: n, options: r}) => VR(e, n, r)))
}
function WN(e) {
    let t = UN(e)
      , n = fg()
      , r = !0
      , i = !1;
    const s = u => (c, d) => {
        var h;
        const f = _i(e, d, u === "exit" ? (h = e.presenceContext) == null ? void 0 : h.custom : void 0);
        if (f) {
            const {transition: y, transitionEnd: g, ...x} = f;
            c = {
                ...c,
                ...x,
                ...g
            }
        }
        return c
    }
    ;
    function o(u) {
        t = u(e)
    }
    function a(u) {
        const {props: c} = e
          , d = w1(e.parent) || {}
          , f = []
          , h = new Set;
        let y = {}
          , g = 1 / 0;
        for (let p = 0; p < $N; p++) {
            const m = BN[p]
              , v = n[m]
              , b = c[m] !== void 0 ? c[m] : d[m]
              , E = Co(b)
              , C = m === u ? v.isActive : null;
            C === !1 && (g = p);
            let T = b === d[m] && b !== c[m] && E;
            if (T && (r || i) && e.manuallyAnimateOnMount && (T = !1),
            v.protectedKeys = {
                ...y
            },
            !v.isActive && C === null || !b && !v.prevProp || au(b) || typeof b == "boolean")
                continue;
            if (m === "exit" && v.isActive && C !== !0) {
                v.prevResolvedValues && (y = {
                    ...y,
                    ...v.prevResolvedValues
                });
                continue
            }
            const P = HN(v.prevProp, b);
            let R = P || m === u && v.isActive && !T && E || p > g && E
              , M = !1;
            const F = Array.isArray(b) ? b : [b];
            let L = F.reduce(s(m), {});
            C === !1 && (L = {});
            const {prevResolvedValues: W={}} = v
              , D = {
                ...W,
                ...L
            }
              , K = k => {
                R = !0,
                h.has(k) && (M = !0,
                h.delete(k)),
                v.needsAnimating[k] = !0;
                const A = e.getValue(k);
                A && (A.liveStyle = !1)
            }
            ;
            for (const k in D) {
                const A = L[k]
                  , I = W[k];
                if (y.hasOwnProperty(k))
                    continue;
                let $ = !1;
                Od(A) && Od(I) ? $ = !S1(A, I) : $ = A !== I,
                $ ? A != null ? K(k) : h.add(k) : A !== void 0 && h.has(k) ? K(k) : v.protectedKeys[k] = !0
            }
            v.prevProp = b,
            v.prevResolvedValues = L,
            v.isActive && (y = {
                ...y,
                ...L
            }),
            (r || i) && e.blockInitialAnimation && (R = !1);
            const U = T && P;
            R && (!U || M) && f.push(...F.map(k => {
                const A = {
                    type: m
                };
                if (typeof k == "string" && (r || i) && !U && e.manuallyAnimateOnMount && e.parent) {
                    const {parent: I} = e
                      , $ = _i(I, k);
                    if (I.enteringChildren && $) {
                        const {delayChildren: B} = $.transition || {};
                        A.delay = Uw(I.enteringChildren, e, B)
                    }
                }
                return {
                    animation: k,
                    options: A
                }
            }
            ))
        }
        if (h.size) {
            const p = {};
            if (typeof c.initial != "boolean") {
                const m = _i(e, Array.isArray(c.initial) ? c.initial[0] : c.initial);
                m && m.transition && (p.transition = m.transition)
            }
            h.forEach(m => {
                const v = e.getBaseTarget(m)
                  , b = e.getValue(m);
                b && (b.liveStyle = !0),
                p[m] = v ?? null
            }
            ),
            f.push({
                animation: p
            })
        }
        let x = !!f.length;
        return r && (c.initial === !1 || c.initial === c.animate) && !e.manuallyAnimateOnMount && (x = !1),
        r = !1,
        i = !1,
        x ? t(f) : Promise.resolve()
    }
    function l(u, c) {
        var f;
        if (n[u].isActive === c)
            return Promise.resolve();
        (f = e.variantChildren) == null || f.forEach(h => {
            var y;
            return (y = h.animationState) == null ? void 0 : y.setActive(u, c)
        }
        ),
        n[u].isActive = c;
        const d = a(u);
        for (const h in n)
            n[h].protectedKeys = {};
        return d
    }
    return {
        animateChanges: a,
        setActive: l,
        setAnimateFunction: o,
        getState: () => n,
        reset: () => {
            n = fg(),
            i = !0
        }
    }
}
function HN(e, t) {
    return typeof t == "string" ? t !== e : Array.isArray(t) ? !S1(t, e) : !1
}
function Dr(e=!1) {
    return {
        isActive: e,
        protectedKeys: {},
        needsAnimating: {},
        prevResolvedValues: {}
    }
}
function fg() {
    return {
        animate: Dr(!0),
        whileInView: Dr(),
        whileHover: Dr(),
        whileTap: Dr(),
        whileDrag: Dr(),
        whileFocus: Dr(),
        exit: Dr()
    }
}
function hg(e, t) {
    e.min = t.min,
    e.max = t.max
}
function Wt(e, t) {
    hg(e.x, t.x),
    hg(e.y, t.y)
}
function pg(e, t) {
    e.translate = t.translate,
    e.scale = t.scale,
    e.originPoint = t.originPoint,
    e.origin = t.origin
}
const b1 = 1e-4
  , KN = 1 - b1
  , GN = 1 + b1
  , E1 = .01
  , QN = 0 - E1
  , YN = 0 + E1;
function nt(e) {
    return e.max - e.min
}
function XN(e, t, n) {
    return Math.abs(e - t) <= n
}
function mg(e, t, n, r=.5) {
    e.origin = r,
    e.originPoint = ye(t.min, t.max, e.origin),
    e.scale = nt(n) / nt(t),
    e.translate = ye(n.min, n.max, e.origin) - e.originPoint,
    (e.scale >= KN && e.scale <= GN || isNaN(e.scale)) && (e.scale = 1),
    (e.translate >= QN && e.translate <= YN || isNaN(e.translate)) && (e.translate = 0)
}
function Qs(e, t, n, r) {
    mg(e.x, t.x, n.x, r ? r.originX : void 0),
    mg(e.y, t.y, n.y, r ? r.originY : void 0)
}
function gg(e, t, n) {
    e.min = n.min + t.min,
    e.max = e.min + nt(t)
}
function qN(e, t, n) {
    gg(e.x, t.x, n.x),
    gg(e.y, t.y, n.y)
}
function yg(e, t, n) {
    e.min = t.min - n.min,
    e.max = e.min + nt(t)
}
function Rl(e, t, n) {
    yg(e.x, t.x, n.x),
    yg(e.y, t.y, n.y)
}
function vg(e, t, n, r, i) {
    return e -= t,
    e = Al(e, 1 / n, r),
    i !== void 0 && (e = Al(e, 1 / i, r)),
    e
}
function ZN(e, t=0, n=1, r=.5, i, s=e, o=e) {
    if (yn.test(t) && (t = parseFloat(t),
    t = ye(o.min, o.max, t / 100) - o.min),
    typeof t != "number")
        return;
    let a = ye(s.min, s.max, r);
    e === s && (a -= t),
    e.min = vg(e.min, t, n, a, i),
    e.max = vg(e.max, t, n, a, i)
}
function xg(e, t, [n,r,i], s, o) {
    ZN(e, t[n], t[r], t[i], t.scale, s, o)
}
const JN = ["x", "scaleX", "originX"]
  , eM = ["y", "scaleY", "originY"];
function wg(e, t, n, r) {
    xg(e.x, t, JN, n ? n.x : void 0, r ? r.x : void 0),
    xg(e.y, t, eM, n ? n.y : void 0, r ? r.y : void 0)
}
function Sg(e) {
    return e.translate === 0 && e.scale === 1
}
function C1(e) {
    return Sg(e.x) && Sg(e.y)
}
function bg(e, t) {
    return e.min === t.min && e.max === t.max
}
function tM(e, t) {
    return bg(e.x, t.x) && bg(e.y, t.y)
}
function Eg(e, t) {
    return Math.round(e.min) === Math.round(t.min) && Math.round(e.max) === Math.round(t.max)
}
function T1(e, t) {
    return Eg(e.x, t.x) && Eg(e.y, t.y)
}
function Cg(e) {
    return nt(e.x) / nt(e.y)
}
function Tg(e, t) {
    return e.translate === t.translate && e.scale === t.scale && e.originPoint === t.originPoint
}
function cn(e) {
    return [e("x"), e("y")]
}
function nM(e, t, n) {
    let r = "";
    const i = e.x.translate / t.x
      , s = e.y.translate / t.y
      , o = (n == null ? void 0 : n.z) || 0;
    if ((i || s || o) && (r = `translate3d(${i}px, ${s}px, ${o}px) `),
    (t.x !== 1 || t.y !== 1) && (r += `scale(${1 / t.x}, ${1 / t.y}) `),
    n) {
        const {transformPerspective: u, rotate: c, rotateX: d, rotateY: f, skewX: h, skewY: y} = n;
        u && (r = `perspective(${u}px) ${r}`),
        c && (r += `rotate(${c}deg) `),
        d && (r += `rotateX(${d}deg) `),
        f && (r += `rotateY(${f}deg) `),
        h && (r += `skewX(${h}deg) `),
        y && (r += `skewY(${y}deg) `)
    }
    const a = e.x.scale * t.x
      , l = e.y.scale * t.y;
    return (a !== 1 || l !== 1) && (r += `scale(${a}, ${l})`),
    r || "none"
}
const P1 = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"]
  , rM = P1.length
  , Pg = e => typeof e == "string" ? parseFloat(e) : e
  , kg = e => typeof e == "number" || _.test(e);
function iM(e, t, n, r, i, s) {
    i ? (e.opacity = ye(0, n.opacity ?? 1, sM(r)),
    e.opacityExit = ye(t.opacity ?? 1, 0, oM(r))) : s && (e.opacity = ye(t.opacity ?? 1, n.opacity ?? 1, r));
    for (let o = 0; o < rM; o++) {
        const a = `border${P1[o]}Radius`;
        let l = Ag(t, a)
          , u = Ag(n, a);
        if (l === void 0 && u === void 0)
            continue;
        l || (l = 0),
        u || (u = 0),
        l === 0 || u === 0 || kg(l) === kg(u) ? (e[a] = Math.max(ye(Pg(l), Pg(u), r), 0),
        (yn.test(u) || yn.test(l)) && (e[a] += "%")) : e[a] = u
    }
    (t.rotate || n.rotate) && (e.rotate = ye(t.rotate || 0, n.rotate || 0, r))
}
function Ag(e, t) {
    return e[t] !== void 0 ? e[t] : e.borderRadius
}
const sM = k1(0, .5, vw)
  , oM = k1(.5, .95, Mt);
function k1(e, t, n) {
    return r => r < e ? 0 : r > t ? 1 : n(So(e, t, r))
}
function aM(e, t, n) {
    const r = Qe(e) ? e : is(e);
    return r.start(Ch("", r, t, n)),
    r.animation
}
function To(e, t, n, r={
    passive: !0
}) {
    return e.addEventListener(t, n, r),
    () => e.removeEventListener(t, n)
}
const lM = (e, t) => e.depth - t.depth;
class uM {
    constructor() {
        this.children = [],
        this.isDirty = !1
    }
    add(t) {
        ch(this.children, t),
        this.isDirty = !0
    }
    remove(t) {
        El(this.children, t),
        this.isDirty = !0
    }
    forEach(t) {
        this.isDirty && this.children.sort(lM),
        this.isDirty = !1,
        this.children.forEach(t)
    }
}
function cM(e, t) {
    const n = tt.now()
      , r = ({timestamp: i}) => {
        const s = i - n;
        s >= t && (Pr(r),
        e(s - t))
    }
    ;
    return ue.setup(r, !0),
    () => Pr(r)
}
function Ua(e) {
    return Qe(e) ? e.get() : e
}
class dM {
    constructor() {
        this.members = []
    }
    add(t) {
        ch(this.members, t);
        for (let n = this.members.length - 1; n >= 0; n--) {
            const r = this.members[n];
            if (r === t || r === this.lead || r === this.prevLead)
                continue;
            const i = r.instance;
            (!i || i.isConnected === !1) && !r.snapshot && (El(this.members, r),
            r.unmount())
        }
        t.scheduleRender()
    }
    remove(t) {
        if (El(this.members, t),
        t === this.prevLead && (this.prevLead = void 0),
        t === this.lead) {
            const n = this.members[this.members.length - 1];
            n && this.promote(n)
        }
    }
    relegate(t) {
        var n;
        for (let r = this.members.indexOf(t) - 1; r >= 0; r--) {
            const i = this.members[r];
            if (i.isPresent !== !1 && ((n = i.instance) == null ? void 0 : n.isConnected) !== !1)
                return this.promote(i),
                !0
        }
        return !1
    }
    promote(t, n) {
        var i;
        const r = this.lead;
        if (t !== r && (this.prevLead = r,
        this.lead = t,
        t.show(),
        r)) {
            r.updateSnapshot(),
            t.scheduleRender();
            const {layoutDependency: s} = r.options
              , {layoutDependency: o} = t.options;
            (s === void 0 || s !== o) && (t.resumeFrom = r,
            n && (r.preserveOpacity = !0),
            r.snapshot && (t.snapshot = r.snapshot,
            t.snapshot.latestValues = r.animationValues || r.latestValues),
            (i = t.root) != null && i.isUpdating && (t.isLayoutDirty = !0)),
            t.options.crossfade === !1 && r.hide()
        }
    }
    exitAnimationComplete() {
        this.members.forEach(t => {
            var n, r, i, s, o;
            (r = (n = t.options).onExitComplete) == null || r.call(n),
            (o = (i = t.resumingFrom) == null ? void 0 : (s = i.options).onExitComplete) == null || o.call(s)
        }
        )
    }
    scheduleRender() {
        this.members.forEach(t => t.instance && t.scheduleRender(!1))
    }
    removeLeadSnapshot() {
        var t;
        (t = this.lead) != null && t.snapshot && (this.lead.snapshot = void 0)
    }
}
const Wa = {
    hasAnimatedSinceResize: !0,
    hasEverUpdated: !1
}
  , ic = ["", "X", "Y", "Z"]
  , fM = 1e3;
let hM = 0;
function sc(e, t, n, r) {
    const {latestValues: i} = t;
    i[e] && (n[e] = i[e],
    t.setStaticValue(e, 0),
    r && (r[e] = 0))
}
function A1(e) {
    if (e.hasCheckedOptimisedAppear = !0,
    e.root === e)
        return;
    const {visualElement: t} = e.options;
    if (!t)
        return;
    const n = Qw(t);
    if (window.MotionHasOptimisedAnimation(n, "transform")) {
        const {layout: i, layoutId: s} = e.options;
        window.MotionCancelOptimisedAnimation(n, "transform", ue, !(i || s))
    }
    const {parent: r} = e;
    r && !r.hasCheckedOptimisedAppear && A1(r)
}
function R1({attachResizeListener: e, defaultParent: t, measureScroll: n, checkIsScrollRoot: r, resetTransform: i}) {
    return class {
        constructor(o={}, a=t == null ? void 0 : t()) {
            this.id = hM++,
            this.animationId = 0,
            this.animationCommitId = 0,
            this.children = new Set,
            this.options = {},
            this.isTreeAnimating = !1,
            this.isAnimationBlocked = !1,
            this.isLayoutDirty = !1,
            this.isProjectionDirty = !1,
            this.isSharedProjectionDirty = !1,
            this.isTransformDirty = !1,
            this.updateManuallyBlocked = !1,
            this.updateBlockedByResize = !1,
            this.isUpdating = !1,
            this.isSVG = !1,
            this.needsReset = !1,
            this.shouldResetTransform = !1,
            this.hasCheckedOptimisedAppear = !1,
            this.treeScale = {
                x: 1,
                y: 1
            },
            this.eventHandlers = new Map,
            this.hasTreeAnimated = !1,
            this.layoutVersion = 0,
            this.updateScheduled = !1,
            this.scheduleUpdate = () => this.update(),
            this.projectionUpdateScheduled = !1,
            this.checkUpdateFailed = () => {
                this.isUpdating && (this.isUpdating = !1,
                this.clearAllSnapshots())
            }
            ,
            this.updateProjection = () => {
                this.projectionUpdateScheduled = !1,
                this.nodes.forEach(gM),
                this.nodes.forEach(wM),
                this.nodes.forEach(SM),
                this.nodes.forEach(yM)
            }
            ,
            this.resolvedRelativeTargetAt = 0,
            this.linkedParentVersion = 0,
            this.hasProjected = !1,
            this.isVisible = !0,
            this.animationProgress = 0,
            this.sharedNodes = new Map,
            this.latestValues = o,
            this.root = a ? a.root || a : this,
            this.path = a ? [...a.path, a] : [],
            this.parent = a,
            this.depth = a ? a.depth + 1 : 0;
            for (let l = 0; l < this.path.length; l++)
                this.path[l].shouldResetTransform = !0;
            this.root === this && (this.nodes = new uM)
        }
        addEventListener(o, a) {
            return this.eventHandlers.has(o) || this.eventHandlers.set(o, new dh),
            this.eventHandlers.get(o).add(a)
        }
        notifyListeners(o, ...a) {
            const l = this.eventHandlers.get(o);
            l && l.notify(...a)
        }
        hasListeners(o) {
            return this.eventHandlers.has(o)
        }
        mount(o) {
            if (this.instance)
                return;
            this.isSVG = Nh(o) && !mN(o),
            this.instance = o;
            const {layoutId: a, layout: l, visualElement: u} = this.options;
            if (u && !u.current && u.mount(o),
            this.root.nodes.add(this),
            this.parent && this.parent.children.add(this),
            this.root.hasTreeAnimated && (l || a) && (this.isLayoutDirty = !0),
            e) {
                let c, d = 0;
                const f = () => this.root.updateBlockedByResize = !1;
                ue.read( () => {
                    d = window.innerWidth
                }
                ),
                e(o, () => {
                    const h = window.innerWidth;
                    h !== d && (d = h,
                    this.root.updateBlockedByResize = !0,
                    c && c(),
                    c = cM(f, 250),
                    Wa.hasAnimatedSinceResize && (Wa.hasAnimatedSinceResize = !1,
                    this.nodes.forEach(Mg)))
                }
                )
            }
            a && this.root.registerSharedNode(a, this),
            this.options.animate !== !1 && u && (a || l) && this.addEventListener("didUpdate", ({delta: c, hasLayoutChanged: d, hasRelativeLayoutChanged: f, layout: h}) => {
                if (this.isTreeAnimationBlocked()) {
                    this.target = void 0,
                    this.relativeTarget = void 0;
                    return
                }
                const y = this.options.transition || u.getDefaultTransition() || PM
                  , {onLayoutAnimationStart: g, onLayoutAnimationComplete: x} = u.getProps()
                  , p = !this.targetLayout || !T1(this.targetLayout, h)
                  , m = !d && f;
                if (this.options.layoutRoot || this.resumeFrom || m || d && (p || !this.currentAnimation)) {
                    this.resumeFrom && (this.resumingFrom = this.resumeFrom,
                    this.resumingFrom.resumingFrom = void 0);
                    const v = {
                        ...Eh(y, "layout"),
                        onPlay: g,
                        onComplete: x
                    };
                    (u.shouldReduceMotion || this.options.layoutRoot) && (v.delay = 0,
                    v.type = !1),
                    this.startAnimation(v),
                    this.setAnimationOrigin(c, m)
                } else
                    d || Mg(this),
                    this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
                this.targetLayout = h
            }
            )
        }
        unmount() {
            this.options.layoutId && this.willUpdate(),
            this.root.nodes.remove(this);
            const o = this.getStack();
            o && o.remove(this),
            this.parent && this.parent.children.delete(this),
            this.instance = void 0,
            this.eventHandlers.clear(),
            Pr(this.updateProjection)
        }
        blockUpdate() {
            this.updateManuallyBlocked = !0
        }
        unblockUpdate() {
            this.updateManuallyBlocked = !1
        }
        isUpdateBlocked() {
            return this.updateManuallyBlocked || this.updateBlockedByResize
        }
        isTreeAnimationBlocked() {
            return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1
        }
        startUpdate() {
            this.isUpdateBlocked() || (this.isUpdating = !0,
            this.nodes && this.nodes.forEach(bM),
            this.animationId++)
        }
        getTransformTemplate() {
            const {visualElement: o} = this.options;
            return o && o.getProps().transformTemplate
        }
        willUpdate(o=!0) {
            if (this.root.hasTreeAnimated = !0,
            this.root.isUpdateBlocked()) {
                this.options.onExitComplete && this.options.onExitComplete();
                return
            }
            if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && A1(this),
            !this.root.isUpdating && this.root.startUpdate(),
            this.isLayoutDirty)
                return;
            this.isLayoutDirty = !0;
            for (let c = 0; c < this.path.length; c++) {
                const d = this.path[c];
                d.shouldResetTransform = !0,
                d.updateScroll("snapshot"),
                d.options.layoutRoot && d.willUpdate(!1)
            }
            const {layoutId: a, layout: l} = this.options;
            if (a === void 0 && !l)
                return;
            const u = this.getTransformTemplate();
            this.prevTransformTemplateValue = u ? u(this.latestValues, "") : void 0,
            this.updateSnapshot(),
            o && this.notifyListeners("willUpdate")
        }
        update() {
            if (this.updateScheduled = !1,
            this.isUpdateBlocked()) {
                this.unblockUpdate(),
                this.clearAllSnapshots(),
                this.nodes.forEach(Rg);
                return
            }
            if (this.animationId <= this.animationCommitId) {
                this.nodes.forEach(Ng);
                return
            }
            this.animationCommitId = this.animationId,
            this.isUpdating ? (this.isUpdating = !1,
            this.nodes.forEach(xM),
            this.nodes.forEach(pM),
            this.nodes.forEach(mM)) : this.nodes.forEach(Ng),
            this.clearAllSnapshots();
            const a = tt.now();
            ze.delta = xn(0, 1e3 / 60, a - ze.timestamp),
            ze.timestamp = a,
            ze.isProcessing = !0,
            Xu.update.process(ze),
            Xu.preRender.process(ze),
            Xu.render.process(ze),
            ze.isProcessing = !1
        }
        didUpdate() {
            this.updateScheduled || (this.updateScheduled = !0,
            Ah.read(this.scheduleUpdate))
        }
        clearAllSnapshots() {
            this.nodes.forEach(vM),
            this.sharedNodes.forEach(EM)
        }
        scheduleUpdateProjection() {
            this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0,
            ue.preRender(this.updateProjection, !1, !0))
        }
        scheduleCheckAfterUnmount() {
            ue.postRender( () => {
                this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed()
            }
            )
        }
        updateSnapshot() {
            this.snapshot || !this.instance || (this.snapshot = this.measure(),
            this.snapshot && !nt(this.snapshot.measuredBox.x) && !nt(this.snapshot.measuredBox.y) && (this.snapshot = void 0))
        }
        updateLayout() {
            if (!this.instance || (this.updateScroll(),
            !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
                return;
            if (this.resumeFrom && !this.resumeFrom.instance)
                for (let l = 0; l < this.path.length; l++)
                    this.path[l].updateScroll();
            const o = this.layout;
            this.layout = this.measure(!1),
            this.layoutVersion++,
            this.layoutCorrected = Me(),
            this.isLayoutDirty = !1,
            this.projectionDelta = void 0,
            this.notifyListeners("measure", this.layout.layoutBox);
            const {visualElement: a} = this.options;
            a && a.notify("LayoutMeasure", this.layout.layoutBox, o ? o.layoutBox : void 0)
        }
        updateScroll(o="measure") {
            let a = !!(this.options.layoutScroll && this.instance);
            if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === o && (a = !1),
            a && this.instance) {
                const l = r(this.instance);
                this.scroll = {
                    animationId: this.root.animationId,
                    phase: o,
                    isRoot: l,
                    offset: n(this.instance),
                    wasRoot: this.scroll ? this.scroll.isRoot : l
                }
            }
        }
        resetTransform() {
            if (!i)
                return;
            const o = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout
              , a = this.projectionDelta && !C1(this.projectionDelta)
              , l = this.getTransformTemplate()
              , u = l ? l(this.latestValues, "") : void 0
              , c = u !== this.prevTransformTemplateValue;
            o && this.instance && (a || Fr(this.latestValues) || c) && (i(this.instance, u),
            this.shouldResetTransform = !1,
            this.scheduleRender())
        }
        measure(o=!0) {
            const a = this.measurePageBox();
            let l = this.removeElementScroll(a);
            return o && (l = this.removeTransform(l)),
            kM(l),
            {
                animationId: this.root.animationId,
                measuredBox: a,
                layoutBox: l,
                latestValues: {},
                source: this.id
            }
        }
        measurePageBox() {
            var u;
            const {visualElement: o} = this.options;
            if (!o)
                return Me();
            const a = o.measureViewportBox();
            if (!(((u = this.scroll) == null ? void 0 : u.wasRoot) || this.path.some(AM))) {
                const {scroll: c} = this.root;
                c && (Ri(a.x, c.offset.x),
                Ri(a.y, c.offset.y))
            }
            return a
        }
        removeElementScroll(o) {
            var l;
            const a = Me();
            if (Wt(a, o),
            (l = this.scroll) != null && l.wasRoot)
                return a;
            for (let u = 0; u < this.path.length; u++) {
                const c = this.path[u]
                  , {scroll: d, options: f} = c;
                c !== this.root && d && f.layoutScroll && (d.wasRoot && Wt(a, o),
                Ri(a.x, d.offset.x),
                Ri(a.y, d.offset.y))
            }
            return a
        }
        applyTransform(o, a=!1) {
            const l = Me();
            Wt(l, o);
            for (let u = 0; u < this.path.length; u++) {
                const c = this.path[u];
                !a && c.options.layoutScroll && c.scroll && c !== c.root && Ni(l, {
                    x: -c.scroll.offset.x,
                    y: -c.scroll.offset.y
                }),
                Fr(c.latestValues) && Ni(l, c.latestValues)
            }
            return Fr(this.latestValues) && Ni(l, this.latestValues),
            l
        }
        removeTransform(o) {
            const a = Me();
            Wt(a, o);
            for (let l = 0; l < this.path.length; l++) {
                const u = this.path[l];
                if (!u.instance || !Fr(u.latestValues))
                    continue;
                Bd(u.latestValues) && u.updateSnapshot();
                const c = Me()
                  , d = u.measurePageBox();
                Wt(c, d),
                wg(a, u.latestValues, u.snapshot ? u.snapshot.layoutBox : void 0, c)
            }
            return Fr(this.latestValues) && wg(a, this.latestValues),
            a
        }
        setTargetDelta(o) {
            this.targetDelta = o,
            this.root.scheduleUpdateProjection(),
            this.isProjectionDirty = !0
        }
        setOptions(o) {
            this.options = {
                ...this.options,
                ...o,
                crossfade: o.crossfade !== void 0 ? o.crossfade : !0
            }
        }
        clearMeasurements() {
            this.scroll = void 0,
            this.layout = void 0,
            this.snapshot = void 0,
            this.prevTransformTemplateValue = void 0,
            this.targetDelta = void 0,
            this.target = void 0,
            this.isLayoutDirty = !1
        }
        forceRelativeParentToResolveTarget() {
            this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== ze.timestamp && this.relativeParent.resolveTargetDelta(!0)
        }
        resolveTargetDelta(o=!1) {
            var h;
            const a = this.getLead();
            this.isProjectionDirty || (this.isProjectionDirty = a.isProjectionDirty),
            this.isTransformDirty || (this.isTransformDirty = a.isTransformDirty),
            this.isSharedProjectionDirty || (this.isSharedProjectionDirty = a.isSharedProjectionDirty);
            const l = !!this.resumingFrom || this !== a;
            if (!(o || l && this.isSharedProjectionDirty || this.isProjectionDirty || (h = this.parent) != null && h.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
                return;
            const {layout: c, layoutId: d} = this.options;
            if (!this.layout || !(c || d))
                return;
            this.resolvedRelativeTargetAt = ze.timestamp;
            const f = this.getClosestProjectingParent();
            f && this.linkedParentVersion !== f.layoutVersion && !f.options.layoutRoot && this.removeRelativeTarget(),
            !this.targetDelta && !this.relativeTarget && (f && f.layout ? this.createRelativeTarget(f, this.layout.layoutBox, f.layout.layoutBox) : this.removeRelativeTarget()),
            !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = Me(),
            this.targetWithTransforms = Me()),
            this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(),
            qN(this.target, this.relativeTarget, this.relativeParent.target)) : this.targetDelta ? (this.resumingFrom ? this.target = this.applyTransform(this.layout.layoutBox) : Wt(this.target, this.layout.layoutBox),
            f1(this.target, this.targetDelta)) : Wt(this.target, this.layout.layoutBox),
            this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1,
            f && !!f.resumingFrom == !!this.resumingFrom && !f.options.layoutScroll && f.target && this.animationProgress !== 1 ? this.createRelativeTarget(f, this.target, f.target) : this.relativeParent = this.relativeTarget = void 0))
        }
        getClosestProjectingParent() {
            if (!(!this.parent || Bd(this.parent.latestValues) || d1(this.parent.latestValues)))
                return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent()
        }
        isProjecting() {
            return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout)
        }
        createRelativeTarget(o, a, l) {
            this.relativeParent = o,
            this.linkedParentVersion = o.layoutVersion,
            this.forceRelativeParentToResolveTarget(),
            this.relativeTarget = Me(),
            this.relativeTargetOrigin = Me(),
            Rl(this.relativeTargetOrigin, a, l),
            Wt(this.relativeTarget, this.relativeTargetOrigin)
        }
        removeRelativeTarget() {
            this.relativeParent = this.relativeTarget = void 0
        }
        calcProjection() {
            var y;
            const o = this.getLead()
              , a = !!this.resumingFrom || this !== o;
            let l = !0;
            if ((this.isProjectionDirty || (y = this.parent) != null && y.isProjectionDirty) && (l = !1),
            a && (this.isSharedProjectionDirty || this.isTransformDirty) && (l = !1),
            this.resolvedRelativeTargetAt === ze.timestamp && (l = !1),
            l)
                return;
            const {layout: u, layoutId: c} = this.options;
            if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation),
            this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0),
            !this.layout || !(u || c))
                return;
            Wt(this.layoutCorrected, this.layout.layoutBox);
            const d = this.treeScale.x
              , f = this.treeScale.y;
            PN(this.layoutCorrected, this.treeScale, this.path, a),
            o.layout && !o.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (o.target = o.layout.layoutBox,
            o.targetWithTransforms = Me());
            const {target: h} = o;
            if (!h) {
                this.prevProjectionDelta && (this.createProjectionDeltas(),
                this.scheduleRender());
                return
            }
            !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (pg(this.prevProjectionDelta.x, this.projectionDelta.x),
            pg(this.prevProjectionDelta.y, this.projectionDelta.y)),
            Qs(this.projectionDelta, this.layoutCorrected, h, this.latestValues),
            (this.treeScale.x !== d || this.treeScale.y !== f || !Tg(this.projectionDelta.x, this.prevProjectionDelta.x) || !Tg(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0,
            this.scheduleRender(),
            this.notifyListeners("projectionUpdate", h))
        }
        hide() {
            this.isVisible = !1
        }
        show() {
            this.isVisible = !0
        }
        scheduleRender(o=!0) {
            var a;
            if ((a = this.options.visualElement) == null || a.scheduleRender(),
            o) {
                const l = this.getStack();
                l && l.scheduleRender()
            }
            this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0)
        }
        createProjectionDeltas() {
            this.prevProjectionDelta = Ai(),
            this.projectionDelta = Ai(),
            this.projectionDeltaWithTransform = Ai()
        }
        setAnimationOrigin(o, a=!1) {
            const l = this.snapshot
              , u = l ? l.latestValues : {}
              , c = {
                ...this.latestValues
            }
              , d = Ai();
            (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0),
            this.attemptToResolveRelativeTarget = !a;
            const f = Me()
              , h = l ? l.source : void 0
              , y = this.layout ? this.layout.source : void 0
              , g = h !== y
              , x = this.getStack()
              , p = !x || x.members.length <= 1
              , m = !!(g && !p && this.options.crossfade === !0 && !this.path.some(TM));
            this.animationProgress = 0;
            let v;
            this.mixTargetDelta = b => {
                const E = b / 1e3;
                jg(d.x, o.x, E),
                jg(d.y, o.y, E),
                this.setTargetDelta(d),
                this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (Rl(f, this.layout.layoutBox, this.relativeParent.layout.layoutBox),
                CM(this.relativeTarget, this.relativeTargetOrigin, f, E),
                v && tM(this.relativeTarget, v) && (this.isProjectionDirty = !1),
                v || (v = Me()),
                Wt(v, this.relativeTarget)),
                g && (this.animationValues = c,
                iM(c, u, this.latestValues, E, m, p)),
                this.root.scheduleUpdateProjection(),
                this.scheduleRender(),
                this.animationProgress = E
            }
            ,
            this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0)
        }
        startAnimation(o) {
            var a, l, u;
            this.notifyListeners("animationStart"),
            (a = this.currentAnimation) == null || a.stop(),
            (u = (l = this.resumingFrom) == null ? void 0 : l.currentAnimation) == null || u.stop(),
            this.pendingAnimation && (Pr(this.pendingAnimation),
            this.pendingAnimation = void 0),
            this.pendingAnimation = ue.update( () => {
                Wa.hasAnimatedSinceResize = !0,
                this.motionValue || (this.motionValue = is(0)),
                this.motionValue.jump(0, !1),
                this.currentAnimation = aM(this.motionValue, [0, 1e3], {
                    ...o,
                    velocity: 0,
                    isSync: !0,
                    onUpdate: c => {
                        this.mixTargetDelta(c),
                        o.onUpdate && o.onUpdate(c)
                    }
                    ,
                    onStop: () => {}
                    ,
                    onComplete: () => {
                        o.onComplete && o.onComplete(),
                        this.completeAnimation()
                    }
                }),
                this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation),
                this.pendingAnimation = void 0
            }
            )
        }
        completeAnimation() {
            this.resumingFrom && (this.resumingFrom.currentAnimation = void 0,
            this.resumingFrom.preserveOpacity = void 0);
            const o = this.getStack();
            o && o.exitAnimationComplete(),
            this.resumingFrom = this.currentAnimation = this.animationValues = void 0,
            this.notifyListeners("animationComplete")
        }
        finishAnimation() {
            this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(fM),
            this.currentAnimation.stop()),
            this.completeAnimation()
        }
        applyTransformsToTarget() {
            const o = this.getLead();
            let {targetWithTransforms: a, target: l, layout: u, latestValues: c} = o;
            if (!(!a || !l || !u)) {
                if (this !== o && this.layout && u && N1(this.options.animationType, this.layout.layoutBox, u.layoutBox)) {
                    l = this.target || Me();
                    const d = nt(this.layout.layoutBox.x);
                    l.x.min = o.target.x.min,
                    l.x.max = l.x.min + d;
                    const f = nt(this.layout.layoutBox.y);
                    l.y.min = o.target.y.min,
                    l.y.max = l.y.min + f
                }
                Wt(a, l),
                Ni(a, c),
                Qs(this.projectionDeltaWithTransform, this.layoutCorrected, a, c)
            }
        }
        registerSharedNode(o, a) {
            this.sharedNodes.has(o) || this.sharedNodes.set(o, new dM),
            this.sharedNodes.get(o).add(a);
            const u = a.options.initialPromotionConfig;
            a.promote({
                transition: u ? u.transition : void 0,
                preserveFollowOpacity: u && u.shouldPreserveFollowOpacity ? u.shouldPreserveFollowOpacity(a) : void 0
            })
        }
        isLead() {
            const o = this.getStack();
            return o ? o.lead === this : !0
        }
        getLead() {
            var a;
            const {layoutId: o} = this.options;
            return o ? ((a = this.getStack()) == null ? void 0 : a.lead) || this : this
        }
        getPrevLead() {
            var a;
            const {layoutId: o} = this.options;
            return o ? (a = this.getStack()) == null ? void 0 : a.prevLead : void 0
        }
        getStack() {
            const {layoutId: o} = this.options;
            if (o)
                return this.root.sharedNodes.get(o)
        }
        promote({needsReset: o, transition: a, preserveFollowOpacity: l}={}) {
            const u = this.getStack();
            u && u.promote(this, l),
            o && (this.projectionDelta = void 0,
            this.needsReset = !0),
            a && this.setOptions({
                transition: a
            })
        }
        relegate() {
            const o = this.getStack();
            return o ? o.relegate(this) : !1
        }
        resetSkewAndRotation() {
            const {visualElement: o} = this.options;
            if (!o)
                return;
            let a = !1;
            const {latestValues: l} = o;
            if ((l.z || l.rotate || l.rotateX || l.rotateY || l.rotateZ || l.skewX || l.skewY) && (a = !0),
            !a)
                return;
            const u = {};
            l.z && sc("z", o, u, this.animationValues);
            for (let c = 0; c < ic.length; c++)
                sc(`rotate${ic[c]}`, o, u, this.animationValues),
                sc(`skew${ic[c]}`, o, u, this.animationValues);
            o.render();
            for (const c in u)
                o.setStaticValue(c, u[c]),
                this.animationValues && (this.animationValues[c] = u[c]);
            o.scheduleRender()
        }
        applyProjectionStyles(o, a) {
            if (!this.instance || this.isSVG)
                return;
            if (!this.isVisible) {
                o.visibility = "hidden";
                return
            }
            const l = this.getTransformTemplate();
            if (this.needsReset) {
                this.needsReset = !1,
                o.visibility = "",
                o.opacity = "",
                o.pointerEvents = Ua(a == null ? void 0 : a.pointerEvents) || "",
                o.transform = l ? l(this.latestValues, "") : "none";
                return
            }
            const u = this.getLead();
            if (!this.projectionDelta || !this.layout || !u.target) {
                this.options.layoutId && (o.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1,
                o.pointerEvents = Ua(a == null ? void 0 : a.pointerEvents) || ""),
                this.hasProjected && !Fr(this.latestValues) && (o.transform = l ? l({}, "") : "none",
                this.hasProjected = !1);
                return
            }
            o.visibility = "";
            const c = u.animationValues || u.latestValues;
            this.applyTransformsToTarget();
            let d = nM(this.projectionDeltaWithTransform, this.treeScale, c);
            l && (d = l(c, d)),
            o.transform = d;
            const {x: f, y: h} = this.projectionDelta;
            o.transformOrigin = `${f.origin * 100}% ${h.origin * 100}% 0`,
            u.animationValues ? o.opacity = u === this ? c.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : c.opacityExit : o.opacity = u === this ? c.opacity !== void 0 ? c.opacity : "" : c.opacityExit !== void 0 ? c.opacityExit : 0;
            for (const y in Ud) {
                if (c[y] === void 0)
                    continue;
                const {correct: g, applyTo: x, isCSSVariable: p} = Ud[y]
                  , m = d === "none" ? c[y] : g(c[y], u);
                if (x) {
                    const v = x.length;
                    for (let b = 0; b < v; b++)
                        o[x[b]] = m
                } else
                    p ? this.options.visualElement.renderState.vars[y] = m : o[y] = m
            }
            this.options.layoutId && (o.pointerEvents = u === this ? Ua(a == null ? void 0 : a.pointerEvents) || "" : "none")
        }
        clearSnapshot() {
            this.resumeFrom = this.snapshot = void 0
        }
        resetTree() {
            this.root.nodes.forEach(o => {
                var a;
                return (a = o.currentAnimation) == null ? void 0 : a.stop()
            }
            ),
            this.root.nodes.forEach(Rg),
            this.root.sharedNodes.clear()
        }
    }
}
function pM(e) {
    e.updateLayout()
}
function mM(e) {
    var n;
    const t = ((n = e.resumeFrom) == null ? void 0 : n.snapshot) || e.snapshot;
    if (e.isLead() && e.layout && t && e.hasListeners("didUpdate")) {
        const {layoutBox: r, measuredBox: i} = e.layout
          , {animationType: s} = e.options
          , o = t.source !== e.layout.source;
        s === "size" ? cn(d => {
            const f = o ? t.measuredBox[d] : t.layoutBox[d]
              , h = nt(f);
            f.min = r[d].min,
            f.max = f.min + h
        }
        ) : N1(s, t.layoutBox, r) && cn(d => {
            const f = o ? t.measuredBox[d] : t.layoutBox[d]
              , h = nt(r[d]);
            f.max = f.min + h,
            e.relativeTarget && !e.currentAnimation && (e.isProjectionDirty = !0,
            e.relativeTarget[d].max = e.relativeTarget[d].min + h)
        }
        );
        const a = Ai();
        Qs(a, r, t.layoutBox);
        const l = Ai();
        o ? Qs(l, e.applyTransform(i, !0), t.measuredBox) : Qs(l, r, t.layoutBox);
        const u = !C1(a);
        let c = !1;
        if (!e.resumeFrom) {
            const d = e.getClosestProjectingParent();
            if (d && !d.resumeFrom) {
                const {snapshot: f, layout: h} = d;
                if (f && h) {
                    const y = Me();
                    Rl(y, t.layoutBox, f.layoutBox);
                    const g = Me();
                    Rl(g, r, h.layoutBox),
                    T1(y, g) || (c = !0),
                    d.options.layoutRoot && (e.relativeTarget = g,
                    e.relativeTargetOrigin = y,
                    e.relativeParent = d)
                }
            }
        }
        e.notifyListeners("didUpdate", {
            layout: r,
            snapshot: t,
            delta: l,
            layoutDelta: a,
            hasLayoutChanged: u,
            hasRelativeLayoutChanged: c
        })
    } else if (e.isLead()) {
        const {onExitComplete: r} = e.options;
        r && r()
    }
    e.options.transition = void 0
}
function gM(e) {
    e.parent && (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty),
    e.isSharedProjectionDirty || (e.isSharedProjectionDirty = !!(e.isProjectionDirty || e.parent.isProjectionDirty || e.parent.isSharedProjectionDirty)),
    e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty))
}
function yM(e) {
    e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1
}
function vM(e) {
    e.clearSnapshot()
}
function Rg(e) {
    e.clearMeasurements()
}
function Ng(e) {
    e.isLayoutDirty = !1
}
function xM(e) {
    const {visualElement: t} = e.options;
    t && t.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"),
    e.resetTransform()
}
function Mg(e) {
    e.finishAnimation(),
    e.targetDelta = e.relativeTarget = e.target = void 0,
    e.isProjectionDirty = !0
}
function wM(e) {
    e.resolveTargetDelta()
}
function SM(e) {
    e.calcProjection()
}
function bM(e) {
    e.resetSkewAndRotation()
}
function EM(e) {
    e.removeLeadSnapshot()
}
function jg(e, t, n) {
    e.translate = ye(t.translate, 0, n),
    e.scale = ye(t.scale, 1, n),
    e.origin = t.origin,
    e.originPoint = t.originPoint
}
function Lg(e, t, n, r) {
    e.min = ye(t.min, n.min, r),
    e.max = ye(t.max, n.max, r)
}
function CM(e, t, n, r) {
    Lg(e.x, t.x, n.x, r),
    Lg(e.y, t.y, n.y, r)
}
function TM(e) {
    return e.animationValues && e.animationValues.opacityExit !== void 0
}
const PM = {
    duration: .45,
    ease: [.4, 0, .1, 1]
}
  , Dg = e => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(e)
  , Og = Dg("applewebkit/") && !Dg("chrome/") ? Math.round : Mt;
function Ig(e) {
    e.min = Og(e.min),
    e.max = Og(e.max)
}
function kM(e) {
    Ig(e.x),
    Ig(e.y)
}
function N1(e, t, n) {
    return e === "position" || e === "preserve-aspect" && !XN(Cg(t), Cg(n), .2)
}
function AM(e) {
    var t;
    return e !== e.root && ((t = e.scroll) == null ? void 0 : t.wasRoot)
}
const RM = R1({
    attachResizeListener: (e, t) => To(e, "resize", t),
    measureScroll: () => {
        var e, t;
        return {
            x: document.documentElement.scrollLeft || ((e = document.body) == null ? void 0 : e.scrollLeft) || 0,
            y: document.documentElement.scrollTop || ((t = document.body) == null ? void 0 : t.scrollTop) || 0
        }
    }
    ,
    checkIsScrollRoot: () => !0
})
  , oc = {
    current: void 0
}
  , M1 = R1({
    measureScroll: e => ({
        x: e.scrollLeft,
        y: e.scrollTop
    }),
    defaultParent: () => {
        if (!oc.current) {
            const e = new RM({});
            e.mount(window),
            e.setOptions({
                layoutScroll: !0
            }),
            oc.current = e
        }
        return oc.current
    }
    ,
    resetTransform: (e, t) => {
        e.style.transform = t !== void 0 ? t : "none"
    }
    ,
    checkIsScrollRoot: e => window.getComputedStyle(e).position === "fixed"
})
  , j1 = S.createContext({
    transformPagePoint: e => e,
    isStatic: !1,
    reducedMotion: "never"
});
function NM(e=!0) {
    const t = S.useContext(uh);
    if (t === null)
        return [!0, null];
    const {isPresent: n, onExitComplete: r, register: i} = t
      , s = S.useId();
    S.useEffect( () => {
        if (e)
            return i(s)
    }
    , [e]);
    const o = S.useCallback( () => e && r && r(s), [s, r, e]);
    return !n && r ? [!1, o] : [!0]
}
const L1 = S.createContext({
    strict: !1
})
  , Fg = {
    animation: ["animate", "variants", "whileHover", "whileTap", "exit", "whileInView", "whileFocus", "whileDrag"],
    exit: ["exit"],
    drag: ["drag", "dragControls"],
    focus: ["whileFocus"],
    hover: ["whileHover", "onHoverStart", "onHoverEnd"],
    tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
    pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
    inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
    layout: ["layout", "layoutId"]
};
let Vg = !1;
function MM() {
    if (Vg)
        return;
    const e = {};
    for (const t in Fg)
        e[t] = {
            isEnabled: n => Fg[t].some(r => !!n[r])
        };
    l1(e),
    Vg = !0
}
function D1() {
    return MM(),
    bN()
}
function jM(e) {
    const t = D1();
    for (const n in e)
        t[n] = {
            ...t[n],
            ...e[n]
        };
    l1(t)
}
const LM = new Set(["animate", "exit", "variants", "initial", "style", "values", "variants", "transition", "transformTemplate", "custom", "inherit", "onBeforeLayoutMeasure", "onAnimationStart", "onAnimationComplete", "onUpdate", "onDragStart", "onDrag", "onDragEnd", "onMeasureDragConstraints", "onDirectionLock", "onDragTransitionEnd", "_dragX", "_dragY", "onHoverStart", "onHoverEnd", "onViewportEnter", "onViewportLeave", "globalTapTarget", "propagate", "ignoreStrict", "viewport"]);
function Nl(e) {
    return e.startsWith("while") || e.startsWith("drag") && e !== "draggable" || e.startsWith("layout") || e.startsWith("onTap") || e.startsWith("onPan") || e.startsWith("onLayout") || LM.has(e)
}
let O1 = e => !Nl(e);
function DM(e) {
    typeof e == "function" && (O1 = t => t.startsWith("on") ? !Nl(t) : e(t))
}
try {
    DM(require("@emotion/is-prop-valid").default)
} catch {}
function OM(e, t, n) {
    const r = {};
    for (const i in e)
        i === "values" && typeof e.values == "object" || (O1(i) || n === !0 && Nl(i) || !t && !Nl(i) || e.draggable && i.startsWith("onDrag")) && (r[i] = e[i]);
    return r
}
const uu = S.createContext({});
function IM(e, t) {
    if (lu(e)) {
        const {initial: n, animate: r} = e;
        return {
            initial: n === !1 || Co(n) ? n : void 0,
            animate: Co(r) ? r : void 0
        }
    }
    return e.inherit !== !1 ? t : {}
}
function FM(e) {
    const {initial: t, animate: n} = IM(e, S.useContext(uu));
    return S.useMemo( () => ({
        initial: t,
        animate: n
    }), [_g(t), _g(n)])
}
function _g(e) {
    return Array.isArray(e) ? e.join(" ") : e
}
const Oh = () => ({
    style: {},
    transform: {},
    transformOrigin: {},
    vars: {}
});
function I1(e, t, n) {
    for (const r in t)
        !Qe(t[r]) && !m1(r, n) && (e[r] = t[r])
}
function VM({transformTemplate: e}, t) {
    return S.useMemo( () => {
        const n = Oh();
        return Lh(n, t, e),
        Object.assign({}, n.vars, n.style)
    }
    , [t])
}
function _M(e, t) {
    const n = e.style || {}
      , r = {};
    return I1(r, n, e),
    Object.assign(r, VM(e, t)),
    r
}
function zM(e, t) {
    const n = {}
      , r = _M(e, t);
    return e.drag && e.dragListener !== !1 && (n.draggable = !1,
    r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = "none",
    r.touchAction = e.drag === !0 ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`),
    e.tabIndex === void 0 && (e.onTap || e.onTapStart || e.whileTap) && (n.tabIndex = 0),
    n.style = r,
    n
}
const F1 = () => ({
    ...Oh(),
    attrs: {}
});
function BM(e, t, n, r) {
    const i = S.useMemo( () => {
        const s = F1();
        return g1(s, t, v1(r), e.transformTemplate, e.style),
        {
            ...s.attrs,
            style: {
                ...s.style
            }
        }
    }
    , [t]);
    if (e.style) {
        const s = {};
        I1(s, e.style, e),
        i.style = {
            ...s,
            ...i.style
        }
    }
    return i
}
const $M = ["animate", "circle", "defs", "desc", "ellipse", "g", "image", "line", "filter", "marker", "mask", "metadata", "path", "pattern", "polygon", "polyline", "rect", "stop", "switch", "symbol", "svg", "text", "tspan", "use", "view"];
function Ih(e) {
    return typeof e != "string" || e.includes("-") ? !1 : !!($M.indexOf(e) > -1 || /[A-Z]/u.test(e))
}
function UM(e, t, n, {latestValues: r}, i, s=!1, o) {
    const l = (o ?? Ih(e) ? BM : zM)(t, r, i, e)
      , u = OM(t, typeof e == "string", s)
      , c = e !== S.Fragment ? {
        ...u,
        ...l,
        ref: n
    } : {}
      , {children: d} = t
      , f = S.useMemo( () => Qe(d) ? d.get() : d, [d]);
    return S.createElement(e, {
        ...c,
        children: f
    })
}
function WM({scrapeMotionValuesFromProps: e, createRenderState: t}, n, r, i) {
    return {
        latestValues: HM(n, r, i, e),
        renderState: t()
    }
}
function HM(e, t, n, r) {
    const i = {}
      , s = r(e, {});
    for (const f in s)
        i[f] = Ua(s[f]);
    let {initial: o, animate: a} = e;
    const l = lu(e)
      , u = o1(e);
    t && u && !l && e.inherit !== !1 && (o === void 0 && (o = t.initial),
    a === void 0 && (a = t.animate));
    let c = n ? n.initial === !1 : !1;
    c = c || o === !1;
    const d = c ? a : o;
    if (d && typeof d != "boolean" && !au(d)) {
        const f = Array.isArray(d) ? d : [d];
        for (let h = 0; h < f.length; h++) {
            const y = Th(e, f[h]);
            if (y) {
                const {transitionEnd: g, transition: x, ...p} = y;
                for (const m in p) {
                    let v = p[m];
                    if (Array.isArray(v)) {
                        const b = c ? v.length - 1 : 0;
                        v = v[b]
                    }
                    v !== null && (i[m] = v)
                }
                for (const m in g)
                    i[m] = g[m]
            }
        }
    }
    return i
}
const V1 = e => (t, n) => {
    const r = S.useContext(uu)
      , i = S.useContext(uh)
      , s = () => WM(e, t, r, i);
    return n ? s() : K2(s)
}
  , KM = V1({
    scrapeMotionValuesFromProps: Dh,
    createRenderState: Oh
})
  , GM = V1({
    scrapeMotionValuesFromProps: x1,
    createRenderState: F1
})
  , QM = Symbol.for("motionComponentSymbol");
function YM(e, t, n) {
    const r = S.useRef(n);
    S.useInsertionEffect( () => {
        r.current = n
    }
    );
    const i = S.useRef(null);
    return S.useCallback(s => {
        var a;
        s && ((a = e.onMount) == null || a.call(e, s)),
        t && (s ? t.mount(s) : t.unmount());
        const o = r.current;
        if (typeof o == "function")
            if (s) {
                const l = o(s);
                typeof l == "function" && (i.current = l)
            } else
                i.current ? (i.current(),
                i.current = null) : o(s);
        else
            o && (o.current = s)
    }
    , [t])
}
const _1 = S.createContext({});
function hi(e) {
    return e && typeof e == "object" && Object.prototype.hasOwnProperty.call(e, "current")
}
function XM(e, t, n, r, i, s) {
    var v, b;
    const {visualElement: o} = S.useContext(uu)
      , a = S.useContext(L1)
      , l = S.useContext(uh)
      , u = S.useContext(j1)
      , c = u.reducedMotion
      , d = u.skipAnimations
      , f = S.useRef(null)
      , h = S.useRef(!1);
    r = r || a.renderer,
    !f.current && r && (f.current = r(e, {
        visualState: t,
        parent: o,
        props: n,
        presenceContext: l,
        blockInitialAnimation: l ? l.initial === !1 : !1,
        reducedMotionConfig: c,
        skipAnimations: d,
        isSVG: s
    }),
    h.current && f.current && (f.current.manuallyAnimateOnMount = !0));
    const y = f.current
      , g = S.useContext(_1);
    y && !y.projection && i && (y.type === "html" || y.type === "svg") && qM(f.current, n, i, g);
    const x = S.useRef(!1);
    S.useInsertionEffect( () => {
        y && x.current && y.update(n, l)
    }
    );
    const p = n[Gw]
      , m = S.useRef(!!p && typeof window < "u" && !((v = window.MotionHandoffIsComplete) != null && v.call(window, p)) && ((b = window.MotionHasOptimisedAnimation) == null ? void 0 : b.call(window, p)));
    return Q2( () => {
        h.current = !0,
        y && (x.current = !0,
        window.MotionIsMounted = !0,
        y.updateFeatures(),
        y.scheduleRenderMicrotask(),
        m.current && y.animationState && y.animationState.animateChanges())
    }
    ),
    S.useEffect( () => {
        y && (!m.current && y.animationState && y.animationState.animateChanges(),
        m.current && (queueMicrotask( () => {
            var E;
            (E = window.MotionHandoffMarkAsComplete) == null || E.call(window, p)
        }
        ),
        m.current = !1),
        y.enteringChildren = void 0)
    }
    ),
    y
}
function qM(e, t, n, r) {
    const {layoutId: i, layout: s, drag: o, dragConstraints: a, layoutScroll: l, layoutRoot: u, layoutCrossfade: c} = t;
    e.projection = new n(e.latestValues,t["data-framer-portal-id"] ? void 0 : z1(e.parent)),
    e.projection.setOptions({
        layoutId: i,
        layout: s,
        alwaysMeasureLayout: !!o || a && hi(a),
        visualElement: e,
        animationType: typeof s == "string" ? s : "both",
        initialPromotionConfig: r,
        crossfade: c,
        layoutScroll: l,
        layoutRoot: u
    })
}
function z1(e) {
    if (e)
        return e.options.allowProjection !== !1 ? e.projection : z1(e.parent)
}
function ac(e, {forwardMotionProps: t=!1, type: n}={}, r, i) {
    r && jM(r);
    const s = n ? n === "svg" : Ih(e)
      , o = s ? GM : KM;
    function a(u, c) {
        let d;
        const f = {
            ...S.useContext(j1),
            ...u,
            layoutId: ZM(u)
        }
          , {isStatic: h} = f
          , y = FM(u)
          , g = o(u, h);
        if (!h && typeof window < "u") {
            JM();
            const x = ej(f);
            d = x.MeasureLayout,
            y.visualElement = XM(e, g, f, i, x.ProjectionNode, s)
        }
        return w.jsxs(uu.Provider, {
            value: y,
            children: [d && y.visualElement ? w.jsx(d, {
                visualElement: y.visualElement,
                ...f
            }) : null, UM(e, u, YM(g, y.visualElement, c), g, h, t, s)]
        })
    }
    a.displayName = `motion.${typeof e == "string" ? e : `create(${e.displayName ?? e.name ?? ""})`}`;
    const l = S.forwardRef(a);
    return l[QM] = e,
    l
}
function ZM({layoutId: e}) {
    const t = S.useContext(ow).id;
    return t && e !== void 0 ? t + "-" + e : e
}
function JM(e, t) {
    S.useContext(L1).strict
}
function ej(e) {
    const t = D1()
      , {drag: n, layout: r} = t;
    if (!n && !r)
        return {};
    const i = {
        ...n,
        ...r
    };
    return {
        MeasureLayout: n != null && n.isEnabled(e) || r != null && r.isEnabled(e) ? i.MeasureLayout : void 0,
        ProjectionNode: i.ProjectionNode
    }
}
function tj(e, t) {
    if (typeof Proxy > "u")
        return ac;
    const n = new Map
      , r = (s, o) => ac(s, o, e, t)
      , i = (s, o) => r(s, o);
    return new Proxy(i,{
        get: (s, o) => o === "create" ? r : (n.has(o) || n.set(o, ac(o, void 0, e, t)),
        n.get(o))
    })
}
const nj = (e, t) => t.isSVG ?? Ih(e) ? new _N(t) : new LN(t,{
    allowProjection: e !== S.Fragment
});
class rj extends jr {
    constructor(t) {
        super(t),
        t.animationState || (t.animationState = WN(t))
    }
    updateAnimationControlsSubscription() {
        const {animate: t} = this.node.getProps();
        au(t) && (this.unmountControls = t.subscribe(this.node))
    }
    mount() {
        this.updateAnimationControlsSubscription()
    }
    update() {
        const {animate: t} = this.node.getProps()
          , {animate: n} = this.node.prevProps || {};
        t !== n && this.updateAnimationControlsSubscription()
    }
    unmount() {
        var t;
        this.node.animationState.reset(),
        (t = this.unmountControls) == null || t.call(this)
    }
}
let ij = 0;
class sj extends jr {
    constructor() {
        super(...arguments),
        this.id = ij++
    }
    update() {
        if (!this.node.presenceContext)
            return;
        const {isPresent: t, onExitComplete: n} = this.node.presenceContext
          , {isPresent: r} = this.node.prevPresenceContext || {};
        if (!this.node.animationState || t === r)
            return;
        const i = this.node.animationState.setActive("exit", !t);
        n && !t && i.then( () => {
            n(this.id)
        }
        )
    }
    mount() {
        const {register: t, onExitComplete: n} = this.node.presenceContext || {};
        n && n(this.id),
        t && (this.unmount = t(this.id))
    }
    unmount() {}
}
const oj = {
    animation: {
        Feature: rj
    },
    exit: {
        Feature: sj
    }
};
function Wo(e) {
    return {
        point: {
            x: e.pageX,
            y: e.pageY
        }
    }
}
const aj = e => t => Rh(t) && e(t, Wo(t));
function Ys(e, t, n, r) {
    return To(e, t, aj(n), r)
}
const B1 = ({current: e}) => e ? e.ownerDocument.defaultView : null
  , zg = (e, t) => Math.abs(e - t);
function lj(e, t) {
    const n = zg(e.x, t.x)
      , r = zg(e.y, t.y);
    return Math.sqrt(n ** 2 + r ** 2)
}
const Bg = new Set(["auto", "scroll"]);
class $1 {
    constructor(t, n, {transformPagePoint: r, contextWindow: i=window, dragSnapToOrigin: s=!1, distanceThreshold: o=3, element: a}={}) {
        if (this.startEvent = null,
        this.lastMoveEvent = null,
        this.lastMoveEventInfo = null,
        this.handlers = {},
        this.contextWindow = window,
        this.scrollPositions = new Map,
        this.removeScrollListeners = null,
        this.onElementScroll = h => {
            this.handleScroll(h.target)
        }
        ,
        this.onWindowScroll = () => {
            this.handleScroll(window)
        }
        ,
        this.updatePoint = () => {
            if (!(this.lastMoveEvent && this.lastMoveEventInfo))
                return;
            const h = uc(this.lastMoveEventInfo, this.history)
              , y = this.startEvent !== null
              , g = lj(h.offset, {
                x: 0,
                y: 0
            }) >= this.distanceThreshold;
            if (!y && !g)
                return;
            const {point: x} = h
              , {timestamp: p} = ze;
            this.history.push({
                ...x,
                timestamp: p
            });
            const {onStart: m, onMove: v} = this.handlers;
            y || (m && m(this.lastMoveEvent, h),
            this.startEvent = this.lastMoveEvent),
            v && v(this.lastMoveEvent, h)
        }
        ,
        this.handlePointerMove = (h, y) => {
            this.lastMoveEvent = h,
            this.lastMoveEventInfo = lc(y, this.transformPagePoint),
            ue.update(this.updatePoint, !0)
        }
        ,
        this.handlePointerUp = (h, y) => {
            this.end();
            const {onEnd: g, onSessionEnd: x, resumeAnimation: p} = this.handlers;
            if ((this.dragSnapToOrigin || !this.startEvent) && p && p(),
            !(this.lastMoveEvent && this.lastMoveEventInfo))
                return;
            const m = uc(h.type === "pointercancel" ? this.lastMoveEventInfo : lc(y, this.transformPagePoint), this.history);
            this.startEvent && g && g(h, m),
            x && x(h, m)
        }
        ,
        !Rh(t))
            return;
        this.dragSnapToOrigin = s,
        this.handlers = n,
        this.transformPagePoint = r,
        this.distanceThreshold = o,
        this.contextWindow = i || window;
        const l = Wo(t)
          , u = lc(l, this.transformPagePoint)
          , {point: c} = u
          , {timestamp: d} = ze;
        this.history = [{
            ...c,
            timestamp: d
        }];
        const {onSessionStart: f} = n;
        f && f(t, uc(u, this.history)),
        this.removeListeners = Bo(Ys(this.contextWindow, "pointermove", this.handlePointerMove), Ys(this.contextWindow, "pointerup", this.handlePointerUp), Ys(this.contextWindow, "pointercancel", this.handlePointerUp)),
        a && this.startScrollTracking(a)
    }
    startScrollTracking(t) {
        let n = t.parentElement;
        for (; n; ) {
            const r = getComputedStyle(n);
            (Bg.has(r.overflowX) || Bg.has(r.overflowY)) && this.scrollPositions.set(n, {
                x: n.scrollLeft,
                y: n.scrollTop
            }),
            n = n.parentElement
        }
        this.scrollPositions.set(window, {
            x: window.scrollX,
            y: window.scrollY
        }),
        window.addEventListener("scroll", this.onElementScroll, {
            capture: !0
        }),
        window.addEventListener("scroll", this.onWindowScroll),
        this.removeScrollListeners = () => {
            window.removeEventListener("scroll", this.onElementScroll, {
                capture: !0
            }),
            window.removeEventListener("scroll", this.onWindowScroll)
        }
    }
    handleScroll(t) {
        const n = this.scrollPositions.get(t);
        if (!n)
            return;
        const r = t === window
          , i = r ? {
            x: window.scrollX,
            y: window.scrollY
        } : {
            x: t.scrollLeft,
            y: t.scrollTop
        }
          , s = {
            x: i.x - n.x,
            y: i.y - n.y
        };
        s.x === 0 && s.y === 0 || (r ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += s.x,
        this.lastMoveEventInfo.point.y += s.y) : this.history.length > 0 && (this.history[0].x -= s.x,
        this.history[0].y -= s.y),
        this.scrollPositions.set(t, i),
        ue.update(this.updatePoint, !0))
    }
    updateHandlers(t) {
        this.handlers = t
    }
    end() {
        this.removeListeners && this.removeListeners(),
        this.removeScrollListeners && this.removeScrollListeners(),
        this.scrollPositions.clear(),
        Pr(this.updatePoint)
    }
}
function lc(e, t) {
    return t ? {
        point: t(e.point)
    } : e
}
function $g(e, t) {
    return {
        x: e.x - t.x,
        y: e.y - t.y
    }
}
function uc({point: e}, t) {
    return {
        point: e,
        delta: $g(e, U1(t)),
        offset: $g(e, uj(t)),
        velocity: cj(t, .1)
    }
}
function uj(e) {
    return e[0]
}
function U1(e) {
    return e[e.length - 1]
}
function cj(e, t) {
    if (e.length < 2)
        return {
            x: 0,
            y: 0
        };
    let n = e.length - 1
      , r = null;
    const i = U1(e);
    for (; n >= 0 && (r = e[n],
    !(i.timestamp - r.timestamp > jt(t))); )
        n--;
    if (!r)
        return {
            x: 0,
            y: 0
        };
    r === e[0] && e.length > 2 && i.timestamp - r.timestamp > jt(t) * 2 && (r = e[1]);
    const s = At(i.timestamp - r.timestamp);
    if (s === 0)
        return {
            x: 0,
            y: 0
        };
    const o = {
        x: (i.x - r.x) / s,
        y: (i.y - r.y) / s
    };
    return o.x === 1 / 0 && (o.x = 0),
    o.y === 1 / 0 && (o.y = 0),
    o
}
function dj(e, {min: t, max: n}, r) {
    return t !== void 0 && e < t ? e = r ? ye(t, e, r.min) : Math.max(e, t) : n !== void 0 && e > n && (e = r ? ye(n, e, r.max) : Math.min(e, n)),
    e
}
function Ug(e, t, n) {
    return {
        min: t !== void 0 ? e.min + t : void 0,
        max: n !== void 0 ? e.max + n - (e.max - e.min) : void 0
    }
}
function fj(e, {top: t, left: n, bottom: r, right: i}) {
    return {
        x: Ug(e.x, n, i),
        y: Ug(e.y, t, r)
    }
}
function Wg(e, t) {
    let n = t.min - e.min
      , r = t.max - e.max;
    return t.max - t.min < e.max - e.min && ([n,r] = [r, n]),
    {
        min: n,
        max: r
    }
}
function hj(e, t) {
    return {
        x: Wg(e.x, t.x),
        y: Wg(e.y, t.y)
    }
}
function pj(e, t) {
    let n = .5;
    const r = nt(e)
      , i = nt(t);
    return i > r ? n = So(t.min, t.max - r, e.min) : r > i && (n = So(e.min, e.max - i, t.min)),
    xn(0, 1, n)
}
function mj(e, t) {
    const n = {};
    return t.min !== void 0 && (n.min = t.min - e.min),
    t.max !== void 0 && (n.max = t.max - e.min),
    n
}
const Wd = .35;
function gj(e=Wd) {
    return e === !1 ? e = 0 : e === !0 && (e = Wd),
    {
        x: Hg(e, "left", "right"),
        y: Hg(e, "top", "bottom")
    }
}
function Hg(e, t, n) {
    return {
        min: Kg(e, t),
        max: Kg(e, n)
    }
}
function Kg(e, t) {
    return typeof e == "number" ? e : e[t] || 0
}
const yj = new WeakMap;
class vj {
    constructor(t) {
        this.openDragLock = null,
        this.isDragging = !1,
        this.currentDirection = null,
        this.originPoint = {
            x: 0,
            y: 0
        },
        this.constraints = !1,
        this.hasMutatedConstraints = !1,
        this.elastic = Me(),
        this.latestPointerEvent = null,
        this.latestPanInfo = null,
        this.visualElement = t
    }
    start(t, {snapToCursor: n=!1, distanceThreshold: r}={}) {
        const {presenceContext: i} = this.visualElement;
        if (i && i.isPresent === !1)
            return;
        const s = d => {
            n && this.snapToCursor(Wo(d).point),
            this.stopAnimation()
        }
          , o = (d, f) => {
            const {drag: h, dragPropagation: y, onDragStart: g} = this.getProps();
            if (h && !y && (this.openDragLock && this.openDragLock(),
            this.openDragLock = ZR(h),
            !this.openDragLock))
                return;
            this.latestPointerEvent = d,
            this.latestPanInfo = f,
            this.isDragging = !0,
            this.currentDirection = null,
            this.resolveConstraints(),
            this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0,
            this.visualElement.projection.target = void 0),
            cn(p => {
                let m = this.getAxisMotionValue(p).get() || 0;
                if (yn.test(m)) {
                    const {projection: v} = this.visualElement;
                    if (v && v.layout) {
                        const b = v.layout.layoutBox[p];
                        b && (m = nt(b) * (parseFloat(m) / 100))
                    }
                }
                this.originPoint[p] = m
            }
            ),
            g && ue.update( () => g(d, f), !1, !0),
            Id(this.visualElement, "transform");
            const {animationState: x} = this.visualElement;
            x && x.setActive("whileDrag", !0)
        }
          , a = (d, f) => {
            this.latestPointerEvent = d,
            this.latestPanInfo = f;
            const {dragPropagation: h, dragDirectionLock: y, onDirectionLock: g, onDrag: x} = this.getProps();
            if (!h && !this.openDragLock)
                return;
            const {offset: p} = f;
            if (y && this.currentDirection === null) {
                this.currentDirection = wj(p),
                this.currentDirection !== null && g && g(this.currentDirection);
                return
            }
            this.updateAxis("x", f.point, p),
            this.updateAxis("y", f.point, p),
            this.visualElement.render(),
            x && ue.update( () => x(d, f), !1, !0)
        }
          , l = (d, f) => {
            this.latestPointerEvent = d,
            this.latestPanInfo = f,
            this.stop(d, f),
            this.latestPointerEvent = null,
            this.latestPanInfo = null
        }
          , u = () => {
            const {dragSnapToOrigin: d} = this.getProps();
            (d || this.constraints) && this.startAnimation({
                x: 0,
                y: 0
            })
        }
          , {dragSnapToOrigin: c} = this.getProps();
        this.panSession = new $1(t,{
            onSessionStart: s,
            onStart: o,
            onMove: a,
            onSessionEnd: l,
            resumeAnimation: u
        },{
            transformPagePoint: this.visualElement.getTransformPagePoint(),
            dragSnapToOrigin: c,
            distanceThreshold: r,
            contextWindow: B1(this.visualElement),
            element: this.visualElement.current
        })
    }
    stop(t, n) {
        const r = t || this.latestPointerEvent
          , i = n || this.latestPanInfo
          , s = this.isDragging;
        if (this.cancel(),
        !s || !i || !r)
            return;
        const {velocity: o} = i;
        this.startAnimation(o);
        const {onDragEnd: a} = this.getProps();
        a && ue.postRender( () => a(r, i))
    }
    cancel() {
        this.isDragging = !1;
        const {projection: t, animationState: n} = this.visualElement;
        t && (t.isAnimationBlocked = !1),
        this.endPanSession();
        const {dragPropagation: r} = this.getProps();
        !r && this.openDragLock && (this.openDragLock(),
        this.openDragLock = null),
        n && n.setActive("whileDrag", !1)
    }
    endPanSession() {
        this.panSession && this.panSession.end(),
        this.panSession = void 0
    }
    updateAxis(t, n, r) {
        const {drag: i} = this.getProps();
        if (!r || !ba(t, i, this.currentDirection))
            return;
        const s = this.getAxisMotionValue(t);
        let o = this.originPoint[t] + r[t];
        this.constraints && this.constraints[t] && (o = dj(o, this.constraints[t], this.elastic[t])),
        s.set(o)
    }
    resolveConstraints() {
        var s;
        const {dragConstraints: t, dragElastic: n} = this.getProps()
          , r = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : (s = this.visualElement.projection) == null ? void 0 : s.layout
          , i = this.constraints;
        t && hi(t) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : t && r ? this.constraints = fj(r.layoutBox, t) : this.constraints = !1,
        this.elastic = gj(n),
        i !== this.constraints && !hi(t) && r && this.constraints && !this.hasMutatedConstraints && cn(o => {
            this.constraints !== !1 && this.getAxisMotionValue(o) && (this.constraints[o] = mj(r.layoutBox[o], this.constraints[o]))
        }
        )
    }
    resolveRefConstraints() {
        const {dragConstraints: t, onMeasureDragConstraints: n} = this.getProps();
        if (!t || !hi(t))
            return !1;
        const r = t.current;
        rs(r !== null, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.", "drag-constraints-ref");
        const {projection: i} = this.visualElement;
        if (!i || !i.layout)
            return !1;
        const s = kN(r, i.root, this.visualElement.getTransformPagePoint());
        let o = hj(i.layout.layoutBox, s);
        if (n) {
            const a = n(CN(o));
            this.hasMutatedConstraints = !!a,
            a && (o = c1(a))
        }
        return o
    }
    startAnimation(t) {
        const {drag: n, dragMomentum: r, dragElastic: i, dragTransition: s, dragSnapToOrigin: o, onDragTransitionEnd: a} = this.getProps()
          , l = this.constraints || {}
          , u = cn(c => {
            if (!ba(c, n, this.currentDirection))
                return;
            let d = l && l[c] || {};
            o && (d = {
                min: 0,
                max: 0
            });
            const f = i ? 200 : 1e6
              , h = i ? 40 : 1e7
              , y = {
                type: "inertia",
                velocity: r ? t[c] : 0,
                bounceStiffness: f,
                bounceDamping: h,
                timeConstant: 750,
                restDelta: 1,
                restSpeed: 10,
                ...s,
                ...d
            };
            return this.startAxisValueAnimation(c, y)
        }
        );
        return Promise.all(u).then(a)
    }
    startAxisValueAnimation(t, n) {
        const r = this.getAxisMotionValue(t);
        return Id(this.visualElement, t),
        r.start(Ch(t, r, 0, n, this.visualElement, !1))
    }
    stopAnimation() {
        cn(t => this.getAxisMotionValue(t).stop())
    }
    getAxisMotionValue(t) {
        const n = `_drag${t.toUpperCase()}`
          , r = this.visualElement.getProps()
          , i = r[n];
        return i || this.visualElement.getValue(t, (r.initial ? r.initial[t] : void 0) || 0)
    }
    snapToCursor(t) {
        cn(n => {
            const {drag: r} = this.getProps();
            if (!ba(n, r, this.currentDirection))
                return;
            const {projection: i} = this.visualElement
              , s = this.getAxisMotionValue(n);
            if (i && i.layout) {
                const {min: o, max: a} = i.layout.layoutBox[n]
                  , l = s.get() || 0;
                s.set(t[n] - ye(o, a, .5) + l)
            }
        }
        )
    }
    scalePositionWithinConstraints() {
        if (!this.visualElement.current)
            return;
        const {drag: t, dragConstraints: n} = this.getProps()
          , {projection: r} = this.visualElement;
        if (!hi(n) || !r || !this.constraints)
            return;
        this.stopAnimation();
        const i = {
            x: 0,
            y: 0
        };
        cn(o => {
            const a = this.getAxisMotionValue(o);
            if (a && this.constraints !== !1) {
                const l = a.get();
                i[o] = pj({
                    min: l,
                    max: l
                }, this.constraints[o])
            }
        }
        );
        const {transformTemplate: s} = this.visualElement.getProps();
        this.visualElement.current.style.transform = s ? s({}, "") : "none",
        r.root && r.root.updateScroll(),
        r.updateLayout(),
        this.constraints = !1,
        this.resolveConstraints(),
        cn(o => {
            if (!ba(o, t, null))
                return;
            const a = this.getAxisMotionValue(o)
              , {min: l, max: u} = this.constraints[o];
            a.set(ye(l, u, i[o]))
        }
        ),
        this.visualElement.render()
    }
    addListeners() {
        if (!this.visualElement.current)
            return;
        yj.set(this.visualElement, this);
        const t = this.visualElement.current
          , n = Ys(t, "pointerdown", u => {
            const {drag: c, dragListener: d=!0} = this.getProps()
              , f = u.target
              , h = f !== t && iN(f);
            c && d && !h && this.start(u)
        }
        );
        let r;
        const i = () => {
            const {dragConstraints: u} = this.getProps();
            hi(u) && u.current && (this.constraints = this.resolveRefConstraints(),
            r || (r = xj(t, u.current, () => this.scalePositionWithinConstraints())))
        }
          , {projection: s} = this.visualElement
          , o = s.addEventListener("measure", i);
        s && !s.layout && (s.root && s.root.updateScroll(),
        s.updateLayout()),
        ue.read(i);
        const a = To(window, "resize", () => this.scalePositionWithinConstraints())
          , l = s.addEventListener("didUpdate", ({delta: u, hasLayoutChanged: c}) => {
            this.isDragging && c && (cn(d => {
                const f = this.getAxisMotionValue(d);
                f && (this.originPoint[d] += u[d].translate,
                f.set(f.get() + u[d].translate))
            }
            ),
            this.visualElement.render())
        }
        );
        return () => {
            a(),
            n(),
            o(),
            l && l(),
            r && r()
        }
    }
    getProps() {
        const t = this.visualElement.getProps()
          , {drag: n=!1, dragDirectionLock: r=!1, dragPropagation: i=!1, dragConstraints: s=!1, dragElastic: o=Wd, dragMomentum: a=!0} = t;
        return {
            ...t,
            drag: n,
            dragDirectionLock: r,
            dragPropagation: i,
            dragConstraints: s,
            dragElastic: o,
            dragMomentum: a
        }
    }
}
function Gg(e) {
    let t = !0;
    return () => {
        if (t) {
            t = !1;
            return
        }
        e()
    }
}
function xj(e, t, n) {
    const r = ng(e, Gg(n))
      , i = ng(t, Gg(n));
    return () => {
        r(),
        i()
    }
}
function ba(e, t, n) {
    return (t === !0 || t === e) && (n === null || n === e)
}
function wj(e, t=10) {
    let n = null;
    return Math.abs(e.y) > t ? n = "y" : Math.abs(e.x) > t && (n = "x"),
    n
}
class Sj extends jr {
    constructor(t) {
        super(t),
        this.removeGroupControls = Mt,
        this.removeListeners = Mt,
        this.controls = new vj(t)
    }
    mount() {
        const {dragControls: t} = this.node.getProps();
        t && (this.removeGroupControls = t.subscribe(this.controls)),
        this.removeListeners = this.controls.addListeners() || Mt
    }
    update() {
        const {dragControls: t} = this.node.getProps()
          , {dragControls: n} = this.node.prevProps || {};
        t !== n && (this.removeGroupControls(),
        t && (this.removeGroupControls = t.subscribe(this.controls)))
    }
    unmount() {
        this.removeGroupControls(),
        this.removeListeners(),
        this.controls.isDragging || this.controls.endPanSession()
    }
}
const cc = e => (t, n) => {
    e && ue.update( () => e(t, n), !1, !0)
}
;
class bj extends jr {
    constructor() {
        super(...arguments),
        this.removePointerDownListener = Mt
    }
    onPointerDown(t) {
        this.session = new $1(t,this.createPanHandlers(),{
            transformPagePoint: this.node.getTransformPagePoint(),
            contextWindow: B1(this.node)
        })
    }
    createPanHandlers() {
        const {onPanSessionStart: t, onPanStart: n, onPan: r, onPanEnd: i} = this.node.getProps();
        return {
            onSessionStart: cc(t),
            onStart: cc(n),
            onMove: cc(r),
            onEnd: (s, o) => {
                delete this.session,
                i && ue.postRender( () => i(s, o))
            }
        }
    }
    mount() {
        this.removePointerDownListener = Ys(this.node.current, "pointerdown", t => this.onPointerDown(t))
    }
    update() {
        this.session && this.session.updateHandlers(this.createPanHandlers())
    }
    unmount() {
        this.removePointerDownListener(),
        this.session && this.session.end()
    }
}
let dc = !1;
class Ej extends S.Component {
    componentDidMount() {
        const {visualElement: t, layoutGroup: n, switchLayoutGroup: r, layoutId: i} = this.props
          , {projection: s} = t;
        s && (n.group && n.group.add(s),
        r && r.register && i && r.register(s),
        dc && s.root.didUpdate(),
        s.addEventListener("animationComplete", () => {
            this.safeToRemove()
        }
        ),
        s.setOptions({
            ...s.options,
            layoutDependency: this.props.layoutDependency,
            onExitComplete: () => this.safeToRemove()
        })),
        Wa.hasEverUpdated = !0
    }
    getSnapshotBeforeUpdate(t) {
        const {layoutDependency: n, visualElement: r, drag: i, isPresent: s} = this.props
          , {projection: o} = r;
        return o && (o.isPresent = s,
        t.layoutDependency !== n && o.setOptions({
            ...o.options,
            layoutDependency: n
        }),
        dc = !0,
        i || t.layoutDependency !== n || n === void 0 || t.isPresent !== s ? o.willUpdate() : this.safeToRemove(),
        t.isPresent !== s && (s ? o.promote() : o.relegate() || ue.postRender( () => {
            const a = o.getStack();
            (!a || !a.members.length) && this.safeToRemove()
        }
        ))),
        null
    }
    componentDidUpdate() {
        const {projection: t} = this.props.visualElement;
        t && (t.root.didUpdate(),
        Ah.postRender( () => {
            !t.currentAnimation && t.isLead() && this.safeToRemove()
        }
        ))
    }
    componentWillUnmount() {
        const {visualElement: t, layoutGroup: n, switchLayoutGroup: r} = this.props
          , {projection: i} = t;
        dc = !0,
        i && (i.scheduleCheckAfterUnmount(),
        n && n.group && n.group.remove(i),
        r && r.deregister && r.deregister(i))
    }
    safeToRemove() {
        const {safeToRemove: t} = this.props;
        t && t()
    }
    render() {
        return null
    }
}
function W1(e) {
    const [t,n] = NM()
      , r = S.useContext(ow);
    return w.jsx(Ej, {
        ...e,
        layoutGroup: r,
        switchLayoutGroup: S.useContext(_1),
        isPresent: t,
        safeToRemove: n
    })
}
const Cj = {
    pan: {
        Feature: bj
    },
    drag: {
        Feature: Sj,
        ProjectionNode: M1,
        MeasureLayout: W1
    }
};
function Qg(e, t, n) {
    const {props: r} = e;
    e.animationState && r.whileHover && e.animationState.setActive("whileHover", n === "Start");
    const i = "onHover" + n
      , s = r[i];
    s && ue.postRender( () => s(t, Wo(t)))
}
class Tj extends jr {
    mount() {
        const {current: t} = this.node;
        t && (this.unmount = eN(t, (n, r) => (Qg(this.node, r, "Start"),
        i => Qg(this.node, i, "End"))))
    }
    unmount() {}
}
class Pj extends jr {
    constructor() {
        super(...arguments),
        this.isActive = !1
    }
    onFocus() {
        let t = !1;
        try {
            t = this.node.current.matches(":focus-visible")
        } catch {
            t = !0
        }
        !t || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0),
        this.isActive = !0)
    }
    onBlur() {
        !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1),
        this.isActive = !1)
    }
    mount() {
        this.unmount = Bo(To(this.node.current, "focus", () => this.onFocus()), To(this.node.current, "blur", () => this.onBlur()))
    }
    unmount() {}
}
function Yg(e, t, n) {
    const {props: r} = e;
    if (e.current instanceof HTMLButtonElement && e.current.disabled)
        return;
    e.animationState && r.whileTap && e.animationState.setActive("whileTap", n === "Start");
    const i = "onTap" + (n === "End" ? "" : n)
      , s = r[i];
    s && ue.postRender( () => s(t, Wo(t)))
}
class kj extends jr {
    mount() {
        const {current: t} = this.node;
        if (!t)
            return;
        const {globalTapTarget: n, propagate: r} = this.node.props;
        this.unmount = oN(t, (i, s) => (Yg(this.node, s, "Start"),
        (o, {success: a}) => Yg(this.node, o, a ? "End" : "Cancel")), {
            useGlobalTarget: n,
            stopPropagation: (r == null ? void 0 : r.tap) === !1
        })
    }
    unmount() {}
}
const Hd = new WeakMap
  , fc = new WeakMap
  , Aj = e => {
    const t = Hd.get(e.target);
    t && t(e)
}
  , Rj = e => {
    e.forEach(Aj)
}
;
function Nj({root: e, ...t}) {
    const n = e || document;
    fc.has(n) || fc.set(n, {});
    const r = fc.get(n)
      , i = JSON.stringify(t);
    return r[i] || (r[i] = new IntersectionObserver(Rj,{
        root: e,
        ...t
    })),
    r[i]
}
function Mj(e, t, n) {
    const r = Nj(t);
    return Hd.set(e, n),
    r.observe(e),
    () => {
        Hd.delete(e),
        r.unobserve(e)
    }
}
const jj = {
    some: 0,
    all: 1
};
class Lj extends jr {
    constructor() {
        super(...arguments),
        this.hasEnteredView = !1,
        this.isInView = !1
    }
    startObserver() {
        this.unmount();
        const {viewport: t={}} = this.node.getProps()
          , {root: n, margin: r, amount: i="some", once: s} = t
          , o = {
            root: n ? n.current : void 0,
            rootMargin: r,
            threshold: typeof i == "number" ? i : jj[i]
        }
          , a = l => {
            const {isIntersecting: u} = l;
            if (this.isInView === u || (this.isInView = u,
            s && !u && this.hasEnteredView))
                return;
            u && (this.hasEnteredView = !0),
            this.node.animationState && this.node.animationState.setActive("whileInView", u);
            const {onViewportEnter: c, onViewportLeave: d} = this.node.getProps()
              , f = u ? c : d;
            f && f(l)
        }
        ;
        return Mj(this.node.current, o, a)
    }
    mount() {
        this.startObserver()
    }
    update() {
        if (typeof IntersectionObserver > "u")
            return;
        const {props: t, prevProps: n} = this.node;
        ["amount", "margin", "root"].some(Dj(t, n)) && this.startObserver()
    }
    unmount() {}
}
function Dj({viewport: e={}}, {viewport: t={}}={}) {
    return n => e[n] !== t[n]
}
const Oj = {
    inView: {
        Feature: Lj
    },
    tap: {
        Feature: kj
    },
    focus: {
        Feature: Pj
    },
    hover: {
        Feature: Tj
    }
}
  , Ij = {
    layout: {
        ProjectionNode: M1,
        MeasureLayout: W1
    }
}
  , Fj = {
    ...oj,
    ...Oj,
    ...Cj,
    ...Ij
}
  , ss = tj(Fj, nj)
  , Vj = "/assets/hero-products-BkYXb8jJ.png"
  , _j = () => w.jsx("section", {
    className: "hero-gradient relative overflow-hidden",
    children: w.jsx("div", {
        className: "container py-16 md:py-24 lg:py-32",
        children: w.jsxs("div", {
            className: "grid lg:grid-cols-2 gap-12 items-center",
            children: [w.jsxs(ss.div, {
                initial: {
                    opacity: 0,
                    y: 30
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                transition: {
                    duration: .7
                },
                className: "space-y-6",
                children: [w.jsxs("div", {
                    className: "inline-flex items-center gap-2 rounded-full bg-badge px-4 py-1.5",
                    children: [w.jsx(Yf, {
                        className: "h-4 w-4 text-badge-foreground"
                    }), w.jsx("span", {
                        className: "text-xs font-semibold text-badge-foreground uppercase tracking-wider",
                        children: "Lab Tested • 99%+ Purity"
                    })]
                }), w.jsxs("h1", {
                    className: "text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight text-foreground",
                    children: ["Research-Grade Peptides.", " ", w.jsx("span", {
                        className: "text-gradient-primary",
                        children: "Precision You Can Trust."
                    })]
                }), w.jsx("p", {
                    className: "text-lg text-muted-foreground max-w-lg leading-relaxed",
                    children: "Premium lyophilized peptides for advanced research. Every batch independently verified for purity, potency, and identity."
                }), w.jsxs("div", {
                    className: "flex flex-wrap gap-4 pt-2",
                    children: [w.jsx(Nt, {
                        variant: "hero",
                        size: "xl",
                        asChild: !0,
                        children: w.jsxs("a", {
                            href: "#products",
                            children: ["Shop Peptides ", w.jsx(EC, {
                                className: "h-5 w-5"
                            })]
                        })
                    }), w.jsx(Nt, {
                        variant: "heroOutline",
                        size: "xl",
                        asChild: !0,
                        children: w.jsx("a", {
                            href: "#research",
                            children: "View Research"
                        })
                    })]
                }), w.jsxs("div", {
                    className: "flex items-center gap-6 pt-4 text-sm text-muted-foreground",
                    children: [w.jsxs("span", {
                        className: "flex items-center gap-1.5",
                        children: [w.jsx("span", {
                            className: "h-2 w-2 rounded-full bg-trust"
                        }), " Free Shipping $100+"]
                    }), w.jsxs("span", {
                        className: "flex items-center gap-1.5",
                        children: [w.jsx("span", {
                            className: "h-2 w-2 rounded-full bg-trust"
                        }), " Same-Day Processing"]
                    })]
                })]
            }), w.jsx(ss.div, {
                initial: {
                    opacity: 0,
                    scale: .95
                },
                animate: {
                    opacity: 1,
                    scale: 1
                },
                transition: {
                    duration: .7,
                    delay: .2
                },
                className: "relative",
                children: w.jsx("img", {
                    src: Vj,
                    alt: "Helix Labs premium peptide product lineup",
                    className: "w-full rounded-2xl",
                    loading: "eager"
                })
            })]
        })
    })
})
  , zj = [{
    icon: Yf,
    label: "Lab Tested",
    desc: "99%+ purity verified"
}, {
    icon: AC,
    label: "Secure Checkout",
    desc: "256-bit SSL encryption"
}, {
    icon: rx,
    label: "Fast Shipping",
    desc: "Same-day processing"
}, {
    icon: CC,
    label: "COA Included",
    desc: "Every batch certified"
}]
  , Bj = () => w.jsx("section", {
    className: "py-16 bg-clinical-bg border-y border-clinical-border",
    children: w.jsx("div", {
        className: "container",
        children: w.jsx("div", {
            className: "grid grid-cols-2 md:grid-cols-4 gap-8",
            children: zj.map(e => w.jsxs("div", {
                className: "flex flex-col items-center text-center gap-3",
                children: [w.jsx("div", {
                    className: "h-14 w-14 rounded-xl bg-background border border-clinical-border flex items-center justify-center shadow-sm",
                    children: w.jsx(e.icon, {
                        className: "h-6 w-6 text-primary"
                    })
                }), w.jsxs("div", {
                    children: [w.jsx("h3", {
                        className: "text-sm font-bold text-foreground",
                        children: e.label
                    }), w.jsx("p", {
                        className: "text-xs text-muted-foreground mt-0.5",
                        children: e.desc
                    })]
                })]
            }, e.label))
        })
    })
});
function $j(e) {
    return Object.prototype.toString.call(e) === "[object Object]"
}
function Xg(e) {
    return $j(e) || Array.isArray(e)
}
function Uj() {
    return !!(typeof window < "u" && window.document && window.document.createElement)
}
function Fh(e, t) {
    const n = Object.keys(e)
      , r = Object.keys(t);
    if (n.length !== r.length)
        return !1;
    const i = JSON.stringify(Object.keys(e.breakpoints || {}))
      , s = JSON.stringify(Object.keys(t.breakpoints || {}));
    return i !== s ? !1 : n.every(o => {
        const a = e[o]
          , l = t[o];
        return typeof a == "function" ? `${a}` == `${l}` : !Xg(a) || !Xg(l) ? a === l : Fh(a, l)
    }
    )
}
function qg(e) {
    return e.concat().sort( (t, n) => t.name > n.name ? 1 : -1).map(t => t.options)
}
function Wj(e, t) {
    if (e.length !== t.length)
        return !1;
    const n = qg(e)
      , r = qg(t);
    return n.every( (i, s) => {
        const o = r[s];
        return Fh(i, o)
    }
    )
}
function Vh(e) {
    return typeof e == "number"
}
function Kd(e) {
    return typeof e == "string"
}
function cu(e) {
    return typeof e == "boolean"
}
function Zg(e) {
    return Object.prototype.toString.call(e) === "[object Object]"
}
function ve(e) {
    return Math.abs(e)
}
function _h(e) {
    return Math.sign(e)
}
function Xs(e, t) {
    return ve(e - t)
}
function Hj(e, t) {
    if (e === 0 || t === 0 || ve(e) <= ve(t))
        return 0;
    const n = Xs(ve(e), ve(t));
    return ve(n / e)
}
function Kj(e) {
    return Math.round(e * 100) / 100
}
function Po(e) {
    return ko(e).map(Number)
}
function tn(e) {
    return e[Ho(e)]
}
function Ho(e) {
    return Math.max(0, e.length - 1)
}
function zh(e, t) {
    return t === Ho(e)
}
function Jg(e, t=0) {
    return Array.from(Array(e), (n, r) => t + r)
}
function ko(e) {
    return Object.keys(e)
}
function H1(e, t) {
    return [e, t].reduce( (n, r) => (ko(r).forEach(i => {
        const s = n[i]
          , o = r[i]
          , a = Zg(s) && Zg(o);
        n[i] = a ? H1(s, o) : o
    }
    ),
    n), {})
}
function Gd(e, t) {
    return typeof t.MouseEvent < "u" && e instanceof t.MouseEvent
}
function Gj(e, t) {
    const n = {
        start: r,
        center: i,
        end: s
    };
    function r() {
        return 0
    }
    function i(l) {
        return s(l) / 2
    }
    function s(l) {
        return t - l
    }
    function o(l, u) {
        return Kd(e) ? n[e](l) : e(t, l, u)
    }
    return {
        measure: o
    }
}
function Ao() {
    let e = [];
    function t(i, s, o, a={
        passive: !0
    }) {
        let l;
        if ("addEventListener"in i)
            i.addEventListener(s, o, a),
            l = () => i.removeEventListener(s, o, a);
        else {
            const u = i;
            u.addListener(o),
            l = () => u.removeListener(o)
        }
        return e.push(l),
        r
    }
    function n() {
        e = e.filter(i => i())
    }
    const r = {
        add: t,
        clear: n
    };
    return r
}
function Qj(e, t, n, r) {
    const i = Ao()
      , s = 1e3 / 60;
    let o = null
      , a = 0
      , l = 0;
    function u() {
        i.add(e, "visibilitychange", () => {
            e.hidden && y()
        }
        )
    }
    function c() {
        h(),
        i.clear()
    }
    function d(x) {
        if (!l)
            return;
        o || (o = x,
        n(),
        n());
        const p = x - o;
        for (o = x,
        a += p; a >= s; )
            n(),
            a -= s;
        const m = a / s;
        r(m),
        l && (l = t.requestAnimationFrame(d))
    }
    function f() {
        l || (l = t.requestAnimationFrame(d))
    }
    function h() {
        t.cancelAnimationFrame(l),
        o = null,
        a = 0,
        l = 0
    }
    function y() {
        o = null,
        a = 0
    }
    return {
        init: u,
        destroy: c,
        start: f,
        stop: h,
        update: n,
        render: r
    }
}
function Yj(e, t) {
    const n = t === "rtl"
      , r = e === "y"
      , i = r ? "y" : "x"
      , s = r ? "x" : "y"
      , o = !r && n ? -1 : 1
      , a = c()
      , l = d();
    function u(y) {
        const {height: g, width: x} = y;
        return r ? g : x
    }
    function c() {
        return r ? "top" : n ? "right" : "left"
    }
    function d() {
        return r ? "bottom" : n ? "left" : "right"
    }
    function f(y) {
        return y * o
    }
    return {
        scroll: i,
        cross: s,
        startEdge: a,
        endEdge: l,
        measureSize: u,
        direction: f
    }
}
function si(e=0, t=0) {
    const n = ve(e - t);
    function r(u) {
        return u < e
    }
    function i(u) {
        return u > t
    }
    function s(u) {
        return r(u) || i(u)
    }
    function o(u) {
        return s(u) ? r(u) ? e : t : u
    }
    function a(u) {
        return n ? u - n * Math.ceil((u - t) / n) : u
    }
    return {
        length: n,
        max: t,
        min: e,
        constrain: o,
        reachedAny: s,
        reachedMax: i,
        reachedMin: r,
        removeOffset: a
    }
}
function K1(e, t, n) {
    const {constrain: r} = si(0, e)
      , i = e + 1;
    let s = o(t);
    function o(f) {
        return n ? ve((i + f) % i) : r(f)
    }
    function a() {
        return s
    }
    function l(f) {
        return s = o(f),
        d
    }
    function u(f) {
        return c().set(a() + f)
    }
    function c() {
        return K1(e, a(), n)
    }
    const d = {
        get: a,
        set: l,
        add: u,
        clone: c
    };
    return d
}
function Xj(e, t, n, r, i, s, o, a, l, u, c, d, f, h, y, g, x, p, m) {
    const {cross: v, direction: b} = e
      , E = ["INPUT", "SELECT", "TEXTAREA"]
      , C = {
        passive: !1
    }
      , T = Ao()
      , P = Ao()
      , R = si(50, 225).constrain(h.measure(20))
      , M = {
        mouse: 300,
        touch: 400
    }
      , F = {
        mouse: 500,
        touch: 600
    }
      , L = y ? 43 : 25;
    let W = !1
      , D = 0
      , K = 0
      , U = !1
      , H = !1
      , k = !1
      , A = !1;
    function I(z) {
        if (!m)
            return;
        function ee(Ne) {
            (cu(m) || m(z, Ne)) && Se(Ne)
        }
        const ce = t;
        T.add(ce, "dragstart", Ne => Ne.preventDefault(), C).add(ce, "touchmove", () => {}
        , C).add(ce, "touchend", () => {}
        ).add(ce, "touchstart", ee).add(ce, "mousedown", ee).add(ce, "touchcancel", be).add(ce, "contextmenu", be).add(ce, "click", Oe, !0)
    }
    function $() {
        T.clear(),
        P.clear()
    }
    function B() {
        const z = A ? n : t;
        P.add(z, "touchmove", X, C).add(z, "touchend", be).add(z, "mousemove", X, C).add(z, "mouseup", be)
    }
    function Y(z) {
        const ee = z.nodeName || "";
        return E.includes(ee)
    }
    function G() {
        return (y ? F : M)[A ? "mouse" : "touch"]
    }
    function oe(z, ee) {
        const ce = d.add(_h(z) * -1)
          , Ne = c.byDistance(z, !y).distance;
        return y || ve(z) < R ? Ne : x && ee ? Ne * .5 : c.byIndex(ce.get(), 0).distance
    }
    function Se(z) {
        const ee = Gd(z, r);
        A = ee,
        k = y && ee && !z.buttons && W,
        W = Xs(i.get(), o.get()) >= 2,
        !(ee && z.button !== 0) && (Y(z.target) || (U = !0,
        s.pointerDown(z),
        u.useFriction(0).useDuration(0),
        i.set(o),
        B(),
        D = s.readPoint(z),
        K = s.readPoint(z, v),
        f.emit("pointerDown")))
    }
    function X(z) {
        if (!Gd(z, r) && z.touches.length >= 2)
            return be(z);
        const ce = s.readPoint(z)
          , Ne = s.readPoint(z, v)
          , Xe = Xs(ce, D)
          , pt = Xs(Ne, K);
        if (!H && !A && (!z.cancelable || (H = Xe > pt,
        !H)))
            return be(z);
        const mt = s.pointerMove(z);
        Xe > g && (k = !0),
        u.useFriction(.3).useDuration(.75),
        a.start(),
        i.add(b(mt)),
        z.preventDefault()
    }
    function be(z) {
        const ce = c.byDistance(0, !1).index !== d.get()
          , Ne = s.pointerUp(z) * G()
          , Xe = oe(b(Ne), ce)
          , pt = Hj(Ne, Xe)
          , mt = L - 10 * pt
          , qe = p + pt / 50;
        H = !1,
        U = !1,
        P.clear(),
        u.useDuration(mt).useFriction(qe),
        l.distance(Xe, !y),
        A = !1,
        f.emit("pointerUp")
    }
    function Oe(z) {
        k && (z.stopPropagation(),
        z.preventDefault(),
        k = !1)
    }
    function Pe() {
        return U
    }
    return {
        init: I,
        destroy: $,
        pointerDown: Pe
    }
}
function qj(e, t) {
    let r, i;
    function s(d) {
        return d.timeStamp
    }
    function o(d, f) {
        const y = `client${(f || e.scroll) === "x" ? "X" : "Y"}`;
        return (Gd(d, t) ? d : d.touches[0])[y]
    }
    function a(d) {
        return r = d,
        i = d,
        o(d)
    }
    function l(d) {
        const f = o(d) - o(i)
          , h = s(d) - s(r) > 170;
        return i = d,
        h && (r = d),
        f
    }
    function u(d) {
        if (!r || !i)
            return 0;
        const f = o(i) - o(r)
          , h = s(d) - s(r)
          , y = s(d) - s(i) > 170
          , g = f / h;
        return h && !y && ve(g) > .1 ? g : 0
    }
    return {
        pointerDown: a,
        pointerMove: l,
        pointerUp: u,
        readPoint: o
    }
}
function Zj() {
    function e(n) {
        const {offsetTop: r, offsetLeft: i, offsetWidth: s, offsetHeight: o} = n;
        return {
            top: r,
            right: i + s,
            bottom: r + o,
            left: i,
            width: s,
            height: o
        }
    }
    return {
        measure: e
    }
}
function Jj(e) {
    function t(r) {
        return e * (r / 100)
    }
    return {
        measure: t
    }
}
function eL(e, t, n, r, i, s, o) {
    const a = [e].concat(r);
    let l, u, c = [], d = !1;
    function f(x) {
        return i.measureSize(o.measure(x))
    }
    function h(x) {
        if (!s)
            return;
        u = f(e),
        c = r.map(f);
        function p(m) {
            for (const v of m) {
                if (d)
                    return;
                const b = v.target === e
                  , E = r.indexOf(v.target)
                  , C = b ? u : c[E]
                  , T = f(b ? e : r[E]);
                if (ve(T - C) >= .5) {
                    x.reInit(),
                    t.emit("resize");
                    break
                }
            }
        }
        l = new ResizeObserver(m => {
            (cu(s) || s(x, m)) && p(m)
        }
        ),
        n.requestAnimationFrame( () => {
            a.forEach(m => l.observe(m))
        }
        )
    }
    function y() {
        d = !0,
        l && l.disconnect()
    }
    return {
        init: h,
        destroy: y
    }
}
function tL(e, t, n, r, i, s) {
    let o = 0
      , a = 0
      , l = i
      , u = s
      , c = e.get()
      , d = 0;
    function f() {
        const C = r.get() - e.get()
          , T = !l;
        let P = 0;
        return T ? (o = 0,
        n.set(r),
        e.set(r),
        P = C) : (n.set(e),
        o += C / l,
        o *= u,
        c += o,
        e.add(o),
        P = c - d),
        a = _h(P),
        d = c,
        E
    }
    function h() {
        const C = r.get() - t.get();
        return ve(C) < .001
    }
    function y() {
        return l
    }
    function g() {
        return a
    }
    function x() {
        return o
    }
    function p() {
        return v(i)
    }
    function m() {
        return b(s)
    }
    function v(C) {
        return l = C,
        E
    }
    function b(C) {
        return u = C,
        E
    }
    const E = {
        direction: g,
        duration: y,
        velocity: x,
        seek: f,
        settled: h,
        useBaseFriction: m,
        useBaseDuration: p,
        useFriction: b,
        useDuration: v
    };
    return E
}
function nL(e, t, n, r, i) {
    const s = i.measure(10)
      , o = i.measure(50)
      , a = si(.1, .99);
    let l = !1;
    function u() {
        return !(l || !e.reachedAny(n.get()) || !e.reachedAny(t.get()))
    }
    function c(h) {
        if (!u())
            return;
        const y = e.reachedMin(t.get()) ? "min" : "max"
          , g = ve(e[y] - t.get())
          , x = n.get() - t.get()
          , p = a.constrain(g / o);
        n.subtract(x * p),
        !h && ve(x) < s && (n.set(e.constrain(n.get())),
        r.useDuration(25).useBaseFriction())
    }
    function d(h) {
        l = !h
    }
    return {
        shouldConstrain: u,
        constrain: c,
        toggleActive: d
    }
}
function rL(e, t, n, r, i) {
    const s = si(-t + e, 0)
      , o = d()
      , a = c()
      , l = f();
    function u(y, g) {
        return Xs(y, g) <= 1
    }
    function c() {
        const y = o[0]
          , g = tn(o)
          , x = o.lastIndexOf(y)
          , p = o.indexOf(g) + 1;
        return si(x, p)
    }
    function d() {
        return n.map( (y, g) => {
            const {min: x, max: p} = s
              , m = s.constrain(y)
              , v = !g
              , b = zh(n, g);
            return v ? p : b || u(x, m) ? x : u(p, m) ? p : m
        }
        ).map(y => parseFloat(y.toFixed(3)))
    }
    function f() {
        if (t <= e + i)
            return [s.max];
        if (r === "keepSnaps")
            return o;
        const {min: y, max: g} = a;
        return o.slice(y, g)
    }
    return {
        snapsContained: l,
        scrollContainLimit: a
    }
}
function iL(e, t, n) {
    const r = t[0]
      , i = n ? r - e : tn(t);
    return {
        limit: si(i, r)
    }
}
function sL(e, t, n, r) {
    const s = t.min + .1
      , o = t.max + .1
      , {reachedMin: a, reachedMax: l} = si(s, o);
    function u(f) {
        return f === 1 ? l(n.get()) : f === -1 ? a(n.get()) : !1
    }
    function c(f) {
        if (!u(f))
            return;
        const h = e * (f * -1);
        r.forEach(y => y.add(h))
    }
    return {
        loop: c
    }
}
function oL(e) {
    const {max: t, length: n} = e;
    function r(s) {
        const o = s - t;
        return n ? o / -n : 0
    }
    return {
        get: r
    }
}
function aL(e, t, n, r, i) {
    const {startEdge: s, endEdge: o} = e
      , {groupSlides: a} = i
      , l = d().map(t.measure)
      , u = f()
      , c = h();
    function d() {
        return a(r).map(g => tn(g)[o] - g[0][s]).map(ve)
    }
    function f() {
        return r.map(g => n[s] - g[s]).map(g => -ve(g))
    }
    function h() {
        return a(u).map(g => g[0]).map( (g, x) => g + l[x])
    }
    return {
        snaps: u,
        snapsAligned: c
    }
}
function lL(e, t, n, r, i, s) {
    const {groupSlides: o} = i
      , {min: a, max: l} = r
      , u = c();
    function c() {
        const f = o(s)
          , h = !e || t === "keepSnaps";
        return n.length === 1 ? [s] : h ? f : f.slice(a, l).map( (y, g, x) => {
            const p = !g
              , m = zh(x, g);
            if (p) {
                const v = tn(x[0]) + 1;
                return Jg(v)
            }
            if (m) {
                const v = Ho(s) - tn(x)[0] + 1;
                return Jg(v, tn(x)[0])
            }
            return y
        }
        )
    }
    return {
        slideRegistry: u
    }
}
function uL(e, t, n, r, i) {
    const {reachedAny: s, removeOffset: o, constrain: a} = r;
    function l(y) {
        return y.concat().sort( (g, x) => ve(g) - ve(x))[0]
    }
    function u(y) {
        const g = e ? o(y) : a(y)
          , x = t.map( (m, v) => ({
            diff: c(m - g, 0),
            index: v
        })).sort( (m, v) => ve(m.diff) - ve(v.diff))
          , {index: p} = x[0];
        return {
            index: p,
            distance: g
        }
    }
    function c(y, g) {
        const x = [y, y + n, y - n];
        if (!e)
            return y;
        if (!g)
            return l(x);
        const p = x.filter(m => _h(m) === g);
        return p.length ? l(p) : tn(x) - n
    }
    function d(y, g) {
        const x = t[y] - i.get()
          , p = c(x, g);
        return {
            index: y,
            distance: p
        }
    }
    function f(y, g) {
        const x = i.get() + y
          , {index: p, distance: m} = u(x)
          , v = !e && s(x);
        if (!g || v)
            return {
                index: p,
                distance: y
            };
        const b = t[p] - m
          , E = y + c(b, 0);
        return {
            index: p,
            distance: E
        }
    }
    return {
        byDistance: f,
        byIndex: d,
        shortcut: c
    }
}
function cL(e, t, n, r, i, s, o) {
    function a(d) {
        const f = d.distance
          , h = d.index !== t.get();
        s.add(f),
        f && (r.duration() ? e.start() : (e.update(),
        e.render(1),
        e.update())),
        h && (n.set(t.get()),
        t.set(d.index),
        o.emit("select"))
    }
    function l(d, f) {
        const h = i.byDistance(d, f);
        a(h)
    }
    function u(d, f) {
        const h = t.clone().set(d)
          , y = i.byIndex(h.get(), f);
        a(y)
    }
    return {
        distance: l,
        index: u
    }
}
function dL(e, t, n, r, i, s, o, a) {
    const l = {
        passive: !0,
        capture: !0
    };
    let u = 0;
    function c(h) {
        if (!a)
            return;
        function y(g) {
            if (new Date().getTime() - u > 10)
                return;
            o.emit("slideFocusStart"),
            e.scrollLeft = 0;
            const m = n.findIndex(v => v.includes(g));
            Vh(m) && (i.useDuration(0),
            r.index(m, 0),
            o.emit("slideFocus"))
        }
        s.add(document, "keydown", d, !1),
        t.forEach( (g, x) => {
            s.add(g, "focus", p => {
                (cu(a) || a(h, p)) && y(x)
            }
            , l)
        }
        )
    }
    function d(h) {
        h.code === "Tab" && (u = new Date().getTime())
    }
    return {
        init: c
    }
}
function Os(e) {
    let t = e;
    function n() {
        return t
    }
    function r(l) {
        t = o(l)
    }
    function i(l) {
        t += o(l)
    }
    function s(l) {
        t -= o(l)
    }
    function o(l) {
        return Vh(l) ? l : l.get()
    }
    return {
        get: n,
        set: r,
        add: i,
        subtract: s
    }
}
function G1(e, t) {
    const n = e.scroll === "x" ? o : a
      , r = t.style;
    let i = null
      , s = !1;
    function o(f) {
        return `translate3d(${f}px,0px,0px)`
    }
    function a(f) {
        return `translate3d(0px,${f}px,0px)`
    }
    function l(f) {
        if (s)
            return;
        const h = Kj(e.direction(f));
        h !== i && (r.transform = n(h),
        i = h)
    }
    function u(f) {
        s = !f
    }
    function c() {
        s || (r.transform = "",
        t.getAttribute("style") || t.removeAttribute("style"))
    }
    return {
        clear: c,
        to: l,
        toggleActive: u
    }
}
function fL(e, t, n, r, i, s, o, a, l) {
    const c = Po(i)
      , d = Po(i).reverse()
      , f = p().concat(m());
    function h(T, P) {
        return T.reduce( (R, M) => R - i[M], P)
    }
    function y(T, P) {
        return T.reduce( (R, M) => h(R, P) > 0 ? R.concat([M]) : R, [])
    }
    function g(T) {
        return s.map( (P, R) => ({
            start: P - r[R] + .5 + T,
            end: P + t - .5 + T
        }))
    }
    function x(T, P, R) {
        const M = g(P);
        return T.map(F => {
            const L = R ? 0 : -n
              , W = R ? n : 0
              , D = R ? "end" : "start"
              , K = M[F][D];
            return {
                index: F,
                loopPoint: K,
                slideLocation: Os(-1),
                translate: G1(e, l[F]),
                target: () => a.get() > K ? L : W
            }
        }
        )
    }
    function p() {
        const T = o[0]
          , P = y(d, T);
        return x(P, n, !1)
    }
    function m() {
        const T = t - o[0] - 1
          , P = y(c, T);
        return x(P, -n, !0)
    }
    function v() {
        return f.every( ({index: T}) => {
            const P = c.filter(R => R !== T);
            return h(P, t) <= .1
        }
        )
    }
    function b() {
        f.forEach(T => {
            const {target: P, translate: R, slideLocation: M} = T
              , F = P();
            F !== M.get() && (R.to(F),
            M.set(F))
        }
        )
    }
    function E() {
        f.forEach(T => T.translate.clear())
    }
    return {
        canLoop: v,
        clear: E,
        loop: b,
        loopPoints: f
    }
}
function hL(e, t, n) {
    let r, i = !1;
    function s(l) {
        if (!n)
            return;
        function u(c) {
            for (const d of c)
                if (d.type === "childList") {
                    l.reInit(),
                    t.emit("slidesChanged");
                    break
                }
        }
        r = new MutationObserver(c => {
            i || (cu(n) || n(l, c)) && u(c)
        }
        ),
        r.observe(e, {
            childList: !0
        })
    }
    function o() {
        r && r.disconnect(),
        i = !0
    }
    return {
        init: s,
        destroy: o
    }
}
function pL(e, t, n, r) {
    const i = {};
    let s = null, o = null, a, l = !1;
    function u() {
        a = new IntersectionObserver(y => {
            l || (y.forEach(g => {
                const x = t.indexOf(g.target);
                i[x] = g
            }
            ),
            s = null,
            o = null,
            n.emit("slidesInView"))
        }
        ,{
            root: e.parentElement,
            threshold: r
        }),
        t.forEach(y => a.observe(y))
    }
    function c() {
        a && a.disconnect(),
        l = !0
    }
    function d(y) {
        return ko(i).reduce( (g, x) => {
            const p = parseInt(x)
              , {isIntersecting: m} = i[p];
            return (y && m || !y && !m) && g.push(p),
            g
        }
        , [])
    }
    function f(y=!0) {
        if (y && s)
            return s;
        if (!y && o)
            return o;
        const g = d(y);
        return y && (s = g),
        y || (o = g),
        g
    }
    return {
        init: u,
        destroy: c,
        get: f
    }
}
function mL(e, t, n, r, i, s) {
    const {measureSize: o, startEdge: a, endEdge: l} = e
      , u = n[0] && i
      , c = y()
      , d = g()
      , f = n.map(o)
      , h = x();
    function y() {
        if (!u)
            return 0;
        const m = n[0];
        return ve(t[a] - m[a])
    }
    function g() {
        if (!u)
            return 0;
        const m = s.getComputedStyle(tn(r));
        return parseFloat(m.getPropertyValue(`margin-${l}`))
    }
    function x() {
        return n.map( (m, v, b) => {
            const E = !v
              , C = zh(b, v);
            return E ? f[v] + c : C ? f[v] + d : b[v + 1][a] - m[a]
        }
        ).map(ve)
    }
    return {
        slideSizes: f,
        slideSizesWithGaps: h,
        startGap: c,
        endGap: d
    }
}
function gL(e, t, n, r, i, s, o, a, l) {
    const {startEdge: u, endEdge: c, direction: d} = e
      , f = Vh(n);
    function h(p, m) {
        return Po(p).filter(v => v % m === 0).map(v => p.slice(v, v + m))
    }
    function y(p) {
        return p.length ? Po(p).reduce( (m, v, b) => {
            const E = tn(m) || 0
              , C = E === 0
              , T = v === Ho(p)
              , P = i[u] - s[E][u]
              , R = i[u] - s[v][c]
              , M = !r && C ? d(o) : 0
              , F = !r && T ? d(a) : 0
              , L = ve(R - F - (P + M));
            return b && L > t + l && m.push(v),
            T && m.push(p.length),
            m
        }
        , []).map( (m, v, b) => {
            const E = Math.max(b[v - 1] || 0);
            return p.slice(E, m)
        }
        ) : []
    }
    function g(p) {
        return f ? h(p, n) : y(p)
    }
    return {
        groupSlides: g
    }
}
function yL(e, t, n, r, i, s, o) {
    const {align: a, axis: l, direction: u, startIndex: c, loop: d, duration: f, dragFree: h, dragThreshold: y, inViewThreshold: g, slidesToScroll: x, skipSnaps: p, containScroll: m, watchResize: v, watchSlides: b, watchDrag: E, watchFocus: C} = s
      , T = 2
      , P = Zj()
      , R = P.measure(t)
      , M = n.map(P.measure)
      , F = Yj(l, u)
      , L = F.measureSize(R)
      , W = Jj(L)
      , D = Gj(a, L)
      , K = !d && !!m
      , U = d || !!m
      , {slideSizes: H, slideSizesWithGaps: k, startGap: A, endGap: I} = mL(F, R, M, n, U, i)
      , $ = gL(F, L, x, d, R, M, A, I, T)
      , {snaps: B, snapsAligned: Y} = aL(F, D, R, M, $)
      , G = -tn(B) + tn(k)
      , {snapsContained: oe, scrollContainLimit: Se} = rL(L, G, Y, m, T)
      , X = K ? oe : Y
      , {limit: be} = iL(G, X, d)
      , Oe = K1(Ho(X), c, d)
      , Pe = Oe.clone()
      , ne = Po(n)
      , z = ({dragHandler: Ft, scrollBody: ys, scrollBounds: ci, options: {loop: _n}}) => {
        _n || ci.constrain(Ft.pointerDown()),
        ys.seek()
    }
      , ee = ({scrollBody: Ft, translate: ys, location: ci, offsetLocation: _n, previousLocation: zn, scrollLooper: Qo, slideLooper: Bn, dragHandler: fu, animation: hu, eventHandler: vs, scrollBounds: Yo, options: {loop: Xo}}, di) => {
        const Vt = Ft.settled()
          , pu = !Yo.shouldConstrain()
          , Q = Xo ? Vt : Vt && pu
          , ie = Q && !fu.pointerDown();
        ie && hu.stop();
        const ae = ci.get() * di + zn.get() * (1 - di);
        _n.set(ae),
        Xo && (Qo.loop(Ft.direction()),
        Bn.loop()),
        ys.to(_n.get()),
        ie && vs.emit("settle"),
        Q || vs.emit("scroll")
    }
      , ce = Qj(r, i, () => z(gs), Ft => ee(gs, Ft))
      , Ne = .68
      , Xe = X[Oe.get()]
      , pt = Os(Xe)
      , mt = Os(Xe)
      , qe = Os(Xe)
      , an = Os(Xe)
      , Ot = tL(pt, qe, mt, an, f, Ne)
      , ui = uL(d, X, G, be, an)
      , It = cL(ce, Oe, Pe, Ot, ui, an, o)
      , Ko = oL(be)
      , Go = Ao()
      , ot = pL(t, n, o, g)
      , {slideRegistry: Sn} = lL(K, m, X, Se, $, ne)
      , du = dL(e, n, Sn, It, Ot, Go, o, C)
      , gs = {
        ownerDocument: r,
        ownerWindow: i,
        eventHandler: o,
        containerRect: R,
        slideRects: M,
        animation: ce,
        axis: F,
        dragHandler: Xj(F, e, r, i, an, qj(F, i), pt, ce, It, Ot, ui, Oe, o, W, h, y, p, Ne, E),
        eventStore: Go,
        percentOfView: W,
        index: Oe,
        indexPrevious: Pe,
        limit: be,
        location: pt,
        offsetLocation: qe,
        previousLocation: mt,
        options: s,
        resizeHandler: eL(t, o, i, n, F, v, P),
        scrollBody: Ot,
        scrollBounds: nL(be, qe, an, Ot, W),
        scrollLooper: sL(G, be, qe, [pt, qe, mt, an]),
        scrollProgress: Ko,
        scrollSnapList: X.map(Ko.get),
        scrollSnaps: X,
        scrollTarget: ui,
        scrollTo: It,
        slideLooper: fL(F, L, G, H, k, B, X, qe, n),
        slideFocus: du,
        slidesHandler: hL(t, o, b),
        slidesInView: ot,
        slideIndexes: ne,
        slideRegistry: Sn,
        slidesToScroll: $,
        target: an,
        translate: G1(F, t)
    };
    return gs
}
function vL() {
    let e = {}, t;
    function n(u) {
        t = u
    }
    function r(u) {
        return e[u] || []
    }
    function i(u) {
        return r(u).forEach(c => c(t, u)),
        l
    }
    function s(u, c) {
        return e[u] = r(u).concat([c]),
        l
    }
    function o(u, c) {
        return e[u] = r(u).filter(d => d !== c),
        l
    }
    function a() {
        e = {}
    }
    const l = {
        init: n,
        emit: i,
        off: o,
        on: s,
        clear: a
    };
    return l
}
const xL = {
    align: "center",
    axis: "x",
    container: null,
    slides: null,
    containScroll: "trimSnaps",
    direction: "ltr",
    slidesToScroll: 1,
    inViewThreshold: 0,
    breakpoints: {},
    dragFree: !1,
    dragThreshold: 10,
    loop: !1,
    skipSnaps: !1,
    duration: 25,
    startIndex: 0,
    active: !0,
    watchDrag: !0,
    watchResize: !0,
    watchSlides: !0,
    watchFocus: !0
};
function wL(e) {
    function t(s, o) {
        return H1(s, o || {})
    }
    function n(s) {
        const o = s.breakpoints || {}
          , a = ko(o).filter(l => e.matchMedia(l).matches).map(l => o[l]).reduce( (l, u) => t(l, u), {});
        return t(s, a)
    }
    function r(s) {
        return s.map(o => ko(o.breakpoints || {})).reduce( (o, a) => o.concat(a), []).map(e.matchMedia)
    }
    return {
        mergeOptions: t,
        optionsAtMedia: n,
        optionsMediaQueries: r
    }
}
function SL(e) {
    let t = [];
    function n(s, o) {
        return t = o.filter( ({options: a}) => e.optionsAtMedia(a).active !== !1),
        t.forEach(a => a.init(s, e)),
        o.reduce( (a, l) => Object.assign(a, {
            [l.name]: l
        }), {})
    }
    function r() {
        t = t.filter(s => s.destroy())
    }
    return {
        init: n,
        destroy: r
    }
}
function Ml(e, t, n) {
    const r = e.ownerDocument
      , i = r.defaultView
      , s = wL(i)
      , o = SL(s)
      , a = Ao()
      , l = vL()
      , {mergeOptions: u, optionsAtMedia: c, optionsMediaQueries: d} = s
      , {on: f, off: h, emit: y} = l
      , g = F;
    let x = !1, p, m = u(xL, Ml.globalOptions), v = u(m), b = [], E, C, T;
    function P() {
        const {container: ne, slides: z} = v;
        C = (Kd(ne) ? e.querySelector(ne) : ne) || e.children[0];
        const ce = Kd(z) ? C.querySelectorAll(z) : z;
        T = [].slice.call(ce || C.children)
    }
    function R(ne) {
        const z = yL(e, C, T, r, i, ne, l);
        if (ne.loop && !z.slideLooper.canLoop()) {
            const ee = Object.assign({}, ne, {
                loop: !1
            });
            return R(ee)
        }
        return z
    }
    function M(ne, z) {
        x || (m = u(m, ne),
        v = c(m),
        b = z || b,
        P(),
        p = R(v),
        d([m, ...b.map( ({options: ee}) => ee)]).forEach(ee => a.add(ee, "change", F)),
        v.active && (p.translate.to(p.location.get()),
        p.animation.init(),
        p.slidesInView.init(),
        p.slideFocus.init(Pe),
        p.eventHandler.init(Pe),
        p.resizeHandler.init(Pe),
        p.slidesHandler.init(Pe),
        p.options.loop && p.slideLooper.loop(),
        C.offsetParent && T.length && p.dragHandler.init(Pe),
        E = o.init(Pe, b)))
    }
    function F(ne, z) {
        const ee = $();
        L(),
        M(u({
            startIndex: ee
        }, ne), z),
        l.emit("reInit")
    }
    function L() {
        p.dragHandler.destroy(),
        p.eventStore.clear(),
        p.translate.clear(),
        p.slideLooper.clear(),
        p.resizeHandler.destroy(),
        p.slidesHandler.destroy(),
        p.slidesInView.destroy(),
        p.animation.destroy(),
        o.destroy(),
        a.clear()
    }
    function W() {
        x || (x = !0,
        a.clear(),
        L(),
        l.emit("destroy"),
        l.clear())
    }
    function D(ne, z, ee) {
        !v.active || x || (p.scrollBody.useBaseFriction().useDuration(z === !0 ? 0 : v.duration),
        p.scrollTo.index(ne, ee || 0))
    }
    function K(ne) {
        const z = p.index.add(1).get();
        D(z, ne, -1)
    }
    function U(ne) {
        const z = p.index.add(-1).get();
        D(z, ne, 1)
    }
    function H() {
        return p.index.add(1).get() !== $()
    }
    function k() {
        return p.index.add(-1).get() !== $()
    }
    function A() {
        return p.scrollSnapList
    }
    function I() {
        return p.scrollProgress.get(p.offsetLocation.get())
    }
    function $() {
        return p.index.get()
    }
    function B() {
        return p.indexPrevious.get()
    }
    function Y() {
        return p.slidesInView.get()
    }
    function G() {
        return p.slidesInView.get(!1)
    }
    function oe() {
        return E
    }
    function Se() {
        return p
    }
    function X() {
        return e
    }
    function be() {
        return C
    }
    function Oe() {
        return T
    }
    const Pe = {
        canScrollNext: H,
        canScrollPrev: k,
        containerNode: be,
        internalEngine: Se,
        destroy: W,
        off: h,
        on: f,
        emit: y,
        plugins: oe,
        previousScrollSnap: B,
        reInit: g,
        rootNode: X,
        scrollNext: K,
        scrollPrev: U,
        scrollProgress: I,
        scrollSnapList: A,
        scrollTo: D,
        selectedScrollSnap: $,
        slideNodes: Oe,
        slidesInView: Y,
        slidesNotInView: G
    };
    return M(t, n),
    setTimeout( () => l.emit("init"), 0),
    Pe
}
Ml.globalOptions = void 0;
function Bh(e={}, t=[]) {
    const n = S.useRef(e)
      , r = S.useRef(t)
      , [i,s] = S.useState()
      , [o,a] = S.useState()
      , l = S.useCallback( () => {
        i && i.reInit(n.current, r.current)
    }
    , [i]);
    return S.useEffect( () => {
        Fh(n.current, e) || (n.current = e,
        l())
    }
    , [e, l]),
    S.useEffect( () => {
        Wj(r.current, t) || (r.current = t,
        l())
    }
    , [t, l]),
    S.useEffect( () => {
        if (Uj() && o) {
            Ml.globalOptions = Bh.globalOptions;
            const u = Ml(o, n.current, r.current);
            return s(u),
            () => u.destroy()
        } else
            s(void 0)
    }
    , [o, s]),
    [a, i]
}
Bh.globalOptions = void 0;
const $h = ({product: e}) => w.jsxs("div", {
    className: "card-clinical group flex flex-col overflow-hidden",
    children: [w.jsx(Rn, {
        to: `/product/${e.slug}`,
        className: "block overflow-hidden bg-clinical-bg p-6",
        children: w.jsx("img", {
            src: e.image,
            alt: e.name,
            className: "w-full h-64 object-contain transition-transform duration-500 group-hover:scale-105",
            loading: "lazy"
        })
    }), w.jsxs("div", {
        className: "flex flex-col flex-1 p-5 gap-3",
        children: [w.jsxs("div", {
            className: "flex items-center justify-between",
            children: [w.jsx("span", {
                className: "text-xs font-semibold uppercase tracking-wider text-badge-foreground bg-badge rounded-full px-3 py-1",
                children: e.category
            }), w.jsx("span", {
                className: "text-xs text-muted-foreground",
                children: e.dosage
            })]
        }), w.jsx(Rn, {
            to: `/product/${e.slug}`,
            children: w.jsx("h3", {
                className: "text-lg font-bold text-foreground group-hover:text-primary transition-colors",
                children: e.name
            })
        }), w.jsx("p", {
            className: "text-sm text-muted-foreground leading-relaxed flex-1",
            children: e.shortBenefit
        }), w.jsxs("div", {
            className: "flex items-center justify-between pt-2",
            children: [w.jsxs("span", {
                className: "text-xl font-extrabold text-foreground",
                children: ["$", e.price.toFixed(2)]
            }), w.jsxs(Nt, {
                variant: "cart",
                size: "sm",
                children: [w.jsx(ql, {
                    className: "h-4 w-4"
                }), "Add to Cart"]
            })]
        })]
    })]
})
  , bL = "/assets/product-bpc157-Jq1cGEJY.jpg"
  , EL = "/assets/product-semax-BUbF9I65.png"
  , CL = "/assets/product-tb500-De_ccA8k.jpg"
  , TL = "/assets/product-tirzepatide-hLG8Ut-h.jpg"
  , PL = "/assets/product-5amino-Bw16ByQK.png"
  , kL = "/assets/product-motsc-glFforIP.png"
  , AL = "/assets/product-ss31-BNtdRphP.png"
  , RL = "/assets/product-oxytocin-Bek_9oQM.png"
  , NL = "/assets/product-hcg-2nw5yXQi.png"
  , ML = "/assets/product-melanotan-CaaNBNfj.png"
  , Zr = [{
    id: "1",
    name: "BPC-157",
    slug: "bpc-157",
    price: 49.99,
    image: bL,
    shortBenefit: "Supports tissue repair & gut health",
    category: "Recovery",
    dosage: "10mg",
    form: "Lyophilized Powder",
    inStock: !0,
    description: "BPC-157 is a pentadecapeptide composed of 15 amino acids. It is a partial sequence of body protection compound (BPC) that is discovered in and isolated from human gastric juice. Research suggests it accelerates healing of many different wounds, including tendon-to-bone healing and damaged ligaments.",
    research: "Studies have demonstrated BPC-157's potential in accelerating wound healing, protecting organs, and preventing ulcers. It has shown cytoprotective and wound healing properties in research models.",
    reviews: [{
        author: "Dr. M. Chen",
        rating: 5,
        text: "Exceptional purity. Consistent results across multiple research applications.",
        date: "2025-12-15"
    }, {
        author: "Research Lab TX",
        rating: 5,
        text: "Third-party verified purity of 99.2%. Excellent for our peptide studies.",
        date: "2025-11-28"
    }, {
        author: "J. Williams, PhD",
        rating: 4,
        text: "Good quality product with reliable results. Would recommend for research.",
        date: "2025-10-10"
    }]
}, {
    id: "2",
    name: "Semax",
    slug: "semax",
    price: 44.99,
    image: EL,
    shortBenefit: "Cognitive enhancement & neuroprotection",
    category: "Cognitive",
    dosage: "10mg",
    form: "Lyophilized Powder",
    inStock: !0,
    description: "Semax is a synthetic peptide derived from ACTH (adrenocorticotropic hormone). Originally developed in Russia for cognitive enhancement, it has been studied for its neuroprotective and nootropic properties.",
    research: "Research indicates Semax may enhance BDNF expression, support cognitive function under stress, and exhibit neuroprotective properties in various models.",
    reviews: [{
        author: "Neuro Research Inc",
        rating: 5,
        text: "High purity, ideal for our neurological studies.",
        date: "2025-11-20"
    }, {
        author: "Dr. A. Petrov",
        rating: 5,
        text: "Consistent quality across batches. Excellent supplier.",
        date: "2025-10-05"
    }]
}, {
    id: "3",
    name: "SS-31",
    slug: "ss-31",
    price: 59.99,
    image: AL,
    shortBenefit: "Mitochondrial support & cellular energy",
    category: "Anti-Aging",
    dosage: "10mg",
    form: "Lyophilized Powder",
    inStock: !0,
    description: "SS-31 (Elamipretide) is a mitochondria-targeted peptide that selectively concentrates in the inner mitochondrial membrane. It has been studied for its ability to optimize mitochondrial function.",
    research: "Clinical research has explored SS-31's role in mitochondrial dysfunction, heart failure, and age-related conditions. It targets cardiolipin in the inner mitochondrial membrane.",
    reviews: [{
        author: "Aging Research Lab",
        rating: 5,
        text: "Outstanding quality for mitochondrial studies.",
        date: "2025-12-01"
    }]
}, {
    id: "4",
    name: "TB-500",
    slug: "tb-500",
    price: 54.99,
    image: CL,
    shortBenefit: "Wound healing & recovery support",
    category: "Recovery",
    dosage: "10mg",
    form: "Lyophilized Powder",
    inStock: !0,
    description: "TB-500 is a synthetic fraction of the protein thymosin beta-4. It has been studied for its role in promoting angiogenesis, wound healing, and cellular migration.",
    research: "Research suggests TB-500 promotes cell migration, blood vessel growth, and wound repair through upregulation of actin.",
    reviews: [{
        author: "Sports Medicine Lab",
        rating: 5,
        text: "High-grade product for our recovery research.",
        date: "2025-11-15"
    }, {
        author: "Dr. R. Hayes",
        rating: 4,
        text: "Reliable and consistent quality.",
        date: "2025-10-22"
    }]
}, {
    id: "5",
    name: "Tirzepatide",
    slug: "tirzepatide",
    price: 89.99,
    image: TL,
    shortBenefit: "Metabolic research & glucose regulation",
    category: "Metabolic",
    dosage: "10mg",
    form: "Lyophilized Powder",
    inStock: !0,
    description: "Tirzepatide is a dual GIP and GLP-1 receptor agonist being studied for metabolic research applications. It has shown significant promise in glucose regulation studies.",
    research: "Clinical trials have demonstrated Tirzepatide's efficacy in glycemic control and weight management through its dual incretin mechanism.",
    reviews: [{
        author: "Metabolic Research Center",
        rating: 5,
        text: "Excellent purity for our metabolic studies.",
        date: "2025-12-10"
    }]
}, {
    id: "6",
    name: "5-Amino-1MQ",
    slug: "5-amino-1mq",
    price: 64.99,
    image: PL,
    shortBenefit: "Fat metabolism & energy research",
    category: "Metabolic",
    dosage: "10mg",
    form: "Lyophilized Powder",
    inStock: !0,
    description: "5-Amino-1MQ is a small molecule that inhibits NNMT (nicotinamide N-methyltransferase). It has been studied for its role in fat cell metabolism and energy regulation.",
    research: "Studies indicate 5-Amino-1MQ may reduce fat cell size, increase cellular energy expenditure, and activate SAM-dependent pathways.",
    reviews: [{
        author: "Obesity Research Lab",
        rating: 5,
        text: "Reliable product for our NNMT inhibition studies.",
        date: "2025-11-30"
    }]
}, {
    id: "7",
    name: "MOTS-C",
    slug: "mots-c",
    price: 69.99,
    image: kL,
    shortBenefit: "Exercise mimetic & longevity research",
    category: "Anti-Aging",
    dosage: "10mg",
    form: "Lyophilized Powder",
    inStock: !0,
    description: "MOTS-C is a mitochondrial-derived peptide that has been identified as an exercise mimetic. It plays a role in metabolic homeostasis and longevity research.",
    research: "Research has shown MOTS-C enhances glucose metabolism, improves exercise capacity, and may play a role in aging regulation.",
    reviews: [{
        author: "Longevity Institute",
        rating: 5,
        text: "Premium quality for our aging research programs.",
        date: "2025-12-05"
    }]
}, {
    id: "8",
    name: "Melanotan II",
    slug: "melanotan-ii",
    price: 39.99,
    image: ML,
    shortBenefit: "Melanocortin receptor research",
    category: "Research",
    dosage: "10mg",
    form: "Lyophilized Powder",
    inStock: !0,
    description: "Melanotan II is a synthetic analog of alpha-melanocyte stimulating hormone (α-MSH). It is used in research studying melanocortin receptors.",
    research: "Studies have explored Melanotan II's interaction with melanocortin receptors and its potential implications in dermatological research.",
    reviews: [{
        author: "Dermatology Lab",
        rating: 4,
        text: "Good purity for our melanocortin receptor studies.",
        date: "2025-11-18"
    }]
}, {
    id: "9",
    name: "HCG 5000iu",
    slug: "hcg-5000iu",
    price: 74.99,
    image: NL,
    shortBenefit: "Reproductive & hormonal research",
    category: "Hormonal",
    dosage: "5000IU",
    form: "Lyophilized Powder",
    inStock: !0,
    description: "Human Chorionic Gonadotropin (HCG) is a hormone used extensively in reproductive and hormonal research applications.",
    research: "HCG has been widely studied for its role in reproductive biology, hormonal regulation, and related research applications.",
    reviews: [{
        author: "Reproductive Research Lab",
        rating: 5,
        text: "Consistent potency and quality.",
        date: "2025-12-08"
    }]
}, {
    id: "10",
    name: "Oxytocin 2mg",
    slug: "oxytocin-2mg",
    price: 34.99,
    image: RL,
    shortBenefit: "Social behavior & bonding research",
    category: "Research",
    dosage: "2mg",
    form: "Lyophilized Powder",
    inStock: !0,
    description: "Oxytocin is a neuropeptide involved in social bonding, trust, and reproductive behaviors. It is widely used in behavioral and neuroscience research.",
    research: "Extensive research has explored Oxytocin's role in social cognition, anxiety reduction, and bonding behaviors across multiple species.",
    reviews: [{
        author: "Behavioral Science Lab",
        rating: 5,
        text: "Excellent for our social cognition studies.",
        date: "2025-11-25"
    }]
}]
  , jL = () => {
    const [e,t] = Bh({
        loop: !0,
        align: "start",
        slidesToScroll: 1
    })
      , n = S.useCallback( () => t == null ? void 0 : t.scrollPrev(), [t])
      , r = S.useCallback( () => t == null ? void 0 : t.scrollNext(), [t]);
    return w.jsx("section", {
        className: "py-20 bg-clinical-bg border-y border-clinical-border",
        children: w.jsxs("div", {
            className: "container",
            children: [w.jsxs("div", {
                className: "flex items-end justify-between mb-10",
                children: [w.jsxs("div", {
                    children: [w.jsx("h2", {
                        className: "text-3xl md:text-4xl font-extrabold text-foreground mb-2",
                        children: "Best Sellers"
                    }), w.jsx("p", {
                        className: "text-muted-foreground",
                        children: "Our most popular research peptides, chosen by leading labs."
                    })]
                }), w.jsxs("div", {
                    className: "hidden sm:flex gap-2",
                    children: [w.jsx(Nt, {
                        variant: "outline",
                        size: "icon",
                        onClick: n,
                        "aria-label": "Previous slide",
                        children: w.jsx(PC, {
                            className: "h-5 w-5"
                        })
                    }), w.jsx(Nt, {
                        variant: "outline",
                        size: "icon",
                        onClick: r,
                        "aria-label": "Next slide",
                        children: w.jsx(kC, {
                            className: "h-5 w-5"
                        })
                    })]
                })]
            }), w.jsx("div", {
                className: "overflow-hidden",
                ref: e,
                children: w.jsx("div", {
                    className: "flex gap-6",
                    children: Zr.slice(0, 8).map(i => w.jsx("div", {
                        className: "flex-[0_0_280px] sm:flex-[0_0_300px] lg:flex-[0_0_320px] min-w-0",
                        children: w.jsx($h, {
                            product: i
                        })
                    }, i.id))
                })
            })]
        })
    })
}
  , LL = ["All", ...new Set(Zr.map(e => e.category))]
  , DL = () => {
    const [e,t] = S.useState("All")
      , n = e === "All" ? Zr : Zr.filter(r => r.category === e);
    return w.jsx("section", {
        id: "products",
        className: "py-20 bg-background",
        children: w.jsxs("div", {
            className: "container",
            children: [w.jsxs("div", {
                className: "text-center mb-12",
                children: [w.jsx("h2", {
                    className: "text-3xl md:text-4xl font-extrabold text-foreground mb-4",
                    children: "Featured Peptides"
                }), w.jsx("p", {
                    className: "text-muted-foreground max-w-2xl mx-auto",
                    children: "Every product is third-party tested and ships with a Certificate of Analysis. For research use only."
                })]
            }), w.jsx("div", {
                className: "flex flex-wrap justify-center gap-2 mb-10",
                children: LL.map(r => w.jsx("button", {
                    onClick: () => t(r),
                    className: `px-4 py-2 rounded-full text-sm font-medium transition-all ${e === r ? "bg-primary text-primary-foreground shadow-sm" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"}`,
                    children: r
                }, r))
            }), w.jsx(ss.div, {
                layout: !0,
                className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6",
                children: n.map( (r, i) => w.jsx(ss.div, {
                    layout: !0,
                    initial: {
                        opacity: 0,
                        y: 20
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    transition: {
                        duration: .4,
                        delay: i * .05
                    },
                    children: w.jsx($h, {
                        product: r
                    })
                }, r.id))
            })]
        })
    })
}
  , OL = [{
    name: "Dr. Sarah Mitchell",
    role: "Research Director, BioScience Labs",
    text: "Helix Labs consistently delivers peptides with exceptional purity. Their COAs are thorough and reliable. Our go-to supplier for all research applications.",
    rating: 5
}, {
    name: "Prof. James Thornton",
    role: "University of Texas, Dept. of Biochemistry",
    text: "The quality of BPC-157 and TB-500 from Helix Labs has been instrumental in our tissue regeneration studies. Outstanding consistency batch to batch.",
    rating: 5
}, {
    name: "Dr. Anika Patel",
    role: "Neuroscience Researcher",
    text: "We switched to Helix Labs for our Semax and MOTS-C supply. The difference in purity is noticeable. Fast shipping and excellent customer support.",
    rating: 5
}]
  , IL = () => w.jsx("section", {
    className: "py-20 bg-background",
    children: w.jsxs("div", {
        className: "container",
        children: [w.jsxs("div", {
            className: "text-center mb-12",
            children: [w.jsx("h2", {
                className: "text-3xl md:text-4xl font-extrabold text-foreground mb-4",
                children: "Trusted by Researchers"
            }), w.jsx("p", {
                className: "text-muted-foreground max-w-xl mx-auto",
                children: "Leading labs and institutions rely on Helix Labs for their peptide research needs."
            })]
        }), w.jsx("div", {
            className: "grid md:grid-cols-3 gap-6",
            children: OL.map( (e, t) => w.jsxs("div", {
                className: "card-clinical p-6 flex flex-col gap-4",
                children: [w.jsx("div", {
                    className: "flex gap-1",
                    children: Array.from({
                        length: e.rating
                    }).map( (n, r) => w.jsx(ud, {
                        className: "h-4 w-4 fill-primary text-primary"
                    }, r))
                }), w.jsxs("p", {
                    className: "text-sm text-foreground leading-relaxed flex-1",
                    children: ['"', e.text, '"']
                }), w.jsxs("div", {
                    children: [w.jsx("p", {
                        className: "text-sm font-bold text-foreground",
                        children: e.name
                    }), w.jsx("p", {
                        className: "text-xs text-muted-foreground",
                        children: e.role
                    })]
                })]
            }, t))
        })]
    })
})
  , FL = () => {
    const [e,t] = S.useState("");
    return w.jsx("section", {
        className: "py-20 bg-clinical-bg border-t border-clinical-border",
        children: w.jsxs("div", {
            className: "container max-w-2xl text-center",
            children: [w.jsx("div", {
                className: "h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-6",
                children: w.jsx(RC, {
                    className: "h-6 w-6 text-primary"
                })
            }), w.jsx("h2", {
                className: "text-3xl font-extrabold text-foreground mb-3",
                children: "Stay Ahead in Research"
            }), w.jsx("p", {
                className: "text-muted-foreground mb-8",
                children: "Get 10% off your first order plus exclusive access to new product launches and research updates."
            }), w.jsxs("form", {
                onSubmit: n => {
                    n.preventDefault(),
                    t("")
                }
                ,
                className: "flex flex-col sm:flex-row gap-3 max-w-md mx-auto",
                children: [w.jsx("input", {
                    type: "email",
                    value: e,
                    onChange: n => t(n.target.value),
                    placeholder: "Enter your email",
                    className: "flex-1 h-12 px-4 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring",
                    required: !0
                }), w.jsx(Nt, {
                    variant: "hero",
                    size: "lg",
                    type: "submit",
                    children: "Subscribe"
                })]
            }), w.jsx("p", {
                className: "text-xs text-muted-foreground mt-4",
                children: "No spam. Unsubscribe anytime. For research professionals only."
            })]
        })
    })
}
  , Qd = () => w.jsx("footer", {
    className: "bg-foreground text-background/80 py-16",
    children: w.jsxs("div", {
        className: "container",
        children: [w.jsxs("div", {
            className: "grid grid-cols-2 md:grid-cols-4 gap-8 mb-12",
            children: [w.jsxs("div", {
                className: "col-span-2 md:col-span-1",
                children: [w.jsxs("div", {
                    className: "flex items-center gap-2 mb-4",
                    children: [w.jsx(ex, {
                        className: "h-6 w-6 text-primary"
                    }), w.jsx("span", {
                        className: "text-lg font-extrabold text-background",
                        children: "HELIX LABS"
                    })]
                }), w.jsx("p", {
                    className: "text-sm text-background/60 leading-relaxed",
                    children: "Premium research-grade peptides. Every batch third-party tested for purity and potency."
                })]
            }), w.jsxs("div", {
                children: [w.jsx("h4", {
                    className: "text-sm font-bold text-background mb-4 uppercase tracking-wider",
                    children: "Shop"
                }), w.jsxs("ul", {
                    className: "space-y-2 text-sm",
                    children: [w.jsx("li", {
                        children: w.jsx(Rn, {
                            to: "/#products",
                            className: "hover:text-primary transition-colors",
                            children: "All Peptides"
                        })
                    }), w.jsx("li", {
                        children: w.jsx(Rn, {
                            to: "/#products",
                            className: "hover:text-primary transition-colors",
                            children: "Recovery"
                        })
                    }), w.jsx("li", {
                        children: w.jsx(Rn, {
                            to: "/#products",
                            className: "hover:text-primary transition-colors",
                            children: "Cognitive"
                        })
                    }), w.jsx("li", {
                        children: w.jsx(Rn, {
                            to: "/#products",
                            className: "hover:text-primary transition-colors",
                            children: "Anti-Aging"
                        })
                    })]
                })]
            }), w.jsxs("div", {
                children: [w.jsx("h4", {
                    className: "text-sm font-bold text-background mb-4 uppercase tracking-wider",
                    children: "Company"
                }), w.jsxs("ul", {
                    className: "space-y-2 text-sm",
                    children: [w.jsx("li", {
                        children: w.jsx("a", {
                            href: "#",
                            className: "hover:text-primary transition-colors",
                            children: "About Us"
                        })
                    }), w.jsx("li", {
                        children: w.jsx("a", {
                            href: "#",
                            className: "hover:text-primary transition-colors",
                            children: "Lab Testing"
                        })
                    }), w.jsx("li", {
                        children: w.jsx("a", {
                            href: "#",
                            className: "hover:text-primary transition-colors",
                            children: "Certificates"
                        })
                    }), w.jsx("li", {
                        children: w.jsx("a", {
                            href: "#",
                            className: "hover:text-primary transition-colors",
                            children: "Contact"
                        })
                    })]
                })]
            }), w.jsxs("div", {
                children: [w.jsx("h4", {
                    className: "text-sm font-bold text-background mb-4 uppercase tracking-wider",
                    children: "Support"
                }), w.jsxs("ul", {
                    className: "space-y-2 text-sm",
                    children: [w.jsx("li", {
                        children: w.jsx("a", {
                            href: "#",
                            className: "hover:text-primary transition-colors",
                            children: "Shipping Info"
                        })
                    }), w.jsx("li", {
                        children: w.jsx("a", {
                            href: "#",
                            className: "hover:text-primary transition-colors",
                            children: "Returns"
                        })
                    }), w.jsx("li", {
                        children: w.jsx("a", {
                            href: "#",
                            className: "hover:text-primary transition-colors",
                            children: "FAQ"
                        })
                    }), w.jsx("li", {
                        children: w.jsx("a", {
                            href: "#",
                            className: "hover:text-primary transition-colors",
                            children: "Privacy Policy"
                        })
                    })]
                })]
            })]
        }), w.jsxs("div", {
            className: "border-t border-background/10 pt-8",
            children: [w.jsxs("p", {
                className: "text-xs text-background/40 text-center leading-relaxed max-w-3xl mx-auto",
                children: [w.jsx("strong", {
                    children: "Disclaimer:"
                }), " Products sold by Helix Labs are intended for laboratory and research use only. They are not intended for human consumption. By purchasing, you agree that these products will be used solely for research purposes. All products are sold as research chemicals only."]
            }), w.jsxs("p", {
                className: "text-xs text-background/30 text-center mt-4",
                children: ["© ", new Date().getFullYear(), " Helix Labs. All rights reserved."]
            })]
        })]
    })
})
  , VL = () => w.jsxs("div", {
    className: "min-h-screen bg-background",
    children: [w.jsx(bd, {}), w.jsxs("main", {
        children: [w.jsx(_j, {}), w.jsx(Bj, {}), w.jsx(jL, {}), w.jsx(DL, {}), w.jsx(IL, {}), w.jsx(FL, {})]
    }), w.jsx(Qd, {})]
})
  , _L = ({product: e, qty: t, onQtyChange: n, triggerRef: r}) => {
    const [i,s] = S.useState(!1);
    return S.useEffect( () => {
        const o = r.current;
        if (!o)
            return;
        const a = new IntersectionObserver( ([l]) => s(!l.isIntersecting),{
            threshold: 0
        });
        return a.observe(o),
        () => a.disconnect()
    }
    , [r]),
    i ? w.jsx("div", {
        className: "fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-t border-border shadow-lg animate-fade-up",
        children: w.jsxs("div", {
            className: "container flex items-center justify-between py-3 gap-4",
            children: [w.jsxs("div", {
                className: "hidden sm:flex items-center gap-3 min-w-0",
                children: [w.jsx("img", {
                    src: e.image,
                    alt: e.name,
                    className: "h-10 w-10 object-contain rounded"
                }), w.jsxs("div", {
                    className: "min-w-0",
                    children: [w.jsx("p", {
                        className: "text-sm font-bold text-foreground truncate",
                        children: e.name
                    }), w.jsxs("p", {
                        className: "text-sm font-semibold text-primary",
                        children: ["$", e.price.toFixed(2)]
                    })]
                })]
            }), w.jsxs("div", {
                className: "flex items-center gap-3 ml-auto",
                children: [w.jsxs("div", {
                    className: "flex items-center border border-input rounded-lg",
                    children: [w.jsx("button", {
                        onClick: () => n(Math.max(1, t - 1)),
                        className: "h-10 w-10 flex items-center justify-center hover:bg-muted transition-colors rounded-l-lg",
                        children: w.jsx(tx, {
                            className: "h-3.5 w-3.5"
                        })
                    }), w.jsx("span", {
                        className: "h-10 w-10 flex items-center justify-center font-semibold text-sm text-foreground border-x border-input",
                        children: t
                    }), w.jsx("button", {
                        onClick: () => n(t + 1),
                        className: "h-10 w-10 flex items-center justify-center hover:bg-muted transition-colors rounded-r-lg",
                        children: w.jsx(nx, {
                            className: "h-3.5 w-3.5"
                        })
                    })]
                }), w.jsxs(Nt, {
                    variant: "hero",
                    size: "lg",
                    children: [w.jsx(ql, {
                        className: "h-4 w-4"
                    }), "Add to Cart — $", (e.price * t).toFixed(2)]
                })]
            })]
        })
    }) : null
}
  , zL = ["Description", "Research", "Reviews", "Shipping"]
  , BL = () => {
    const {slug: e} = x2()
      , t = Zr.find(l => l.slug === e)
      , [n,r] = S.useState(1)
      , [i,s] = S.useState("Description")
      , o = S.useRef(null);
    if (!t)
        return w.jsxs("div", {
            className: "min-h-screen bg-background",
            children: [w.jsx(bd, {}), w.jsxs("div", {
                className: "container py-20 text-center",
                children: [w.jsx("h1", {
                    className: "text-2xl font-bold text-foreground",
                    children: "Product not found"
                }), w.jsx(Rn, {
                    to: "/",
                    className: "text-primary mt-4 inline-block",
                    children: "← Back to shop"
                })]
            }), w.jsx(Qd, {})]
        });
    const a = Zr.filter(l => l.id !== t.id && l.category === t.category).slice(0, 4);
    if (a.length < 4) {
        const l = Zr.filter(u => u.id !== t.id && !a.includes(u)).slice(0, 4 - a.length);
        a.push(...l)
    }
    return w.jsxs("div", {
        className: "min-h-screen bg-background",
        children: [w.jsx(bd, {}), w.jsxs("main", {
            children: [w.jsxs("div", {
                className: "container py-8",
                children: [w.jsxs(Rn, {
                    to: "/",
                    className: "inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8",
                    children: [w.jsx(bC, {
                        className: "h-4 w-4"
                    }), " Back to all peptides"]
                }), w.jsxs("div", {
                    className: "grid lg:grid-cols-2 gap-12 mb-20",
                    children: [w.jsx(ss.div, {
                        initial: {
                            opacity: 0
                        },
                        animate: {
                            opacity: 1
                        },
                        className: "bg-clinical-bg rounded-2xl p-8 flex items-center justify-center border border-clinical-border",
                        children: w.jsx("img", {
                            src: t.image,
                            alt: t.name,
                            className: "max-h-[500px] object-contain"
                        })
                    }), w.jsxs(ss.div, {
                        initial: {
                            opacity: 0,
                            x: 20
                        },
                        animate: {
                            opacity: 1,
                            x: 0
                        },
                        transition: {
                            delay: .1
                        },
                        className: "space-y-6",
                        children: [w.jsxs("div", {
                            children: [w.jsx("span", {
                                className: "text-xs font-semibold uppercase tracking-wider text-badge-foreground bg-badge rounded-full px-3 py-1",
                                children: t.category
                            }), w.jsx("h1", {
                                className: "text-3xl md:text-4xl font-extrabold text-foreground mt-3",
                                children: t.name
                            }), w.jsxs("p", {
                                className: "text-muted-foreground mt-1",
                                children: [t.dosage, " • ", t.form]
                            })]
                        }), w.jsxs("div", {
                            className: "flex items-center gap-2",
                            children: [w.jsx("div", {
                                className: "flex gap-0.5",
                                children: Array.from({
                                    length: 5
                                }).map( (l, u) => w.jsx(ud, {
                                    className: "h-4 w-4 fill-primary text-primary"
                                }, u))
                            }), w.jsxs("span", {
                                className: "text-sm text-muted-foreground",
                                children: ["(", t.reviews.length, " reviews)"]
                            })]
                        }), w.jsxs("p", {
                            className: "text-3xl font-extrabold text-foreground",
                            children: ["$", t.price.toFixed(2)]
                        }), w.jsxs("div", {
                            className: "flex items-center gap-2 text-sm",
                            children: [w.jsx(TC, {
                                className: "h-4 w-4 text-trust"
                            }), w.jsx("span", {
                                className: "text-trust font-medium",
                                children: "In Stock"
                            }), w.jsx("span", {
                                className: "text-muted-foreground",
                                children: "• Ready to ship"
                            })]
                        }), w.jsxs("p", {
                            className: "text-sm text-muted-foreground leading-relaxed",
                            children: [t.shortBenefit, ". For research use only."]
                        }), w.jsxs("div", {
                            ref: o,
                            className: "flex items-center gap-4",
                            children: [w.jsxs("div", {
                                className: "flex items-center border border-input rounded-lg",
                                children: [w.jsx("button", {
                                    onClick: () => r(Math.max(1, n - 1)),
                                    className: "h-12 w-12 flex items-center justify-center hover:bg-muted transition-colors rounded-l-lg",
                                    children: w.jsx(tx, {
                                        className: "h-4 w-4"
                                    })
                                }), w.jsx("span", {
                                    className: "h-12 w-12 flex items-center justify-center font-semibold text-foreground border-x border-input",
                                    children: n
                                }), w.jsx("button", {
                                    onClick: () => r(n + 1),
                                    className: "h-12 w-12 flex items-center justify-center hover:bg-muted transition-colors rounded-r-lg",
                                    children: w.jsx(nx, {
                                        className: "h-4 w-4"
                                    })
                                })]
                            }), w.jsxs(Nt, {
                                variant: "hero",
                                size: "lg",
                                className: "flex-1",
                                children: [w.jsx(ql, {
                                    className: "h-5 w-5"
                                }), "Add to Cart — $", (t.price * n).toFixed(2)]
                            })]
                        }), w.jsxs("div", {
                            className: "grid grid-cols-2 gap-3 pt-4",
                            children: [w.jsxs("div", {
                                className: "flex items-center gap-2 text-xs text-muted-foreground",
                                children: [w.jsx(Yf, {
                                    className: "h-4 w-4 text-primary"
                                }), " Third-Party Tested"]
                            }), w.jsxs("div", {
                                className: "flex items-center gap-2 text-xs text-muted-foreground",
                                children: [w.jsx(rx, {
                                    className: "h-4 w-4 text-primary"
                                }), " Free Shipping $100+"]
                            })]
                        })]
                    })]
                }), w.jsxs("div", {
                    className: "mb-20",
                    children: [w.jsx("div", {
                        className: "flex border-b border-border gap-0",
                        children: zL.map(l => w.jsxs("button", {
                            onClick: () => s(l),
                            className: `px-6 py-3 text-sm font-medium transition-colors relative ${i === l ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`,
                            children: [l, i === l && w.jsx("span", {
                                className: "absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                            })]
                        }, l))
                    }), w.jsxs("div", {
                        className: "py-8",
                        children: [i === "Description" && w.jsxs("div", {
                            className: "max-w-3xl space-y-4",
                            children: [w.jsx("p", {
                                className: "text-foreground leading-relaxed",
                                children: t.description
                            }), w.jsxs("div", {
                                className: "bg-clinical-bg border border-clinical-border rounded-lg p-4 text-sm text-muted-foreground",
                                children: [w.jsx("strong", {
                                    className: "text-foreground",
                                    children: "Research Use Only:"
                                }), " This product is not intended for human consumption. It is sold strictly as a research chemical for in-vitro and laboratory use."]
                            })]
                        }), i === "Research" && w.jsx("div", {
                            className: "max-w-3xl",
                            children: w.jsx("p", {
                                className: "text-foreground leading-relaxed",
                                children: t.research
                            })
                        }), i === "Reviews" && w.jsx("div", {
                            className: "max-w-3xl space-y-4",
                            children: t.reviews.map( (l, u) => w.jsxs("div", {
                                className: "card-clinical p-5 space-y-2",
                                children: [w.jsxs("div", {
                                    className: "flex items-center justify-between",
                                    children: [w.jsx("span", {
                                        className: "font-bold text-sm text-foreground",
                                        children: l.author
                                    }), w.jsx("span", {
                                        className: "text-xs text-muted-foreground",
                                        children: l.date
                                    })]
                                }), w.jsx("div", {
                                    className: "flex gap-0.5",
                                    children: Array.from({
                                        length: l.rating
                                    }).map( (c, d) => w.jsx(ud, {
                                        className: "h-3.5 w-3.5 fill-primary text-primary"
                                    }, d))
                                }), w.jsx("p", {
                                    className: "text-sm text-muted-foreground",
                                    children: l.text
                                })]
                            }, u))
                        }), i === "Shipping" && w.jsxs("div", {
                            className: "max-w-3xl space-y-3 text-sm text-foreground",
                            children: [w.jsxs("p", {
                                children: [w.jsx("strong", {
                                    children: "Processing:"
                                }), " Orders placed before 2 PM EST ship same day."]
                            }), w.jsxs("p", {
                                children: [w.jsx("strong", {
                                    children: "Domestic (US):"
                                }), " USPS Priority Mail (2-3 business days). Free on orders $100+."]
                            }), w.jsxs("p", {
                                children: [w.jsx("strong", {
                                    children: "International:"
                                }), " Available to select countries. 5-10 business days."]
                            }), w.jsxs("p", {
                                children: [w.jsx("strong", {
                                    children: "Packaging:"
                                }), " All orders ship in temperature-controlled packaging to maintain peptide integrity."]
                            })]
                        })]
                    })]
                }), a.length > 0 && w.jsxs("div", {
                    className: "mb-20",
                    children: [w.jsx("h2", {
                        className: "text-2xl font-extrabold text-foreground mb-8",
                        children: "Related Peptides"
                    }), w.jsx("div", {
                        className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6",
                        children: a.map(l => w.jsx($h, {
                            product: l
                        }, l.id))
                    })]
                })]
            }), w.jsx(_L, {
                product: t,
                qty: n,
                onQtyChange: r,
                triggerRef: o
            })]
        }), w.jsx(Qd, {})]
    })
}
  , $L = () => {
    const e = zo();
    return S.useEffect( () => {
        console.error("404 Error: User attempted to access non-existent route:", e.pathname)
    }
    , [e.pathname]),
    w.jsx("div", {
        className: "flex min-h-screen items-center justify-center bg-muted",
        children: w.jsxs("div", {
            className: "text-center",
            children: [w.jsx("h1", {
                className: "mb-4 text-4xl font-bold",
                children: "404"
            }), w.jsx("p", {
                className: "mb-4 text-xl text-muted-foreground",
                children: "Oops! Page not found"
            }), w.jsx("a", {
                href: "/",
                className: "text-primary underline hover:text-primary/90",
                children: "Return to Home"
            })]
        })
    })
}
  , UL = new Bk
  , WL = () => w.jsx(Uk, {
    client: UL,
    children: w.jsxs(yk, {
        children: [w.jsx(hT, {}), w.jsx(HT, {}), w.jsx(B2, {
            children: w.jsxs(D2, {
                children: [w.jsx(Va, {
                    path: "/",
                    element: w.jsx(VL, {})
                }), w.jsx(Va, {
                    path: "/product/:slug",
                    element: w.jsx(BL, {})
                }), w.jsx(Va, {
                    path: "*",
                    element: w.jsx($L, {})
                })]
            })
        })]
    })
});
E0(document.getElementById("root")).render(w.jsx(WL, {}));
