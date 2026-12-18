// \0rolldown/runtime.js
var e = Object.defineProperty, t = (e, t, n) => () => {
	if (n) throw n[0];
	try {
		return e && (t = e(e = 0)), t;
	} catch (e) {
		throw n = [e], e;
	}
}, n = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), r = (t, n) => {
	let r = Object.setPrototypeOf({}, null);
	for (var i in t) e(r, i, {
		get: t[i],
		enumerable: !0
	});
	return n & 1 || e(r, Symbol.toStringTag, { value: "Module" }), n & 2 ? r : Object.preventExtensions(r);
}, i = /* @__PURE__ */ n(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), p = Symbol.for("react.view_transition"), m = Symbol.iterator;
	function h(e) {
		return typeof e != "object" || !e ? null : (e = m && e[m] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var g = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, _ = Object.assign, v = {};
	function y(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	y.prototype.isReactComponent = {}, y.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, y.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function b() {}
	b.prototype = y.prototype;
	function x(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	var S = x.prototype = new b();
	S.constructor = x, _(S, y.prototype), S.isPureReactComponent = !0;
	var ee = Array.isArray;
	function C() {}
	var w = {
		H: null,
		A: null,
		T: null,
		S: null
	}, T = Object.prototype.hasOwnProperty;
	function E(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function te(e, t) {
		return E(e.type, t, e.props);
	}
	function D(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function ne(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var re = /\/+/g;
	function ie(e, t) {
		return typeof e == "object" && e && e.key != null ? ne("" + e.key) : t.toString(36);
	}
	function ae(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(C, C) : (e.status = "pending", e.then(function(t) {
				e.status === "pending" && (e.status = "fulfilled", e.value = t);
			}, function(t) {
				e.status === "pending" && (e.status = "rejected", e.reason = t);
			})), e.status) {
				case "fulfilled": return e.value;
				case "rejected": throw e.reason;
			}
		}
		throw e;
	}
	function oe(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, oe(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + ie(e, 0) : a, ee(o) ? (i = "", c != null && (i = c.replace(re, "$&/") + "/"), oe(o, r, i, "", function(e) {
			return e;
		})) : o != null && (D(o) && (o = te(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(re, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (ee(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + ie(a, u), c += oe(a, r, i, s, o);
		else if (u = h(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + ie(a, u++), c += oe(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return oe(ae(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function O(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return oe(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function k(e) {
		if (e._status === -1) {
			var t = (0, e._result)();
			t.then(function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = n, t.status === void 0 && (t.status = "fulfilled", t.value = n));
			}, function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = n, t.status === void 0 && (t.status = "rejected", t.reason = n));
			}), e._status === -1 && (e._status = 0, e._result = t);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var se = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	};
	function ce(e) {
		var t = w.T, n = {};
		n.types = t === null ? null : t.types, w.T = n;
		try {
			var r = e(), i = w.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(C, se);
		} catch (e) {
			se(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), w.T = t;
		}
	}
	function A(e) {
		var t = w.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else ce(A.bind(null, e));
	}
	var le = {
		map: O,
		forEach: function(e, t, n) {
			O(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return O(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return O(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!D(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = le, e.Component = y, e.Fragment = r, e.Profiler = a, e.PureComponent = x, e.StrictMode = i, e.Suspense = l, e.ViewTransition = p, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = w, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return w.H.useMemoCache(e);
		}
	}, e.addTransitionType = A, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = _({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !T.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return E(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) T.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
		return E(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = D, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: k
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = ce, e.unstable_useCacheRefresh = function() {
		return w.H.useCacheRefresh();
	}, e.use = function(e) {
		return w.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return w.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return w.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return w.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return w.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return w.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return w.H.useEffectEvent(e);
	}, e.useId = function() {
		return w.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return w.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return w.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return w.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return w.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return w.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return w.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return w.H.useRef(e);
	}, e.useState = function(e) {
		return w.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return w.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return w.H.useTransition();
	}, e.version = "19.3.1";
})), a = /* @__PURE__ */ n(((e, t) => {
	t.exports = i();
})), o = /* @__PURE__ */ n(((e) => {
	function t(e, t) {
		var n = e.length;
		for (e.push(t); 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function x(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, S || (S = !0, te());
			else {
				var t = n(l);
				t !== null && re(x, t.startTime - e);
			}
		}
	}
	var S = !1, ee = -1, C = 5, w = -1;
	function T() {
		return g ? !0 : !(e.unstable_now() - w < C);
	}
	function E() {
		if (g = !1, S) {
			var t = e.unstable_now();
			w = t;
			var i = !0;
			try {
				e: {
					m = !1, h && (h = !1, v(ee), ee = -1), p = !0;
					var a = f;
					try {
						t: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && T());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break t;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && re(x, u.startTime - t), i = !1;
							}
						}
						break e;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? te() : S = !1;
			}
		}
	}
	var te;
	if (typeof y == "function") te = function() {
		y(E);
	};
	else if (typeof MessageChannel < "u") {
		var D = new MessageChannel(), ne = D.port2;
		D.port1.onmessage = E, te = function() {
			ne.postMessage(null);
		};
	} else te = function() {
		_(E, 0);
	};
	function re(t, n) {
		ee = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : C = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 0x3fffffff;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(ee), ee = -1) : h = !0, re(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, te()))), r;
	}, e.unstable_shouldYield = T, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), s = /* @__PURE__ */ n(((e, t) => {
	t.exports = o();
})), c = /* @__PURE__ */ n(((e) => {
	var t = a();
	function n(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function r() {}
	var i = {
		d: {
			f: r,
			r: function() {
				throw Error(n(522));
			},
			D: r,
			C: r,
			L: r,
			m: r,
			X: r,
			S: r,
			M: r
		},
		p: 0,
		findDOMNode: null
	}, o = Symbol.for("react.portal"), s = Symbol.for("react.recoverable"), c = Symbol.for("react.optimistic_key");
	function l(e, t, n) {
		var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
		return {
			$$typeof: o,
			key: r == null ? null : r === c ? c : "" + r,
			children: e,
			containerInfo: t,
			implementation: n
		};
	}
	var u = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function d(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, e.browser = function(e) {
		return {
			$$typeof: s,
			_reason: e
		};
	}, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return l(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = u.T, n = i.p;
		try {
			if (u.T = null, i.p = 2, e) return e();
		} finally {
			u.T = t, i.p = n, i.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, i.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && i.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = d(n, t.crossOrigin), a = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? i.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o
			}) : n === "script" && i.d.X(e, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") {
			if (typeof t == "object" && t) {
				if (t.as == null || t.as === "script") {
					var n = d(t.as, t.crossOrigin);
					i.d.M(e, {
						crossOrigin: n,
						integrity: typeof t.integrity == "string" ? t.integrity : void 0,
						nonce: typeof t.nonce == "string" ? t.nonce : void 0,
						fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
					});
				}
			} else t ?? i.d.M(e);
		}
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = d(n, t.crossOrigin);
			i.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") {
			if (t) {
				var n = d(t.as, t.crossOrigin);
				i.d.m(e, {
					as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0,
					fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
				});
			} else i.d.m(e);
		}
	}, e.requestFormReset = function(e) {
		i.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return u.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return u.H.useHostTransitionStatus();
	}, e.version = "19.3.1";
})), l = /* @__PURE__ */ n(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = c();
})), u = /* @__PURE__ */ n(((e) => {
	var t = s(), n = a(), r = l();
	function i(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function o(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
	}
	function c(e) {
		for (var t = e, n = t; n && !n.alternate;) t = n, t.flags & 4098 && (e = t.return), n = t.return;
		for (; t.return;) t = t.return;
		return t.tag === 3 ? e : null;
	}
	function u(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function d(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function f(e) {
		if (c(e) !== e) throw Error(i(188));
	}
	function p(e) {
		var t = e.alternate;
		if (!t) {
			if (t = c(e), t === null) throw Error(i(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var a = n.return;
			if (a === null) break;
			var o = a.alternate;
			if (o === null) {
				if (r = a.return, r !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (a.child === o.child) {
				for (o = a.child; o;) {
					if (o === n) return f(a), e;
					if (o === r) return f(a), t;
					o = o.sibling;
				}
				throw Error(i(188));
			}
			if (n.return !== r.return) n = a, r = o;
			else {
				for (var s = !1, l = a.child; l;) {
					if (l === n) {
						s = !0, n = a, r = o;
						break;
					}
					if (l === r) {
						s = !0, r = a, n = o;
						break;
					}
					l = l.sibling;
				}
				if (!s) {
					for (l = o.child; l;) {
						if (l === n) {
							s = !0, n = o, r = a;
							break;
						}
						if (l === r) {
							s = !0, r = o, n = a;
							break;
						}
						l = l.sibling;
					}
					if (!s) throw Error(i(189));
				}
			}
			if (n.alternate !== r) throw Error(i(190));
		}
		if (n.tag !== 3) throw Error(i(188));
		return n.stateNode.current === n ? e : t;
	}
	function m(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if (t = m(e), t !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	function h(e, t, n, r, i, a) {
		for (; e !== null;) {
			if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && h(e.child, t, n, r, i, a)) return !0;
			e = e.sibling;
		}
		return !1;
	}
	function g(e) {
		for (e = e.return; e !== null;) {
			if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
			e = e.return;
		}
		return null;
	}
	function _(e) {
		var t = !1;
		for (e = e.return; e !== null && (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);) e = e.return;
		return t;
	}
	function v(e) {
		var t = [null, null], n = g(e);
		return n === null || y(t, e, n.child, { foundSelf: !1 }), t;
	}
	function y(e, t, n, r) {
		for (; n !== null;) {
			if (n === t) r.foundSelf = !0;
			else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
				if (r.foundSelf) return e[1] = n, !0;
				e[0] = n;
			} else if ((n.tag !== 22 || n.memoizedState === null) && y(e, t, n.child, r)) return !0;
			n = n.sibling;
		}
		return !1;
	}
	function b(e) {
		switch (e.tag) {
			case 5:
			case 27:
			case 6: return e.stateNode;
			case 3: return e.stateNode.containerInfo;
			default: throw Error(i(559));
		}
	}
	var x = null, S = null;
	function ee(e, t, n) {
		return e === n || e === t && (x = e, !0);
	}
	function C(e, t, n) {
		return e === n ? (S = e, !1) : e === t && (S !== null && (x = e), !0);
	}
	function w(e) {
		if (e === null) return null;
		do
			e = e === null ? null : e.return;
		while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
		return e || null;
	}
	function T(e, t, n) {
		for (var r = 0, i = e; i; i = n(i)) r++;
		i = 0;
		for (var a = t; a; a = n(a)) i++;
		for (; 0 < r - i;) e = n(e), r--;
		for (; 0 < i - r;) t = n(t), i--;
		for (; r--;) {
			if (e === t || t !== null && e === t.alternate) return e;
			e = n(e), t = n(t);
		}
		return null;
	}
	var E = Object.assign, te = Symbol.for("react.element"), D = Symbol.for("react.transitional.element"), ne = Symbol.for("react.portal"), re = Symbol.for("react.fragment"), ie = Symbol.for("react.strict_mode"), ae = Symbol.for("react.profiler"), oe = Symbol.for("react.consumer"), O = Symbol.for("react.context"), k = Symbol.for("react.forward_ref"), se = Symbol.for("react.suspense"), ce = Symbol.for("react.suspense_list"), A = Symbol.for("react.memo"), le = Symbol.for("react.lazy"), ue = Symbol.for("react.activity"), de = Symbol.for("react.legacy_hidden"), fe = Symbol.for("react.memo_cache_sentinel"), pe = Symbol.for("react.view_transition"), me = Symbol.for("react.recoverable"), he = Symbol.iterator;
	function ge(e) {
		return typeof e != "object" || !e ? null : (e = he && e[he] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var _e = Symbol.for("react.client.reference");
	function ve(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === _e ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case re: return "Fragment";
			case ae: return "Profiler";
			case ie: return "StrictMode";
			case se: return "Suspense";
			case ce: return "SuspenseList";
			case ue: return "Activity";
			case pe: return "ViewTransition";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case ne: return "Portal";
			case O: return e.displayName || "Context";
			case oe: return (e._context.displayName || "Context") + ".Consumer";
			case k:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case A: return t = e.displayName || null, t === null ? ve(e.type) || "Memo" : t;
			case le:
				t = e._payload, e = e._init;
				try {
					return ve(e(t));
				} catch {}
		}
		return null;
	}
	var ye = Array.isArray, j = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, M = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, be = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, xe = [], Se = -1;
	function N(e) {
		return { current: e };
	}
	function Ce(e) {
		0 > Se || (e.current = xe[Se], xe[Se] = null, Se--);
	}
	function P(e, t) {
		Se++, xe[Se] = e.current, e.current = t;
	}
	var we = N(null), Te = N(null), F = N(null), Ee = N(null);
	function De(e, t) {
		switch (P(F, t), P(Te, e), P(we, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? up(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = up(t), e = dp(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		Ce(we), P(we, e);
	}
	function Oe() {
		Ce(we), Ce(Te), Ce(F);
	}
	function ke(e) {
		var t = e.memoizedState;
		t !== null && (sh._currentValue = t.memoizedState, P(Ee, e)), t = we.current;
		var n = dp(t, e.type);
		t !== n && (P(Te, e), P(we, n));
	}
	function Ae(e) {
		Te.current === e && (Ce(we), Ce(Te)), Ee.current === e && (Ce(Ee), sh._currentValue = be);
	}
	var je, Me;
	function Ne(e) {
		if (je === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			je = t && t[1] || "", Me = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + je + e + Me;
	}
	var Pe = !1;
	function Fe(e, t) {
		if (!e || Pe) return "";
		Pe = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							n = !1;
							try {
								var i = Object.getOwnPropertyDescriptor(e.prototype, "props");
								Object.defineProperty(e.prototype, "props", {
									configurable: !0,
									set: function() {
										throw Error();
									}
								}), n = !0, new e();
							} finally {
								n && (i === void 0 ? delete e.prototype.props : Object.defineProperty(e.prototype, "props", i));
							}
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			Pe = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? Ne(n) : "";
	}
	function Ie(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return Ne(e.type);
			case 16: return Ne("Lazy");
			case 13: return e.child !== t && t !== null ? Ne("Suspense Fallback") : Ne("Suspense");
			case 19: return Ne("SuspenseList");
			case 0:
			case 15: return Fe(e.type, !1);
			case 11: return Fe(e.type.render, !1);
			case 1: return Fe(e.type, !0);
			case 31: return Ne("Activity");
			case 30: return Ne("ViewTransition");
			default: return "";
		}
	}
	function Le(e) {
		try {
			var t = "", n = null;
			do
				t += Ie(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var Re = Object.prototype.hasOwnProperty, ze = t.unstable_scheduleCallback, Be = t.unstable_cancelCallback, Ve = t.unstable_shouldYield, He = t.unstable_requestPaint, Ue = t.unstable_now, We = t.unstable_getCurrentPriorityLevel, Ge = t.unstable_ImmediatePriority, Ke = t.unstable_UserBlockingPriority, qe = t.unstable_NormalPriority, Je = t.unstable_LowPriority, Ye = t.unstable_IdlePriority, Xe = t.log, Ze = t.unstable_setDisableYieldValue, Qe = null, $e = null;
	function et(e) {
		if (typeof Xe == "function" && Ze(e), $e && typeof $e.setStrictMode == "function") try {
			$e.setStrictMode(Qe, e);
		} catch {}
	}
	var tt = Math.clz32 ? Math.clz32 : rt, nt = Math.log, I = Math.LN2;
	function rt(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (nt(e) / I | 0) | 0;
	}
	var it = 256, at = 262144, ot = 4194304;
	function st(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & -e;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 0x8000000: return 0x8000000;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 0x40000000: return 0;
			default: return e;
		}
	}
	function ct(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 0x7ffffff;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = st(n))) : i = st(o) : i = st(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = st(n))) : i = st(o)) : i = st(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function lt(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function ut(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - tt(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function dt(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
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
			case 2097152: return t + 5e3;
			default: return -1;
		}
	}
	function ft() {
		var e = ot;
		return ot <<= 1, !(ot & 62914560) && (ot = 4194304), e;
	}
	function pt(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function mt(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function ht(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - tt(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && gt(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function gt(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - tt(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
	}
	function _t(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - tt(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function vt(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : yt(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function yt(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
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
				e = 128;
				break;
			case 268435456:
				e = 0x8000000;
				break;
			default: e = 0;
		}
		return e;
	}
	function bt(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 0x7ffffff ? 32 : 268435456 : 8 : 2;
	}
	function xt() {
		var e = M.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : Ch(e.type)) : e;
	}
	function St(e, t) {
		var n = M.p;
		try {
			return M.p = e, t();
		} finally {
			M.p = n;
		}
	}
	var Ct = Math.random().toString(36).slice(2), L = "__reactFiber$" + Ct, R = "__reactProps$" + Ct, wt = "__reactContainer$" + Ct, Tt = "__reactEvents$" + Ct, Et = "__reactListeners$" + Ct, Dt = "__reactHandles$" + Ct, Ot = "__reactResources$" + Ct, kt = "__reactMarker$" + Ct, At = "__reactLoad$" + Ct;
	function jt(e) {
		delete e[L], delete e[R], delete e[Et], delete e[Dt];
	}
	function Mt(e) {
		var t;
		if (t = e[L]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[wt] || n[L]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = fm(e); e !== null;) {
					if (n = e[L]) return n;
					e = fm(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function Nt(e) {
		if (e = e[L] || e[wt]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function Pt(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function Ft(e) {
		var t = e[Ot];
		return t ||= e[Ot] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function It(e) {
		e[kt] = !0;
	}
	function Lt(e) {
		e[At] = void 0;
	}
	var Rt = /* @__PURE__ */ new Set(), zt = {};
	function Bt(e, t) {
		Vt(e, t), Vt(e + "Capture", t);
	}
	function Vt(e, t) {
		for (zt[e] = t, e = 0; e < t.length; e++) Rt.add(t[e]);
	}
	var Ht = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Ut = {}, Wt = {};
	function Gt(e) {
		return Re.call(Wt, e) ? !0 : Re.call(Ut, e) ? !1 : Ht.test(e) ? Wt[e] = !0 : (Ut[e] = !0, !1);
	}
	var z = !1;
	function Kt() {
		var e = z;
		return z = !1, e;
	}
	function qt(e, t, n) {
		if (Gt(t)) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
						e.removeAttribute(t);
						return;
					case "boolean":
						var r = t.toLowerCase().slice(0, 5);
						if (r !== "data-" && r !== "aria-") {
							e.removeAttribute(t);
							return;
						}
				}
				e.setAttribute(t, n);
			}
		}
	}
	function Jt(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, n);
		}
	}
	function Yt(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, r);
		}
	}
	function Xt(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined":
			case "object": return e;
			default: return "";
		}
	}
	function Zt(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function Qt(e, t, n) {
		var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
		if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
			var i = r.get, a = r.set;
			return Object.defineProperty(e, t, {
				configurable: !0,
				get: function() {
					return i.call(this);
				},
				set: function(e) {
					n = "" + e, a.call(this, e);
				}
			}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
				getValue: function() {
					return n;
				},
				setValue: function(e) {
					n = "" + e;
				},
				stopTracking: function() {
					e._valueTracker = null, delete e[t];
				}
			};
		}
	}
	function $t(e) {
		if (!e._valueTracker) {
			var t = Zt(e) ? "checked" : "value";
			e._valueTracker = Qt(e, t, "" + e[t]);
		}
	}
	function en(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = Zt(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n && (t.setValue(e), !0);
	}
	var tn = /[\n"\\]/g;
	function nn(e) {
		return e.replace(tn, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function rn(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Xt(t)) : e.value !== "" + Xt(t) && (e.value = "" + Xt(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : on(e, Xt(n)) : o === "number" && e.value == t ? on(e, Xt(e.value)) : on(e, Xt(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + Xt(s) : e.removeAttribute("name");
	}
	function an(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				$t(e);
				return;
			}
			n = n == null ? "" : "" + Xt(n), t = t == null ? n : "" + Xt(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), $t(e);
	}
	function on(e, t) {
		e.defaultValue !== "" + t && (e.defaultValue = "" + t);
	}
	function sn(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + Xt(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function cn(e, t, n) {
		t != null && (t = "" + Xt(t), t !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + Xt(n);
	}
	function ln(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (ye(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			n ??= "", t = n;
		}
		n = Xt(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), $t(e);
	}
	function un(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var dn = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function fn(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || dn.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function pn(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "", z = !0);
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && (fn(e, a, r), z = !0);
		} else for (var o in t) t.hasOwnProperty(o) && fn(e, o, t[o]);
	}
	function mn(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var hn = /* @__PURE__ */ new Map([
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
	]), gn = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function _n(e) {
		return gn.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function vn() {}
	var yn = null;
	function bn(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var xn = null, Sn = null;
	function Cn(e) {
		var t = Nt(e);
		if (t && (e = t.stateNode)) {
			var n = e[R] || null;
			switch (e = t.stateNode, t.type) {
				case "input":
					if (rn(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + nn("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[R] || null;
								if (!a) throw Error(i(90));
								rn(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && en(r);
					}
					break;
				case "textarea":
					cn(e, n.value, n.defaultValue);
					break;
				case "select": t = n.value, t != null && sn(e, !!n.multiple, t, !1);
			}
		}
	}
	var wn = !1;
	function Tn(e, t, n) {
		if (wn) return e(t, n);
		wn = !0;
		try {
			return e(t);
		} finally {
			if (wn = !1, (xn !== null || Sn !== null) && (zd(), xn && (t = xn, e = Sn, Sn = xn = null, Cn(t), e))) for (t = 0; t < e.length; t++) Cn(e[t]);
		}
	}
	function En(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[R] || null;
		if (r === null) return null;
		switch (n = r[t], t) {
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
				(r = !r.disabled) || (e = e.type, r = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !r;
				break;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(i(231, t, typeof n));
		return n;
	}
	var Dn = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, On = !1;
	if (Dn) try {
		var kn = {};
		Object.defineProperty(kn, "passive", { get: function() {
			On = !0;
		} }), window.addEventListener("test", kn, kn), window.removeEventListener("test", kn, kn);
	} catch {
		On = !1;
	}
	var An = null, jn = null, Mn = null;
	function Nn() {
		if (Mn) return Mn;
		var e, t = jn, n = t.length, r, i = "value" in An ? An.value : An.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return Mn = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function Pn(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function Fn() {
		return !0;
	}
	function In() {
		return !1;
	}
	function Ln(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? Fn : In, this.isPropagationStopped = In, this;
		}
		return E(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = Fn);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = Fn);
			},
			persist: function() {},
			isPersistent: Fn
		}), t;
	}
	var Rn = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, zn = Ln(Rn), Bn = E({}, Rn, {
		view: 0,
		detail: 0
	}), Vn = Ln(Bn), Hn, Un, Wn, Gn = E({}, Bn, {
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
		getModifierState: nr,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== Wn && (Wn && e.type === "mousemove" ? (Hn = e.screenX - Wn.screenX, Un = e.screenY - Wn.screenY) : Un = Hn = 0, Wn = e), Hn);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : Un;
		}
	}), Kn = Ln(Gn), qn = Ln(E({}, Gn, { dataTransfer: 0 })), Jn = Ln(E({}, Bn, { relatedTarget: 0 })), Yn = Ln(E({}, Rn, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Xn = Ln(E({}, Rn, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), Zn = Ln(E({}, Rn, { data: 0 })), Qn = {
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
	}, $n = {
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
	}, er = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function tr(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = er[e]) ? !!t[e] : !1;
	}
	function nr() {
		return tr;
	}
	var rr = Ln(E({}, Bn, {
		key: function(e) {
			if (e.key) {
				var t = Qn[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = Pn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? $n[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: nr,
		charCode: function(e) {
			return e.type === "keypress" ? Pn(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? Pn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), ir = Ln(E({}, Gn, {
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
	})), ar = Ln(E({}, Rn, { submitter: 0 })), or = Ln(E({}, Bn, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: nr
	})), sr = Ln(E({}, Rn, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), cr = Ln(E({}, Gn, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), lr = Ln(E({}, Rn, {
		newState: 0,
		oldState: 0,
		source: 0
	})), ur = [
		9,
		13,
		27,
		32
	], dr = Dn && "CompositionEvent" in window, fr = null;
	Dn && "documentMode" in document && (fr = document.documentMode);
	var pr = Dn && "TextEvent" in window && !fr, mr = Dn && (!dr || fr && 8 < fr && 11 >= fr), hr = " ", gr = !1;
	function _r(e, t) {
		switch (e) {
			case "keyup": return ur.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function vr(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var yr = !1;
	function br(e, t) {
		switch (e) {
			case "compositionend": return vr(t);
			case "keypress": return t.which === 32 ? (gr = !0, hr) : null;
			case "textInput": return e = t.data, e === hr && gr ? null : e;
			default: return null;
		}
	}
	function xr(e, t) {
		if (yr) return e === "compositionend" || !dr && _r(e, t) ? (e = Nn(), Mn = jn = An = null, yr = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return mr && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var Sr = {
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
	function Cr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!Sr[e.type] : t === "textarea";
	}
	function wr(e, t, n, r) {
		xn ? Sn ? Sn.push(r) : Sn = [r] : xn = r, t = Jf(t, "onChange"), 0 < t.length && (n = new zn("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var Tr = null, Er = null;
	function Dr(e) {
		Vf(e, 0);
	}
	function Or(e) {
		if (en(Pt(e))) return e;
	}
	function kr(e, t) {
		if (e === "change") return t;
	}
	var Ar = !1;
	if (Dn) {
		var jr;
		if (Dn) {
			var Mr = "oninput" in document;
			if (!Mr) {
				var Nr = document.createElement("div");
				Nr.setAttribute("oninput", "return;"), Mr = typeof Nr.oninput == "function";
			}
			jr = Mr;
		} else jr = !1;
		Ar = jr && (!document.documentMode || 9 < document.documentMode);
	}
	function Pr() {
		Tr && (Tr.detachEvent("onpropertychange", Fr), Er = Tr = null);
	}
	function Fr(e) {
		if (e.propertyName === "value" && Or(Er)) {
			var t = [];
			wr(t, Er, e, bn(e)), Tn(Dr, t);
		}
	}
	function Ir(e, t, n) {
		e === "focusin" ? (Pr(), Tr = t, Er = n, Tr.attachEvent("onpropertychange", Fr)) : e === "focusout" && Pr();
	}
	function Lr(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return Or(Er);
	}
	function Rr(e, t) {
		if (e === "click") return Or(t);
	}
	function zr(e, t) {
		if (e === "input" || e === "change") return Or(t);
	}
	function Br(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var Vr = typeof Object.is == "function" ? Object.is : Br;
	function Hr(e, t) {
		if (Vr(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!Re.call(t, i) || !Vr(e[i], t[i])) return !1;
		}
		return !0;
	}
	function Ur(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function Wr(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function Gr(e, t) {
		var n = Wr(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			e: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break e;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = Wr(n);
		}
	}
	function Kr(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Kr(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function qr(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = Ur(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = Ur(e.document);
		}
		return t;
	}
	function Jr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var Yr = Dn && "documentMode" in document && 11 >= document.documentMode, Xr = null, Zr = null, Qr = null, $r = !1;
	function ei(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		$r || Xr == null || Xr !== Ur(r) || (r = Xr, "selectionStart" in r && Jr(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), Qr && Hr(Qr, r) || (Qr = r, r = Jf(Zr, "onSelect"), 0 < r.length && (t = new zn("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = Xr)));
	}
	function ti(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var ni = {
		animationend: ti("Animation", "AnimationEnd"),
		animationiteration: ti("Animation", "AnimationIteration"),
		animationstart: ti("Animation", "AnimationStart"),
		transitionrun: ti("Transition", "TransitionRun"),
		transitionstart: ti("Transition", "TransitionStart"),
		transitioncancel: ti("Transition", "TransitionCancel"),
		transitionend: ti("Transition", "TransitionEnd")
	}, ri = {}, ii = {};
	Dn && (ii = document.createElement("div").style, "AnimationEvent" in window || (delete ni.animationend.animation, delete ni.animationiteration.animation, delete ni.animationstart.animation), "TransitionEvent" in window || delete ni.transitionend.transition);
	function ai(e) {
		if (ri[e]) return ri[e];
		if (!ni[e]) return e;
		var t = ni[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in ii) return ri[e] = t[n];
		return e;
	}
	var oi = ai("animationend"), si = ai("animationiteration"), ci = ai("animationstart"), li = ai("transitionrun"), ui = ai("transitionstart"), di = ai("transitioncancel"), fi = ai("transitionend"), pi = /* @__PURE__ */ new Map(), mi = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	mi.push("scrollEnd");
	function hi(e, t) {
		pi.set(e, t), Bt(t, [e]);
	}
	var gi = 0;
	function _i(e, t) {
		if (e.name != null && e.name !== "auto") return e.name;
		if (t.autoName !== null) return t.autoName;
		e = bd.identifierPrefix;
		var n = gi++;
		return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
	}
	function vi(e) {
		if (e == null || typeof e == "string") return e;
		var t = null, n = Od;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = e[n[r]];
			if (i != null) {
				if (i === "none") return "none";
				t = t == null ? i : t + (" " + i);
			}
		}
		return t ?? e.default;
	}
	function yi(e, t) {
		return e = vi(e), t = vi(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
	}
	var bi = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, xi = [], Si = 0, Ci = 0;
	function wi() {
		for (var e = Si, t = Ci = Si = 0; t < e;) {
			var n = xi[t];
			xi[t++] = null;
			var r = xi[t];
			xi[t++] = null;
			var i = xi[t];
			xi[t++] = null;
			var a = xi[t];
			if (xi[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && Oi(n, i, a);
		}
	}
	function Ti(e, t, n, r) {
		xi[Si++] = e, xi[Si++] = t, xi[Si++] = n, xi[Si++] = r, Ci |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function Ei(e, t, n, r) {
		return Ti(e, t, n, r), ki(e);
	}
	function Di(e, t) {
		return Ti(e, null, null, t), ki(e);
	}
	function Oi(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - tt(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function ki(e) {
		if (50 < kd) throw kd = 0, Ad = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var Ai = {};
	function ji(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function Mi(e, t, n, r) {
		return new ji(e, t, n, r);
	}
	function Ni(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function Pi(e, t) {
		var n = e.alternate;
		return n === null ? (n = Mi(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 0x47f00000, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function Fi(e, t) {
		e.flags &= 0x47f00002;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function Ii(e, t, n, r, a, o) {
		var s = 0;
		if (r = e, typeof r == "function") Ni(r) && (s = 1);
		else if (typeof r == "string") s = qm(e, n, we.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else e: switch (r) {
			case ue: return e = Mi(31, n, t, a), e.elementType = ue, e.lanes = o, e;
			case re: return Li(n.children, a, o, t);
			case ie:
				s = 8, a |= 24;
				break;
			case ae: return e = Mi(12, n, t, a | 2), e.elementType = ae, e.lanes = o, e;
			case se: return e = Mi(13, n, t, a), e.elementType = se, e.lanes = o, e;
			case ce: return e = Mi(19, n, t, a), e.elementType = ce, e.lanes = o, e;
			case de:
			case pe: return e = a | 32, e = Mi(30, n, t, e), e.elementType = pe, e.lanes = o, e.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, e;
			default:
				if (typeof r == "object" && r) switch (r.$$typeof) {
					case O:
						s = 10;
						break e;
					case oe:
						s = 9;
						break e;
					case k:
						s = 11;
						break e;
					case A:
						s = 14;
						break e;
					case le:
						s = 16, r = null;
						break e;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = Mi(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function Li(e, t, n, r) {
		return e = Mi(7, e, r, t), e.lanes = n, e;
	}
	function Ri(e, t, n) {
		return e = Mi(6, e, null, t), e.lanes = n, e;
	}
	function zi(e) {
		var t = Mi(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function Bi(e, t, n) {
		return t = Mi(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var Vi = /* @__PURE__ */ new WeakMap();
	function Hi(e, t) {
		if (typeof e == "object" && e) {
			var n = Vi.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: Le(t)
			}, Vi.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: Le(t)
		};
	}
	var Ui = [], Wi = 0, Gi = null, Ki = 0, qi = [], Ji = 0, Yi = null, Xi = 1, Zi = "";
	function Qi(e, t) {
		Ui[Wi++] = Ki, Ui[Wi++] = Gi, Gi = e, Ki = t;
	}
	function $i(e, t, n) {
		qi[Ji++] = Xi, qi[Ji++] = Zi, qi[Ji++] = Yi, Yi = e;
		var r = Xi;
		e = Zi;
		var i = 32 - tt(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - tt(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, Xi = 1 << 32 - tt(t) + i | n << i | r, Zi = a + e;
		} else Xi = 1 << a | n << i | r, Zi = e;
	}
	function ea(e) {
		e.return !== null && (Qi(e, 1), $i(e, 1, 0));
	}
	function ta(e) {
		for (; e === Gi;) Gi = Ui[--Wi], Ui[Wi] = null, Ki = Ui[--Wi], Ui[Wi] = null;
		for (; e === Yi;) Yi = qi[--Ji], qi[Ji] = null, Zi = qi[--Ji], qi[Ji] = null, Xi = qi[--Ji], qi[Ji] = null;
	}
	function na(e, t) {
		qi[Ji++] = Xi, qi[Ji++] = Zi, qi[Ji++] = Yi, Xi = t.id, Zi = t.overflow, Yi = e;
	}
	var ra = null, B = null, V = !1, ia = null, aa = !1, oa = Error(i(519));
	function sa(e) {
		throw pa(Hi(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), oa;
	}
	function ca(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[L] = e, t[R] = r, n) {
			case "dialog":
				Q("cancel", t), Q("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				Q("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < zf.length; n++) Q(zf[n], t);
				break;
			case "source":
				Q("error", t);
				break;
			case "img":
			case "image":
			case "link":
				Q("error", t), Q("load", t);
				break;
			case "details":
				Q("toggle", t);
				break;
			case "input":
				Q("invalid", t), an(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				Q("invalid", t);
				break;
			case "textarea": Q("invalid", t), ln(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || ep(t.textContent, n) ? (r.popover != null && (Q("beforetoggle", t), Q("toggle", t)), r.onScroll != null && Q("scroll", t), r.onScrollEnd != null && Q("scrollend", t), r.onClick != null && (t.onclick = vn), t = !0) : t = !1, t || sa(e, !0);
	}
	function la(e) {
		for (ra = e.return; ra;) switch (ra.tag) {
			case 5:
			case 31:
			case 13:
				aa = !1;
				return;
			case 27:
			case 3:
				aa = !0;
				return;
			default: ra = ra.return;
		}
	}
	function ua(e) {
		if (e !== ra) return !1;
		if (!V) return la(e), V = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || pp(e.type, e.memoizedProps)), n = !n), n && B && sa(e), la(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			B = dm(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			B = dm(e);
		} else t === 27 ? (t = B, Sp(e.type) ? (e = um, um = null, B = e) : B = t) : B = ra ? lm(e.stateNode.nextSibling) : null;
		return !0;
	}
	function da() {
		B = ra = null, V = !1;
	}
	function fa() {
		var e = ia;
		return e !== null && (fd === null ? fd = e : fd.push.apply(fd, e), ia = null), e;
	}
	function pa(e) {
		ia === null ? ia = [e] : ia.push(e);
	}
	var ma = N(null), ha = null, ga = null;
	function _a(e, t, n) {
		P(ma, t._currentValue), t._currentValue = n;
	}
	function va(e) {
		e._currentValue = ma.current, Ce(ma);
	}
	function ya(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function ba(e, t, n, r) {
		var a = e.child;
		for (a !== null && (a.return = e); a !== null;) {
			var o = a.dependencies;
			if (o !== null) {
				var s = a.child;
				o = o.firstContext;
				e: for (; o !== null;) {
					var c = o;
					o = a;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), ya(o.return, n, e), r || (s = null);
						break e;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if (s = a.return, s === null) throw Error(i(341));
				s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), ya(s, n, e), s = null;
			} else a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= n, s = a.alternate, s !== null && (s.lanes |= n), ya(a.return, n, e), s = a.child, s = s === null ? null : s.sibling) : s = a.child;
			if (s !== null) s.return = a;
			else for (s = a; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if (a = s.sibling, a !== null) {
					a.return = s.return, s = a;
					break;
				}
				s = s.return;
			}
			a = s;
		}
	}
	function xa(e, t, n, r) {
		e = null;
		for (var a = t, o = !1; a !== null;) {
			if (!o) {
				if (a.flags & 524288) o = !0;
				else if (a.flags & 262144) break;
			}
			if (a.tag === 10) {
				var s = a.alternate;
				if (s === null) throw Error(i(387));
				if (s = s.memoizedProps, s !== null) {
					var c = a.type;
					Vr(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === Ee.current) {
				if (s = a.alternate, s === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [sh] : e.push(sh));
			}
			a = a.return;
		}
		return e !== null && ba(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function Sa(e) {
		for (e = e.firstContext; e !== null;) {
			if (!Vr(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function Ca(e) {
		ha = e, ga = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function wa(e) {
		return Ea(ha, e);
	}
	function Ta(e, t) {
		return ha === null && Ca(e), Ea(e, t);
	}
	function Ea(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, ga === null) {
			if (e === null) throw Error(i(308));
			ga = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else ga = ga.next = t;
		return n;
	}
	var Da = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, Oa = t.unstable_scheduleCallback, ka = t.unstable_NormalPriority, Aa = {
		$$typeof: O,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function ja() {
		return {
			controller: new Da(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function Ma(e) {
		e.refCount--, e.refCount === 0 && Oa(ka, function() {
			e.controller.abort();
		});
	}
	function Na(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var Pa = null;
	function Fa(e) {
		var t = e.transitionTypes;
		return e.transitionTypes = null, t;
	}
	var Ia = null, La = 0, Ra = 0, za = null;
	function Ba(e, t) {
		if (Ia === null) {
			var n = Ia = [];
			La = 0, Ra = Pf(), za = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return La++, t.then(Va, Va), t;
	}
	function Va() {
		if (--La === 0 && (Pa = null, Ia !== null)) {
			za !== null && (za.status = "fulfilled");
			var e = Ia;
			Ia = null, Ra = 0, za = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function Ha(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var Ua = j.S;
	j.S = function(e, t) {
		if (hd = Ue(), typeof t == "object" && t && typeof t.then == "function" && Ba(e, t), Pa !== null) for (var n = bf; n !== null;) Na(n, Pa), n = n.next;
		if (n = e.types, n !== null) {
			for (var r = bf; r !== null;) Na(r, n), r = r.next;
			if (Ra !== 0) {
				r = Pa, r === null && (r = Pa = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		Ua !== null && Ua(e, t);
	};
	var Wa = N(null);
	function Ga() {
		var e = Wa.current;
		return e === null ? q.pooledCache : e;
	}
	function Ka(e, t) {
		t === null ? P(Wa, Wa.current) : P(Wa, t.pool);
	}
	function qa() {
		var e = Ga();
		return e === null ? null : {
			parent: Aa._currentValue,
			pool: e
		};
	}
	var Ja = Error(i(460)), Ya = Error(i(474)), Xa = Error(i(542)), Za = { then: function() {} };
	function Qa(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function $a(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(vn, vn), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, ro(e), e === void 0 && !("reason" in t) ? Error(i(600)) : e;
			default:
				if (typeof t.status == "string") t.then(vn, vn);
				else {
					if (e = q, e !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, ro(e), e;
				}
				throw to = t, Ja;
		}
	}
	function eo(e) {
		try {
			return (0, e._init)(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (to = e, Ja) : e;
		}
	}
	var to = null;
	function no() {
		if (to === null) throw Error(i(459));
		var e = to;
		return to = null, e;
	}
	function ro(e) {
		if (e === Ja || e === Xa) throw Error(i(483));
	}
	var io = null, ao = 0;
	function oo(e) {
		var t = ao;
		return ao += 1, io === null && (io = []), $a(io, e, t);
	}
	function so(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function co(e, t) {
		throw t.$$typeof === te ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function lo(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function a(e, t) {
			return e = Pi(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 0x8000002, n) : (r = r.index, r < n ? (t.flags |= 2, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 0x8000002), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = Ri(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === re ? (e = d(e, t, n.props.children, r, n.key), so(e, n), e) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === le && eo(i) === t.type) ? (t = a(t, n.props), so(t, n), t.return = e, t) : (t = Ii(n.type, n.key, n.props, null, e.mode, r), so(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = Bi(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, i) {
			return t === null || t.tag !== 7 ? (t = Li(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = Ri("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case D: return n = Ii(t.type, t.key, t.props, null, e.mode, n), so(n, t), n.return = e, n;
					case ne: return t = Bi(t, e.mode, n), t.return = e, t;
					case le: return t = eo(t), f(e, t, n);
				}
				if (ye(t) || ge(t)) return t = Li(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, oo(t), n);
				if (t.$$typeof === O) return f(e, Ta(e, t), n);
				co(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case D: return n.key === i ? l(e, t, n, r) : null;
					case ne: return n.key === i ? u(e, t, n, r) : null;
					case le: return n = eo(n), p(e, t, n, r);
				}
				if (ye(n) || ge(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, oo(n), r);
				if (n.$$typeof === O) return p(e, t, Ta(e, n), r);
				co(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case D: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case ne: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case le: return r = eo(r), m(e, t, n, r, i);
				}
				if (ye(r) || ge(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, oo(r), i);
				if (r.$$typeof === O) return m(e, t, n, Ta(t, r), i);
				co(t, r);
			}
			return null;
		}
		function h(i, a, s, c) {
			for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(i, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(i, d), V && Qi(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return V && Qi(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && (_ = g.alternate, _ !== null && d.delete(_.key === null ? h : _.key)), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), V && Qi(i, h), l;
		}
		function g(a, s, c, l) {
			if (c == null) throw Error(i(151));
			for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(a, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(a, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(a, h), V && Qi(a, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(a, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return V && Qi(a, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, a, g, v.value, l), v !== null && (e && (_ = v.alternate, _ !== null && h.delete(_.key === null ? g : _.key)), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(a, e);
			}), V && Qi(a, g), u;
		}
		function _(e, r, o, c) {
			if (typeof o == "object" && o && o.type === re && o.key === null && o.props.ref === void 0 && (o = o.props.children), typeof o == "object" && o) {
				switch (o.$$typeof) {
					case D:
						e: {
							for (var l = o.key; r !== null;) {
								if (r.key === l) {
									if (l = o.type, l === re) {
										if (r.tag === 7) {
											n(e, r.sibling), c = a(r, o.props.children), so(c, o), c.return = e, e = c;
											break e;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === le && eo(l) === r.type) {
										n(e, r.sibling), c = a(r, o.props), so(c, o), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							o.type === re ? (c = Li(o.props.children, e.mode, c, o.key), so(c, o), c.return = e, e = c) : (c = Ii(o.type, o.key, o.props, null, e.mode, c), so(c, o), c.return = e, e = c);
						}
						return s(e);
					case ne:
						e: {
							for (l = o.key; r !== null;) {
								if (r.key === l) {
									if (r.tag === 4 && r.stateNode.containerInfo === o.containerInfo && r.stateNode.implementation === o.implementation) {
										n(e, r.sibling), c = a(r, o.children || []), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							c = Bi(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case le: return o = eo(o), _(e, r, o, c);
				}
				if (ye(o)) return h(e, r, o, c);
				if (ge(o)) {
					if (l = ge(o), typeof l != "function") throw Error(i(150));
					return o = l.call(o), g(e, r, o, c);
				}
				if (typeof o.then == "function") return _(e, r, oo(o), c);
				if (o.$$typeof === O) return _(e, r, Ta(e, o), c);
				co(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = Ri(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				ao = 0;
				var i = _(e, t, n, r);
				return io = null, i;
			} catch (t) {
				if (t === Ja || t === Xa) throw t;
				var a = Mi(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var uo = lo(!0), fo = lo(!1), po = !1;
	function mo(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function ho(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function go(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function _o(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, K & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = ki(e), Oi(e, null, n), t;
		}
		return Ti(e, r, t, n), ki(e);
	}
	function vo(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, _t(e, n);
		}
	}
	function yo(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if (n = n.firstBaseUpdate, n !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
		} else e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var bo = !1;
	function xo() {
		if (bo) {
			var e = za;
			if (e !== null) throw e;
		}
	}
	function So(e, t, n, r) {
		bo = !1;
		var i = e.updateQueue;
		po = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, p = f !== s.lane;
				if (p ? (Y & f) === f : (r & f) === f) {
					f !== 0 && f === Ra && (bo = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					e: {
						var m = e, h = s;
						f = t;
						var g = n;
						switch (h.tag) {
							case 1:
								if (m = h.payload, typeof m == "function") {
									d = m.call(g, d, f);
									break e;
								}
								d = m;
								break e;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = h.payload, f = typeof m == "function" ? m.call(g, d, f) : m, f == null) break e;
								d = E({}, d, f);
								break e;
							case 2: po = !0;
						}
					}
					f = s.callback, f !== null && (e.flags |= 64, p && (e.flags |= 8192), p = i.callbacks, p === null ? i.callbacks = [f] : p.push(f));
				} else p = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if (s = s.next, s === null) {
					if (s = i.shared.pending, s === null) break;
					p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), od |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function Co(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function wo(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) Co(n[e], t);
	}
	var To = N(null), Eo = N(0);
	function Do(e, t) {
		e = id, P(Eo, e), P(To, t), id = e | t.baseLanes;
	}
	function Oo() {
		P(Eo, id), P(To, To.current);
	}
	function ko() {
		id = Eo.current, Ce(To), Ce(Eo);
	}
	var Ao = N(null), jo = null;
	function Mo(e) {
		var t = e.alternate;
		P(Lo, Lo.current & 1), P(Ao, e), jo === null && (t === null || To.current !== null || t.memoizedState !== null) && (jo = e);
	}
	function No(e) {
		P(Lo, Lo.current), P(Ao, e), jo === null && (jo = e);
	}
	function Po(e) {
		e.tag === 22 ? (P(Lo, Lo.current), P(Ao, e), jo === null && (jo = e)) : Fo();
	}
	function Fo() {
		P(Lo, Lo.current), P(Ao, Ao.current);
	}
	function Io(e) {
		Ce(Ao), jo === e && (jo = null), Ce(Lo);
	}
	var Lo = N(0);
	function Ro(e, t) {
		P(Ao, Ao.current), P(Lo, t);
	}
	function zo(e) {
		Ce(Lo), Ce(Ao), jo === e && (jo = null);
	}
	function Bo(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && (n = n.dehydrated, n === null || om(n) || sm(n))) return t;
			} else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var Vo = 0, H = null, U = null, Ho = null, Uo = !1, Wo = !1, Go = !1, Ko = 0, qo = 0, Jo = null, Yo = 0;
	function Xo() {
		throw Error(i(321));
	}
	function Zo(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!Vr(e[n], t[n])) return !1;
		return !0;
	}
	function Qo(e, t, n, r, i, a) {
		return Vo = a, H = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, j.H = e === null || e.memoizedState === null ? hc : gc, Go = !1, a = n(r, i), Go = !1, Wo && (a = es(t, n, r, i)), $o(e), a;
	}
	function $o(e) {
		j.H = mc;
		var t = U !== null && U.next !== null;
		if (Vo = 0, Ho = U = H = null, Uo = !1, qo = 0, Jo = null, t) throw Error(i(300));
		e === null || Nc || (e = e.dependencies, e !== null && Sa(e) && (Nc = !0));
	}
	function es(e, t, n, r) {
		H = e;
		var a = 0;
		do {
			if (Wo && (Jo = null), qo = 0, Wo = !1, 25 <= a) throw Error(i(301));
			if (a += 1, Ho = U = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			j.H = _c, o = t(n, r);
		} while (Wo);
		return o;
	}
	function ts() {
		var e = j.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? cs(t) : t, e = e.useState()[0], (U === null ? null : U.memoizedState) !== e && (H.flags |= 1024), t;
	}
	function ns() {
		var e = Ko !== 0;
		return Ko = 0, e;
	}
	function rs(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function is(e) {
		if (Uo) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			Uo = !1;
		}
		Vo = 0, Ho = U = H = null, Wo = !1, qo = Ko = 0, Jo = null;
	}
	function as() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return Ho === null ? H.memoizedState = Ho = e : Ho = Ho.next = e, Ho;
	}
	function os() {
		if (U === null) {
			var e = H.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = U.next;
		var t = Ho === null ? H.memoizedState : Ho.next;
		if (t !== null) Ho = t, U = e;
		else {
			if (e === null) throw H.alternate === null ? Error(i(467)) : Error(i(310));
			U = e, e = {
				memoizedState: U.memoizedState,
				baseState: U.baseState,
				baseQueue: U.baseQueue,
				queue: U.queue,
				next: null
			}, Ho === null ? H.memoizedState = Ho = e : Ho = Ho.next = e;
		}
		return Ho;
	}
	function ss() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function cs(e) {
		var t = qo;
		return qo += 1, Jo === null && (Jo = []), e = $a(Jo, e, t), t = H, (Ho === null ? t.memoizedState : Ho.next) === null && (t = t.alternate, j.H = t === null || t.memoizedState === null ? hc : gc), e;
	}
	function ls(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return cs(e);
			if (e.$$typeof === me) return;
			if (e.$$typeof === O) return wa(e);
		}
		throw Error(i(438, String(e)));
	}
	function us(e) {
		var t = null, n = H.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = H.alternate;
			r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			})));
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = ss(), H.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = fe;
		return t.index++, n;
	}
	function ds(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function fs(e) {
		return ps(os(), U, e);
	}
	function ps(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(i(311));
		r.lastRenderedReducer = n;
		var a = e.baseQueue, o = r.pending;
		if (o !== null) {
			if (a !== null) {
				var s = a.next;
				a.next = o.next, o.next = s;
			}
			t.baseQueue = a = o, r.pending = null;
		}
		if (o = e.baseState, a === null) e.memoizedState = o;
		else {
			t = a.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (Vo & f) === f : (Y & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === Ra && (d = !0);
					else if ((Vo & p) === p) {
						u = u.next, p === Ra && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, H.lanes |= p, od |= p;
					f = u.action, Go && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, H.lanes |= f, od |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !Vr(o, e.memoizedState) && (Nc = !0, d && (n = za, n !== null))) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function ms(e) {
		var t = os(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			Vr(o, t.memoizedState) || (Nc = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function hs(e, t, n) {
		var r = H, a = os(), o = V;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !Vr((U || a).memoizedState, n);
		if (s && (a.memoizedState = n, Nc = !0), a = a.queue, Bs(vs.bind(null, r, a, e), [e]), e = a.getSnapshot !== t || s || Ho !== null && !!(Ho.memoizedState.tag & 1), Fs(e ? 9 : 8, { destroy: void 0 }, _s.bind(null, r, a, n, t), null), e) {
			if (r.flags |= 2048, q === null) throw Error(i(349));
			o || Vo & 127 || gs(r, t, n);
		}
		return n;
	}
	function gs(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = H.updateQueue, t === null ? (t = ss(), H.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function _s(e, t, n, r) {
		t.value = n, t.getSnapshot = r, ys(t) && bs(e);
	}
	function vs(e, t, n) {
		return n(function() {
			ys(t) && bs(e);
		});
	}
	function ys(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !Vr(e, n);
		} catch {
			return !0;
		}
	}
	function bs(e) {
		var t = Di(e, 2);
		t !== null && Pd(t, e, 2);
	}
	function xs(e) {
		var t = as();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), Go) {
				et(!0);
				try {
					n();
				} finally {
					et(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: ds,
			lastRenderedState: e
		}, t;
	}
	function Ss(e, t, n, r) {
		return e.baseState = n, ps(e, U, typeof r == "function" ? r : ds);
	}
	function Cs(e, t, n, r, a) {
		if (dc(e)) throw Error(i(485));
		if (e = t.action, e !== null) {
			var o = {
				payload: a,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					o.listeners.push(e);
				}
			};
			j.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, ws(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function ws(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = j.T, o = {};
			o.types = a === null ? null : a.types, j.T = o;
			try {
				var s = n(i, r), c = j.S;
				c !== null && c(o, s), Ts(e, t, s);
			} catch (n) {
				Ds(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), j.T = a;
			}
		} else try {
			a = n(i, r), Ts(e, t, a);
		} catch (n) {
			Ds(e, t, n);
		}
	}
	function Ts(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			Es(e, t, n);
		}, function(n) {
			return Ds(e, t, n);
		}) : Es(e, t, n);
	}
	function Es(e, t, n) {
		t.status = "fulfilled", t.value = n, Os(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, ws(e, n)));
	}
	function Ds(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, Os(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function Os(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function ks(e, t) {
		return t;
	}
	function As(e, t) {
		if (V) {
			var n = q.formState;
			if (n !== null) {
				e: {
					var r = H;
					if (V) {
						if (B) {
							t: {
								for (var i = B, a = aa; i.nodeType !== 8;) if (!a || (i = lm(i.nextSibling), i === null)) {
									i = null;
									break t;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								B = lm(i.nextSibling), r = i.data === "F!";
								break e;
							}
						}
						sa(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = as(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: ks,
			lastRenderedState: t
		}, n.queue = r, n = cc.bind(null, H, r), r.dispatch = n, r = xs(!1), a = uc.bind(null, H, !1, r.queue), r = as(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = Cs.bind(null, H, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function js(e) {
		return Ms(os(), U, e);
	}
	function Ms(e, t, n) {
		if (t = ps(e, t, ks)[0], e = fs(ds)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = cs(t);
		} catch (e) {
			throw e === Ja ? Xa : e;
		}
		else r = t;
		t = os();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (H.flags |= 2048, Fs(9, { destroy: void 0 }, Ns.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function Ns(e, t) {
		e.action = t;
	}
	function Ps(e) {
		var t = os(), n = U;
		if (n !== null) return Ms(t, n, e);
		os(), t = t.memoizedState, n = os();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function Fs(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = H.updateQueue, t === null && (t = ss(), H.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function Is() {
		return os().memoizedState;
	}
	function Ls(e, t, n, r) {
		var i = as();
		H.flags |= e, i.memoizedState = Fs(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function Rs(e, t, n, r) {
		var i = os();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		U !== null && r !== null && Zo(r, U.memoizedState.deps) ? i.memoizedState = Fs(t, a, n, r) : (H.flags |= e, i.memoizedState = Fs(1 | t, a, n, r));
	}
	function zs(e, t) {
		Ls(8390656, 8, e, t);
	}
	function Bs(e, t) {
		Rs(2048, 8, e, t);
	}
	function Vs(e) {
		H.flags |= 4;
		var t = H.updateQueue;
		if (t === null) t = ss(), H.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function Hs(e) {
		var t = os().memoizedState;
		return Vs({
			ref: t,
			nextImpl: e
		}), function() {
			if (K & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function Us(e, t) {
		return Rs(4, 2, e, t);
	}
	function Ws(e, t) {
		return Rs(4, 4, e, t);
	}
	function Gs(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function Ks(e, t, n) {
		n = n == null ? null : n.concat([e]), Rs(4, 4, Gs.bind(null, t, e), n);
	}
	function qs() {}
	function Js(e, t) {
		var n = os();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && Zo(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function Ys(e, t) {
		var n = os();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && Zo(t, r[1])) return r[0];
		if (r = e(), Go) {
			et(!0);
			try {
				e();
			} finally {
				et(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function Xs(e, t, n) {
		return n === void 0 || Vo & 0x40000000 && !(Y & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = Md(), H.lanes |= e, od |= e, n);
	}
	function Zs(e, t, n, r) {
		return Vr(n, t) ? n : To.current === null ? !(Vo & 106) || Vo & 0x40000000 && !(Y & 261930) ? (Nc = !0, e.memoizedState = n) : (e = Md(), H.lanes |= e, od |= e, t) : (e = Xs(e, n, r), Vr(e, t) || (Nc = !0), e);
	}
	function Qs(e, t, n, r, i) {
		var a = M.p;
		M.p = a !== 0 && 8 > a ? a : 8;
		var o = j.T, s = {};
		s.types = o === null ? null : o.types, j.T = s, uc(e, !1, t, n);
		try {
			var c = i(), l = j.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? lc(e, t, Ha(c, r), jd(e)) : lc(e, t, r, jd(e));
		} catch (n) {
			lc(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, jd());
		} finally {
			M.p = a, o !== null && s.types !== null && (o.types = s.types), j.T = o;
		}
	}
	function $s() {}
	function ec(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		Qs(e, tc(e).queue, t, be, n === null ? $s : function() {
			return nc(e), n(r);
		});
	}
	function tc(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: be,
			baseState: be,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: ds,
				lastRenderedState: be
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: ds,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function nc(e) {
		var t = tc(e);
		t.next === null && (t = e.alternate.memoizedState), lc(e, t.next.queue, {}, jd());
	}
	function rc() {
		return wa(sh);
	}
	function ic() {
		return os().memoizedState;
	}
	function ac() {
		return os().memoizedState;
	}
	function oc(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = jd();
					e = go(n);
					var r = _o(t, e, n);
					r !== null && (Pd(r, t, n), vo(r, t, n)), t = { cache: ja() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function sc(e, t, n) {
		var r = jd();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, dc(e) ? fc(t, n) : (n = Ei(e, t, n, r), n !== null && (Pd(n, e, r), pc(n, t, r)));
	}
	function cc(e, t, n) {
		lc(e, t, n, jd());
	}
	function lc(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (dc(e)) fc(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, Vr(s, o)) return Ti(e, t, i, 0), q === null && wi(), !1;
			} catch {}
			if (n = Ei(e, t, i, r), n !== null) return Pd(n, e, r), pc(n, t, r), !0;
		}
		return !1;
	}
	function uc(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: Pf(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, dc(e)) {
			if (t) throw Error(i(479));
		} else t = Ei(e, n, r, 2), t !== null && Pd(t, e, 2);
	}
	function dc(e) {
		var t = e.alternate;
		return e === H || t !== null && t === H;
	}
	function fc(e, t) {
		Wo = Uo = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function pc(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, _t(e, n);
		}
	}
	var mc = {
		readContext: wa,
		use: ls,
		useCallback: Xo,
		useContext: Xo,
		useEffect: Xo,
		useImperativeHandle: Xo,
		useLayoutEffect: Xo,
		useInsertionEffect: Xo,
		useMemo: Xo,
		useReducer: Xo,
		useRef: Xo,
		useState: Xo,
		useDebugValue: Xo,
		useDeferredValue: Xo,
		useTransition: Xo,
		useSyncExternalStore: Xo,
		useId: Xo,
		useHostTransitionStatus: Xo,
		useFormState: Xo,
		useActionState: Xo,
		useOptimistic: Xo,
		useMemoCache: Xo,
		useCacheRefresh: Xo,
		useEffectEvent: Xo
	}, hc = {
		readContext: wa,
		use: ls,
		useCallback: function(e, t) {
			return as().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: wa,
		useEffect: zs,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), Ls(4194308, 4, Gs.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return Ls(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			Ls(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = as();
			t = t === void 0 ? null : t;
			var r = e();
			if (Go) {
				et(!0);
				try {
					e();
				} finally {
					et(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = as();
			if (n !== void 0) {
				var i = n(t);
				if (Go) {
					et(!0);
					try {
						n(t);
					} finally {
						et(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = sc.bind(null, H, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = as();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = xs(e);
			var t = e.queue, n = cc.bind(null, H, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: qs,
		useDeferredValue: function(e, t) {
			return Xs(as(), e, t);
		},
		useTransition: function() {
			var e = xs(!1);
			return e = Qs.bind(null, H, e.queue, !0, !1), as().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = H, a = as();
			if (V) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), q === null) throw Error(i(349));
				Y & 127 || gs(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, zs(vs.bind(null, r, o, e), [e]), r.flags |= 2048, Fs(9, { destroy: void 0 }, _s.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = as(), t = q.identifierPrefix;
			if (V) {
				var n = Zi, r = Xi;
				n = (r & ~(1 << 32 - tt(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Ko++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = Yo++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: rc,
		useFormState: As,
		useActionState: As,
		useOptimistic: function(e) {
			var t = as();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = uc.bind(null, H, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: us,
		useCacheRefresh: function() {
			return as().memoizedState = oc.bind(null, H);
		},
		useEffectEvent: function(e) {
			var t = as(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (K & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, gc = {
		readContext: wa,
		use: ls,
		useCallback: Js,
		useContext: wa,
		useEffect: Bs,
		useImperativeHandle: Ks,
		useInsertionEffect: Us,
		useLayoutEffect: Ws,
		useMemo: Ys,
		useReducer: fs,
		useRef: Is,
		useState: function() {
			return fs(ds);
		},
		useDebugValue: qs,
		useDeferredValue: function(e, t) {
			return Zs(os(), U.memoizedState, e, t);
		},
		useTransition: function() {
			var e = fs(ds)[0], t = os().memoizedState;
			return [typeof e == "boolean" ? e : cs(e), t];
		},
		useSyncExternalStore: hs,
		useId: ic,
		useHostTransitionStatus: rc,
		useFormState: js,
		useActionState: js,
		useOptimistic: function(e, t) {
			return Ss(os(), U, e, t);
		},
		useMemoCache: us,
		useCacheRefresh: ac,
		useEffectEvent: Hs
	}, _c = {
		readContext: wa,
		use: ls,
		useCallback: Js,
		useContext: wa,
		useEffect: Bs,
		useImperativeHandle: Ks,
		useInsertionEffect: Us,
		useLayoutEffect: Ws,
		useMemo: Ys,
		useReducer: ms,
		useRef: Is,
		useState: function() {
			return ms(ds);
		},
		useDebugValue: qs,
		useDeferredValue: function(e, t) {
			var n = os();
			return U === null ? Xs(n, e, t) : Zs(n, U.memoizedState, e, t);
		},
		useTransition: function() {
			var e = ms(ds)[0], t = os().memoizedState;
			return [typeof e == "boolean" ? e : cs(e), t];
		},
		useSyncExternalStore: hs,
		useId: ic,
		useHostTransitionStatus: rc,
		useFormState: Ps,
		useActionState: Ps,
		useOptimistic: function(e, t) {
			var n = os();
			return U === null ? (n.baseState = e, [e, n.queue.dispatch]) : Ss(n, U, e, t);
		},
		useMemoCache: us,
		useCacheRefresh: ac,
		useEffectEvent: Hs
	};
	function vc(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : E({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var yc = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = jd(), i = go(r);
			i.payload = t, n != null && (i.callback = n), t = _o(e, i, r), t !== null && (Pd(t, e, r), vo(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = jd(), i = go(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = _o(e, i, r), t !== null && (Pd(t, e, r), vo(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = jd(), r = go(n);
			r.tag = 2, t != null && (r.callback = t), t = _o(e, r, n), t !== null && (Pd(t, e, n), vo(t, e, n));
		}
	};
	function bc(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !Hr(n, r) || !Hr(i, a) : !0;
	}
	function xc(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && yc.enqueueReplaceState(t, t.state, null);
	}
	function Sc(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = E({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function Cc(e) {
		bi(e);
	}
	function wc(e) {
		console.error(e);
	}
	function Tc(e) {
		bi(e);
	}
	function Ec(e, t) {
		try {
			(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Dc(e, t, n) {
		try {
			(0, e.onCaughtError)(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Oc(e, t, n) {
		return n = go(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			Ec(e, t);
		}, n;
	}
	function kc(e) {
		return e = go(e), e.tag = 3, e;
	}
	function Ac(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				Dc(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			Dc(t, n, r), typeof i != "function" && (vd === null ? vd = /* @__PURE__ */ new Set([this]) : vd.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function jc(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && xa(t, n, a, !0), n = Ao.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return jo === null ? Kd() : n.alternate === null && ad === 0 && (ad = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === Za ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), mf(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === Za ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r)), mf(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return mf(e, r, a), Kd(), !1;
		}
		if (V) return t = Ao.current, t === null ? (r !== oa && (t = Error(i(423), { cause: r }), pa(Hi(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = Hi(r, n), a = Oc(e.stateNode, r, a), yo(e, a), ad !== 4 && (ad = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== oa && (e = Error(i(422), { cause: r }), pa(Hi(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = Hi(o, n), dd === null ? dd = [o] : dd.push(o), ad !== 4 && (ad = 2), t === null) return !0;
		r = Hi(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = Oc(n.stateNode, r, e), yo(n, e), !1;
				case 1:
					if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (vd === null || !vd.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = kc(a), Ac(a, e, n, r), yo(n, a), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var Mc = Error(i(461)), Nc = !1;
	function Pc(e, t, n, r) {
		t.child = e === null ? fo(t, null, n, r) : uo(t, e.child, n, r);
	}
	function Fc(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return Ca(t), r = Qo(e, t, n, o, a, i), s = ns(), e !== null && !Nc ? (rs(e, t, i), ll(e, t, i)) : (V && s && ea(t), t.flags |= 1, Pc(e, t, r, i), t.child);
	}
	function Ic(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !Ni(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, Lc(e, t, a, r, i)) : (e = Ii(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !ul(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? Hr : n, n(o, r) && e.ref === t.ref) return ll(e, t, i);
		}
		return t.flags |= 1, e = Pi(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function Lc(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (Hr(a, r) && e.ref === t.ref) {
				if (Nc = !1, t.pendingProps = r = a, ul(e, i)) e.flags & 131072 && (Nc = !0);
				else return t.lanes = e.lanes, ll(e, t, i);
			}
		}
		return Gc(e, t, n, r, i);
	}
	function Rc(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return Bc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && Ka(t, a === null ? null : a.cachePool), a === null ? Oo() : Do(t, a), Po(t);
			else return r = t.lanes = 536870912, Bc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && Ka(t, null), Oo(), Fo()) : (Ka(t, a.cachePool), Do(t, a), Fo(), t.memoizedState = null);
		return Pc(e, t, i, n), t.child;
	}
	function zc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function Bc(e, t, n, r, i) {
		var a = Ga();
		return a = a === null ? null : {
			parent: Aa._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && Ka(t, null), Oo(), Po(t), e !== null && xa(e, t, r, !0), t.childLanes = i, null;
	}
	function Vc(e, t) {
		return t = el({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function Hc(e, t, n) {
		return uo(t, e.child, null, n), e = Vc(t, t.pendingProps), e.flags |= 2, Io(t), t.memoizedState = null, e;
	}
	function Uc(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (V) {
				if (r.mode === "hidden") return e = Vc(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, zc(null, e);
				if (No(t), (e = B) ? (e = am(e, aa), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: Yi === null ? null : {
						id: Xi,
						overflow: Zi
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = zi(e), n.return = t, t.child = n, ra = t, B = null)) : e = null, e === null) throw sa(t);
				return t.lanes = 536870912, null;
			}
			return Vc(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (No(t), a) {
				if (t.flags & 256) t.flags &= -257, t = Hc(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (Nc || xa(e, t, n, !1), a = (n & e.childLanes) !== 0, Nc || a) {
				if (To.current === null) {
					if (r = q, r !== null && (s = vt(r, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, Di(e, s), Pd(r, e, s), Mc;
					Kd();
				}
				t = Hc(e, t, n);
			} else e = o.treeContext, B = lm(s.nextSibling), ra = t, V = !0, ia = null, aa = !1, e !== null && na(t, e), t = Vc(t, r), t.flags |= 0x8001000;
			return t;
		}
		return e = Pi(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function Wc(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function Gc(e, t, n, r, i) {
		return Ca(t), n = Qo(e, t, n, r, void 0, i), r = ns(), e !== null && !Nc ? (rs(e, t, i), ll(e, t, i)) : (V && r && ea(t), t.flags |= 1, Pc(e, t, n, i), t.child);
	}
	function Kc(e, t, n, r, i, a) {
		return Ca(t), t.updateQueue = null, n = es(t, r, n, i), $o(e), r = ns(), e !== null && !Nc ? (rs(e, t, a), ll(e, t, a)) : (V && r && ea(t), t.flags |= 1, Pc(e, t, n, a), t.child);
	}
	function qc(e, t, n, r, i) {
		if (Ca(t), t.stateNode === null) {
			var a = Ai, o = n.contextType;
			typeof o == "object" && o && (a = wa(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = yc, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, mo(t), o = n.contextType, a.context = typeof o == "object" && o ? wa(o) : Ai, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (vc(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && yc.enqueueReplaceState(a, a.state, null), So(t, r, a, i), xo(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = Sc(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = Ai, typeof u == "object" && u && (o = wa(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && xc(t, a, r, o), po = !1;
			var f = t.memoizedState;
			a.state = f, So(t, r, a, i), xo(), l = t.memoizedState, s || f !== l || po ? (typeof d == "function" && (vc(t, n, d, r), l = t.memoizedState), (c = po || bc(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, ho(e, t), o = t.memoizedProps, u = Sc(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = Ai, typeof l == "object" && l && (c = wa(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && xc(t, a, r, c), po = !1, f = t.memoizedState, a.state = f, So(t, r, a, i), xo();
			var p = t.memoizedState;
			o !== d || f !== p || po || e !== null && e.dependencies !== null && Sa(e.dependencies) ? (typeof s == "function" && (vc(t, n, s, r), p = t.memoizedState), (u = po || bc(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && Sa(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, Wc(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = uo(t, e.child, null, i), t.child = uo(t, null, n, i)) : Pc(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = ll(e, t, i), e;
	}
	function Jc(e, t, n, r) {
		return da(), t.flags |= 256, Pc(e, t, n, r), t.child;
	}
	var Yc = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function Xc(e) {
		return {
			baseLanes: e,
			cachePool: qa()
		};
	}
	function Zc(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= ld), e;
	}
	function Qc(e, t, n) {
		var r = t.pendingProps, i = !1, a = !!(t.flags & 128), o;
		if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : !!(Lo.current & 2)), o && (i = !0, t.flags &= -129), o = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (V) {
				if (i ? Mo(t) : Fo(), (e = B) ? (e = am(e, aa), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: Yi === null ? null : {
						id: Xi,
						overflow: Zi
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = zi(e), n.return = t, t.child = n, ra = t, B = null)) : e = null, e === null) throw sa(t);
				return t.lanes = sm(e) ? 32 : 536870912, null;
			}
			return a = r.children, r = r.fallback, i ? (Fo(), i = t.mode, a = el({
				mode: "hidden",
				children: a
			}, i), r = Li(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = Xc(n), r.childLanes = Zc(e, o, n), t.memoizedState = Yc, zc(null, r)) : (Mo(t), $c(t, a));
		}
		var s = e.memoizedState;
		if (s !== null) {
			var c = s.dehydrated;
			if (c !== null) return nl(e, t, a, o, r, c, s, n);
		}
		return i ? (Fo(), i = r.fallback, a = t.mode, s = e.child, c = s.sibling, r = Pi(s, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = s.subtreeFlags & 0x47f00000, c === null ? (i = Li(i, a, n, null), i.flags |= 2) : i = Pi(c, i), i.return = t, r.return = t, r.sibling = i, t.child = r, zc(null, r), r = t.child, i = e.child.memoizedState, i === null ? i = Xc(n) : (a = i.cachePool, a === null ? a = qa() : (s = Aa._currentValue, a = a.parent === s ? a : {
			parent: s,
			pool: s
		}), i = {
			baseLanes: i.baseLanes | n,
			cachePool: a
		}), r.memoizedState = i, r.childLanes = Zc(e, o, n), t.memoizedState = Yc, zc(e.child, r)) : (Mo(t), n = e.child, e = n.sibling, n = Pi(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function $c(e, t) {
		return t = el({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function el(e, t) {
		return e = Mi(22, e, null, t), e.lanes = 0, e;
	}
	function tl(e, t, n) {
		return uo(t, e.child, null, n), e = $c(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function nl(e, t, n, r, a, o, s, c) {
		if (n) return t.flags & 256 ? (Mo(t), t.flags &= -257, tl(e, t, c)) : t.memoizedState === null ? (Fo(), o = a.fallback, s = t.mode, a = el({
			mode: "visible",
			children: a.children
		}, s), o = Li(o, s, c, null), o.flags |= 2, a.return = t, o.return = t, a.sibling = o, t.child = a, uo(t, e.child, null, c), a = t.child, a.memoizedState = Xc(c), a.childLanes = Zc(e, r, c), t.memoizedState = Yc, zc(null, a)) : (Fo(), t.child = e.child, t.flags |= 128, null);
		if (Mo(t), sm(o)) {
			if (r = o.nextSibling && o.nextSibling.dataset, r) var l = r.dgst;
			return r = l, r !== "" && (a = Error(i(419)), a.stack = "", a.digest = r, pa({
				value: a,
				source: null,
				stack: null
			})), tl(e, t, c);
		}
		if (Nc || xa(e, t, c, !1), r = (c & e.childLanes) !== 0, Nc || r) {
			if (To.current !== null) return tl(e, t, c);
			if (r = q, r !== null && (a = vt(r, c), a !== 0 && a !== s.retryLane)) throw s.retryLane = a, Di(e, a), Pd(r, e, a), Mc;
			return om(o) || Kd(), tl(e, t, c);
		}
		return om(o) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, B = lm(o.nextSibling), ra = t, V = !0, ia = null, aa = !1, e !== null && na(t, e), t = $c(t, a.children), t.flags |= 0x8001000, t);
	}
	function rl(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), ya(e.return, t, n);
	}
	function il(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && Bo(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function al(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function ol(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function sl(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = Lo.current;
		if (t.flags & 128) return Ro(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, Ro(t, o), i === "backwards" && e !== null ? (ol(e), Pc(e, t, r, n), ol(e)) : Pc(e, t, r, n), r = V ? Ki : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && rl(e, n, t);
			else if (e.tag === 19) rl(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break e;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "backwards":
				n = il(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, ol(t)), al(t, !0, i, null, a, r);
				break;
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && Bo(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				al(t, !0, n, null, a, r);
				break;
			case "together":
				al(t, !1, null, null, void 0, r);
				break;
			case "independent":
				t.memoizedState = null;
				break;
			default: n = il(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), al(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function cl(e, t, n) {
		var r = t.pendingProps;
		return _a(t, t.type, r.value), Pc(e, t, r.children, n), t.child;
	}
	function ll(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), od |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (xa(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = Pi(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Pi(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function ul(e, t) {
		return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && Sa(e)));
	}
	function dl(e, t, n) {
		switch (t.tag) {
			case 3:
				De(t, t.stateNode.containerInfo), _a(t, Aa, e.memoizedState.cache), da();
				break;
			case 27:
			case 5:
				ke(t);
				break;
			case 4:
				De(t, t.stateNode.containerInfo);
				break;
			case 10:
				_a(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, No(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) {
					if (r.dehydrated !== null) return Mo(t), t.flags |= 128, null;
					r = xa(e, t, n, !1);
					var i = t.child.childLanes;
					return r || (n & i) !== 0 ? Qc(e, t, n) : (Mo(t), e = ll(e, t, n), e === null ? null : e.sibling);
				}
				Mo(t);
				break;
			case 19:
				if (t.flags & 128) return sl(e, t, n);
				if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (xa(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return sl(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Ro(t, Lo.current), r) break;
				return null;
			case 22: return t.lanes = 0, Rc(e, t, n, t.pendingProps);
			case 24: _a(t, Aa, e.memoizedState.cache);
		}
		return ll(e, t, n);
	}
	function fl(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) Nc = !0;
			else {
				if (!ul(e, n) && !(t.flags & 128)) return Nc = !1, dl(e, t, n);
				Nc = !!(e.flags & 131072);
			}
		} else Nc = !1, V && t.flags & 1048576 && $i(t, Ki, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				e: {
					var r = t.pendingProps;
					if (e = eo(t.elementType), t.type = e, typeof e == "function") Ni(e) ? (r = Sc(e, r), t.tag = 1, t = qc(null, t, e, r, n)) : (t.tag = 0, t = Gc(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === k) {
								t.tag = 11, t = Fc(null, t, e, r, n);
								break e;
							}
							if (a === A) {
								t.tag = 14, t = Ic(null, t, e, r, n);
								break e;
							}
							if (a === O) {
								t.tag = 10, t.type = e, t = cl(null, t, n);
								break e;
							}
						}
						throw t = ve(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return Gc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = Sc(r, t.pendingProps), qc(e, t, r, a, n);
			case 3:
				e: {
					if (De(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, ho(e, t), So(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, _a(t, Aa, r), r !== o.cache && ba(t, [Aa], n, !0), xo(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = Jc(e, t, r, n);
							break e;
						}
						if (r !== a) {
							a = Hi(Error(i(424)), t), pa(a), t = Jc(e, t, r, n);
							break e;
						}
						for (e = t.stateNode.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, B = lm(e.firstChild), ra = t, V = !0, ia = null, aa = !0, n = fo(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 0x8001000, n = n.sibling;
					} else {
						if (da(), r === a) {
							t = ll(e, t, n);
							break e;
						}
						Pc(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return Wc(e, t), e === null ? (n = Nm(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : V || (t.stateNode = fp(t.type, t.pendingProps, F.current, t)) : t.memoizedState = Nm(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return ke(t), e === null && V && (r = t.stateNode = hm(t.type, t.pendingProps, F.current), ra = t, aa = !0, a = B, Sp(t.type) ? (um = a, B = lm(r.firstChild)) : B = a), Pc(e, t, t.pendingProps.children, n), Wc(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && V && ((a = r = B) && (r = rm(r, t.type, t.pendingProps, aa), r === null ? a = !1 : (t.stateNode = r, ra = t, B = lm(r.firstChild), aa = !1, a = !0)), a || sa(t)), ke(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, pp(a, o) ? r = null : s !== null && pp(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = Qo(e, t, ts, null, null, n), sh._currentValue = a), Wc(e, t), Pc(e, t, r, n), t.child;
			case 6: return e === null && V && ((e = n = B) && (n = im(n, t.pendingProps, aa), n === null ? e = !1 : (t.stateNode = n, ra = t, B = null, e = !0)), e || sa(t)), null;
			case 13: return Qc(e, t, n);
			case 4: return De(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = uo(t, null, r, n) : Pc(e, t, r, n), t.child;
			case 11: return Fc(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, Wc(e, t), Pc(e, t, r, n), t.child;
			case 8:
			case 12: return Pc(e, t, t.pendingProps.children, n), t.child;
			case 10: return cl(e, t, n);
			case 9: return a = t.type._context, r = t.pendingProps.children, Ca(t), a = wa(a), r = r(a), t.flags |= 1, Pc(e, t, r, n), t.child;
			case 14: return Ic(e, t, t.type, t.pendingProps, n);
			case 15: return Lc(e, t, t.type, t.pendingProps, n);
			case 19: return sl(e, t, n);
			case 31: return Uc(e, t, n);
			case 22: return Rc(e, t, n, t.pendingProps);
			case 24: return Ca(t), r = wa(Aa), e === null ? (a = Ga(), a === null && (a = q, o = ja(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, mo(t), _a(t, Aa, a)) : ((e.lanes & n) !== 0 && (ho(e, t), So(t, null, null, n), xo()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, _a(t, Aa, r), r !== a.cache && ba(t, [Aa], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), _a(t, Aa, r))), Pc(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), r = t.pendingProps, r.name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : V && ea(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : Wc(e, t), Pc(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function pl(e) {
		e.flags |= 4;
	}
	function ml(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? Jm(t, r) : Jm(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (Ud()) e.flags |= 8192;
				else throw to = Za, Ya;
			}
		} else e.flags &= -16777217;
	}
	function hl(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Ym(t)) {
			if (Ud()) e.flags |= 8192;
			else throw to = Za, Ya;
		}
	}
	function gl(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : ft(), e.lanes |= t, ud |= t);
	}
	function _l(e, t) {
		if (!V) switch (e.tailMode) {
			case "visible": break;
			case "collapsed":
				for (var n = e.tail, r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
				break;
			default:
				for (t = e.tail, n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
		}
	}
	function W(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 0x47f00000, r |= i.flags & 0x47f00000, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function vl(e, t, n) {
		var r = t.pendingProps;
		switch (ta(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14:
			case 1: return W(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), va(Aa), Oe(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (ua(t) ? pl(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, fa())), W(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (pl(t), o === null ? (W(t), ml(t, a, null, r, n)) : (W(t), hl(t, o))) : o ? o === e.memoizedState ? (W(t), t.flags &= -16777217) : (pl(t), W(t), hl(t, o)) : (e = e.memoizedProps, e !== r && pl(t), W(t), ml(t, a, e, r, n)), null;
			case 27:
				if (Ae(t), n = F.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && pl(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return W(t), t.subtreeFlags &= -33554433, null;
					}
					e = we.current, ua(t) ? ca(t, e) : (e = hm(a, r, n), t.stateNode = e, pl(t));
				}
				return W(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (Ae(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && pl(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return W(t), t.subtreeFlags &= -33554433, null;
					}
					if (o = we.current, ua(t)) ca(t, o);
					else {
						var s = lp(F.current);
						switch (o) {
							case 1:
								o = s.createElementNS("http://www.w3.org/2000/svg", a);
								break;
							case 2:
								o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
								break;
							default: switch (a) {
								case "svg":
									o = s.createElementNS("http://www.w3.org/2000/svg", a);
									break;
								case "math":
									o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
									break;
								case "script":
									o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
									break;
								case "select":
									o = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
									break;
								default: o = typeof r.is == "string" ? s.createElement(a, { is: r.is }) : s.createElement(a);
							}
						}
						o[L] = t, o[R] = r;
						e: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break e;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						switch (t.stateNode = o, np(o, a, r), a) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break;
							case "img":
								r = !0;
								break;
							default: r = !1;
						}
						r && pl(t);
					}
				}
				return W(t), t.subtreeFlags &= -33554433, ml(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && pl(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = F.current, ua(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, a = ra, a !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[L] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || ep(e.nodeValue, n)), e || sa(t, !0);
					} else e = lp(e).createTextNode(r), e[L] = t, t.stateNode = e;
				}
				return W(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = ua(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(557));
							e[L] = t;
						} else da(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						W(t), e = !1;
					} else n = fa(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (Io(t), t) : (Io(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return W(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = ua(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error(i(317));
							a[L] = t;
						} else da(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						W(t), a = !1;
					} else a = fa(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (Io(t), t) : (Io(t), null);
				}
				return Io(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), gl(t, t.updateQueue), W(t), null);
			case 4: return Oe(), e === null && Wf(t.stateNode.containerInfo), t.flags |= 67108864, W(t), null;
			case 10: return va(t.type), W(t), null;
			case 19:
				if (zo(t), r = t.memoizedState, r === null) return W(t), null;
				if (a = !!(t.flags & 128), o = r.rendering, o === null) {
					if (a) _l(r, !1);
					else {
						if (ad !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if (o = Bo(e), o !== null) {
								for (t.flags |= 128, _l(r, !1), e = o.updateQueue, t.updateQueue = e, gl(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) Fi(n, e), n = n.sibling;
								return Ro(t, Lo.current & 1 | 2), V && Qi(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && Ue() > gd && (t.flags |= 128, a = !0, _l(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if (e = Bo(o), e !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, gl(t, e), _l(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !o.alternate && !V) return W(t), null;
						} else 2 * Ue() - r.renderingStartTime > gd && n !== 536870912 && (t.flags |= 128, a = !0, _l(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (o.sibling = t.child, t.child = o) : (e = r.last, e === null ? t.child = o : e.sibling = o, r.last = o);
				}
				if (r.tail !== null) {
					e = r.tail;
					e: {
						for (n = e; n !== null;) {
							if (n.alternate !== null) {
								n = !1;
								break e;
							}
							n = n.sibling;
						}
						n = !0;
					}
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = Ue(), e.sibling = null, o = Lo.current, o = a ? o & 1 | 2 : o & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || V ? Ro(t, o) : (n = o, P(Ao, t), P(Lo, n), jo === null && (jo = t)), V && Qi(t, r.treeForkCount), e;
				}
				return W(t), null;
			case 22:
			case 23: return Io(t), ko(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (W(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : W(t), n = t.updateQueue, n !== null && gl(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && Ce(Wa), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), va(Aa), W(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, W(t), null;
		}
		throw Error(i(156, t.tag));
	}
	function yl(e, t) {
		switch (ta(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return va(Aa), Oe(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return Ae(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (Io(t), t.alternate === null) throw Error(i(340));
					da();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (Io(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					da();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return zo(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return Oe(), null;
			case 10: return va(t.type), null;
			case 22:
			case 23: return Io(t), ko(), e !== null && Ce(Wa), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return va(Aa), null;
			default: return null;
		}
	}
	function bl(e, t) {
		switch (ta(t), t.tag) {
			case 3:
				va(Aa), Oe();
				break;
			case 26:
			case 27:
			case 5:
				Ae(t);
				break;
			case 4:
				Oe();
				break;
			case 31:
				t.memoizedState !== null && Io(t);
				break;
			case 13:
				Io(t);
				break;
			case 19:
				zo(t);
				break;
			case 10:
				va(t.type);
				break;
			case 22:
			case 23:
				Io(t), ko(), e !== null && Ce(Wa);
				break;
			case 24: va(Aa);
		}
	}
	function xl(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function Sl(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								Z(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function Cl(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				wo(t, n);
			} catch (t) {
				Z(e, e.return, t);
			}
		}
	}
	function wl(e, t, n) {
		n.props = Sc(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			Z(e, t, n);
		}
	}
	function Tl(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						var i = e.stateNode, a = _i(e.memoizedProps, i);
						(i.ref === null || i.ref.name !== a) && (i.ref = Pp(a)), r = i.ref;
						break;
					case 7:
						if (e.stateNode === null) {
							var o = new Fp(e);
							h(e.child, !1, Qp, o, void 0, void 0), e.stateNode = o;
						}
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			Z(e, t, n);
		}
	}
	function El(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				Z(e, t, n);
			} finally {
				e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				Z(e, t, n);
			}
			else n.current = null;
		}
	}
	function Dl(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) em(e.stateNode, t[n]);
	}
	function Ol(e) {
		for (var t = e.return; t !== null && (jl(t) && em(e.stateNode, t.stateNode), !Al(t));) t = t.return;
	}
	function kl(e) {
		for (var t = e.return; t !== null && (jl(t) && tm(e.stateNode, t.stateNode), !Al(t));) t = t.return;
	}
	function Al(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function jl(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function Ml(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function Nl(e, t, n) {
		try {
			var r = e.stateNode;
			ip(r, e.type, n, t), r[R] = t;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function Pl(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Sp(e.type) || e.tag === 4;
	}
	function Fl(e) {
		e: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || Pl(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && Sp(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function Il(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(i), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = vn)), Dl(e, r), z = !0;
		else if (i !== 4 && (i === 27 && (Dl(e, r), r = null, Sp(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null)) for (Il(e, t, n, r), e = e.sibling; e !== null;) Il(e, t, n, r), e = e.sibling;
	}
	function Ll(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), Dl(e, r), z = !0;
		else if (i !== 4 && (i === 27 && (Dl(e, r), r = null, Sp(e.type) && (n = e.stateNode)), e = e.child, e !== null)) for (Ll(e, t, n, r), e = e.sibling; e !== null;) Ll(e, t, n, r), e = e.sibling;
	}
	function Rl(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			np(t, r, n), t[L] = e, t[R] = n;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	var zl = !1, Bl = null;
	function Vl(e) {
		(e.tag === 30 || e.subtreeFlags & 33554432) && (zl = !0);
	}
	var Hl = null;
	function Ul() {
		var e = Hl;
		return Hl = null, e;
	}
	var Wl = 0;
	function Gl(e, t, n, r, i) {
		return Wl = 0, Kl(e.child, t, n, r, i);
	}
	function Kl(e, t, n, r, i) {
		for (var a = !1; e !== null;) {
			if (e.tag === 5) {
				var o = e.stateNode;
				if (r !== null) {
					var s = Op(o);
					r.push(s), s.view && (a = !0);
				} else a || Op(o).view && (a = !0);
				zl = !0, Tp(o, Wl === 0 ? t : t + "_" + Wl, n), Wl++;
			} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || Kl(e.child, t, n, r, i) && (a = !0);
			e = e.sibling;
		}
		return a;
	}
	function ql(e, t) {
		for (; e !== null;) e.tag === 5 ? Ep(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || ql(e.child, t), e = e.sibling;
	}
	function Jl(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if ((e.tag !== 22 || e.memoizedState === null) && (Jl(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
				var t = e.memoizedProps;
				if (t.name == null || t.name === "auto") throw Error(i(544));
				var n = t.name;
				t = yi(t.default, t.share), t !== "none" && (Gl(e, n, t, null, !1) || ql(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function Yl(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = _i(r, n), a = yi(r.default, n.paired ? r.share : r.enter);
			a === "none" ? Jl(e) : Gl(e, i, a, null, !1) ? (Jl(e), n.paired || t || Nd(e, r.onEnter)) : ql(e.child, !1);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Yl(e, t), e = e.sibling;
		else Jl(e);
	}
	function Xl(e) {
		if (Bl !== null && Bl.size !== 0) {
			var t = Bl;
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var n = e.memoizedProps, r = n.name;
						if (r != null && r !== "auto") {
							var i = t.get(r);
							if (i !== void 0) {
								var a = yi(n.default, n.share);
								if (a !== "none" && (Gl(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, Nd(e, n.onShare)) : ql(e.child, !1)), t.delete(r), t.size === 0) break;
							}
						}
					}
					Xl(e);
				}
				e = e.sibling;
			}
		}
	}
	function Zl(e) {
		if (e.tag === 30) {
			var t = e.memoizedProps, n = _i(t, e.stateNode), r = Bl === null ? void 0 : Bl.get(n), i = yi(t.default, r === void 0 ? t.exit : t.share);
			i !== "none" && (Gl(e, n, i, null, !1) ? r === void 0 ? Nd(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, Bl.delete(n), Nd(e, t.onShare)) : ql(e.child, !1)), Bl !== null && Xl(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Zl(e), e = e.sibling;
		else Bl !== null && Xl(e);
	}
	function Ql(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = _i(t, e.stateNode);
				t = yi(t.default, t.update), e.flags &= -5, t !== "none" && Gl(e, n, t, e.memoizedState = [], !1);
			} else e.subtreeFlags & 33554432 && Ql(e);
			e = e.sibling;
		}
	}
	function $l(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if (e.tag !== 22 || e.memoizedState === null) {
				if (e.tag === 30 && e.flags & 18874368) {
					var t = e.stateNode;
					t.paired !== null && (t.paired = null, ql(e.child, !1));
				}
				$l(e);
			}
			e = e.sibling;
		}
	}
	function eu(e) {
		if (e.tag === 30) e.stateNode.paired = null, ql(e.child, !1), $l(e);
		else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) eu(e), e = e.sibling;
		else $l(e);
	}
	function tu(e) {
		for (e = e.child; e !== null;) e.tag === 30 ? ql(e.child, !1) : e.subtreeFlags & 33554432 && tu(e), e = e.sibling;
	}
	function nu(e, t, n, r, i, a, o) {
		for (var s = !1; t !== null;) {
			if (t.tag === 5) {
				var c = t.stateNode;
				if (a !== null && Wl < a.length) {
					var l = a[Wl], u = Op(c);
					(l.view || u.view) && (s = !0);
					var d;
					if (d = !(e.flags & 4)) {
						if (u.clip) d = !0;
						else {
							d = l.rect;
							var f = u.rect;
							d = d.y !== f.y || d.x !== f.x || d.height !== f.height || d.width !== f.width;
						}
					}
					d && (e.flags |= 4), u.abs ? u = !l.abs : (l = l.rect, u = u.rect, u = l.height !== u.height || l.width !== u.width), u && (e.flags |= 32);
				} else e.flags |= 32;
				e.flags & 4 && Tp(c, Wl === 0 ? n : n + "_" + Wl, i), s && e.flags & 4 || (Hl === null && (Hl = []), Hl.push(c, Wl === 0 ? r : r + "_" + Wl, t.memoizedProps)), Wl++;
			} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : nu(e, t.child, n, r, i, a, o) && (s = !0));
			t = t.sibling;
		}
		return s;
	}
	function ru(e, t) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var n = e.memoizedProps, r = e.stateNode, i = _i(n, r), a = yi(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(kp);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				Wl = 0, i = nu(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || Nd(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && ru(e, t);
			e = e.sibling;
		}
	}
	var iu = !1, G = !1, au = !1, ou = !1, su = typeof WeakSet == "function" ? WeakSet : Set, cu = null, lu = !1, uu = !1, du = !1, fu = !1;
	function pu(e, t, n) {
		if (e = e.containerInfo, sp = gh, e = qr(e), Jr(e)) {
			if ("selectionStart" in e) var r = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else e: {
				r = (r = e.ownerDocument) && r.defaultView || window;
				var i = r.getSelection && r.getSelection();
				if (i && i.rangeCount !== 0) {
					r = i.anchorNode;
					var a = i.anchorOffset, o = i.focusNode;
					i = i.focusOffset;
					try {
						r.nodeType, o.nodeType;
					} catch {
						r = null;
						break e;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					t: for (;;) {
						for (var m; f !== r || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || i !== 0 && f.nodeType !== 3 || (l = s + i), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break t;
							if (p === r && ++u === a && (c = s), p === o && ++d === i && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					r = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else r = null;
			}
			r ||= {
				start: 0,
				end: 0
			};
		} else r = null;
		for (cp = {
			focusedElem: e,
			selectionRange: r
		}, gh = !1, n = (n & 335544064) === n, cu = t, t = n ? 9270 : 1024; cu !== null;) {
			if (e = cu, n && (r = e.deletions, r !== null)) for (a = 0; a < r.length; a++) n && Zl(r[a]);
			if (e.alternate === null && e.flags & 2) n && Vl(e), mu(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && Zl(r), mu(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && Vl(e), mu(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, cu = r) : (n && Ql(e), mu(n));
			}
		}
		Bl = null;
	}
	function mu(e) {
		for (; cu !== null;) {
			var t = cu, n = e, r = t.alternate, a = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (a & 1024 && r !== null) {
						n = void 0, a = r.memoizedProps, r = r.memoizedState;
						var o = t.stateNode;
						try {
							var s = Sc(t.type, a);
							n = o.getSnapshotBeforeUpdate(s, r), o.__reactInternalSnapshotBeforeUpdate = n;
						} catch (e) {
							Z(t, t.return, e);
						}
					}
					break;
				case 3:
					if (a & 1024) {
						if (r = t.stateNode.containerInfo, n = r.nodeType, n === 9) nm(r);
						else if (n === 1) switch (r.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								nm(r);
								break;
							default: r.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				case 30:
					n && r !== null && (n = _i(r.memoizedProps, r.stateNode), a = t.memoizedProps, a = yi(a.default, a.update), a !== "none" && Gl(r, n, a, r.memoizedState = [], !0));
					break;
				default: if (a & 1024) throw Error(i(163));
			}
			if (r = t.sibling, r !== null) {
				r.return = t.return, cu = r;
				break;
			}
			cu = t.return;
		}
	}
	function hu(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				Fu(e, n), r & 4 && xl(5, n);
				break;
			case 1:
				if (Fu(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						Z(n, n.return, e);
					}
					else {
						var i = Sc(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							Z(n, n.return, e);
						}
					}
				}
				r & 64 && Cl(n), r & 512 && Tl(n, n.return);
				break;
			case 3:
				if (Fu(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
						case 1: t = n.child.stateNode;
					}
					try {
						wo(e, t);
					} catch (e) {
						Z(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && Rl(n);
			case 26:
			case 5:
				Fu(e, n), t === null && r & 4 && Ml(n), r & 512 && Tl(n, n.return);
				break;
			case 12:
				Fu(e, n);
				break;
			case 31:
				Fu(e, n), r & 4 && wu(e, n);
				break;
			case 13:
				Fu(e, n), r & 4 && Tu(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = _f.bind(null, n), cm(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || iu, !r) {
					var a = t !== null && t.memoizedState !== null || G;
					t = iu, i = G, iu = r, (G = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), Lu(e, n, r)) : Fu(e, n), iu = t, G = i;
				}
				break;
			case 30:
				Fu(e, n), r & 512 && Tl(n, n.return);
				break;
			case 7: r & 512 && Tl(n, n.return);
			default: Fu(e, n);
		}
	}
	function gu(e, t) {
		for (e = e.child; e !== null;) _u(e, t), e = e.sibling;
	}
	function _u(e, t) {
		switch (e.tag) {
			case 5:
			case 26:
				try {
					var n = e.stateNode;
					if (t) {
						var r = n.style;
						typeof r.setProperty == "function" ? r.setProperty("display", "none", "important") : r.display = "none";
					} else {
						var i = e.stateNode, a = e.memoizedProps.style, o = a != null && a.hasOwnProperty("display") ? a.display : null;
						i.style.display = o == null || typeof o == "boolean" ? "" : ("" + o).trim();
					}
				} catch (t) {
					Z(e, e.return, t);
				}
				vu(e, t);
				break;
			case 6:
				try {
					e.stateNode.nodeValue = t ? "" : e.memoizedProps, z = !0;
				} catch (t) {
					Z(e, e.return, t);
				}
				break;
			case 18:
				try {
					var s = e.stateNode;
					t ? wp(s, !0) : wp(e.stateNode, !1);
				} catch (t) {
					Z(e, e.return, t);
				}
				break;
			case 22:
			case 23:
				e.memoizedState === null && gu(e, t);
				break;
			default: gu(e, t);
		}
	}
	function vu(e, t) {
		if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
			e: {
				var n = e, r = t;
				switch (n.tag) {
					case 4:
						_u(n, r);
						break e;
					case 22:
						n.memoizedState === null && vu(n, r);
						break e;
					default: vu(n, r);
				}
			}
			e = e.sibling;
		}
	}
	function yu(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, yu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && jt(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var bu = null, xu = !1;
	function Su(e, t, n) {
		for (n = n.child; n !== null;) Cu(e, t, n), n = n.sibling;
	}
	function Cu(e, t, n) {
		if ($e && typeof $e.onCommitFiberUnmount == "function") try {
			$e.onCommitFiberUnmount(Qe, n);
		} catch {}
		switch (n.tag) {
			case 26:
				G || El(n, t), Su(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !G && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				G || El(n, t), kl(n);
				var r = bu, i = xu;
				Sp(n.type) && (bu = n.stateNode, xu = !1), Su(e, t, n), gm(n.stateNode, n.type, n.memoizedProps), bu = r, xu = i;
				break;
			case 5: G || El(n, t), kl(n);
			case 6:
				if (n.tag === 6 && kl(n), r = bu, i = xu, bu = null, Su(e, t, n), bu = r, xu = i, bu !== null) {
					if (xu) try {
						(bu.nodeType === 9 ? bu.body : bu.nodeName === "HTML" ? bu.ownerDocument.body : bu).removeChild(n.stateNode), z = !0;
					} catch (e) {
						Z(n, t, e);
					}
					else try {
						bu.removeChild(n.stateNode), z = !0;
					} catch (e) {
						Z(n, t, e);
					}
				}
				break;
			case 18:
				bu !== null && (xu ? (e = bu, Cp(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Hh(e)) : Cp(bu, n.stateNode));
				break;
			case 4:
				r = bu, i = xu, bu = n.stateNode.containerInfo, xu = !0, Su(e, t, n), bu = r, xu = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				Sl(2, n, t), G || Sl(4, n, t), Su(e, t, n);
				break;
			case 1:
				G || (El(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && wl(n, t, r)), Su(e, t, n);
				break;
			case 21:
				Su(e, t, n);
				break;
			case 22:
				G = (r = G) || n.memoizedState !== null, Su(e, t, n), G = r;
				break;
			case 30:
				El(n, t), Su(e, t, n);
				break;
			case 7:
				G || El(n, t), Su(e, t, n);
				break;
			default: Su(e, t, n);
		}
	}
	function wu(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Hh(e);
			} catch (e) {
				Z(t, t.return, e);
			}
		}
	}
	function Tu(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Hh(e);
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function Eu(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new su()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new su()), t;
			default: throw Error(i(435, e.tag));
		}
	}
	function Du(e, t) {
		var n = Eu(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = vf.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function Ou(e, t, n) {
		var r = t.deletions;
		if (r !== null) for (var a = 0; a < r.length; a++) {
			var o = r[a], s = e, c = t, l = c;
			e: for (; l !== null;) {
				switch (l.tag) {
					case 27:
						if (Sp(l.type)) {
							bu = l.stateNode, xu = !1;
							break e;
						}
						break;
					case 5:
						bu = l.stateNode, xu = !1;
						break e;
					case 3:
					case 4:
						bu = l.stateNode.containerInfo, xu = !0;
						break e;
				}
				l = l.return;
			}
			if (bu === null) throw Error(i(160));
			Cu(s, c, o), bu = null, xu = !1, s = o.alternate, s !== null && (s.return = null), o.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) Au(t, e, n), t = t.sibling;
	}
	var ku = null;
	function Au(e, t, n) {
		var r = e.alternate, a = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (a & 4 && (r = e.updateQueue, r = r === null ? null : r.events, r !== null)) for (var o = 0; o < r.length; o++) {
					var s = r[o];
					s.ref.impl = s.nextImpl;
				}
				Ou(t, e, n), ju(e), a & 4 && (Sl(3, e, e.return), xl(3, e), Sl(5, e, e.return));
				break;
			case 1:
				Ou(t, e, n), ju(e), a & 512 && (G || r === null || El(r, r.return)), a & 64 && iu && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
				break;
			case 26:
				if (o = ku, Ou(t, e, n), ju(e), a & 512 && (G || r === null || El(r, r.return)), a & 4) {
					if (a = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if (iu) e.stateNode = fp(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									e: {
										t = e.type, n = e.memoizedProps, a = o.ownerDocument || o;
										t: switch (t) {
											case "title":
												r = a.getElementsByTagName("title")[0], (!r || r[kt] || r[L] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = a.createElement(t), a.head.insertBefore(r, a.querySelector("head > title"))), np(r, t, n), r[L] = e, It(r), t = r;
												break e;
											case "link":
												if (o = Gm("link", "href", a).get(t + (n.href || ""))) {
													for (s = 0; s < o.length; s++) if (r = o[s], r.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && r.getAttribute("rel") === (n.rel == null ? null : n.rel) && r.getAttribute("title") === (n.title == null ? null : n.title) && r.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
														o.splice(s, 1);
														break t;
													}
												}
												r = a.createElement(t), np(r, t, n), a.head.appendChild(r);
												break;
											case "meta":
												if (o = Gm("meta", "content", a).get(t + (n.content || ""))) {
													for (s = 0; s < o.length; s++) if (r = o[s], r.getAttribute("content") === (n.content == null ? null : "" + n.content) && r.getAttribute("name") === (n.name == null ? null : n.name) && r.getAttribute("property") === (n.property == null ? null : n.property) && r.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && r.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
														o.splice(s, 1);
														break t;
													}
												}
												r = a.createElement(t), np(r, t, n), a.head.appendChild(r);
												break;
											default: throw Error(i(468, t));
										}
										r[L] = e, It(r), t = r;
									}
									e.stateNode = t;
								}
							} else iu || Km(o, e.type, e.stateNode);
						} else e.stateNode = Bm(o, n, e.memoizedProps);
					} else a === n ? n === null && e.stateNode !== null && Nl(e, e.memoizedProps, r.memoizedProps) : (a === null ? (t = r.stateNode, t === null || G || t.parentNode.removeChild(t)) : a.count--, n === null ? iu || Km(o, e.type, e.stateNode) : Bm(o, n, e.memoizedProps));
				}
				break;
			case 27:
				Ou(t, e, n), ju(e), a & 512 && (G || r === null || El(r, r.return)), r !== null && a & 4 && Nl(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (o = au, au = !1, Ou(t, e, n), au = o, ju(e), a & 512 && (G || r === null || El(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						un(t, ""), z = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				a & 4 && e.stateNode != null && (t = e.memoizedProps, Nl(e, t, r === null ? t : r.memoizedProps)), a & 1024 && (ou = !0);
				break;
			case 6:
				if (Ou(t, e, n), ju(e), a & 4) {
					if (e.stateNode === null) throw Error(i(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, z = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				break;
			case 3:
				if (z = !1, Wm = null, o = ku, ku = bm(t.containerInfo), Ou(t, e, n), ku = o, ju(e), a & 4 && r !== null && r.memoizedState.isDehydrated) try {
					Hh(t.containerInfo);
				} catch (t) {
					Z(e, e.return, t);
				}
				ou && (ou = !1, Mu(e)), z = !1;
				break;
			case 4:
				a = au, au = iu, r = Kt(), o = ku, ku = bm(e.stateNode.containerInfo), Ou(t, e, n), ju(e), ku = o, z && uu && (du = !0), z = r, au = a;
				break;
			case 12:
				Ou(t, e, n), ju(e);
				break;
			case 31:
				Ou(t, e, n), ju(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Du(e, t)));
				break;
			case 13:
				Ou(t, e, n), ju(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (md = Ue()), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Du(e, t)));
				break;
			case 22:
				o = e.memoizedState !== null, s = r !== null && r.memoizedState !== null;
				var c = iu, l = G, u = au;
				iu = c || o, au = u || o, G = l || s, Ou(t, e, n), G = l, au = u, iu = c, ju(e), a & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || r === null || s || iu || G || (t = s || G, n = iu, r = G, iu = o || iu, G = t, Iu(e, 2), iu = n, G = r), !o && au || gu(e, o)), a & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, Du(e, n))));
				break;
			case 19:
				Ou(t, e, n), ju(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Du(e, t)));
				break;
			case 30:
				a & 512 && (G || r === null || El(r, r.return)), a = Kt(), o = uu, s = (n & 335544064) === n, c = e.memoizedProps, uu = s && yi(c.default, c.update) !== "none", Ou(t, e, n), ju(e), s && r !== null && z && (e.flags |= 4), uu = o, z = a;
				break;
			case 21: break;
			case 7: a & 512 && (G || r === null || El(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: Ou(t, e, n), ju(e);
		}
	}
	function ju(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (Pl(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var a = e.return; a !== null;) {
					if (jl(a)) {
						var o = a.stateNode;
						r === null ? r = [o] : r.push(o);
					}
					if (Al(a)) break;
					a = a.return;
				}
				var s = r;
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var c = n.stateNode;
						Ll(e, Fl(e), c, s);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (un(l, ""), n.flags &= -33), Ll(e, Fl(e), l, s);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						Il(e, Fl(e), u, s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				Z(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function Mu(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			Mu(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, gh = !0, t.reset(), gh = !1), e = e.sibling;
		}
	}
	function Nu(e, t) {
		if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) Pu(t, e), t = t.sibling;
		else ru(t, !1);
	}
	function Pu(e, t) {
		var n = e.alternate;
		if (n === null) Yl(e, !1);
		else switch (e.tag) {
			case 3:
				if (fu = lu = !1, Ul(), Nu(t, e), !lu && !du) {
					if (e = Hl, e !== null) for (var r = 0; r < e.length; r += 3) {
						n = e[r];
						var i = e[r + 1];
						Ep(n, e[r + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate({
							opacity: [0, 0],
							pointerEvents: ["none", "none"]
						}, {
							duration: 0,
							fill: "forwards",
							pseudoElement: "::view-transition-group(" + i + ")"
						});
					}
					e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate({
						opacity: [0, 0],
						pointerEvents: ["none", "none"]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition-group(root)"
					}), e.animate({
						width: [0, 0],
						height: [0, 0]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition"
					})), fu = !0;
				}
				Hl = null;
				break;
			case 5:
				Nu(t, e);
				break;
			case 4:
				r = lu, lu = !1, Nu(t, e), lu && (du = !0), lu = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? Nu(t, e) : Yl(e, !1));
				break;
			case 30:
				r = lu, i = Ul(), lu = !1, Nu(t, e), lu && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = _i(a, o), o = _i(n.memoizedProps, o);
				var s = yi(a.default, a.update);
				s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, Wl = 0, t = nu(e, n, t, o, s, a, !0), Wl !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (Nd(e, e.memoizedProps.onUpdate), Hl = i) : i !== null && (i.push.apply(i, Hl), Hl = i), lu = e.flags & 32 ? !0 : r;
				break;
			default: Nu(t, e);
		}
	}
	function Fu(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) hu(e, t.alternate, t), t = t.sibling;
	}
	function Iu(e, t) {
		for (e = e.child; e !== null;) {
			var n = e, r = t;
			switch (n.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					Sl(4, n, n.return), Iu(n, r);
					break;
				case 1:
					El(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == "function" && wl(n, n.return, i), Iu(n, r);
					break;
				case 27: r & 2 && gm(n.stateNode, n.type, n.memoizedProps);
				case 5:
					El(n, n.return), n.tag !== 5 && n.tag !== 27 || kl(n), Iu(n, r);
					break;
				case 6:
					kl(n);
					break;
				case 26:
					El(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || G || i.parentNode.removeChild(i), Iu(n, r);
					break;
				case 22:
					n.memoizedState === null && Iu(n, r);
					break;
				case 30:
					El(n, n.return), Iu(n, r);
					break;
				case 7: El(n, n.return);
				default: Iu(n, r);
			}
			e = e.sibling;
		}
	}
	function Lu(e, t, n) {
		for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					Lu(i, a, n), xl(4, a);
					break;
				case 1:
					if (Lu(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						Z(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) Co(l[i], c);
						} catch (e) {
							Z(r, r.return, e);
						}
					}
					s && o & 64 && Cl(a), Tl(a, a.return);
					break;
				case 27: n & 2 && Rl(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || Ol(a), Lu(i, a, n), s && r === null && o & 4 && Ml(a), Tl(a, a.return);
					break;
				case 6:
					Ol(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || iu || Km(bm(c.ownerDocument), a.type, c), Lu(i, a, n), s && r === null && o & 4 && Ml(a), Tl(a, a.return);
					break;
				case 12:
					Lu(i, a, n);
					break;
				case 31:
					Lu(i, a, n), s && o & 4 && wu(i, a);
					break;
				case 13:
					Lu(i, a, n), s && o & 4 && Tu(i, a);
					break;
				case 22:
					a.memoizedState === null && Lu(i, a, n), Tl(a, a.return);
					break;
				case 30:
					Lu(i, a, n), Tl(a, a.return);
					break;
				case 7: Tl(a, a.return);
				default: Lu(i, a, n);
			}
			t = t.sibling;
		}
	}
	function Ru(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Ma(n));
	}
	function zu(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Ma(e));
	}
	function Bu(e, t, n, r) {
		var i = (n & 335544064) === n;
		if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) Vu(e, t, n, r), t = t.sibling;
		else i && tu(t);
	}
	function Vu(e, t, n, r) {
		var i = (n & 335544064) === n;
		i && t.alternate === null && t.return !== null && t.return.alternate !== null && eu(t);
		var a = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				Bu(e, t, n, r), a & 2048 && xl(9, t);
				break;
			case 1:
				Bu(e, t, n, r);
				break;
			case 3:
				Bu(e, t, n, r), i && fu && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== a && (t.refCount++, a != null && Ma(a)));
				break;
			case 12:
				if (a & 2048) {
					Bu(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", a.passiveEffectDuration, -0);
					} catch (e) {
						Z(t, t.return, e);
					}
				} else Bu(e, t, n, r);
				break;
			case 31:
			case 13:
				Bu(e, t, n, r);
				break;
			case 23: break;
			case 22:
				o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && eu(t), o._visibility & 2 ? Bu(e, t, n, r) : (o._visibility |= 2, Hu(e, t, n, r, !!(t.subtreeFlags & 10256) || !1))) : (i && s !== null && s.memoizedState === null && eu(s), o._visibility & 2 ? Bu(e, t, n, r) : Uu(e, t)), a & 2048 && Ru(s, t);
				break;
			case 24:
				Bu(e, t, n, r), a & 2048 && zu(t.alternate, t);
				break;
			case 30:
				i && (a = t.alternate, a !== null && (ql(a.child, !0), ql(t.child, !0))), Bu(e, t, n, r);
				break;
			default: Bu(e, t, n, r);
		}
	}
	function Hu(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					Hu(a, o, s, c, i), xl(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, Hu(a, o, s, c, i)) : u._visibility & 2 ? Hu(a, o, s, c, i) : Uu(a, o), i && l & 2048 && Ru(o.alternate, o);
					break;
				case 24:
					Hu(a, o, s, c, i), i && l & 2048 && zu(o.alternate, o);
					break;
				default: Hu(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function Uu(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					Uu(n, r), i & 2048 && Ru(r.alternate, r);
					break;
				case 24:
					Uu(n, r), i & 2048 && zu(r.alternate, r);
					break;
				default: Uu(n, r);
			}
			t = t.sibling;
		}
	}
	var Wu = 8192;
	function Gu(e, t, n) {
		if (e.subtreeFlags & Wu) for (e = e.child; e !== null;) Ku(e, t, n), e = e.sibling;
	}
	function Ku(e, t, n) {
		switch (e.tag) {
			case 26:
				Gu(e, t, n), e.flags & Wu && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && Zm(n, e)) : Qm(n, ku, e.memoizedState, e.memoizedProps));
				break;
			case 5:
				Gu(e, t, n), e.flags & Wu && (e = e.stateNode, (t & 335544128) === t && Zm(n, e));
				break;
			case 3:
			case 4:
				var r = ku;
				ku = bm(e.stateNode.containerInfo), Gu(e, t, n), ku = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Wu, Wu = 16777216, Gu(e, t, n), Wu = r) : Gu(e, t, n));
				break;
			case 30:
				if ((e.flags & Wu) !== 0 && (r = e.memoizedProps.name, r != null && r !== "auto")) {
					var i = e.stateNode;
					i.paired = null, Bl === null && (Bl = /* @__PURE__ */ new Map()), Bl.set(r, i);
				}
				Gu(e, t, n);
				break;
			default: Gu(e, t, n);
		}
	}
	function qu(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function Ju(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				cu = r, Zu(r, e);
			}
			qu(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Yu(e), e = e.sibling;
	}
	function Yu(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				Ju(e), e.flags & 2048 && Sl(9, e, e.return);
				break;
			case 3:
			case 12:
				Ju(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Xu(e)) : Ju(e);
				break;
			default: Ju(e);
		}
	}
	function Xu(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				cu = r, Zu(r, e);
			}
			qu(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					Sl(8, t, t.return), Xu(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Xu(t));
					break;
				default: Xu(t);
			}
			e = e.sibling;
		}
	}
	function Zu(e, t) {
		for (; cu !== null;) {
			var n = cu;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Sl(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: Ma(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, cu = r;
			else for (n = e; cu !== null;) {
				r = cu;
				var i = r.sibling, a = r.return;
				if (yu(r), r === n) {
					cu = null;
					break;
				}
				if (i !== null) {
					i.return = a, cu = i;
					break;
				}
				cu = a;
			}
		}
	}
	var Qu = {
		getCacheForType: function(e) {
			var t = wa(Aa), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return wa(Aa).controller.signal;
		}
	}, $u = typeof WeakMap == "function" ? WeakMap : Map, K = 0, q = null, J = null, Y = 0, X = 0, ed = null, td = !1, nd = !1, rd = !1, id = 0, ad = 0, od = 0, sd = 0, cd = 0, ld = 0, ud = 0, dd = null, fd = null, pd = !1, md = 0, hd = 0, gd = 1e400, _d = null, vd = null, yd = 0, bd = null, xd = null, Sd = 0, Cd = 0, wd = null, Td = null, Ed = null, Dd = null, Od = null, kd = 0, Ad = null;
	function jd() {
		return K & 2 && Y !== 0 ? Y & -Y : j.T === null ? xt() : Pf();
	}
	function Md() {
		if (ld === 0) {
			if (!(Y & 536870912) || V) {
				var e = at;
				at <<= 1, !(at & 3932160) && (at = 262144), ld = e;
			} else ld = 536870912;
		}
		return e = Ao.current, e !== null && (e.flags |= 32), ld;
	}
	function Nd(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = Pp(_i(e.memoizedProps, n))), Dd === null && (Dd = []), Dd.push(t.bind(null, r));
		}
	}
	function Pd(e, t, n) {
		(e === q && (X === 2 || X === 9) || e.cancelPendingCommit !== null) && (Vd(e, 0), Rd(e, Y, ld, !1)), mt(e, n), K & 2 && e === q || (e === q && (!(K & 2) && (sd |= n), ad === 4 && Rd(e, Y, ld, !1)), Ef(e));
	}
	function Fd(e, t, n) {
		if (K & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || lt(e, t), a = r ? Yd(e, t) : qd(e, t, !0), o = r;
		do {
			if (a === 0) {
				nd && !r && Rd(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, o && !Ld(n)) a = qd(e, t, !1), o = !1;
			else {
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						e: {
							var c = e;
							a = dd;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (Vd(c, s).flags |= 256), s = qd(c, s, !1), s !== 2 && s !== 6) {
								if (rd && !l) {
									c.errorRecoveryDisabledLanes |= o, sd |= o, a = 4;
									break e;
								}
								o = fd, fd = a, o !== null && (fd === null ? fd = o : fd.push.apply(fd, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					Vd(e, 0), Rd(e, t, 0, !0);
					break;
				}
				e: {
					switch (r = e, o = a, o) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
						case 6:
							Rd(r, t, ld, !td);
							break e;
						case 2:
							fd = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = md + 300 - Ue(), 10 < a)) {
						if (Rd(r, t, ld, !td), ct(r, 0, !0) !== 0) break e;
						Sd = t, r.timeoutHandle = gp(Id.bind(null, r, n, fd, _d, pd, t, ld, sd, ud, td, o, "Throttled", -0, 0), a);
						break e;
					}
					Id(r, n, fd, _d, pd, t, ld, sd, ud, td, o, null, -0, 0);
				}
				break;
			}
		} while (1);
		Ef(e);
	}
	function Id(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		e.timeoutHandle = -1;
		var m = t.subtreeFlags, h = (a & 335544064) === a;
		d = null, (h || m & 8192 || (m & 16785408) == 16785408) && (d = {
			stylesheets: null,
			count: 0,
			imgCount: 0,
			imgBytes: 0,
			suspenseyImages: [],
			waitingForImages: !0,
			waitingForViewTransition: !1,
			unsuspend: vn
		}, Bl = null, Ku(t, a, d), h && (m = d, h = e.containerInfo, h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition, h != null && (m.count++, m.waitingForViewTransition = !0, m = nh.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? md - Ue() : (a & 4194048) === a ? hd - Ue() : 0, m = eh(d, m), m !== null) ? (Sd = a, e.cancelPendingCommit = m(nf.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), Rd(e, a, o, !l)) : nf(e, t, a, n, r, i, o, s, c, l, u, d);
	}
	function Ld(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!Vr(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function Rd(e, t, n, r) {
		t = ut(e, t), t &= ~cd, t &= ~sd, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - tt(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && gt(e, n, t);
	}
	function zd() {
		return K & 6 ? !0 : (Df(0, !1), !1);
	}
	function Bd() {
		if (J !== null) {
			if (X === 0) var e = J.return;
			else e = J, ga = ha = null, is(e), io = null, ao = 0, e = J;
			for (; e !== null;) bl(e.alternate, e), e = e.return;
			J = null;
		}
	}
	function Vd(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, _p(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), Sd = 0, Bd(), q = e, J = n = Pi(e.current, null), Y = t, X = 0, ed = null, td = !1, nd = lt(e, t), rd = !1, ud = ld = cd = sd = od = ad = 0, fd = dd = null, pd = !1, id = ut(e, t), wi(), n;
	}
	function Hd(e, t) {
		H = null, j.H = mc, t === Ja || t === Xa ? (t = no(), X = 3) : t === Ya ? (t = no(), X = 4) : X = t === Mc ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, ed = t, J === null && (ad = 1, Ec(e, Hi(t, e.current)));
	}
	function Ud() {
		var e = Ao.current;
		return e === null ? !0 : (Y & 4194048) === Y ? jo === null : (Y & 62914560) === Y || Y & 536870912 ? e === jo : !1;
	}
	function Wd() {
		var e = j.H;
		return j.H = mc, e === null ? mc : e;
	}
	function Gd() {
		var e = j.A;
		return j.A = Qu, e;
	}
	function Kd() {
		ad = 4, td || (Y & 4194048) !== Y && Ao.current !== null || (nd = !0), !(od & 0x7ffffff) && !(sd & 0x7ffffff) || q === null || Rd(q, Y, ld, !1);
	}
	function qd(e, t, n) {
		var r = K;
		K |= 2;
		var i = Wd(), a = Gd();
		(q !== e || Y !== t) && (_d = null, Vd(e, t)), t = !1;
		var o = ad;
		e: do
			try {
				if (X !== 0 && J !== null) {
					var s = J, c = ed;
					switch (X) {
						case 8:
							Bd(), o = 6;
							break e;
						case 3:
						case 2:
						case 9:
						case 6:
							Ao.current === null && (t = !0);
							var l = X;
							if (X = 0, ed = null, $d(e, s, c, l), n && nd) {
								o = 0;
								break e;
							}
							break;
						default: l = X, X = 0, ed = null, $d(e, s, c, l);
					}
				}
				Jd(), o = ad;
				break;
			} catch (t) {
				Hd(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, ga = ha = null, K = r, j.H = i, j.A = a, J === null && (q = null, Y = 0, wi()), o;
	}
	function Jd() {
		for (; J !== null;) Zd(J);
	}
	function Yd(e, t) {
		var n = K;
		K |= 2;
		var r = Wd(), a = Gd();
		q !== e || Y !== t ? (_d = null, gd = Ue() + 500, Vd(e, t)) : nd = lt(e, t);
		e: do
			try {
				if (X !== 0 && J !== null) {
					t = J;
					var o = ed;
					t: switch (X) {
						case 1:
							X = 0, ed = null, $d(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (Qa(o)) {
								X = 0, ed = null, Qd(t);
								break;
							}
							t = function() {
								X !== 2 && X !== 9 || q !== e || (X = 7), Ef(e);
							}, o.then(t, t);
							break e;
						case 3:
							X = 7;
							break e;
						case 4:
							X = 5;
							break e;
						case 7:
							Qa(o) ? (X = 0, ed = null, Qd(t)) : (X = 0, ed = null, $d(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (J.tag) {
								case 26: s = J.memoizedState;
								case 5:
								case 27:
									var c = J;
									if (s ? Ym(s) : c.stateNode.complete) {
										X = 0, ed = null;
										var l = c.sibling;
										if (l !== null) J = l;
										else {
											var u = c.return;
											u === null ? J = null : (J = u, ef(u));
										}
										break t;
									}
							}
							X = 0, ed = null, $d(e, t, o, 5);
							break;
						case 6:
							X = 0, ed = null, $d(e, t, o, 6);
							break;
						case 8:
							Bd(), ad = 6;
							break e;
						default: throw Error(i(462));
					}
				}
				Xd();
				break;
			} catch (t) {
				Hd(e, t);
			}
		while (1);
		return ga = ha = null, j.H = r, j.A = a, K = n, J === null ? (q = null, Y = 0, wi(), ad) : 0;
	}
	function Xd() {
		for (; J !== null && !Ve();) Zd(J);
	}
	function Zd(e) {
		var t = fl(e.alternate, e, id);
		e.memoizedProps = e.pendingProps, t === null ? ef(e) : J = t;
	}
	function Qd(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = Kc(n, t, t.pendingProps, t.type, void 0, Y);
				break;
			case 11:
				t = Kc(n, t, t.pendingProps, t.type.render, t.ref, Y);
				break;
			case 5:
				is(t);
				var r = t;
				r === ra && (V ? (la(r), r.tag === 5 && r.stateNode != null && (B = r.stateNode)) : (la(r), V = !0));
			default: bl(n, t), t = J = Fi(t, id), t = fl(n, t, id);
		}
		e.memoizedProps = e.pendingProps, t === null ? ef(e) : J = t;
	}
	function $d(e, t, n, r) {
		ga = ha = null, is(t), io = null, ao = 0;
		var i = t.return;
		try {
			if (jc(e, i, t, n, Y)) {
				ad = 1, Ec(e, Hi(n, e.current)), J = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw J = i, t;
			ad = 1, Ec(e, Hi(n, e.current)), J = null;
			return;
		}
		t.flags & 32768 ? (V || r === 1 ? e = !0 : nd || Y & 536870912 ? e = !1 : (td = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = Ao.current, r !== null && r.tag === 13 && (r.flags |= 16384))), tf(t, e)) : ef(t);
	}
	function ef(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				tf(t, td);
				return;
			}
			e = t.return;
			var n = vl(t.alternate, t, id);
			if (n !== null) {
				J = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				J = t;
				return;
			}
			J = t = e;
		} while (t !== null);
		ad === 0 && (ad = 5);
	}
	function tf(e, t) {
		do {
			var n = yl(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, J = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				J = e;
				return;
			}
			J = e = n;
		} while (e !== null);
		ad = 6, J = null;
	}
	function nf(e, t, n, r, a, o, s, c, l, u, d, f) {
		e.cancelPendingCommit = null;
		do
			df();
		while (yd !== 0);
		if (K & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			e === q && (J = q = null, Y = 0), xd = t, bd = e, Sd = n, wd = a, Td = r, rf(e, t, n, s, c, l, f);
		}
	}
	function rf(e, t, n, r, i, a, o) {
		var s = t.lanes | t.childLanes;
		if (Cd = s, s |= Ci, ht(e, n, s, r, i, a), Dd = null, (n & 335544064) === n ? (Od = Fa(e), r = 10262) : (Od = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, yf(qe, function() {
			return ff(), null;
		})) : (e.callbackNode = null, e.callbackPriority = 0), zl = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
			r = j.T, j.T = null, i = M.p, M.p = 2, a = K, K |= 4;
			try {
				pu(e, t, n);
			} finally {
				K = a, M.p = i, j.T = r;
			}
		}
		yd = 1, zl ? Ed = Mp(o, e.containerInfo, Od, sf, cf, of, lf, ff, af, null, null) : (sf(), cf(), lf());
	}
	function af(e) {
		yd !== 0 && (0, bd.onRecoverableError)(e, { componentStack: null });
	}
	function of() {
		yd === 3 && (yd = 0, Pu(xd, bd), yd = 4);
	}
	function sf() {
		if (yd === 1) {
			yd = 0;
			var e = bd, t = xd, n = Sd, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = j.T, j.T = null;
				var i = M.p;
				M.p = 2;
				var a = K;
				K |= 4;
				try {
					uu = du = !1, Au(t, e, n), n = cp;
					var o = qr(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && Kr(s.ownerDocument.documentElement, s)) {
						if (c !== null && Jr(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = Gr(s, h), v = Gr(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					gh = !!sp, cp = sp = null;
				} finally {
					K = a, M.p = i, j.T = r;
				}
			}
			e.current = t, yd = 2;
		}
	}
	function cf() {
		if (yd === 2) {
			yd = 0;
			var e = bd, t = xd, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = j.T, j.T = null;
				var r = M.p;
				M.p = 2;
				var i = K;
				K |= 4;
				try {
					hu(e, t.alternate, t);
				} finally {
					K = i, M.p = r, j.T = n;
				}
			}
			yd = 3;
		}
	}
	function lf() {
		if (yd === 4 || yd === 3) {
			yd = 0;
			var e = Ed;
			Ed = null, He();
			var t = bd, n = xd, r = Sd, i = Td, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? yd = 5 : (yd = 0, xd = bd = null, uf(t, t.pendingLanes)), a = t.pendingLanes, a === 0 && (vd = null), bt(r), n = n.stateNode, $e && typeof $e.onCommitFiberRoot == "function") try {
				$e.onCommitFiberRoot(Qe, n, void 0, (n.current.flags & 128) == 128);
			} catch {}
			if (i !== null) {
				n = j.T, a = M.p, M.p = 2, j.T = null;
				try {
					for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
						var c = i[s];
						o(c.value, { componentStack: c.stack });
					}
				} finally {
					j.T = n, M.p = a;
				}
			}
			if (i = Dd, o = Od, Od = null, i !== null && (Dd = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) n = (0, i[c])(o), n !== void 0 && e.finished.finally(n);
			Sd & 3 && df(), Ef(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === Ad ? kd++ : (kd = 0, Ad = t) : (kd = 0, Ad = null), Df(0, !1);
		}
	}
	function uf(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Ma(t)));
	}
	function df() {
		return Ed !== null && (Ed.skipTransition(), Ed = null), sf(), cf(), lf(), ff();
	}
	function ff() {
		if (yd !== 5) return !1;
		var e = bd, t = Cd;
		Cd = 0;
		var n = bt(Sd), r = j.T, a = M.p;
		try {
			M.p = 32 > n ? 32 : n, j.T = null, n = wd, wd = null;
			var o = bd, s = Sd;
			if (yd = 0, xd = bd = null, Sd = 0, K & 6) throw Error(i(331));
			var c = K;
			if (K |= 4, Yu(o.current), Vu(o, o.current, s, n), K = c, Df(0, !1), $e && typeof $e.onPostCommitFiberRoot == "function") try {
				$e.onPostCommitFiberRoot(Qe, o);
			} catch {}
			return !0;
		} finally {
			M.p = a, j.T = r, uf(e, t);
		}
	}
	function pf(e, t, n) {
		t = Hi(n, t), t = Oc(e.stateNode, t, 2), e = _o(e, t, 2), e !== null && (mt(e, 2), Ef(e));
	}
	function Z(e, t, n) {
		if (e.tag === 3) pf(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				pf(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (vd === null || !vd.has(r))) {
					e = Hi(n, e), n = kc(2), r = _o(t, n, 2), r !== null && (Ac(n, r, t, e), mt(r, 2), Ef(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function mf(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new $u();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (rd = !0, i.add(n), e = hf.bind(null, e, t, n), t.then(e, e));
	}
	function hf(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, q === e && (Y & n) === n && (ad === 4 || ad === 3 && (Y & 62914560) === Y && 300 > Ue() - md ? K & 2 ? cd |= n : Vd(e, 0) : cd |= n, ud === Y && (ud = 0)), Ef(e);
	}
	function gf(e, t) {
		t === 0 && (t = ft()), e = Di(e, t), e !== null && (mt(e, t), Ef(e));
	}
	function _f(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), gf(e, n);
	}
	function vf(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, a = e.memoizedState;
				a !== null && (n = a.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(i(314));
		}
		r !== null && r.delete(t), gf(e, n);
	}
	function yf(e, t) {
		return ze(e, t);
	}
	var bf = null, xf = null, Sf = !1, Cf = !1, wf = !1, Tf = 0;
	function Ef(e) {
		e !== xf && e.next === null && (xf === null ? bf = xf = e : xf = xf.next = e), Cf = !0, Sf || (Sf = !0, Nf());
	}
	function Df(e, t) {
		if (!wf && Cf) {
			wf = !0;
			do
				for (var n = !1, r = bf; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - tt(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, Mf(r, a));
						} else a = Y, a = ct(r, r === q ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || lt(r, a) || (n = !0, Mf(r, a));
					}
					r = r.next;
				}
			while (n);
			wf = !1;
		}
	}
	function Of() {
		kf();
	}
	function kf() {
		Cf = Sf = !1;
		var e = 0;
		Tf !== 0 && hp() && (e = Tf);
		for (var t = Ue(), n = null, r = bf; r !== null;) {
			var i = r.next, a = Af(r, t);
			a === 0 ? (r.next = null, n === null ? bf = i : n.next = i, i === null && (xf = n)) : (n = r, (e !== 0 || a & 3) && (Cf = !0)), r = i;
		}
		yd !== 0 && yd !== 5 || Df(e, !1), Tf !== 0 && (Tf = 0);
	}
	function Af(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - tt(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = dt(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = q, n = Y, n = ct(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (X === 2 || X === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && Be(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || lt(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && Be(r), bt(n)) {
				case 2:
				case 8:
					n = Ke;
					break;
				case 32:
					n = qe;
					break;
				case 268435456:
					n = Ye;
					break;
				default: n = qe;
			}
			return r = jf.bind(null, e), n = ze(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && Be(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function jf(e, t) {
		if (yd !== 0 && yd !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (df() && e.callbackNode !== n) return null;
		var r = Y;
		return r = ct(e, e === q ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (Fd(e, r, t), Af(e, Ue()), e.callbackNode != null && e.callbackNode === n ? jf.bind(null, e) : null);
	}
	function Mf(e, t) {
		if (df()) return null;
		Fd(e, t, !0);
	}
	function Nf() {
		bp(function() {
			K & 6 ? ze(Ge, Of) : kf();
		});
	}
	function Pf() {
		if (Tf === 0) {
			var e = Ra;
			e === 0 && (e = it, it <<= 1, !(it & 261888) && (it = 256)), Tf = e;
		}
		return Tf;
	}
	function Ff(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : _n(e);
	}
	function If(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = Ff((i[R] || null).action), o = r.submitter;
			o && (t = (t = o[R] || null) ? Ff(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new zn("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (Tf !== 0) {
								var e = new FormData(i, o);
								ec(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), ec(n, {
							pending: !0,
							data: e,
							method: i.method,
							action: a
						}, a, e));
					},
					currentTarget: i
				}]
			});
		}
	}
	for (var Lf = 0; Lf < mi.length; Lf++) {
		var Rf = mi[Lf];
		hi(Rf.toLowerCase(), "on" + (Rf[0].toUpperCase() + Rf.slice(1)));
	}
	hi(oi, "onAnimationEnd"), hi(si, "onAnimationIteration"), hi(ci, "onAnimationStart"), hi("dblclick", "onDoubleClick"), hi("focusin", "onFocus"), hi("focusout", "onBlur"), hi(li, "onTransitionRun"), hi(ui, "onTransitionStart"), hi(di, "onTransitionCancel"), hi(fi, "onTransitionEnd"), Vt("onMouseEnter", ["mouseout", "mouseover"]), Vt("onMouseLeave", ["mouseout", "mouseover"]), Vt("onPointerEnter", ["pointerout", "pointerover"]), Vt("onPointerLeave", ["pointerout", "pointerover"]), Bt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), Bt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), Bt("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), Bt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), Bt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), Bt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var zf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Bf = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(zf));
	function Vf(e, t) {
		t = !!(t & 4);
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			e: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						bi(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						bi(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function Q(e, t) {
		var n = t[Tt];
		n === void 0 && (n = t[Tt] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (Gf(t, e, 2, !1), n.add(r));
	}
	function Hf(e, t, n) {
		var r = 0;
		t && (r |= 4), Gf(n, e, r, t);
	}
	var Uf = "_reactListening" + Math.random().toString(36).slice(2);
	function Wf(e) {
		if (!e[Uf]) {
			e[Uf] = !0, Rt.forEach(function(t) {
				t !== "selectionchange" && (Bf.has(t) || Hf(t, !1, e), Hf(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[Uf] || (t[Uf] = !0, Hf("selectionchange", !1, t));
		}
	}
	function Gf(e, t, n, r) {
		switch (Ch(t)) {
			case 2:
				var i = _h;
				break;
			case 8:
				i = vh;
				break;
			default: i = yh;
		}
		n = i.bind(null, t, n, e), i = void 0, !On || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function Kf(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
			if (r === null) return;
			var o = r.tag;
			if (o === 3 || o === 4) {
				var s = r.stateNode.containerInfo;
				if (s === i) break;
				if (o === 4) for (o = r.return; o !== null;) {
					var l = o.tag;
					if ((l === 3 || l === 4) && o.stateNode.containerInfo === i) return;
					o = o.return;
				}
				for (; s !== null;) {
					if (o = Mt(s), o === null) return;
					if (l = o.tag, l === 5 || l === 6 || l === 26 || l === 27) {
						r = a = o;
						continue e;
					}
					s = s.parentNode;
				}
			}
			r = r.return;
		}
		Tn(function() {
			var r = a, i = bn(n), o = [];
			e: {
				var s = pi.get(e);
				if (s !== void 0) {
					var l = zn, u = e;
					switch (e) {
						case "keypress": if (Pn(n) === 0) break e;
						case "keydown":
						case "keyup":
							l = rr;
							break;
						case "focusin":
							u = "focus", l = Jn;
							break;
						case "focusout":
							u = "blur", l = Jn;
							break;
						case "beforeblur":
						case "afterblur":
							l = Jn;
							break;
						case "click": if (n.button === 2) break e;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							l = Kn;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = qn;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = or;
							break;
						case oi:
						case si:
						case ci:
							l = Yn;
							break;
						case fi:
							l = sr;
							break;
						case "scroll":
						case "scrollend":
							l = Vn;
							break;
						case "wheel":
							l = cr;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = Xn;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = ir;
							break;
						case "submit":
							l = ar;
							break;
						case "toggle":
						case "beforetoggle": l = lr;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? s === null ? null : s + "Capture" : s;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = En(m, p), g != null && d.push(qf(m, g, h))), f) break;
						m = m.return;
					}
					0 < d.length && (s = new l(s, u, null, n, i), o.push({
						event: s,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				e: {
					if (l = e === "mouseover" || e === "pointerover", s = e === "mouseout" || e === "pointerout", l && n !== yn && (u = n.relatedTarget || n.fromElement) && (Mt(u) || u[wt])) break e;
					(s || l) && (u = i.window === i ? i : (l = i.ownerDocument) ? l.defaultView || l.parentWindow : window, s ? (l = n.relatedTarget || n.toElement, s = r, l = l ? Mt(l) : null, l !== null && (f = c(l), d = l.tag, l !== f || d !== 5 && d !== 27 && d !== 6) && (l = null)) : (s = null, l = r), s !== l && (d = Kn, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = ir, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = s == null ? u : Pt(s), h = l == null ? u : Pt(l), u = new d(g, m + "leave", s, n, i), u.target = f, u.relatedTarget = h, g = null, Mt(i) === r && (d = new d(p, m + "enter", l, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = s && l ? T(s, l, Yf) : null, s !== null && Xf(o, u, s, d, !1), l !== null && f !== null && Xf(o, f, l, d, !0)));
				}
				e: {
					if (s = r ? Pt(r) : window, l = s.nodeName && s.nodeName.toLowerCase(), l === "select" || l === "input" && s.type === "file") var _ = kr;
					else if (Cr(s)) {
						if (Ar) _ = zr;
						else {
							_ = Lr;
							var v = Ir;
						}
					} else l = s.nodeName, !l || l.toLowerCase() !== "input" || s.type !== "checkbox" && s.type !== "radio" ? r && mn(r.elementType) && (_ = kr) : _ = Rr;
					if (_ &&= _(e, r)) {
						wr(o, _, n, i);
						break e;
					}
					v && v(e, s, r);
				}
				switch (v = r ? Pt(r) : window, e) {
					case "focusin":
						(Cr(v) || v.contentEditable === "true") && (Xr = v, Zr = r, Qr = null);
						break;
					case "focusout":
						Qr = Zr = Xr = null;
						break;
					case "mousedown":
						$r = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						$r = !1, ei(o, n, i);
						break;
					case "selectionchange": if (Yr) break;
					case "keydown":
					case "keyup": ei(o, n, i);
				}
				var y;
				if (dr) e: {
					switch (e) {
						case "compositionstart":
							var b = "onCompositionStart";
							break e;
						case "compositionend":
							b = "onCompositionEnd";
							break e;
						case "compositionupdate":
							b = "onCompositionUpdate";
							break e;
					}
					b = void 0;
				}
				else yr ? _r(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (b = "onCompositionStart");
				b && (mr && n.locale !== "ko" && (yr || b !== "onCompositionStart" ? b === "onCompositionEnd" && yr && (y = Nn()) : (An = i, jn = "value" in An ? An.value : An.textContent, yr = !0)), v = Jf(r, b), 0 < v.length && (b = new Zn(b, e, null, n, i), o.push({
					event: b,
					listeners: v
				}), y ? b.data = y : (y = vr(n), y !== null && (b.data = y)))), (y = pr ? br(e, n) : xr(e, n)) && (b = Jf(r, "onBeforeInput"), 0 < b.length && (v = new Zn("onBeforeInput", "beforeinput", null, n, i), o.push({
					event: v,
					listeners: b
				}), v.data = y)), If(o, e, r, n, i);
			}
			Vf(o, t);
		});
	}
	function qf(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function Jf(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = En(e, n), i != null && r.unshift(qf(e, i, a)), i = En(e, t), i != null && r.push(qf(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function Yf(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function Xf(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = En(n, a), l != null && o.unshift(qf(n, l, c))) : i || (l = En(n, a), l != null && o.push(qf(n, l, c)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var Zf = /\r\n?/g, Qf = /\u0000|\uFFFD/g;
	function $f(e) {
		return (typeof e == "string" ? e : "" + e).replace(Zf, "\n").replace(Qf, "");
	}
	function ep(e, t) {
		return t = $f(t), $f(e) === t;
	}
	function $(e, t, n, r, a, o) {
		switch (n) {
			case "children":
				if (typeof r == "string") t === "body" || t === "textarea" && r === "" || un(e, r);
				else if (typeof r == "number" || typeof r == "bigint") t !== "body" && un(e, "" + r);
				else return;
				break;
			case "className":
				Jt(e, "class", r);
				break;
			case "tabIndex":
				Jt(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				Jt(e, n, r);
				break;
			case "style":
				pn(e, r, o);
				return;
			case "data": if (t !== "object") {
				Jt(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = _n(r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof o == "function" && (n === "formAction" ? (t !== "input" && $(e, t, "name", a.name, a, null), $(e, t, "formEncType", a.formEncType, a, null), $(e, t, "formMethod", a.formMethod, a, null), $(e, t, "formTarget", a.formTarget, a, null)) : ($(e, t, "encType", a.encType, a, null), $(e, t, "method", a.method, a, null), $(e, t, "target", a.target, a, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = _n(r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = vn);
				return;
			case "onScroll":
				r != null && Q("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref":
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = _n(r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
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
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				Q("beforetoggle", e), Q("toggle", e), qt(e, "popover", r);
				break;
			case "xlinkActuate":
				Yt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				Yt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				Yt(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				Yt(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				Yt(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				Yt(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				Yt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				Yt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				Yt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				qt(e, "is", r);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = hn.get(n) || n, qt(e, n, r);
			else return;
		}
		z = !0;
	}
	function tp(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				pn(e, r, o);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "children":
				if (typeof r == "string") un(e, r);
				else if (typeof r == "number" || typeof r == "bigint") un(e, "" + r);
				else return;
				break;
			case "onScroll":
				r != null && Q("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				return;
			case "onClick":
				r != null && (e.onclick = vn);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref":
			case "innerText":
			case "textContent": return;
			default:
				if (!zt.hasOwnProperty(n)) e: {
					if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), o = n.slice(2, a ? n.length - 7 : void 0), t = e[R] || null, t = t == null ? null : t[n], typeof t == "function" && e.removeEventListener(o, t, a), typeof r == "function")) {
						typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(o, r, a);
						break e;
					}
					z = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : qt(e, n, r);
				}
				return;
		}
		z = !0;
	}
	function np(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				Q("error", e), Q("load", e);
				var r = !1, a = !1, o;
				for (o in n) if (n.hasOwnProperty(o)) {
					var s = n[o];
					if (s != null) switch (o) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							a = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(i(137, t));
						default: $(e, t, o, s, n, null);
					}
				}
				a && $(e, t, "srcSet", n.srcSet, n, null), r && $(e, t, "src", n.src, n, null);
				return;
			case "input":
				Q("invalid", e);
				var c = o = s = a = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							a = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							o = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(i(137, t));
							break;
						default: $(e, t, r, d, n, null);
					}
				}
				an(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in Q("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a], c != null)) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: $(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && sn(e, !!r, n, !0) : sn(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in Q("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s], c != null)) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						a = c;
						break;
					case "children":
						o = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(i(91));
						break;
					default: $(e, t, s, c, n, null);
				}
				ln(e, r, a, o);
				return;
			case "option":
				for (l in n) n.hasOwnProperty(l) && (r = n[l], r != null) && (l === "selected" ? e.selected = r && typeof r != "function" && typeof r != "symbol" : $(e, t, l, r, n, null));
				return;
			case "dialog":
				Q("beforetoggle", e), Q("toggle", e), Q("cancel", e), Q("close", e);
				break;
			case "iframe":
			case "object":
				Q("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < zf.length; r++) Q(zf[r], e);
				break;
			case "image":
				Q("error", e), Q("load", e);
				break;
			case "details":
				Q("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": Q("error", e), Q("load", e);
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
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u], r != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(i(137, t));
					default: $(e, t, u, r, n, null);
				}
				return;
			default: if (mn(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && tp(e, t, d, r, n, void 0));
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && $(e, t, c, r, n, null));
	}
	var rp = {};
	function ip(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var a = null, o = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked":
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || $(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							m !== f && (z = !0), o = m;
							break;
						case "name":
							m !== f && (z = !0), a = m;
							break;
						case "checked":
							m !== f && (z = !0), u = m;
							break;
						case "defaultChecked":
							m !== f && (z = !0), d = m;
							break;
						case "value":
							m !== f && (z = !0), s = m;
							break;
						case "defaultValue":
							m !== f && (z = !0), c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && $(e, t, p, m, r, f);
					}
				}
				rn(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || $(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						o !== l && (z = !0), p = o;
						break;
					case "defaultValue":
						o !== l && (z = !0), c = o;
						break;
					case "multiple": o !== l && (z = !0), s = o;
					default: o !== l && $(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? sn(e, !!n, n ? [] : "", !1) : sn(e, !!n, t, !0)) : sn(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value":
					case "children": break;
					default: $(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						a !== o && (z = !0), p = a;
						break;
					case "defaultValue":
						a !== o && (z = !0), m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && $(e, t, s, a, r, o);
				}
				cn(e, p, m);
				return;
			case "option":
				for (var h in n) p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h) && (h === "selected" ? e.selected = !1 : $(e, t, h, null, r, p));
				for (l in r) p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null) && (l === "selected" ? (p !== m && (z = !0), e.selected = p && typeof p != "function" && typeof p != "symbol") : $(e, t, l, p, r, m));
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
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && $(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(i(137, t));
						break;
					default: $(e, t, u, p, r, m);
				}
				return;
			default: if (mn(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && tp(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || tp(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && $(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || $(e, t, f, p, r, m);
	}
	function ap(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	function op() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && ap(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && ap(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
	}
	var sp = null, cp = null;
	function lp(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function up(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function dp(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function fp(e, t, n, r) {
		return n = lp(n).createElement(e), n[L] = r, n[R] = t, np(n, e, t), It(n), n;
	}
	function pp(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var mp = null;
	function hp() {
		var e = window.event;
		return e && e.type === "popstate" ? e !== mp && (mp = e, !0) : (mp = null, !1);
	}
	var gp = typeof setTimeout == "function" ? setTimeout : void 0, _p = typeof clearTimeout == "function" ? clearTimeout : void 0, vp = typeof Promise == "function" ? Promise : void 0, yp = typeof requestAnimationFrame == "function" ? requestAnimationFrame : gp, bp = typeof queueMicrotask == "function" ? queueMicrotask : vp === void 0 ? gp : function(e) {
		return vp.resolve(null).then(e).catch(xp);
	};
	function xp(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function Sp(e) {
		return e === "head";
	}
	function Cp(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if (n = i.data, n === "/$" || n === "/&") {
					if (r === 0) {
						e.removeChild(i), Hh(t);
						return;
					}
					r--;
				} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
				else if (n === "html") _m(e.ownerDocument.documentElement);
				else if (n === "head") {
					n = e.ownerDocument.head, _m(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[kt] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === "body" && _m(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		Hh(t);
	}
	function wp(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) {
				if (n = r.data, n === "/$") {
					if (e === 0) break;
					e--;
				} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			}
			n = r;
		} while (n);
	}
	function Tp(e, t, n) {
		if (t = CSS.escape(t) === t ? t : "r-" + btoa(t).replace(/=/g, ""), e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
			if (t = e.getClientRects(), t.length === 1) var r = 1;
			else for (var i = r = 0; i < t.length; i++) {
				var a = t[i];
				0 < a.width && 0 < a.height && r++;
			}
			r === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
		}
	}
	function Ep(e, t) {
		e = e.style, t = t.style;
		var n = t == null ? null : t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null;
		e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t == null ? null : t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n == null ? (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t) : e.margin = n));
	}
	function Dp(e, t, n) {
		return n = n.ownerDocument.defaultView, {
			rect: e,
			abs: t.position === "absolute" || t.position === "fixed",
			clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
			view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
		};
	}
	function Op(e) {
		return Dp(e.getBoundingClientRect(), getComputedStyle(e), e);
	}
	function kp(e) {
		var t = e.getBoundingClientRect();
		t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
		var n = getComputedStyle(e);
		return Dp(t, n, e);
	}
	function Ap(e) {
		return e.documentElement.clientHeight;
	}
	function jp(e) {
		this.addEventListener("load", e), this.addEventListener("error", e);
	}
	function Mp(e, t, n, r, i, a, o, s, c) {
		var l = t.nodeType === 9 ? t : t.ownerDocument;
		try {
			var u = l.startViewTransition({
				update: function() {
					var t = l.defaultView, n = t.navigation && t.navigation.transition, o = l.fonts.status;
					r();
					var s = [];
					if (o === "loaded" && (Ap(l), l.fonts.status === "loading" && s.push(l.fonts.ready)), o = s.length, e !== null) for (var c = e.suspenseyImages, u = 0, d = 0; d < c.length; d++) {
						var f = c[d];
						if (!f.complete) {
							var p = f.getBoundingClientRect();
							if (0 < p.bottom && 0 < p.right && p.top < t.innerHeight && p.left < t.innerWidth) {
								if (u += Xm(f), u > $m) {
									s.length = o;
									break;
								}
								f = new Promise(jp.bind(f)), s.push(f);
							}
						}
					}
					if (0 < s.length) return t = Promise.race([Promise.all(s), new Promise(function(e) {
						return setTimeout(e, 500);
					})]).then(i, i), (n ? Promise.allSettled([n.finished, t]) : t).then(a, a);
					if (i(), n) return n.finished.then(a, a);
					a();
				},
				types: n
			});
			l.__reactViewTransition = u;
			var d = [];
			return u.ready.then(function() {
				for (var e = l.documentElement.getAnimations({ subtree: !0 }), t = 0; t < e.length; t++) {
					var n = e[t], r = n.effect, i = r.pseudoElement;
					if (i != null && i.startsWith("::view-transition")) {
						d.push(n), n = r.getKeyframes();
						for (var a = i = void 0, s = !0, c = 0; c < n.length; c++) {
							var u = n[c], f = u.width;
							if (i === void 0) i = f;
							else if (i !== f) {
								s = !1;
								break;
							}
							if (f = u.height, a === void 0) a = f;
							else if (a !== f) {
								s = !1;
								break;
							}
							delete u.width, delete u.height, u.transform === "none" && delete u.transform;
						}
						s && i !== void 0 && a !== void 0 && (r.setKeyframes(n), s = getComputedStyle(r.target, r.pseudoElement), s.width !== i || s.height !== a) && (s = n[0], s.width = i, s.height = a, s = n[n.length - 1], s.width = i, s.height = a, r.setKeyframes(n));
					}
				}
				o();
			}, function(e) {
				l.__reactViewTransition === u && (l.__reactViewTransition = null);
				try {
					if (typeof e == "object" && e) switch (e.name) {
						case "InvalidStateError": (e.message === "View transition was skipped because document visibility state is hidden." || e.message === "Skipping view transition because document visibility state has become hidden." || e.message === "Skipping view transition because viewport size changed." || e.message === "Transition was aborted because of invalid state") && (e = null);
					}
					e !== null && c(e);
				} finally {
					r(), i(), o();
				}
			}), u.finished.finally(function() {
				for (var e = 0; e < d.length; e++) d[e].cancel();
				l.__reactViewTransition === u && (l.__reactViewTransition = null), s();
			}), u;
		} catch {
			return r(), i(), o(), null;
		}
	}
	function Np(e, t) {
		this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
	}
	Np.prototype.animate = function(e, t) {
		return t = typeof t == "number" ? { duration: t } : E({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
	}, Np.prototype.getAnimations = function() {
		for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), r = [], i = 0; i < n.length; i++) {
			var a = n[i].effect;
			a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
		}
		return r;
	}, Np.prototype.getComputedStyle = function() {
		return getComputedStyle(this._scope, this._selector);
	};
	function Pp(e) {
		return {
			name: e,
			group: new Np("group", e),
			imagePair: new Np("image-pair", e),
			old: new Np("old", e),
			new: new Np("new", e)
		};
	}
	function Fp(e) {
		this._fragmentFiber = e, this._observers = this._eventListeners = null;
	}
	Fp.prototype.addEventListener = function(e, t, n) {
		var r = null, i = null;
		if (!(n != null && typeof n != "boolean" && (r = n.signal || null, r !== null && r.aborted))) {
			this._eventListeners === null && (this._eventListeners = []);
			var a = this._eventListeners;
			if (Bp(a, e, t, n) === -1) {
				var o = this, s = t;
				n != null && typeof n != "boolean" && !0 === n.once && (s = function(r) {
					o.removeEventListener(e, t, n), typeof t == "function" ? t.call(this, r) : t.handleEvent(r);
				}), r !== null && (i = o.removeEventListener.bind(o, e, t, n), r.addEventListener("abort", i, { once: !0 }), i = r.removeEventListener.bind(r, "abort", i)), r = Rp(n), a.push({
					type: e,
					listener: t,
					optionsOrUseCapture: n,
					attachedListener: s,
					cleanup: i
				}), h(this._fragmentFiber.child, !1, Ip, e, s, r);
			}
			this._eventListeners = a;
		}
	};
	function Ip(e, t, n, r) {
		return b(e).addEventListener(t, n, r), !1;
	}
	Fp.prototype.removeEventListener = function(e, t, n) {
		var r = this._eventListeners;
		if (r !== null && (t = Bp(r, e, t, n), t !== -1)) {
			var i = r[t];
			n = i.attachedListener;
			var a = i.cleanup;
			i = Rp(i.optionsOrUseCapture), h(this._fragmentFiber.child, !1, Lp, e, n, i), r.splice(t, 1), a !== null && a();
		}
	};
	function Lp(e, t, n, r) {
		return b(e).removeEventListener(t, n, r), !1;
	}
	function Rp(e) {
		return e != null && typeof e != "boolean" && (!0 === e.once || e.signal instanceof AbortSignal) ? {
			capture: e.capture,
			passive: e.passive
		} : e;
	}
	function zp(e) {
		return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
	}
	function Bp(e, t, n, r) {
		if (e.length === 0) return -1;
		r = zp(r);
		for (var i = 0; i < e.length; i++) {
			var a = e[i];
			if (a.type === t && a.listener === n && zp(a.optionsOrUseCapture) === r) return i;
		}
		return -1;
	}
	Fp.prototype.dispatchEvent = function(e) {
		var t = g(this._fragmentFiber);
		if (t === null) return !0;
		t = b(t);
		var n = this._eventListeners;
		if (n !== null && 0 < n.length || !e.bubbles) {
			var r = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
			if (n) for (var i = 0; i < n.length; i++) {
				var a = n[i];
				r.addEventListener(a.type, a.attachedListener, Rp(a.optionsOrUseCapture));
			}
			if (t.appendChild(r), e = r.dispatchEvent(e), n) for (i = 0; i < n.length; i++) a = n[i], r.removeEventListener(a.type, a.attachedListener, Rp(a.optionsOrUseCapture));
			return t.removeChild(r), e;
		}
		return t.dispatchEvent(e);
	}, Fp.prototype.focus = function(e) {
		h(this._fragmentFiber.child, !0, Vp, e, void 0, void 0);
	};
	function Vp(e, t) {
		return e.tag !== 6 && (e = b(e), pm(e, t));
	}
	Fp.prototype.focusLast = function(e) {
		var t = [];
		h(this._fragmentFiber.child, !0, Hp, t, void 0, void 0);
		for (var n = t.length - 1; 0 <= n && !Vp(t[n], e); n--);
	};
	function Hp(e, t) {
		return t.push(e), !1;
	}
	Fp.prototype.blur = function() {
		var e = g(this._fragmentFiber);
		e !== null && (e = b(e), e = lp(e).activeElement, e !== null && h(this._fragmentFiber.child, !1, Up, e, void 0, void 0));
	};
	function Up(e, t) {
		return e.tag !== 6 && (e = b(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
	}
	Fp.prototype.observeUsing = function(e) {
		this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), h(this._fragmentFiber.child, !1, Wp, e, void 0, void 0);
	};
	function Wp(e, t) {
		return e.tag === 6 || (e = b(e), t.observe(e)), !1;
	}
	Fp.prototype.unobserveUsing = function(e) {
		var t = this._observers;
		if (t !== null && t.has(e)) {
			t.delete(e), h(this._fragmentFiber.child, !1, Gp, e, void 0, void 0);
			for (var n = t = 0; n < Kp.length; n++) {
				var r = Kp[n];
				r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : Kp[t++] = r;
			}
			Kp.length = t;
		}
	};
	function Gp(e, t) {
		return e.tag === 6 || (e = b(e), t.unobserve(e)), !1;
	}
	var Kp = [], qp = !1;
	function Jp(e, t, n) {
		Kp.push({
			fragmentInstance: e,
			observer: t,
			instance: n
		}), qp || (qp = !0, mm(function() {
			qp = !1;
			var e = Kp;
			Kp = [];
			for (var t = 0; t < e.length; t++) {
				var n = e[t];
				n.observer.unobserve(n.instance);
			}
		}));
	}
	Fp.prototype.getClientRects = function() {
		var e = [];
		return h(this._fragmentFiber.child, !1, Yp, e, void 0, void 0), e;
	};
	function Yp(e, t) {
		if (e.tag === 6) {
			e = e.stateNode;
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
		} else e = b(e), t.push.apply(t, e.getClientRects());
		return !1;
	}
	Fp.prototype.getRootNode = function(e) {
		var t = g(this._fragmentFiber);
		return t === null ? this : b(t).getRootNode(e);
	}, Fp.prototype.compareDocumentPosition = function(e) {
		var t = g(this._fragmentFiber);
		if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var n = [];
		h(this._fragmentFiber.child, !1, Hp, n, void 0, void 0);
		var r = b(t);
		if (n.length === 0) {
			if (n = r, _(this._fragmentFiber)) {
				e: {
					for (t = this._fragmentFiber.return; t !== null;) {
						if (t.tag === 4) {
							t = t.stateNode.containerInfo;
							break e;
						}
						if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
						t = t.return;
					}
					t = null;
				}
				t != null && (n = t);
			}
			t = this._fragmentFiber;
			var i = r = n.compareDocumentPosition(e);
			return n === e ? i = Node.DOCUMENT_POSITION_CONTAINS : r & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = v(t)[1], n === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = b(n).compareDocumentPosition(e), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}
		t = b(n[0]), i = b(n[n.length - 1]);
		var a = _(this._fragmentFiber) ? t.parentElement : r;
		if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		r = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, a = a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		var o = t.compareDocumentPosition(e), s = i.compareDocumentPosition(e), c = o & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
		return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Xp(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	};
	function Xp(e, t, n, r, i) {
		var a = Mt(i);
		if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
			if (n = !!a) e: {
				for (; a !== null;) {
					if (a.tag === 7 && (a === t || a.alternate === t)) {
						n = !0;
						break e;
					}
					a = a.return;
				}
				n = !1;
			}
			return n;
		}
		if (e & Node.DOCUMENT_POSITION_CONTAINS) {
			if (a === null) return a = i.ownerDocument, i === a || i === a.documentElement || i === a.body;
			e: {
				for (a = t, t = g(t); a !== null;) {
					if (!(a.tag !== 5 && a.tag !== 3 && a.tag !== 27 || a !== t && a.alternate !== t)) {
						a = !0;
						break e;
					}
					a = a.return;
				}
				a = !1;
			}
			return a;
		}
		return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === n) && (t = T(n, a, w), t === null ? t = !1 : (h(t, !0, ee, a, n), a = x, x = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === r) && (t = T(r, a, w), t === null ? t = !1 : (h(t, !0, C, a, r), a = x, S = x = null, t = a !== null)), t) : !1;
	}
	function Zp(e, t) {
		var n = e.ownerDocument.createRange();
		n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
	}
	Fp.prototype.scrollIntoView = function(e) {
		if (typeof e == "object") throw Error(i(566));
		var t = [];
		h(this._fragmentFiber.child, !1, Hp, t, void 0, void 0);
		var n = !1 !== e;
		if (t.length === 0) {
			var r = v(this._fragmentFiber);
			if (r = n ? r[1] || r[0] || g(this._fragmentFiber) : r[0] || r[1], r === null) return;
			if (r.tag === 6) {
				e = b(r), Zp(e, n);
				return;
			}
			if (r = b(r), r.nodeType !== 9) {
				if (r.nodeType === 11) {
					n = "host" in r ? r.host : null, n !== null && n.scrollIntoView(e);
					return;
				}
				r.scrollIntoView(e);
			}
		}
		for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
			var a = t[r];
			a.tag === 6 ? (a = b(a), Zp(a, n)) : b(a).scrollIntoView(e), r += n ? -1 : 1;
		}
	};
	function Qp(e, t) {
		return e = b(e), $p(e, t), !1;
	}
	function $p(e, t) {
		e.reactFragments ??= /* @__PURE__ */ new Set(), e.reactFragments.add(t);
	}
	function em(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.addEventListener(i.type, i.attachedListener, Rp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			for (var r = 0, i = 0; i < Kp.length; i++) {
				var a = Kp[i];
				(a.fragmentInstance !== t || a.observer !== n || a.instance !== e) && (Kp[r++] = a);
			}
			Kp.length = r, n.observe(e);
		}), $p(e, t));
	}
	function tm(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.removeEventListener(i.type, i.attachedListener, Rp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			typeof n.rootMargin == "string" ? Jp(t, n, e) : n.unobserve(e);
		}), e.reactFragments != null && e.reactFragments.delete(t));
	}
	function nm(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					nm(n), jt(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function rm(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) {
				if (t === "input" && e.type === "hidden") {
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
			} else if (!e[kt]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if (a = e.getAttribute("rel"), a === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (a = e.getAttribute("src"), (a !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if (e = lm(e.nextSibling), e === null) break;
		}
		return null;
	}
	function im(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = lm(e.nextSibling), e === null)) return null;
		return e;
	}
	function am(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = lm(e.nextSibling), e === null)) return null;
		return e;
	}
	function om(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function sm(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function cm(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function lm(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var um = null;
	function dm(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return lm(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function fm(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function pm(e, t) {
		function n() {
			r = !0;
		}
		if (e.ownerDocument.activeElement === e) return !0;
		var r = !1;
		try {
			e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
		} finally {
			e.ownerDocument.removeEventListener("focus", n, !0);
		}
		return r;
	}
	function mm(e) {
		yp(function() {
			yp(function(t) {
				return e(t);
			});
		});
	}
	function hm(e, t, n) {
		switch (t = lp(n), e) {
			case "html":
				if (e = t.documentElement, !e) throw Error(i(452));
				return e;
			case "head":
				if (e = t.head, !e) throw Error(i(453));
				return e;
			case "body":
				if (e = t.body, !e) throw Error(i(454));
				return e;
			default: throw Error(i(451));
		}
	}
	function gm(e, t, n) {
		for (var r in n) {
			var i = n[r];
			n.hasOwnProperty(r) && i != null && $(e, t, r, null, rp, i);
		}
		n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === vn && (e.onclick = null), jt(e);
	}
	function _m(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		jt(e);
	}
	var vm = /* @__PURE__ */ new Map(), ym = /* @__PURE__ */ new Set();
	function bm(e) {
		if (typeof e.getRootNode == "function") {
			var t = e.getRootNode();
			if (t.nodeType === 9 || t.nodeType === 11) return t;
		}
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	var xm = M.d;
	M.d = {
		f: Sm,
		r: Cm,
		D: Em,
		C: Dm,
		L: Om,
		m: km,
		X: jm,
		S: Am,
		M: Mm
	};
	function Sm() {
		var e = xm.f(), t = zd();
		return e || t;
	}
	function Cm(e) {
		var t = Nt(e);
		t !== null && t.tag === 5 && t.type === "form" ? nc(t) : xm.r(e);
	}
	var wm = typeof document > "u" ? null : document;
	function Tm(e, t, n) {
		var r = wm;
		if (r && typeof t == "string" && t) {
			var i = nn(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), ym.has(i) || (ym.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), np(t, "link", e), It(t), r.head.appendChild(t)));
		}
	}
	function Em(e) {
		xm.D(e), Tm("dns-prefetch", e, null);
	}
	function Dm(e, t) {
		xm.C(e, t), Tm("preconnect", e, t);
	}
	function Om(e, t, n) {
		xm.L(e, t, n);
		var r = wm;
		if (r && e && t) {
			var i = "link[rel=\"preload\"][as=\"" + nn(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + nn(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + nn(n.imageSizes) + "\"]")) : i += "[href=\"" + nn(e) + "\"]";
			var a = i;
			switch (t) {
				case "style":
					a = Pm(e);
					break;
				case "script": a = Rm(e);
			}
			if (!(vm.has(a) || (e = E({
				rel: "preload",
				href: t === "image" && n && n.imageSrcSet ? void 0 : e,
				as: t
			}, n), vm.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(Fm(a)) || t === "script" && r.querySelector(zm(a))))) {
				var o = r.createElement("link");
				np(o, "link", e), t === "style" && (o[At] = !0, o.onload = o.onerror = function() {
					Lt(o);
				}), It(o), r.head.appendChild(o);
			}
		}
	}
	function km(e, t) {
		xm.m(e, t);
		var n = wm;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + nn(r) + "\"][href=\"" + nn(e) + "\"]", a = i;
			switch (r) {
				case "audioworklet":
				case "paintworklet":
				case "serviceworker":
				case "sharedworker":
				case "worker":
				case "script": a = Rm(e);
			}
			if (!vm.has(a) && (e = E({
				rel: "modulepreload",
				href: e
			}, t), vm.set(a, e), n.querySelector(i) === null)) {
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": if (n.querySelector(zm(a))) return;
				}
				r = n.createElement("link"), np(r, "link", e), It(r), n.head.appendChild(r);
			}
		}
	}
	function Am(e, t, n) {
		xm.S(e, t, n);
		var r = wm;
		if (r && e) {
			var i = Ft(r).hoistableStyles, a = Pm(e);
			t ||= "default";
			var o = i.get(a);
			if (!o) {
				var s = {
					loading: 0,
					preload: null
				};
				if (o = r.querySelector(Fm(a))) s.loading = 5;
				else {
					e = E({
						rel: "stylesheet",
						href: e,
						"data-precedence": t
					}, n), (n = vm.get(a)) && Hm(e, n);
					var c = o = r.createElement("link");
					It(c), np(c, "link", e), c._p = new Promise(function(e, t) {
						c.onload = e, c.onerror = t;
					}), c.addEventListener("load", function() {
						s.loading |= 1;
					}), c.addEventListener("error", function() {
						s.loading |= 2;
					}), s.loading |= 4, Vm(o, t, r);
				}
				o = {
					type: "stylesheet",
					instance: o,
					count: 1,
					state: s
				}, i.set(a, o);
			}
		}
	}
	function jm(e, t) {
		xm.X(e, t);
		var n = wm;
		if (n && e) {
			var r = Ft(n).hoistableScripts, i = Rm(e), a = r.get(i);
			a || (a = n.querySelector(zm(i)), a || (e = E({
				src: e,
				async: !0
			}, t), (t = vm.get(i)) && Um(e, t), a = n.createElement("script"), It(a), np(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Mm(e, t) {
		xm.M(e, t);
		var n = wm;
		if (n && e) {
			var r = Ft(n).hoistableScripts, i = Rm(e), a = r.get(i);
			a || (a = n.querySelector(zm(i)), a || (e = E({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = vm.get(i)) && Um(e, t), a = n.createElement("script"), It(a), np(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Nm(e, t, n, r) {
		var a = (a = F.current) ? bm(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Pm(n.href), t = Ft(a).hoistableStyles, r = t.get(n), r || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = Pm(n.href);
					var o = Ft(a).hoistableStyles, s = o.get(e);
					if (s || (a = a.ownerDocument || a, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = a.querySelector(Fm(e))) ? o._p || (s.instance = o, s.state.loading = 5) : (o = vm.get(e), o || (o = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, vm.set(e, o)), Lm(a, e, o, s.state))), t && r === null) throw Error(i(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(i(529, ""));
				return null;
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = Rm(n), t = Ft(a).hoistableScripts, r = t.get(n), r || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(i(444, e));
		}
	}
	function Pm(e) {
		return "href=\"" + nn(e) + "\"";
	}
	function Fm(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function Im(e) {
		return E({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function Lm(e, t, n, r) {
		if (t = e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]")) {
			if (!0 !== t[At]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement("link"), t[At] = !0, t.onload = t.onerror = Lt.bind(null, t), np(t, "link", n), It(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		});
	}
	function Rm(e) {
		return "[src=\"" + nn(e) + "\"]";
	}
	function zm(e) {
		return "script[async]" + e;
	}
	function Bm(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + nn(n.href) + "\"]");
				if (r) return t.instance = r, It(r), r;
				var a = E({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), It(r), np(r, "style", a), Vm(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = Pm(n.href);
				var o = e.querySelector(Fm(a));
				if (o) return t.state.loading |= 4, t.instance = o, It(o), o;
				r = Im(n), (a = vm.get(a)) && Hm(r, a), o = (e.ownerDocument || e).createElement("link"), It(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), np(o, "link", r), t.state.loading |= 4, Vm(o, n.precedence, e), t.instance = o;
			case "script": return o = Rm(n.src), (a = e.querySelector(zm(o))) ? (t.instance = a, It(a), a) : (r = n, (a = vm.get(o)) && (r = E({}, n), Um(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), It(a), np(a, "link", r), e.head.appendChild(a), t.instance = a);
			case "void": return null;
			default: throw Error(i(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, Vm(r, n.precedence, e));
		return t.instance;
	}
	function Vm(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
	}
	function Hm(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function Um(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var Wm = null;
	function Gm(e, t, n) {
		if (Wm === null) {
			var r = /* @__PURE__ */ new Map(), i = Wm = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = Wm, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[kt] || a[L] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function Km(e, t, n) {
		e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function qm(e, t, n) {
		if (n === 1 || t.itemProp != null) return !1;
		switch (e) {
			case "meta":
			case "title": return !0;
			case "style":
				if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
				return !0;
			case "link":
				if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
				return t.rel !== "stylesheet" || (e = t.disabled, typeof t.precedence == "string" && e == null);
			case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
		}
		return !1;
	}
	function Jm(e, t) {
		return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
	}
	function Ym(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function Xm(e) {
		return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25;
	}
	function Zm(e, t) {
		typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Xm(t), e.suspenseyImages.push(t)), e = rh.bind(e), t.decode().then(e, e));
	}
	function Qm(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = Pm(r.href), a = t.querySelector(Fm(i));
				if (a) {
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = nh.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, It(a);
					return;
				}
				a = t.ownerDocument || t, r = Im(r), (i = vm.get(i)) && Hm(r, i), a = a.createElement("link"), It(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), np(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = nh.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var $m = 0;
	function eh(e, t) {
		return e.stylesheets && e.count === 0 && ah(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && ah(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && $m === 0 && ($m = 62500 * op());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && ah(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > $m ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function th(e) {
		if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
			if (e.stylesheets) ah(e, e.stylesheets);
			else if (e.unsuspend) {
				var t = e.unsuspend;
				e.unsuspend = null, t();
			}
		}
	}
	function nh() {
		this.count--, th(this);
	}
	function rh() {
		this.imgCount--, th(this);
	}
	var ih = null;
	function ah(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, ih = /* @__PURE__ */ new Map(), t.forEach(oh, e), ih = null, nh.call(e));
	}
	function oh(e, t) {
		if (!(t.state.loading & 4)) {
			var n = ih.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), ih.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = nh.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
		}
	}
	var sh = {
		$$typeof: O,
		Provider: null,
		Consumer: null,
		_currentValue: be,
		_currentValue2: be,
		_threadCount: 0
	};
	function ch(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = pt(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = pt(0), this.hiddenUpdates = pt(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function lh(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new ch(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = Mi(3, null, null, t), e.current = a, a.stateNode = e, t = ja(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, mo(a), e;
	}
	function uh(e) {
		return e ? (e = Ai, e) : Ai;
	}
	function dh(e, t, n, r, i, a) {
		i = uh(i), r.context === null ? r.context = i : r.pendingContext = i, r = go(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = _o(e, r, t), n !== null && (Pd(n, e, t), vo(n, e, t));
	}
	function fh(e, t) {
		if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function ph(e, t) {
		fh(e, t), (e = e.alternate) && fh(e, t);
	}
	function mh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = Di(e, 67108864);
			t !== null && Pd(t, e, 67108864), ph(e, 67108864);
		}
	}
	function hh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = jd();
			t = yt(t);
			var n = Di(e, t);
			n !== null && Pd(n, e, t), ph(e, t);
		}
	}
	var gh = !0;
	function _h(e, t, n, r) {
		var i = j.T;
		j.T = null;
		var a = M.p;
		try {
			M.p = 2, yh(e, t, n, r);
		} finally {
			M.p = a, j.T = i;
		}
	}
	function vh(e, t, n, r) {
		var i = j.T;
		j.T = null;
		var a = M.p;
		try {
			M.p = 8, yh(e, t, n, r);
		} finally {
			M.p = a, j.T = i;
		}
	}
	function yh(e, t, n, r) {
		if (gh) {
			var i = bh(r);
			if (i === null) Kf(e, t, r, xh, n), Mh(e, r);
			else if (Ph(i, e, t, n, r)) r.stopPropagation();
			else if (Mh(e, r), t & 4 && -1 < jh.indexOf(e)) {
				for (; i !== null;) {
					var a = Nt(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = st(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - tt(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									Ef(a), !(K & 6) && (gd = Ue() + 500, Df(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = Di(a, 2), s !== null && Pd(s, a, 2), zd(), ph(a, 2);
					}
					if (a = bh(r), a === null && Kf(e, t, r, xh, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else Kf(e, t, r, null, n);
		}
	}
	function bh(e) {
		return e = bn(e), Sh(e);
	}
	var xh = null;
	function Sh(e) {
		if (xh = null, e = Mt(e), e !== null) {
			var t = c(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if (e = u(t), e !== null) return e;
					e = null;
				} else if (n === 31) {
					if (e = d(t), e !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return xh = e, null;
	}
	function Ch(e) {
		switch (e) {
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
			case "selectstart": return 2;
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
			case "pointerleave": return 8;
			case "message": switch (We()) {
				case Ge: return 2;
				case Ke: return 8;
				case qe:
				case Je: return 32;
				case Ye: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var wh = !1, Th = null, Eh = null, Dh = null, Oh = /* @__PURE__ */ new Map(), kh = /* @__PURE__ */ new Map(), Ah = [], jh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function Mh(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				Th = null;
				break;
			case "dragenter":
			case "dragleave":
				Eh = null;
				break;
			case "mouseover":
			case "mouseout":
				Dh = null;
				break;
			case "pointerover":
			case "pointerout":
				Oh.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": kh.delete(t.pointerId);
		}
	}
	function Nh(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = Nt(t), t !== null && mh(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function Ph(e, t, n, r, i) {
		switch (t) {
			case "focusin": return Th = Nh(Th, e, t, n, r, i), !0;
			case "dragenter": return Eh = Nh(Eh, e, t, n, r, i), !0;
			case "mouseover": return Dh = Nh(Dh, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return Oh.set(a, Nh(Oh.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, kh.set(a, Nh(kh.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function Fh(e) {
		var t = Mt(e.target);
		if (t !== null) {
			var n = c(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = u(n), t !== null) {
						e.blockedOn = t, St(e.priority, function() {
							hh(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = d(n), t !== null) {
						e.blockedOn = t, St(e.priority, function() {
							hh(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function Ih(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = bh(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				yn = r, n.target.dispatchEvent(r), yn = null;
			} else return t = Nt(n), t !== null && mh(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function Lh(e, t, n) {
		Ih(e) && n.delete(t);
	}
	function Rh() {
		wh = !1, Th !== null && Ih(Th) && (Th = null), Eh !== null && Ih(Eh) && (Eh = null), Dh !== null && Ih(Dh) && (Dh = null), Oh.forEach(Lh), kh.forEach(Lh);
	}
	function zh(e, n) {
		e.blockedOn === n && (e.blockedOn = null, wh || (wh = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, Rh)));
	}
	var Bh = null;
	function Vh(e) {
		Bh !== e && (Bh = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			Bh === e && (Bh = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (Sh(r || n) === null) continue;
					break;
				}
				var a = Nt(n);
				a !== null && (e.splice(t, 3), t -= 3, ec(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function Hh(e) {
		function t(t) {
			return zh(t, e);
		}
		Th !== null && zh(Th, e), Eh !== null && zh(Eh, e), Dh !== null && zh(Dh, e), Oh.forEach(t), kh.forEach(t);
		for (var n = 0; n < Ah.length; n++) {
			var r = Ah[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < Ah.length && (n = Ah[0], n.blockedOn === null);) Fh(n), n.blockedOn === null && Ah.shift();
		if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[R] || null;
			if (typeof a == "function") o || Vh(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[R] || null) s = o.formAction;
					else if (Sh(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), Vh(n);
			}
		}
	}
	function Uh() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function Wh(e) {
		this._internalRoot = e;
	}
	Gh.prototype.render = Wh.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(i(409));
		dh(t.current, jd(), e, t, null, null);
	}, Gh.prototype.unmount = Wh.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			dh(e.current, 2, null, e, null, null), zd(), t[wt] = null;
		}
	};
	function Gh(e) {
		this._internalRoot = e;
	}
	Gh.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = xt();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < Ah.length && t !== 0 && t < Ah[n].priority; n++);
			Ah.splice(n, 0, e), n === 0 && Fh(e);
		}
	};
	var Kh = n.version;
	if (Kh !== "19.3.1") throw Error(i(527, Kh, "19.3.1"));
	M.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = p(t), e = e === null ? null : m(e), e = e === null ? null : e.stateNode, e;
	};
	var qh = {
		bundleType: 0,
		version: "19.3.1",
		rendererPackageName: "react-dom",
		currentDispatcherRef: j,
		reconcilerVersion: "19.3.1"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var Jh = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!Jh.isDisabled && Jh.supportsFiber) try {
			Qe = Jh.inject(qh), $e = Jh;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!o(e)) throw Error(i(299));
		var n = !1, r = "", a = Cc, s = wc, c = Tc;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (a = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = lh(e, 1, !1, null, null, n, r, null, a, s, c, Uh), e[wt] = t.current, Wf(e), new Wh(t);
	};
})), d = /* @__PURE__ */ n(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = u();
})), f = a(), p = d(), m = {
	entities: "config/entity_registry/list",
	devices: "config/device_registry/list",
	areas: "config/area_registry/list",
	floors: "config/floor_registry/list",
	labels: "config/label_registry/list"
}, h = class {
	mode = "home-assistant";
	hass;
	listeners = /* @__PURE__ */ new Set();
	reconciledStates = /* @__PURE__ */ new Map();
	constructor(e) {
		this.hass = e;
	}
	updateHass(e) {
		this.hass = e;
		for (let [t, n] of this.reconciledStates) {
			let r = e.states[t];
			r && r.last_updated >= n.last_updated && this.reconciledStates.delete(t);
		}
		this.listeners.forEach((e) => e());
	}
	getStates() {
		let e = { ...this.hass.states };
		for (let [t, n] of this.reconciledStates) e[t] = n;
		return Object.values(e);
	}
	getEntity(e) {
		return this.reconciledStates.get(e) ?? this.hass.states[e];
	}
	async refreshEntity(e) {
		let t = (await this.hass.connection.sendMessagePromise({ type: "get_states" })).find((t) => t.entity_id === e);
		return t ? this.reconciledStates.set(e, t) : this.reconciledStates.delete(e), this.listeners.forEach((e) => e()), t;
	}
	async getRegistries() {
		let e = {
			entities: [],
			devices: [],
			areas: [],
			floors: [],
			labels: [],
			errors: {}
		};
		return await Promise.all(Object.entries(m).map(async ([t, n]) => {
			let r = t;
			try {
				let t = await this.hass.connection.sendMessagePromise({ type: n });
				e[r] = t;
			} catch (t) {
				e.errors[r] = t instanceof Error ? t.message : String(t);
			}
		})), e;
	}
	getInfo() {
		return this.hass.connection.sendMessagePromise({ type: "homeos/info" });
	}
	getConfiguration() {
		return this.hass.connection.sendMessagePromise({ type: "homeos/config/get" });
	}
	saveDiagnosticNote(e, t) {
		return this.getConfiguration().then((n) => this.saveConfiguration(e, {
			...n.configuration,
			diagnosticNote: t
		}));
	}
	saveConfiguration(e, t) {
		return this.hass.connection.sendMessagePromise({
			type: "homeos/config/update",
			expectedRevision: e,
			configuration: t
		});
	}
	async callService(e) {
		try {
			return await this.hass.connection.sendMessagePromise({
				type: "call_service",
				domain: e.domain,
				service: e.service,
				service_data: e.data ?? {},
				target: e.target ?? {},
				return_response: !1
			}), { success: !0 };
		} catch (e) {
			return {
				success: !1,
				error: e instanceof Error ? e.message : String(e)
			};
		}
	}
	subscribe(e) {
		return this.listeners.add(e), () => this.listeners.delete(e);
	}
};
(/* @__PURE__ */ new Date()).toISOString();
// node_modules/react/cjs/react-jsx-runtime.production.js
var g = /* @__PURE__ */ n(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
	function r(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = n, e.jsx = r, e.jsxs = r;
})), _ = /* @__PURE__ */ n(((e, t) => {
	t.exports = g();
})), v = _(), y = class extends f.Component {
	state = { failed: !1 };
	static getDerivedStateFromError() {
		return { failed: !0 };
	}
	componentDidCatch(e, t) {
		console.error("HomeOS surface failed", e, t.componentStack);
	}
	render() {
		return this.state.failed ? /* @__PURE__ */ (0, v.jsxs)("main", {
			className: "fatal-error",
			role: "alert",
			children: [
				/* @__PURE__ */ (0, v.jsx)("p", {
					className: "eyebrow",
					children: "HomeOS"
				}),
				/* @__PURE__ */ (0, v.jsx)("h1", { children: "This surface could not open" }),
				/* @__PURE__ */ (0, v.jsx)("p", { children: "Your Home Assistant devices and dashboards are unaffected. Reload to try again." }),
				/* @__PURE__ */ (0, v.jsx)("button", {
					type: "button",
					onClick: () => window.location.reload(),
					children: "Reload HomeOS"
				})
			]
		}) : this.props.children;
	}
};
// src/apps/framework/types.ts
function b(e) {
	if (!/^[a-z][a-z0-9-]*$/.test(e.id)) throw Error(`Invalid HomeOS app id: ${e.id}`);
	if (!e.name.trim() || !e.description.trim()) throw Error(`HomeOS app ${e.id} requires a name and description`);
	if (e.kind === "app" && !e.load) throw Error(`HomeOS app ${e.id} requires a module loader`);
	if (e.kind === "app" && !e.iconTheme) throw Error(`HomeOS app ${e.id} requires an icon colour scheme`);
	return Object.freeze({
		...e,
		domains: Object.freeze([...new Set(e.domains)])
	});
}
// src/components/app-frame.css?inline
var x, S = t((() => {
	x = ".core-app{min-height:100vh;color:var(--text-primary)}.core-app-header{grid-template-columns:auto 1fr auto;align-items:start;gap:18px;margin-bottom:28px;display:grid}.core-app-header h1{letter-spacing:-.05em;margin:0;font-size:clamp(2.4rem,7vw,4.8rem)}.core-app-header p:last-child{color:var(--text-secondary);margin:7px 0 0}.core-app-actions button{border:1px solid var(--edge);background:var(--surface);color:var(--text-primary);border-radius:14px;padding:8px 14px}.app-loading,.app-state{border:1px solid var(--edge);background:var(--surface);border-radius:24px;padding:28px}@media (width<=599px){.core-app-header{grid-template-columns:1fr auto}.core-app-header>.back-button{grid-column:1/-1;width:max-content}.core-app-actions button{padding-inline:10px}}";
}));
// src/components/AppFrame.tsx
function ee({ title: e, subtitle: t, onBack: n, actions: r, children: i }) {
	return /* @__PURE__ */ (0, T.jsxs)("main", {
		className: "core-app",
		children: [
			/* @__PURE__ */ (0, T.jsx)("style", { children: x }),
			/* @__PURE__ */ (0, T.jsxs)("header", {
				className: "core-app-header",
				children: [
					/* @__PURE__ */ (0, T.jsx)("button", {
						type: "button",
						className: "back-button",
						onClick: n,
						children: "← Home"
					}),
					/* @__PURE__ */ (0, T.jsxs)("div", { children: [
						/* @__PURE__ */ (0, T.jsx)("p", {
							className: "eyebrow",
							children: "HomeOS app"
						}),
						/* @__PURE__ */ (0, T.jsx)("h1", { children: e }),
						/* @__PURE__ */ (0, T.jsx)("p", { children: t })
					] }),
					r && /* @__PURE__ */ (0, T.jsx)("div", {
						className: "core-app-actions",
						children: r
					})
				]
			}),
			i
		]
	});
}
function C({ title: e, children: t }) {
	return /* @__PURE__ */ (0, T.jsxs)("section", {
		className: "app-state",
		role: "status",
		children: [/* @__PURE__ */ (0, T.jsx)("h2", { children: e }), /* @__PURE__ */ (0, T.jsx)("p", { children: t })]
	});
}
function w({ children: e }) {
	return /* @__PURE__ */ (0, T.jsxs)("section", {
		className: "app-state error-state",
		role: "alert",
		children: [/* @__PURE__ */ (0, T.jsx)("h2", { children: "Could not load this app" }), /* @__PURE__ */ (0, T.jsx)("p", { children: e })]
	});
}
var T, E = t((() => {
	S(), T = _();
})), te, D = t((() => {
	te = ".bottom-sheet-backdrop{z-index:30;-webkit-backdrop-filter:blur(13px)saturate(125%);backdrop-filter:blur(13px)saturate(125%);background:#020a1657;place-items:end center;padding:20px;display:grid;position:fixed;inset:0}.bottom-sheet{background:linear-gradient(145deg,color-mix(in srgb,var(--surface-strong) 76%,white 8%),color-mix(in srgb,var(--surface-strong) 88%,transparent));width:min(680px,100%);max-height:min(760px,100vh - 40px);color:var(--text-primary);-webkit-backdrop-filter:blur(32px)saturate(155%);backdrop-filter:blur(32px)saturate(155%);border:1px solid #ffffff24;border-radius:28px;padding:20px;overflow:auto;box-shadow:inset 0 1px #ffffff3d,inset 1px 0 #ffffff12,0 34px 100px #00071494}.bottom-sheet>header{justify-content:space-between;align-items:center;gap:16px;display:flex}.bottom-sheet h2{margin:0}.bottom-sheet-subtitle{color:var(--text-muted);letter-spacing:.1em;text-transform:uppercase;margin:0 0 7px;font-size:.7rem;font-weight:800}.bottom-sheet>header button{background:var(--surface);width:44px;color:var(--text-primary);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);border:1px solid #ffffff21;border-radius:50%;font-size:1.5rem;box-shadow:inset 0 1px #ffffff2e,0 8px 20px #00000024}[data-homeos-glass=opaque] .bottom-sheet-backdrop{-webkit-backdrop-filter:none;backdrop-filter:none}[data-homeos-glass=opaque] .bottom-sheet{background:var(--surface-strong);-webkit-backdrop-filter:none;backdrop-filter:none}@media (width<=599px){.bottom-sheet-backdrop{padding:8px}.bottom-sheet{max-height:calc(100vh - 16px)}}";
}));
// src/components/BottomSheet.tsx
function ne({ title: e, subtitle: t, onClose: n, children: r }) {
	let i = (0, re.useId)();
	return (0, re.useEffect)(() => {
		let e = (e) => {
			e.key === "Escape" && n();
		};
		return document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e);
	}, [n]), /* @__PURE__ */ (0, ie.jsxs)("div", {
		className: "bottom-sheet-backdrop",
		role: "presentation",
		onMouseDown: (e) => {
			e.target === e.currentTarget && n();
		},
		children: [/* @__PURE__ */ (0, ie.jsx)("style", { children: te }), /* @__PURE__ */ (0, ie.jsxs)("section", {
			className: "bottom-sheet",
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": i,
			children: [/* @__PURE__ */ (0, ie.jsxs)("header", { children: [/* @__PURE__ */ (0, ie.jsxs)("div", { children: [t && /* @__PURE__ */ (0, ie.jsx)("p", {
				className: "bottom-sheet-subtitle",
				children: t
			}), /* @__PURE__ */ (0, ie.jsx)("h2", {
				id: i,
				children: e
			})] }), /* @__PURE__ */ (0, ie.jsx)("button", {
				type: "button",
				onClick: n,
				"aria-label": `Close ${e} details`,
				children: "×"
			})] }), r]
		})]
	});
}
var re, ie, ae = t((() => {
	re = a(), D(), ie = _();
}));
// src/core/capabilities/resolver.ts
function oe(e) {
	if (!e) return [];
	let [t] = e.entity_id.split("."), n = e.attributes, r = /* @__PURE__ */ new Set();
	if ([
		"light",
		"switch",
		"input_boolean",
		"fan",
		"climate",
		"media_player"
	].includes(t ?? "") && r.add("on_off"), t === "light") {
		let e = O(n.supported_color_modes);
		e.some((e) => e !== "onoff" && e !== "unknown") && r.add("brightness"), e.includes("color_temp") && r.add("colour_temperature"), e.some((e) => ce.has(e)) && r.add("colour"), O(n.effect_list).length > 0 && r.add("effects");
	}
	t === "climate" && ((k(n, "temperature") || k(n, "min_temp")) && r.add("target_temperature"), (k(n, "target_temp_low") || k(n, "target_temp_high")) && r.add("temperature_range"), O(n.fan_modes).length > 0 && r.add("fan_speed"), O(n.preset_modes).length > 0 && r.add("presets")), t === "fan" && ((k(n, "percentage") || k(n, "percentage_step")) && r.add("fan_speed"), O(n.preset_modes).length > 0 && r.add("presets")), t === "cover" && (r.add("open_close"), k(n, "current_position") && r.add("position"), k(n, "current_tilt_position") && r.add("tilt")), t === "lock" && r.add("secure"), t === "alarm_control_panel" && r.add("alarm_modes"), t === "media_player" && (r.add("playback"), k(n, "volume_level") && r.add("volume"), O(n.source_list).length > 0 && r.add("source"));
	let i = typeof n.device_class == "string" ? n.device_class : "";
	return i === "battery" && r.add("battery"), i === "power" && r.add("power"), i === "energy" && r.add("energy"), [...r].sort();
}
function O(e) {
	return typeof e == "string" ? [e] : Array.isArray(e) ? e.filter((e) => typeof e == "string") : [];
}
function k(e, t) {
	return typeof e[t] == "number";
}
var se, ce, A = t((() => {
	se = {
		on_off: "On/off",
		brightness: "Brightness",
		colour_temperature: "Colour temperature",
		colour: "Colour",
		effects: "Effects",
		target_temperature: "Target temperature",
		temperature_range: "Temperature range",
		fan_speed: "Fan speed",
		presets: "Presets",
		open_close: "Open/close",
		position: "Position",
		tilt: "Tilt",
		secure: "Lock/unlock",
		alarm_modes: "Alarm modes",
		playback: "Playback",
		volume: "Volume",
		source: "Source selection",
		battery: "Battery reading",
		power: "Power reading",
		energy: "Energy reading"
	}, ce = /* @__PURE__ */ new Set([
		"hs",
		"rgb",
		"rgbw",
		"rgbww",
		"xy"
	]);
}));
// src/core/discovery/policy.ts
function le(e, t) {
	return t.excludedEntities.includes(e.entityId) ? !1 : t.explicitEntities.includes(e.entityId) ? !0 : e.compatible ? t.inclusionMode === "automatic" || t.inclusionMode !== "manual" && t.rules.some((t) => de(t.areaIds, e.areaId) && de(t.floorIds, e.floorId) && fe(t.labelIds, e.labelIds) && de(t.domains, e.domain) && de(t.deviceClasses, e.deviceClass) && ue(t.capabilities, e.capabilities)) : !1;
}
function ue(e, t) {
	return e.every((e) => t.includes(e));
}
function de(e, t) {
	return e.length === 0 || t !== void 0 && e.includes(t);
}
function fe(e, t) {
	return e.length === 0 || t.some((t) => e.includes(t));
}
// src/core/discovery/references.ts
function pe(e) {
	return {
		entityId: e.entity_id,
		...e.platform ? { platform: e.platform } : {},
		...e.unique_id ? { uniqueId: e.unique_id } : {}
	};
}
function me(e, t, n) {
	if (n.some((t) => t.entity_id === e)) return e;
	let r = t[e];
	if (r?.platform && r.uniqueId) return n.find((e) => e.platform === r.platform && e.unique_id === r.uniqueId)?.entity_id;
}
function he(e, t) {
	return t[e.entity_id] || !e.platform || !e.unique_id ? e.entity_id : Object.entries(t).find(([, t]) => t.platform === e.platform && t.uniqueId === e.unique_id)?.[0] ?? e.entity_id;
}
function ge(e, t, n) {
	return [...new Set(e.flatMap((e) => {
		let r = me(e, t, n);
		return r ? [r] : [];
	}))];
}
function _e(e, t) {
	return Object.keys(e).filter((n) => !me(n, e, t));
}
function ve(e, t) {
	let n = /* @__PURE__ */ new Set([
		...Object.keys(e.entityOverrides),
		...e.groups.flatMap((e) => e.entityIds),
		...Object.values(e.apps).flatMap((e) => [...e.explicitEntities, ...e.excludedEntities])
	]), r = { ...e.entityReferences };
	return n.forEach((e) => {
		let n = t.find((t) => t.entity_id === e);
		n && (r[e] = pe(n));
	}), r;
}
// src/apps/framework/deviceIdentity.ts
function ye(e, t) {
	let n = e.device_id ? t.find((t) => t.id === e.device_id) : void 0, r = j(n?.manufacturer), i = j(n?.model) ?? j(n?.model_id);
	return r && i ? i.toLocaleLowerCase().includes(r.toLocaleLowerCase()) ? i : `${r} · ${i}` : r || i ? r ?? i : j(e.platform) ? M(e.platform) : void 0;
}
function j(e) {
	return e?.trim() || void 0;
}
function M(e) {
	return e.replaceAll("_", " ").replace(/\b\w/g, (e) => e.toLocaleUpperCase());
}
// src/apps/shared/resolve-app-entities.ts
function be(e, t, n, r, i) {
	let a = r.apps[e] ?? {
		inclusionMode: "automatic",
		explicitEntities: [],
		excludedEntities: [],
		rules: []
	};
	return n.entities.flatMap((e) => {
		let o = e.entity_id.split(".")[0] ?? "", s = n.devices.find((t) => t.id === e.device_id), c = e.area_id ?? s?.area_id ?? void 0, l = n.areas.find((e) => e.area_id === c), u = i.getEntity(e.entity_id);
		if (!le({
			entityId: e.entity_id,
			domain: o,
			labelIds: [.../* @__PURE__ */ new Set([...e.labels ?? [], ...s?.labels ?? []])],
			capabilities: oe(u),
			compatible: t.includes(o),
			...c ? { areaId: c } : {},
			...l?.floor_id ? { floorId: l.floor_id } : {},
			...typeof u?.attributes.device_class == "string" ? { deviceClass: u.attributes.device_class } : {}
		}, a)) return [];
		let d = r.entityOverrides[he(e, r.entityReferences)];
		if (d?.included === !1) return [];
		let f = ye(e, n.devices);
		return [{
			registry: e,
			...c ? { areaId: c } : {},
			areaName: l?.name ?? "Other",
			displayName: d?.displayName || e.name || e.original_name || (typeof u?.attributes.friendly_name == "string" ? u.attributes.friendly_name : e.entity_id),
			...f ? { deviceIdentity: f } : {}
		}];
	}).sort((e, t) => e.areaName.localeCompare(t.areaName) || e.displayName.localeCompare(t.displayName));
}
var xe = t((() => {
	A();
}));
// src/apps/framework/useAppEntities.ts
function Se(e, t, n) {
	let [r, i] = (0, N.useState)(0), [a, o] = (0, N.useState)(), [s, c] = (0, N.useState)(), [l, u] = (0, N.useState)(""), d = n.join("|");
	(0, N.useEffect)(() => e.subscribe(() => i((e) => e + 1)), [e]), (0, N.useEffect)(() => {
		Promise.all([e.getRegistries(), e.getConfiguration()]).then(([e, t]) => {
			o(e), c(t);
		}).catch((e) => u(e instanceof Error ? e.message : String(e)));
	}, [e]);
	let f = s?.configuration.profiles[s.configuration.activeProfileId], p = (0, N.useMemo)(() => a && f ? be(t, d.split("|").filter(Boolean), a, f, e) : [], [
		e,
		t,
		d,
		f,
		a,
		r
	]), m = (0, N.useMemo)(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t of p) e.set(t.areaName, [...e.get(t.areaName) ?? [], t]);
		return e;
	}, [p]), h = p.filter(({ registry: t }) => {
		let n = e.getEntity(t.entity_id)?.state;
		return !n || n === "unavailable" || n === "unknown";
	}).length;
	return {
		entities: p,
		groups: m,
		loading: !a || !s,
		error: l,
		recovering: p.length > 0 && h / p.length >= .6
	};
}
var N, Ce = t((() => {
	N = a(), xe();
}));
// src/apps/framework/useConfirmedAction.ts
function P(e, t) {
	let [n, r] = (0, we.useState)("idle"), [i, a] = (0, we.useState)(""), o = (0, we.useRef)(void 0), s = (0, we.useRef)(void 0), c = () => {
		s.current && window.clearTimeout(s.current), s.current = void 0, o.current = void 0, r("idle"), a("");
	}, l = (e) => {
		s.current && window.clearTimeout(s.current), o.current = void 0, r("error"), a(e), s.current = window.setTimeout(c, 950);
	};
	return (0, we.useEffect)(() => e.subscribe(() => {
		o.current?.(e.getEntity(t)) && c();
	}), [e, t]), (0, we.useEffect)(() => () => {
		s.current && window.clearTimeout(s.current);
	}, []), {
		phase: n,
		error: i,
		run: async ({ request: i, confirmed: u, timeoutMessage: d }) => {
			if (n === "pending") return;
			o.current = u, r("pending"), a(""), s.current = window.setTimeout(() => {
				e.refreshEntity(t).then((e) => {
					u(e) ? c() : l(d);
				}).catch(() => l("Could not verify the change with Home Assistant"));
			}, 1e4);
			let f = await e.callService(i);
			f.success || l(f.error ?? "Action failed");
		}
	};
}
var we, Te = t((() => {
	we = a();
}));
// src/apps/climate/climate-arc.ts
function F(e) {
	let t = e * Math.PI / 180;
	return {
		x: ke + Ae * Math.cos(t),
		y: ke + Ae * Math.sin(t)
	};
}
function Ee(e) {
	return je + e * Me;
}
function De(e, t, n, r, i) {
	let a = Math.atan2(t - ke, e - ke) * 180 / Math.PI;
	a = (a + 360) % 360;
	let o = a > 40 && a < je;
	o && (a = a < 90 ? 40 : je);
	let s = a < je ? a + 360 : a;
	return {
		value: Oe(n + Math.min(1, Math.max(0, (s - je) / Me)) * (r - n), n, r, i),
		inGap: o
	};
}
function Oe(e, t, n, r) {
	return Math.min(n, Math.max(t, Number((t + Math.round((e - t) / r) * r).toFixed(2))));
}
var ke, Ae, je, Me, Ne, Pe, Fe, Ie, Le = t((() => {
	ke = 150, Ae = 116, je = 140, Me = 260, Ne = 400, Pe = F(je), Fe = F(Ne), Ie = `M ${Pe.x} ${Pe.y} A ${Ae} ${Ae} 0 1 1 ${Fe.x} ${Fe.y}`;
})), Re, ze = t((() => {
	Re = ".climate-rooms{gap:28px;display:grid}.climate-room{gap:12px;display:grid}.climate-room>header{justify-content:space-between;align-items:end;gap:16px;display:flex}.climate-room h2{margin:0;font-size:1.2rem}.climate-room>header span{color:var(--text-muted)}.climate-grid{grid-template-columns:repeat(auto-fit,minmax(min(100%,310px),1fr));gap:12px;display:grid}.climate-card{-webkit-backdrop-filter:blur(16px)saturate(125%);backdrop-filter:blur(16px)saturate(125%);transition:background var(--transition),color var(--transition);background:linear-gradient(145deg,#ffffff1f,#07112057);border:1px solid #ffffff17;border-radius:24px;overflow:hidden;box-shadow:inset 0 1px #ffffff21}.climate-card.active{color:#111820;background:#ffffffed;border-color:#ffffff94;box-shadow:inset 0 1px #fff,0 16px 34px #00081821}.climate-card button{width:100%;min-height:118px;color:inherit;text-align:left;background:0 0;border:0;grid-template-columns:58px minmax(0,1fr) auto;align-items:center;gap:14px;padding:16px;display:grid}.climate-icon{--feedback-pending:#76a9d7;isolation:isolate;color:#ff9d66;background:#0000002e;border:1px solid #ffffff17;border-radius:50%;place-items:center;width:58px;height:58px;font-size:1.7rem;display:grid;position:relative}.climate-card.active .climate-icon{color:#fff;background:#ff9d66;border-color:#ffffff6b}.climate-icon:before,.climate-icon:after{content:\"\";z-index:-1;border:1.5px solid var(--feedback-pending);opacity:0;pointer-events:none;border-radius:50%;position:absolute;inset:0}.climate-icon.feedback-connecting:before{animation:2.8s cubic-bezier(.2,.64,.35,1) infinite climate-echo}.climate-icon.feedback-connecting:after{animation:2.8s cubic-bezier(.2,.64,.35,1) 1.15s infinite climate-echo}.climate-name{gap:4px;min-width:0;display:grid}.climate-name strong,.climate-name small{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.climate-name small,.climate-readings small{color:color-mix(in srgb,currentColor 60%,transparent)}.climate-readings{gap:18px;display:flex}.climate-readings>span{gap:3px;display:grid}.climate-readings b{font-variant-numeric:tabular-nums;font-size:1.35rem}.climate-card.starting,.climate-card.unavailable{color:#dce6f2c7}.climate-card.starting .climate-icon,.climate-card.unavailable .climate-icon{color:#9aa8b8;background:#0812203d;border-color:#ffffff12}.climate-details{justify-items:center;gap:10px;padding:4px 0 2px;display:grid}.temperature-arc{--feedback-pending:#43d4e2;--feedback-error:#ff625d;isolation:isolate;aspect-ratio:1;width:min(430px,88vw);position:relative}.temperature-arc svg{touch-action:none;width:100%;height:100%;overflow:visible}.temperature-arc svg.interactive{cursor:grab}.temperature-arc svg.interactive:active{cursor:grabbing}.arc-track,.arc-colour{fill:none;stroke-width:28px;stroke-linecap:round;pointer-events:stroke}.arc-track{stroke:#090f1859}.arc-colour{filter:drop-shadow(0 8px 18px #0052a033)}.arc-knob-shadow{fill:#37568e9e;pointer-events:none}.arc-knob{fill:#fff;stroke:#ffffff8c;stroke-width:2px;filter:drop-shadow(0 4px 8px #00143c59);pointer-events:none}.arc-value{text-align:center;pointer-events:none;place-content:center;justify-items:center;gap:5px;display:grid;position:absolute;inset:27% 20% 24%}.arc-value span{color:var(--text-muted);letter-spacing:.04em;text-transform:uppercase;font-size:.88rem;font-weight:800}.arc-value strong{font-variant-numeric:tabular-nums;letter-spacing:-.055em;font-size:clamp(3.1rem,14vw,5.4rem);line-height:1}.arc-value .arc-current{color:var(--text-muted);align-items:center;gap:3px;font-size:.86rem;font-weight:700;display:flex}.arc-current ha-icon{--mdc-icon-size:17px}.arc-accessible-range{clip-path:inset(50%);width:1px;height:1px;position:absolute;overflow:hidden}.arc-step{width:54px;min-height:54px;color:var(--text-primary);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);background:#050d1857;border:1px solid #ffffff21;border-radius:50%;place-items:center;font-size:1.75rem;display:grid;position:absolute;bottom:10%}.arc-minus{left:19%}.arc-plus{right:19%}.temperature-arc:before,.temperature-arc:after{content:\"\";z-index:-1;border:2px solid var(--feedback-pending);opacity:0;pointer-events:none;border-radius:50%;position:absolute;inset:19%}.temperature-arc.feedback-pending:before{animation:2.25s cubic-bezier(.2,.64,.35,1) infinite climate-echo}.temperature-arc.feedback-pending:after{animation:2.25s cubic-bezier(.2,.64,.35,1) .88s infinite climate-echo}.temperature-arc.feedback-error:before{border-color:var(--feedback-error);animation:.9s ease-out climate-error-pulse}.climate-mode{width:max-content;max-width:100%;color:var(--text-primary);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);background:#070e184d;border:1px solid #ffffff1a;border-radius:999px;grid-template-columns:auto auto;justify-content:center;align-items:center;gap:18px;padding:7px 10px 7px 22px;display:grid}.climate-mode>span:first-child{font-weight:800}.climate-mode-select{display:grid;position:relative}.climate-mode select{appearance:none;background:var(--surface-strong);min-width:118px;min-height:48px;color:var(--text-primary);font:inherit;text-transform:capitalize;border:0;border-radius:999px;padding:8px 38px 8px 14px;font-weight:750}.mode-chevron{pointer-events:none;border-bottom:2px solid;border-right:2px solid;width:8px;height:8px;position:absolute;top:50%;right:16px;transform:translateY(-68%)rotate(45deg)}.climate-mode-readout{color:var(--text-muted);margin:0}.climate-mode-readout strong{color:var(--text-primary)}.climate-error{clip-path:inset(50%);width:1px;height:1px;position:absolute;overflow:hidden}@keyframes climate-echo{0%{opacity:0;transform:scale(1)}18%{opacity:.42}76%{opacity:.1}to{opacity:0;transform:scale(1.3)}}@keyframes climate-error-pulse{0%{opacity:0;transform:scale(1)}26%{opacity:.72}to{opacity:0;transform:scale(1.25)}}@media (width<=599px){.climate-card button{grid-template-columns:50px minmax(0,1fr);min-height:104px}.climate-icon{width:50px;height:50px}.climate-readings{grid-column:2;gap:14px}.climate-readings b{font-size:1.1rem}.arc-track,.arc-colour{stroke-width:24px}.arc-step{bottom:8%}}@media (prefers-reduced-motion:reduce){.climate-icon.feedback-connecting:before,.temperature-arc.feedback-pending:before{opacity:.55;animation:none;transform:scale(1.16)}.climate-icon.feedback-connecting:after,.temperature-arc.feedback-pending:after{display:none}}.climate-modes{width:min(480px,100%);color:var(--text-primary);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);background:#070e184d;border:1px solid #ffffff1a;border-radius:24px;margin:0;padding:8px}.climate-modes legend{color:var(--text-muted);letter-spacing:.06em;text-transform:uppercase;padding:0 8px;font-size:.78rem;font-weight:800}.climate-modes>div{justify-content:center;gap:6px;display:flex;overflow-x:auto}.climate-modes button{min-width:64px;min-height:64px;color:var(--text-muted);background:0 0;border:0;border-radius:18px;flex:1 0 64px;place-items:center;gap:3px;padding:7px 6px;display:grid}.climate-modes button[aria-pressed=true]{background:var(--surface-strong);color:var(--text-primary);box-shadow:inset 0 1px #ffffff29,0 7px 18px #0000002e}.climate-modes button ha-icon{--mdc-icon-size:24px}.climate-modes button span{white-space:nowrap;font-size:.7rem;font-weight:750}.climate-power{-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);background:#070e184d;border:1px solid #ffffff1a;border-radius:22px;justify-content:space-between;align-items:center;width:min(480px,100%);padding:10px 12px 10px 16px;display:flex}.climate-power>span{align-items:center;gap:10px;display:flex}.climate-power>span ha-icon{--mdc-icon-size:23px;color:#ff9d66}.climate-power button{width:54px;min-height:32px;transition:background var(--transition);background:#ffffff29;border:0;border-radius:999px;padding:3px;position:relative}.climate-power button>span{width:26px;height:26px;transition:transform var(--transition);background:#fff;border-radius:50%;display:block;box-shadow:0 2px 8px #00000052}.climate-power button[aria-checked=true]{background:#ff9d66}.climate-power button[aria-checked=true]>span{transform:translate(22px)}.climate-fan{-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);background:#070e184d;border:1px solid #ffffff1a;border-radius:22px;grid-template-columns:48px minmax(0,1fr);align-items:center;gap:14px;width:min(480px,100%);padding:12px 16px 14px 12px;display:grid}.climate-fan-glyph{--feedback-pending:#43d4e2;--feedback-error:#ff625d;isolation:isolate;color:#ff9d66;background:#050d1857;border-radius:50%;place-items:center;width:48px;height:48px;display:grid;position:relative}.climate-fan-glyph:before,.climate-fan-glyph:after{content:\"\";z-index:-1;border:1.5px solid var(--feedback-pending);opacity:0;pointer-events:none;border-radius:50%;position:absolute;inset:0}.climate-fan-glyph.feedback-pending:before{animation:2.25s cubic-bezier(.2,.64,.35,1) infinite climate-echo}.climate-fan-glyph.feedback-pending:after{animation:2.25s cubic-bezier(.2,.64,.35,1) .88s infinite climate-echo}.climate-fan-glyph.feedback-error{color:var(--feedback-error)}.climate-fan-glyph.feedback-error:before{border-color:var(--feedback-error);animation:.9s ease-out climate-error-pulse}.climate-fan-control{gap:7px;min-width:0;display:grid}.climate-fan-control output{color:var(--text-secondary);justify-self:end;font-size:.78rem;font-weight:750}.climate-fan-slider{align-items:center;height:24px;display:flex;position:relative}.climate-fan-slider:before,.climate-fan-fill{content:\"\";background:#ffffff29;border-radius:999px;height:4px;position:absolute;left:0;right:0}.climate-fan-fill{background:#ff9d66;right:auto}.climate-fan-stops{position:absolute;inset:0 8px}.climate-fan-stops i{background:#cdd8e6d1;border-radius:50%;width:8px;height:8px;position:absolute;top:50%;transform:translate(-50%,-50%);box-shadow:0 0 0 2px #0c172780}.climate-fan-stops i.active{background:#ff9d66}.climate-fan-slider input{appearance:none;cursor:pointer;background:0 0;width:100%;height:100%;margin:0;position:absolute;inset:0}.climate-fan-slider input::-webkit-slider-runnable-track{background:0 0;height:4px}.climate-fan-slider input::-webkit-slider-thumb{appearance:none;background:#fff;border:2px solid #ffffffb8;border-radius:50%;width:18px;height:18px;margin-top:-7px;box-shadow:0 3px 8px #00000059}.climate-fan-slider input::-moz-range-track{background:0 0;height:4px}.climate-fan-slider input::-moz-range-thumb{background:#fff;border:2px solid #ffffffb8;border-radius:50%;width:14px;height:14px;box-shadow:0 3px 8px #00000059}.temperature-arc stop:last-child{stop-color:#ff873d}.climate-modes legend{clip-path:inset(50%);white-space:nowrap;width:1px;height:1px;padding:0;position:absolute;overflow:hidden}@media (prefers-reduced-motion:reduce){.climate-fan-glyph.feedback-pending:before{opacity:.55;animation:none;transform:scale(1.16)}.climate-fan-glyph.feedback-pending:after{display:none}}.climate-fan-auto{justify-content:space-between;align-items:center;gap:12px;display:flex}.climate-fan-auto strong{font-size:.85rem}.climate-fan-auto button{background:#ffffff29;border:0;border-radius:999px;width:46px;min-height:28px;padding:3px;position:relative}.climate-fan-auto button span{width:22px;height:22px;transition:transform var(--transition);background:#fff;border-radius:50%;display:block;box-shadow:0 2px 7px #00000052}.climate-fan-auto button[aria-checked=true]{background:#ff9d66}.climate-fan-auto button[aria-checked=true] span{transform:translate(18px)}.climate-fan-slider:before,.climate-fan-fill{left:9px;right:auto}.climate-fan-slider:before{right:9px}.climate-fan-fill{width:calc((100% - 18px) * var(--fan-progress))}.climate-fan-stops{inset:0 9px}.climate-fan-slider input:disabled{cursor:default;opacity:.42}.climate-fan{grid-template-columns:1fr;gap:12px;padding:13px 16px 15px}.climate-fan-header{grid-template-columns:44px minmax(0,1fr) auto;align-items:center;gap:12px;display:grid}.climate-fan-glyph{width:44px;height:44px}.climate-fan-copy{gap:2px;min-width:0;display:grid}.climate-fan-copy strong{font-size:.9rem}.climate-fan-copy output{color:var(--text-secondary);font-size:.76rem;font-weight:700}.climate-fan-auto{gap:9px}.climate-fan-auto>span{color:var(--text-secondary);font-size:.78rem;font-weight:750}.climate-fan.automatic .climate-fan-slider:before,.climate-fan.automatic .climate-fan-stops{opacity:.38}.climate-fan.automatic .climate-fan-fill{opacity:.18}.climate-fan-slider:before,.climate-fan-fill,.climate-fan-stops{transition:opacity var(--transition)}.climate-icon ha-icon{--mdc-icon-size:28px;width:28px;height:28px;line-height:1;display:block}";
})), Be = /* @__PURE__ */ r({ ClimateApp: () => Ve });
function Ve({ adapter: e, onBack: t, onManage: n }) {
	let { entities: r, groups: i, loading: a, error: o, recovering: s } = Se(e, "climate", ["climate"]), [c, l] = (0, nt.useState)(), u = r.filter(({ registry: t }) => Ge(e.getEntity(t.entity_id))).length, d = r.find(({ registry: e }) => e.entity_id === c);
	return /* @__PURE__ */ (0, I.jsxs)(ee, {
		title: "Climate",
		subtitle: `${u} of ${r.length} active`,
		onBack: t,
		actions: /* @__PURE__ */ (0, I.jsx)("button", {
			type: "button",
			onClick: n,
			children: "Manage devices"
		}),
		children: [
			/* @__PURE__ */ (0, I.jsx)("style", { children: Re }),
			o ? /* @__PURE__ */ (0, I.jsx)(w, { children: o }) : a ? /* @__PURE__ */ (0, I.jsx)("p", {
				className: "app-loading",
				role: "status",
				children: "Loading climate…"
			}) : r.length === 0 ? /* @__PURE__ */ (0, I.jsx)(C, {
				title: "No climate devices included",
				children: "Add climate entities from Devices or change the Climate inclusion policy."
			}) : /* @__PURE__ */ (0, I.jsx)("div", {
				className: "climate-rooms",
				children: [...i.entries()].map(([t, n]) => /* @__PURE__ */ (0, I.jsxs)("section", {
					className: "climate-room",
					"aria-labelledby": `climate-${Ze(t)}`,
					children: [/* @__PURE__ */ (0, I.jsxs)("header", { children: [/* @__PURE__ */ (0, I.jsx)("h2", {
						id: `climate-${Ze(t)}`,
						children: t
					}), /* @__PURE__ */ (0, I.jsxs)("span", { children: [n.filter(({ registry: t }) => Ge(e.getEntity(t.entity_id))).length, " active"] })] }), /* @__PURE__ */ (0, I.jsx)("div", {
						className: "climate-grid",
						children: n.map(({ registry: t, displayName: n }) => /* @__PURE__ */ (0, I.jsx)(He, {
							adapter: e,
							entity: e.getEntity(t.entity_id),
							registryIcon: t.icon ?? void 0,
							name: n,
							recovering: s,
							onOpen: () => l(t.entity_id)
						}, t.entity_id))
					})]
				}, t))
			}),
			d && /* @__PURE__ */ (0, I.jsx)(Ue, {
				adapter: e,
				entityId: d.registry.entity_id,
				name: d.displayName,
				deviceIdentity: d.deviceIdentity,
				onClose: () => l(void 0)
			})
		]
	});
}
function He({ adapter: e, entity: t, registryIcon: n, name: r, recovering: i, onOpen: a }) {
	let o = !t || ["unavailable", "unknown"].includes(t.state), s = i && o, c = o && !s, l = Ke(t), u = qe(t?.attributes.current_temperature), d = qe(t?.attributes.temperature), f = Ge(t), { phase: p, error: m, run: h } = P(e, t?.entity_id ?? ""), g = (0, nt.useRef)(void 0), _ = (0, nt.useRef)(!1), v = () => {
		_.current = !1, g.current = window.setTimeout(() => {
			_.current = !0, a();
		}, 550);
	}, y = () => {
		g.current && window.clearTimeout(g.current);
	}, b = () => {
		if (_.current) {
			_.current = !1;
			return;
		}
		if (!t || s || c || p === "pending") return;
		let e = f ? "off" : "on";
		h({
			request: {
				domain: "climate",
				service: `turn_${e}`,
				target: { entity_id: t.entity_id }
			},
			confirmed: (t) => e === "on" ? Ge(t) : t?.state === "off",
			timeoutMessage: `Home Assistant did not confirm ${e}`
		});
	}, x = s ? "Starting up…" : c ? "No response" : Xe(t?.state ?? "off");
	return /* @__PURE__ */ (0, I.jsxs)("article", {
		className: `climate-card ${f ? "active" : "off"} ${s ? "starting" : c ? "unavailable" : ""}`,
		children: [/* @__PURE__ */ (0, I.jsxs)("button", {
			type: "button",
			disabled: p === "pending",
			"aria-busy": s || p === "pending",
			"aria-disabled": s || c || p === "pending",
			"aria-pressed": f,
			"aria-keyshortcuts": "Shift+Enter",
			onPointerDown: v,
			onPointerUp: y,
			onPointerCancel: y,
			onPointerLeave: y,
			onKeyDown: (e) => {
				e.key === "Enter" && e.shiftKey && (e.preventDefault(), _.current = !0, a());
			},
			onClick: b,
			"aria-label": `${f ? "Turn off" : "Turn on"} ${r}. ${x}. Current ${Je(u, l)}. Target ${Je(d, l)}. Long press for controls.`,
			children: [
				/* @__PURE__ */ (0, I.jsx)("span", {
					className: `climate-icon ${s ? "feedback-connecting" : p === "idle" ? "" : `feedback-${p}`}`,
					"aria-hidden": "true",
					children: (0, nt.createElement)("ha-icon", { icon: tt(t, n, c || s) })
				}),
				/* @__PURE__ */ (0, I.jsxs)("span", {
					className: "climate-name",
					children: [/* @__PURE__ */ (0, I.jsx)("strong", { children: r }), /* @__PURE__ */ (0, I.jsx)("small", { children: x })]
				}),
				/* @__PURE__ */ (0, I.jsxs)("span", {
					className: "climate-readings",
					children: [/* @__PURE__ */ (0, I.jsxs)("span", { children: [/* @__PURE__ */ (0, I.jsx)("small", { children: "Current" }), /* @__PURE__ */ (0, I.jsx)("b", { children: Je(u, l) })] }), /* @__PURE__ */ (0, I.jsxs)("span", { children: [/* @__PURE__ */ (0, I.jsx)("small", { children: "Target" }), /* @__PURE__ */ (0, I.jsx)("b", { children: Je(d, l) })] })]
				})
			]
		}), m && /* @__PURE__ */ (0, I.jsx)("span", {
			className: "climate-error",
			role: "alert",
			children: m
		})]
	});
}
function Ue({ adapter: e, entityId: t, name: n, deviceIdentity: r, onClose: i }) {
	let a = e.getEntity(t), o = Ke(a), s = qe(a?.attributes.min_temp) ?? 7, c = qe(a?.attributes.max_temp) ?? 35, l = qe(a?.attributes.target_temp_step) ?? (o === "°F" ? 1 : .5), u = qe(a?.attributes.temperature), [d, f] = (0, nt.useState)(() => Ye(u ?? s, s, c, l)), p = a?.state ?? "off", m = (0, nt.useRef)(!1), h = (0, nt.useRef)(!1), g = (0, nt.useRef)(d), { phase: _, error: v, run: y } = P(e, t), b = (e) => {
		let n = Ye(e, s, c, l);
		f(n), y({
			request: {
				domain: "climate",
				service: "set_temperature",
				target: { entity_id: t },
				data: { temperature: n }
			},
			confirmed: (e) => {
				let t = qe(e?.attributes.temperature);
				return t !== void 0 && Math.abs(t - n) <= l / 2;
			},
			timeoutMessage: "Home Assistant did not confirm the target temperature"
		});
	}, x = (e) => {
		let t = e.currentTarget.getBoundingClientRect();
		return De((e.clientX - t.left) / t.width * 300, (e.clientY - t.top) / t.height * 300, s, c, l);
	}, S = (e) => {
		y({
			request: {
				domain: "climate",
				service: "set_hvac_mode",
				target: { entity_id: t },
				data: { hvac_mode: e }
			},
			confirmed: (t) => t?.state === e,
			timeoutMessage: "Home Assistant did not confirm the climate mode"
		});
	}, ee = Ge(a), C = () => {
		let e = ee ? "off" : "on";
		y({
			request: {
				domain: "climate",
				service: `turn_${e}`,
				target: { entity_id: t }
			},
			confirmed: (t) => e === "on" ? Ge(t) : t?.state === "off",
			timeoutMessage: `Home Assistant did not confirm ${e}`
		});
	}, w = oe(a).includes("target_temperature"), T = Qe(a?.attributes.hvac_modes).filter((e) => e !== "off"), E = Qe(a?.attributes.fan_modes), te = typeof a?.attributes.fan_mode == "string" ? a.attributes.fan_mode : E[0], D = F(Ee(c === s ? 0 : (d - s) / (c - s)));
	return /* @__PURE__ */ (0, I.jsxs)(ne, {
		title: n,
		subtitle: r,
		onClose: i,
		children: [/* @__PURE__ */ (0, I.jsx)("style", { children: Re }), /* @__PURE__ */ (0, I.jsxs)("div", {
			className: "climate-details",
			children: [
				/* @__PURE__ */ (0, I.jsxs)("div", {
					className: `temperature-arc feedback-${_}`,
					children: [
						/* @__PURE__ */ (0, I.jsxs)("svg", {
							viewBox: "0 0 300 300",
							"aria-hidden": "true",
							className: w ? "interactive" : "",
							onPointerDown: (e) => {
								if (!w || _ === "pending") return;
								let t = x(e);
								m.current = !0, h.current = t.inGap, g.current = t.value, e.currentTarget.setPointerCapture(e.pointerId), f(t.value);
							},
							onPointerMove: (e) => {
								if (!m.current || h.current) return;
								let t = x(e);
								t.inGap ? h.current = !0 : (g.current = t.value, f(t.value));
							},
							onPointerUp: (e) => {
								if (m.current) {
									if (!h.current) {
										let t = x(e);
										t.inGap || (g.current = t.value);
									}
									m.current = !1, h.current = !1, f(g.current), b(g.current);
								}
							},
							onPointerCancel: () => {
								m.current = !1, h.current = !1, f(Ye(u ?? s, s, c, l));
							},
							children: [
								/* @__PURE__ */ (0, I.jsx)("defs", { children: /* @__PURE__ */ (0, I.jsxs)("linearGradient", {
									id: `climate-gradient-${Ze(t)}`,
									x1: "0",
									y1: "0",
									x2: "1",
									y2: "0",
									children: [
										/* @__PURE__ */ (0, I.jsx)("stop", {
											offset: "0",
											stopColor: "#0699ff"
										}),
										/* @__PURE__ */ (0, I.jsx)("stop", {
											offset: ".48",
											stopColor: "#72e4ee"
										}),
										/* @__PURE__ */ (0, I.jsx)("stop", {
											offset: ".72",
											stopColor: "#fff3b0"
										}),
										/* @__PURE__ */ (0, I.jsx)("stop", {
											offset: "1",
											stopColor: "#d7c8ff"
										})
									]
								}) }),
								/* @__PURE__ */ (0, I.jsx)("path", {
									className: "arc-track",
									d: Ie
								}),
								/* @__PURE__ */ (0, I.jsx)("path", {
									className: "arc-colour",
									d: Ie,
									stroke: `url(#climate-gradient-${Ze(t)})`
								}),
								/* @__PURE__ */ (0, I.jsx)("circle", {
									className: "arc-knob-shadow",
									cx: D.x,
									cy: D.y,
									r: "19"
								}),
								/* @__PURE__ */ (0, I.jsx)("circle", {
									className: "arc-knob",
									cx: D.x,
									cy: D.y,
									r: "16"
								})
							]
						}),
						/* @__PURE__ */ (0, I.jsxs)("div", {
							className: "arc-value",
							children: [
								/* @__PURE__ */ (0, I.jsx)("span", { children: p === "off" ? "SET TO" : `${Xe(p)} TO` }),
								/* @__PURE__ */ (0, I.jsx)("strong", { children: Je(d, o) }),
								/* @__PURE__ */ (0, I.jsxs)("small", {
									className: "arc-current",
									children: [
										(0, nt.createElement)("ha-icon", { icon: "mdi:thermometer" }),
										" Current ",
										Je(qe(a?.attributes.current_temperature), o)
									]
								})
							]
						}),
						w && /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [
							/* @__PURE__ */ (0, I.jsx)("input", {
								className: "arc-accessible-range",
								"aria-label": `${n} target temperature`,
								type: "range",
								min: s,
								max: c,
								step: l,
								value: d,
								disabled: _ === "pending",
								onChange: (e) => f(Number(e.target.value)),
								onPointerUp: (e) => b(Number(e.currentTarget.value)),
								onKeyUp: (e) => {
									[
										"ArrowLeft",
										"ArrowRight",
										"ArrowDown",
										"ArrowUp",
										"Home",
										"End",
										"PageDown",
										"PageUp"
									].includes(e.key) && b(Number(e.currentTarget.value));
								}
							}),
							/* @__PURE__ */ (0, I.jsx)("button", {
								type: "button",
								className: "arc-step arc-minus",
								"aria-label": `Decrease ${n} target temperature`,
								disabled: _ === "pending" || d <= s,
								onClick: () => b(d - l),
								children: "−"
							}),
							/* @__PURE__ */ (0, I.jsx)("button", {
								type: "button",
								className: "arc-step arc-plus",
								"aria-label": `Increase ${n} target temperature`,
								disabled: _ === "pending" || d >= c,
								onClick: () => b(d + l),
								children: "+"
							})
						] })
					]
				}),
				!w && /* @__PURE__ */ (0, I.jsx)("p", { children: "This device does not expose a target temperature." }),
				/* @__PURE__ */ (0, I.jsxs)("section", {
					className: "climate-power",
					children: [/* @__PURE__ */ (0, I.jsxs)("span", { children: [(0, nt.createElement)("ha-icon", { icon: "mdi:power" }), /* @__PURE__ */ (0, I.jsx)("strong", { children: "Power" })] }), /* @__PURE__ */ (0, I.jsx)("button", {
						type: "button",
						role: "switch",
						"aria-checked": ee,
						"aria-label": `Turn ${ee ? "off" : "on"} ${n}`,
						disabled: _ === "pending",
						onClick: C,
						children: /* @__PURE__ */ (0, I.jsx)("span", {})
					})]
				}),
				T.length > 0 ? /* @__PURE__ */ (0, I.jsxs)("fieldset", {
					className: "climate-modes",
					children: [/* @__PURE__ */ (0, I.jsx)("legend", { children: "Mode" }), /* @__PURE__ */ (0, I.jsx)("div", { children: T.map((e) => /* @__PURE__ */ (0, I.jsxs)("button", {
						type: "button",
						"aria-label": `Set ${n} mode to ${Xe(e)}`,
						"aria-pressed": p === e,
						disabled: _ === "pending",
						onClick: () => S(e),
						children: [(0, nt.createElement)("ha-icon", { icon: et(e) }), /* @__PURE__ */ (0, I.jsx)("span", { children: Xe(e) })]
					}, e)) })]
				}) : /* @__PURE__ */ (0, I.jsxs)("p", {
					className: "climate-mode-readout",
					children: ["Mode ", /* @__PURE__ */ (0, I.jsx)("strong", { children: Xe(a?.state ?? "off") })]
				}),
				E.length > 1 && /* @__PURE__ */ (0, I.jsx)(We, {
					adapter: e,
					entityId: t,
					name: n,
					modes: E,
					currentMode: te
				}, te),
				v && /* @__PURE__ */ (0, I.jsx)("span", {
					className: "climate-error",
					role: "alert",
					children: v
				})
			]
		})]
	});
}
function We({ adapter: e, entityId: t, name: n, modes: r, currentMode: i }) {
	let a = r.find((e) => e.toLocaleLowerCase() === "auto"), o = r.filter((e) => e !== a), s = i === a, c = Math.max(0, o.indexOf(i ?? "")), [l, u] = (0, nt.useState)(c), { phase: d, error: f, run: p } = P(e, t), m = (e) => {
		p({
			request: {
				domain: "climate",
				service: "set_fan_mode",
				target: { entity_id: t },
				data: { fan_mode: e }
			},
			confirmed: (t) => t?.attributes.fan_mode === e,
			timeoutMessage: "Home Assistant did not confirm the fan speed"
		});
	}, h = (e) => {
		let t = o[e];
		t && (u(e), m(t));
	}, g = () => {
		let e = s ? o[l] : a;
		e && m(e);
	}, _ = o[l] ?? o[0], v = o.length > 1 ? l / (o.length - 1) : 0;
	return /* @__PURE__ */ (0, I.jsxs)("section", {
		className: `climate-fan ${s ? "automatic" : "manual"}`,
		children: [
			/* @__PURE__ */ (0, I.jsxs)("header", {
				className: "climate-fan-header",
				children: [
					/* @__PURE__ */ (0, I.jsx)("span", {
						className: `climate-fan-glyph feedback-${d}`,
						"aria-hidden": "true",
						children: (0, nt.createElement)("ha-icon", { icon: "mdi:fan" })
					}),
					/* @__PURE__ */ (0, I.jsxs)("div", {
						className: "climate-fan-copy",
						children: [/* @__PURE__ */ (0, I.jsx)("strong", { children: "Fan speed" }), /* @__PURE__ */ (0, I.jsx)("output", {
							htmlFor: `${Ze(t)}-fan-speed`,
							children: s ? "Automatic" : Xe(_)
						})]
					}),
					a && /* @__PURE__ */ (0, I.jsxs)("div", {
						className: "climate-fan-auto",
						children: [/* @__PURE__ */ (0, I.jsx)("span", { children: "Auto" }), /* @__PURE__ */ (0, I.jsx)("button", {
							type: "button",
							role: "switch",
							"aria-checked": s,
							"aria-label": `${n} automatic fan speed`,
							disabled: d === "pending",
							onClick: g,
							children: /* @__PURE__ */ (0, I.jsx)("span", {})
						})]
					})
				]
			}),
			o.length > 1 && /* @__PURE__ */ (0, I.jsxs)("div", {
				className: "climate-fan-slider",
				style: { "--fan-progress": v },
				children: [
					/* @__PURE__ */ (0, I.jsx)("span", { className: "climate-fan-fill" }),
					/* @__PURE__ */ (0, I.jsx)("span", {
						className: "climate-fan-stops",
						"aria-hidden": "true",
						children: o.map((e, t) => /* @__PURE__ */ (0, I.jsx)("i", {
							className: t <= l ? "active" : "",
							style: { left: `${t / (o.length - 1) * 100}%` }
						}, e))
					}),
					/* @__PURE__ */ (0, I.jsx)("input", {
						id: `${Ze(t)}-fan-speed`,
						type: "range",
						min: "0",
						max: o.length - 1,
						step: "1",
						value: l,
						"aria-label": `${n} fan speed`,
						"aria-valuetext": Xe(_),
						disabled: s || d === "pending",
						onChange: (e) => u(Number(e.target.value)),
						onPointerUp: (e) => h(Number(e.currentTarget.value)),
						onKeyUp: (e) => {
							$e(e.key) && h(Number(e.currentTarget.value));
						}
					})
				]
			}),
			f && /* @__PURE__ */ (0, I.jsx)("span", {
				className: "climate-error",
				role: "alert",
				children: f
			})
		]
	});
}
function Ge(e) {
	return !(!e || [
		"off",
		"unavailable",
		"unknown"
	].includes(e.state));
}
function Ke(e) {
	return typeof e?.attributes.temperature_unit == "string" ? e.attributes.temperature_unit : typeof e?.attributes.unit_of_measurement == "string" ? e.attributes.unit_of_measurement : "";
}
function qe(e) {
	return typeof e == "number" && Number.isFinite(e) ? e : void 0;
}
function Je(e, t) {
	return e === void 0 ? "—" : `${e}${t}`;
}
function Ye(e, t, n, r) {
	return Math.min(n, Math.max(t, Number((t + Math.round((e - t) / r) * r).toFixed(2))));
}
function Xe(e) {
	return e.replaceAll("_", " ").replace(/^./, (e) => e.toUpperCase());
}
function Ze(e) {
	return e.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}
function Qe(e) {
	return Array.isArray(e) ? e.filter((e) => typeof e == "string") : [];
}
function $e(e) {
	return [
		"ArrowLeft",
		"ArrowRight",
		"ArrowDown",
		"ArrowUp",
		"Home",
		"End",
		"PageDown",
		"PageUp"
	].includes(e);
}
function et(e) {
	return {
		auto: "mdi:autorenew",
		cool: "mdi:snowflake",
		dry: "mdi:water-percent",
		fan_only: "mdi:fan",
		heat: "mdi:fire",
		heat_cool: "mdi:sun-snowflake-variant"
	}[e] ?? "mdi:thermostat";
}
function tt(e, t, n) {
	let r = typeof e?.attributes.icon == "string" ? e.attributes.icon : void 0;
	return t || r ? t ?? r : Qe(e?.attributes.hvac_modes).some((e) => [
		"cool",
		"dry",
		"fan_only"
	].includes(e)) ? "mdi:air-conditioner" : n ? "mdi:thermostat-off" : "mdi:thermostat";
}
var nt, I, rt = t((() => {
	nt = a(), E(), ae(), A(), Ce(), Te(), Le(), ze(), I = _();
})), it = /* @__PURE__ */ r({ default: () => at }), at = b({
	id: "climate",
	name: "Climate",
	description: "Temperature and comfort",
	icon: "mdi:air-conditioner",
	iconTheme: {
		foreground: "#fff8f0",
		gradientStart: "#ffbc76",
		gradientEnd: "#e45f56",
		shadow: "#6b292755",
		glyphShadow: "#7a261e4d"
	},
	domains: ["climate", "fan"],
	phase: 4,
	kind: "app",
	load: () => Promise.resolve().then(() => (rt(), Be)).then((e) => ({ default: e.ClimateApp }))
}), ot, st = t((() => {
	ot = ".core-app{min-height:100vh;color:var(--text-primary)}.core-app-header{grid-template-columns:auto 1fr auto;align-items:start;gap:18px;margin-bottom:28px;display:grid}.core-app-header h1{letter-spacing:-.05em;margin:0;font-size:clamp(2.4rem,7vw,4.8rem)}.core-app-header p:last-child{color:var(--text-secondary);margin:7px 0 0}.core-app-actions button{border:1px solid var(--edge);background:var(--surface);color:var(--text-primary);border-radius:14px;padding:8px 14px}.app-loading,.app-state{border:1px solid var(--edge);background:var(--surface);border-radius:24px;padding:28px}.room-sections{gap:28px;display:grid}.room-section>header{justify-content:space-between;align-items:end;margin-bottom:12px;display:flex}.room-section h2{margin:0;font-size:1.45rem}.room-section>header span{color:var(--text-muted)}.device-grid{grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;display:grid}.device-card{border:1px solid var(--edge);background:var(--surface);min-width:0;-webkit-backdrop-filter:blur(var(--blur));backdrop-filter:blur(var(--blur));border-radius:22px;padding:10px}.device-card.on{background:color-mix(in srgb,#ffd166 26%,var(--surface))}.device-toggle{width:100%;color:var(--text-primary);text-align:left;background:0 0;border:0;grid-template-columns:auto 1fr;align-items:center;gap:3px 10px;display:grid}.device-toggle>span{background:var(--surface-strong);border-radius:14px;grid-row:1/3;place-items:center;width:44px;height:44px;font-size:1.35rem;display:grid}.device-toggle strong{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.device-toggle small{color:var(--text-muted)}.capability-summary{flex-wrap:wrap;gap:4px;padding:7px 4px 0;display:flex}.capability-summary span{background:var(--surface-strong);color:var(--text-muted);text-transform:capitalize;border-radius:999px;padding:3px 6px;font-size:.62rem}.details-button{background:var(--surface-strong);width:100%;min-height:34px;color:var(--text-primary);border:0;border-radius:10px;margin-top:7px}.device-card>p{color:var(--text-muted);margin:6px 4px 0;font-size:.7rem}.bottom-sheet-backdrop{z-index:30;background:#03101e88;place-items:end center;padding:20px;display:grid;position:fixed;inset:0}.bottom-sheet{border:1px solid var(--edge);background:var(--surface-strong);width:min(680px,100%);max-height:min(760px,100vh - 40px);color:var(--text-primary);-webkit-backdrop-filter:blur(var(--blur));backdrop-filter:blur(var(--blur));border-radius:28px;padding:20px;overflow:auto;box-shadow:0 28px 90px #0009}.bottom-sheet>header{justify-content:space-between;align-items:center;gap:16px;display:flex}.bottom-sheet h2{margin:0}.bottom-sheet>header button{background:var(--surface);width:44px;color:var(--text-primary);border:0;border-radius:50%;font-size:1.5rem}.light-detail-controls{gap:14px;margin-top:20px;display:grid}.light-detail-controls label{background:var(--surface);border-radius:17px;grid-template-columns:minmax(130px,auto) minmax(100px,1fr) auto;align-items:center;gap:10px;padding:14px;font-weight:750;display:grid}.light-detail-controls input[type=range]{min-width:0;accent-color:var(--accent)}.light-detail-controls input[type=color]{background:0 0;border:0;width:100%;min-height:44px}.light-detail-controls select,.light-detail-controls button{border:1px solid var(--edge);background:var(--surface-strong);min-height:42px;color:var(--text-primary);border-radius:12px;padding:7px 10px}.light-detail-controls label>button{grid-column:2/4}@media (width<=599px){.core-app-header{grid-template-columns:1fr auto}.core-app-header>.back-button{grid-column:1/-1;width:max-content}.device-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.device-card{padding:7px}.core-app-actions button{padding-inline:10px}.bottom-sheet-backdrop{padding:8px}.light-detail-controls label{grid-template-columns:1fr auto}.light-detail-controls input[type=range],.light-detail-controls select,.light-detail-controls label>button{grid-column:1/3}}.light-pill{color:#fff;min-width:0;-webkit-backdrop-filter:blur(var(--blur));backdrop-filter:blur(var(--blur));transition:background var(--transition),color var(--transition),transform var(--transition);background:#141a2294;border:0;border-radius:22px;overflow:hidden;box-shadow:inset 0 1px #ffffff1f}.light-pill.on{color:#111820;background:#ffffffed}.light-pill-button{border-radius:inherit;width:100%;min-height:92px;color:inherit;text-align:left;background:0 0;border:0;grid-template-columns:56px minmax(0,1fr) auto;align-items:center;gap:12px;padding:13px 15px;display:grid}.light-state-icon{--feedback-pending:#43d4e2;--feedback-error:#ff625d;isolation:isolate;z-index:1;color:#ffd000;background:#0000002e;border-radius:50%;place-items:center;width:56px;height:56px;font-size:1.75rem;transition:color .16s;display:grid;position:relative;overflow:visible}.light-state-icon:before,.light-state-icon:after{content:\"\";z-index:-1;border:1.5px solid var(--feedback-pending);opacity:0;pointer-events:none;border-radius:50%;position:absolute;inset:0}.light-state-icon.feedback-pending:before{animation:2.25s cubic-bezier(.2,.64,.35,1) infinite light-echo-out}.light-state-icon.feedback-pending:after{animation:2.25s cubic-bezier(.2,.64,.35,1) .88s infinite light-echo-out}.light-state-icon.feedback-error:before{border-color:var(--feedback-error);animation:.9s cubic-bezier(.18,.7,.3,1) light-error-out}.light-pill .light-state-icon.feedback-error{color:var(--feedback-error)}.light-state-icon ha-icon{--mdc-icon-size:30px}.light-pill.on .light-state-icon{color:#fff;background:#ffc400}.light-copy{gap:3px;min-width:0;display:grid}.light-copy strong,.light-copy small{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.light-copy strong{font-size:1rem}.light-copy small{color:color-mix(in srgb,currentColor 60%,transparent);font-size:.9rem}.unavailable-mark{color:#333;background:#fff;border-radius:50%;place-items:center;width:22px;height:22px;font-weight:900;display:grid}.light-feedback-a11y{clip-path:inset(50%);white-space:nowrap;width:1px;height:1px;position:absolute;overflow:hidden}.light-pill-button:active{transform:scale(.985)}@keyframes light-echo-out{0%{opacity:0;transform:scale(1)}18%{opacity:.46}76%{opacity:.1}to{opacity:0;transform:scale(1.4)}}@keyframes light-error-out{0%{opacity:0;transform:scale(1)}26%{opacity:.72}to{opacity:0;transform:scale(1.4)}}@media (prefers-reduced-motion:reduce){.light-state-icon.feedback-pending:before{opacity:.7;animation:none;transform:scale(1.22)}.light-state-icon.feedback-pending:after{display:none}.light-state-icon.feedback-error:before{opacity:.9;animation:none;transform:scale(1.22)}}@media (width<=599px){.light-pill-button{grid-template-columns:46px minmax(0,1fr);min-height:78px;padding:10px}.light-state-icon{width:46px;height:46px}.unavailable-mark{margin-top:32px;position:absolute;left:45px}.light-copy strong{font-size:.86rem}.light-copy small{font-size:.78rem}}";
})), ct, lt = t((() => {
	ct = ".bottom-sheet-backdrop{-webkit-backdrop-filter:blur(13px)saturate(125%);backdrop-filter:blur(13px)saturate(125%);background:#020a1657}.bottom-sheet{background:linear-gradient(145deg,color-mix(in srgb,var(--surface-strong) 76%,white 8%),color-mix(in srgb,var(--surface-strong) 88%,transparent));-webkit-backdrop-filter:blur(32px)saturate(155%);backdrop-filter:blur(32px)saturate(155%);border-color:#ffffff24;box-shadow:inset 0 1px #ffffff3d,inset 1px 0 #ffffff12,0 34px 100px #00071494}.bottom-sheet>header button{-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);border:1px solid #ffffff21;box-shadow:inset 0 1px #ffffff2e,0 8px 20px #00000024}.light-detail-controls{gap:14px;margin-top:20px;display:grid}.light-control-row{grid-template-columns:52px minmax(0,1fr) auto;align-items:center;gap:8px 14px;padding:14px 6px;display:grid;position:relative;overflow:visible}.light-detail-controls .light-control-row label,.control-label{background:0 0;border-radius:0;grid-template-columns:none;padding:0;font-weight:800;display:block}.light-control-row output{color:var(--text-secondary);font-variant-numeric:tabular-nums}.light-control-row input[type=range]{width:100%;min-width:0;accent-color:var(--accent);grid-column:2/4}.select-wrap{grid-column:2/4;display:block;position:relative}.select-wrap:after{content:\"\";pointer-events:none;border-bottom:2px solid;border-right:2px solid;width:8px;height:8px;position:absolute;top:50%;right:24px;transform:translateY(-70%)rotate(45deg)}.light-control-row select{appearance:none;border:1px solid var(--edge);background:var(--surface-strong);width:100%;min-height:44px;color:var(--text-primary);border-radius:14px;padding:8px 52px 8px 12px}.detail-glyph{--feedback-pending:#43d4e2;--feedback-error:#ff625d;isolation:isolate;z-index:1;width:46px;height:46px;color:var(--accent);background:#0000002e;border-radius:50%;grid-row:1/3;place-items:center;transition:color .16s;display:grid;position:relative;overflow:visible}.detail-glyph:before,.detail-glyph:after{content:\"\";z-index:-1;border:1.5px solid var(--feedback-pending);opacity:0;pointer-events:none;border-radius:50%;position:absolute;inset:0}.detail-glyph.feedback-pending:before{animation:2.25s cubic-bezier(.2,.64,.35,1) infinite detail-echo-out}.detail-glyph.feedback-pending:after{animation:2.25s cubic-bezier(.2,.64,.35,1) .88s infinite detail-echo-out}.detail-glyph.feedback-error:before{border-color:var(--feedback-error);animation:.9s cubic-bezier(.18,.7,.3,1) detail-error-out}.detail-glyph.feedback-error{color:var(--feedback-error)}.detail-glyph ha-icon{--mdc-icon-size:25px}.power-control .detail-glyph{grid-row:1}.light-detail-controls .light-control-row .power-toggle{width:54px;height:32px;min-height:32px;transition:background var(--transition);background:#ffffff29;border:0;border-radius:999px;padding:3px;position:relative}.light-detail-controls .light-control-row .power-toggle span{width:26px;height:26px;transition:transform var(--transition);background:#fff;border-radius:50%;display:block;box-shadow:0 2px 8px #00000052}.light-detail-controls .light-control-row .power-toggle[aria-checked=true]{background:var(--accent)}.light-detail-controls .light-control-row .power-toggle[aria-checked=true] span{transform:translate(22px)}.colour-control .detail-glyph{grid-row:1/2}.colour-choices{flex-wrap:wrap;grid-column:1/4;justify-content:center;align-items:center;gap:14px;padding-top:8px;display:flex}.colour-swatch,.custom-colour{border-radius:50%;width:48px;height:48px;box-shadow:inset 0 0 0 2px #ffffff38,0 4px 14px #0003}.light-detail-controls .colour-swatch{background-color:var(--swatch);cursor:pointer;border:2px solid #0000;min-height:0;padding:0}.colour-swatch[aria-pressed=true]{outline:3px solid var(--focus);outline-offset:3px}.custom-colour{cursor:pointer;background:conic-gradient(#ff3b30,#fc0,#34c759,#00c7be,#0a84ff,#5e5ce6,#bf5af2,#ff2d55,#ff3b30);place-items:center;padding:4px;display:grid;position:relative}.light-detail-controls .light-control-row .custom-colour{background:conic-gradient(#ff3b30,#fc0,#34c759,#00c7be,#0a84ff,#5e5ce6,#bf5af2,#ff2d55,#ff3b30);border-radius:50%;grid-template-columns:1fr;place-items:center;padding:4px;display:grid}.light-detail-controls .custom-colour input[type=color]{opacity:0;width:1px;height:1px;min-height:0;padding:0;position:absolute}.custom-colour span{border:3px solid var(--surface-strong);border-radius:50%;width:38px;height:38px;display:block}@keyframes detail-echo-out{0%{opacity:0;transform:scale(1)}18%{opacity:.46}76%{opacity:.1}to{opacity:0;transform:scale(1.4)}}@keyframes detail-error-out{0%{opacity:0;transform:scale(1)}26%{opacity:.72}to{opacity:0;transform:scale(1.4)}}@media (prefers-reduced-motion:reduce){.detail-glyph.feedback-pending:before{opacity:.7;animation:none;transform:scale(1.22)}.detail-glyph.feedback-pending:after{display:none}.detail-glyph.feedback-error:before{opacity:.9;animation:none;transform:scale(1.22)}}@media (width<=599px){.light-control-row{grid-template-columns:46px minmax(0,1fr) auto;padding:12px 2px}.detail-glyph{width:42px;height:42px}.colour-choices{gap:10px}.colour-swatch,.custom-colour{width:44px;height:44px}.custom-colour span{width:34px;height:34px}}";
})), ut, dt = t((() => {
	ut = ".light-pill.off{-webkit-backdrop-filter:blur(16px)saturate(125%);backdrop-filter:blur(16px)saturate(125%);background:linear-gradient(145deg,#ffffff1a,#07112052);border:1px solid #ffffff17;box-shadow:inset 0 1px #ffffff21,0 10px 28px #0008181a}.light-pill .light-state-icon{border:1px solid #ffffff17;box-shadow:inset 0 1px #ffffff12}.light-pill.on .light-state-icon{border-color:#ffffff47}.light-pill.unavailable{color:#d6dee8c2}.light-pill.initialising{color:#dce6f2d1}.light-pill.initialising .light-state-icon{color:#a9bdd2;background:#0812203d;border-color:#ffffff12}.light-state-icon.feedback-connecting:before{border-color:#76a9d7;animation:2.8s cubic-bezier(.2,.64,.35,1) infinite light-echo-out}.light-state-icon.feedback-connecting:after{border-color:#76a9d7;animation:2.8s cubic-bezier(.2,.64,.35,1) 1.15s infinite light-echo-out}.light-pill.unavailable .light-state-icon{color:#9aa8b8;background:#0812203d;border-color:#ffffff12}[data-homeos-theme=light] .light-pill .light-state-icon{border-color:#0a182b14;box-shadow:inset 0 1px #fff3}[data-homeos-glass=opaque] .light-pill.off{-webkit-backdrop-filter:none;backdrop-filter:none;background:#172438}@media (prefers-color-scheme:light){[data-homeos-theme=system] .light-pill .light-state-icon{border-color:#0a182b14}}@media (prefers-reduced-motion:reduce){.light-state-icon.feedback-connecting:before{opacity:.55;animation:none;transform:scale(1.16)}.light-state-icon.feedback-connecting:after{display:none}}";
})), ft = /* @__PURE__ */ r({ LightsApp: () => pt });
function pt({ adapter: e, onBack: t, onManage: n }) {
	let [, r] = (0, L.useState)(0), [i, a] = (0, L.useState)(), [o, s] = (0, L.useState)(), [c, l] = (0, L.useState)(""), [u, d] = (0, L.useState)({}), f = (0, L.useRef)(/* @__PURE__ */ new Map()), [p, m] = (0, L.useState)();
	(0, L.useEffect)(() => e.subscribe(() => {
		r((e) => e + 1), d((t) => {
			let n = !1, r = { ...t };
			for (let [i, a] of Object.entries(t)) if (a.phase === "pending" && e.getEntity(i)?.state === a.targetState) {
				let e = f.current.get(i);
				e && window.clearTimeout(e), f.current.delete(i), delete r[i], n = !0;
			}
			return n ? r : t;
		});
	}), [e]), (0, L.useEffect)(() => () => {
		for (let e of f.current.values()) window.clearTimeout(e);
	}, []), (0, L.useEffect)(() => {
		Promise.all([e.getRegistries(), e.getConfiguration()]).then(([e, t]) => {
			a(e), s(t);
		}).catch((e) => l(e instanceof Error ? e.message : String(e)));
	}, [e]);
	let h = o?.configuration.profiles[o.configuration.activeProfileId], g = (0, L.useMemo)(() => i && h ? be("lights", ["light"], i, h, e) : [], [
		e,
		h,
		i
	]), _ = (0, L.useMemo)(() => _t(g), [g]), v = g.filter(({ registry: t }) => {
		let n = e.getEntity(t.entity_id)?.state;
		return !n || n === "unavailable" || n === "unknown";
	}).length, y = g.length > 0 && v / g.length >= .6, b = g.filter(({ registry: t }) => e.getEntity(t.entity_id)?.state === "on").length, x = (e) => {
		let t = f.current.get(e);
		t && window.clearTimeout(t), f.current.delete(e), d((t) => {
			let n = { ...t };
			return delete n[e], n;
		});
	}, S = (e, t, n) => {
		let r = f.current.get(e);
		r && window.clearTimeout(r), d((r) => ({
			...r,
			[e]: {
				phase: "error",
				targetState: t,
				error: n
			}
		})), f.current.set(e, window.setTimeout(() => {
			f.current.delete(e), d((t) => {
				let n = { ...t };
				return delete n[e], n;
			});
		}, 950));
	}, T = async (t, n) => {
		try {
			if ((await e.refreshEntity(t))?.state === n) {
				x(t);
				return;
			}
			S(t, n, "Home Assistant did not confirm the new state");
		} catch {
			S(t, n, "Could not verify the new state with Home Assistant");
		}
	}, E = async (t, n) => {
		let r = n ? "on" : "off", i = f.current.get(t);
		i && window.clearTimeout(i), d((e) => ({
			...e,
			[t]: {
				phase: "pending",
				targetState: r
			}
		})), f.current.set(t, window.setTimeout(() => void T(t, r), 1e4));
		let a = await e.callService({
			domain: "light",
			service: n ? "turn_on" : "turn_off",
			target: { entity_id: t }
		});
		a.success || S(t, r, a.error ?? "Action failed");
	}, te = g.find(({ registry: e }) => e.entity_id === p);
	return /* @__PURE__ */ (0, R.jsxs)(ee, {
		title: "Lights",
		subtitle: `${b} of ${g.length} on`,
		onBack: t,
		actions: /* @__PURE__ */ (0, R.jsx)("button", {
			type: "button",
			onClick: n,
			children: "Manage devices"
		}),
		children: [
			/* @__PURE__ */ (0, R.jsx)("style", { children: wt }),
			c ? /* @__PURE__ */ (0, R.jsx)(w, { children: c }) : !i || !o ? /* @__PURE__ */ (0, R.jsx)("p", {
				className: "app-loading",
				role: "status",
				children: "Loading lights…"
			}) : g.length === 0 ? /* @__PURE__ */ (0, R.jsx)(C, {
				title: "No lights included",
				children: "Add compatible lights from Devices or change the Lights inclusion policy."
			}) : /* @__PURE__ */ (0, R.jsx)("div", {
				className: "room-sections",
				children: [..._.entries()].map(([t, n]) => /* @__PURE__ */ (0, R.jsxs)("section", {
					className: "room-section",
					"aria-labelledby": `room-${gt(t)}`,
					children: [/* @__PURE__ */ (0, R.jsxs)("header", { children: [/* @__PURE__ */ (0, R.jsx)("h2", {
						id: `room-${gt(t)}`,
						children: t
					}), /* @__PURE__ */ (0, R.jsxs)("span", { children: [n.filter(({ registry: t }) => e.getEntity(t.entity_id)?.state === "on").length, " on"] })] }), /* @__PURE__ */ (0, R.jsx)("div", {
						className: "device-grid",
						children: n.map(({ registry: t, displayName: n }) => /* @__PURE__ */ (0, R.jsx)(mt, {
							adapter: e,
							entityId: t.entity_id,
							registryIcon: t.icon ?? void 0,
							name: n,
							recovering: y,
							feedback: u[t.entity_id],
							onToggle: (e) => void E(t.entity_id, e),
							onDetails: () => m(t.entity_id)
						}, t.entity_id))
					})]
				}, t))
			}),
			te && /* @__PURE__ */ (0, R.jsx)(ht, {
				adapter: e,
				entityId: te.registry.entity_id,
				name: te.displayName,
				deviceIdentity: te.deviceIdentity,
				onClose: () => m(void 0)
			})
		]
	});
}
function mt({ adapter: e, entityId: t, registryIcon: n, name: r, recovering: i, feedback: a, onToggle: o, onDetails: s }) {
	let c = e.getEntity(t), l = !c || ["unavailable", "unknown"].includes(c.state), u = i && l, d = l && !u, f = c?.state === "on", p = typeof c?.attributes.brightness == "number" ? Math.round(c.attributes.brightness / 2.55) : void 0, m = typeof c?.attributes.icon == "string" ? c.attributes.icon : n ?? "mdi:lightbulb", h = u || d ? "mdi:lightbulb-outline" : m, g = (0, L.useRef)(void 0), _ = (0, L.useRef)(!1), v = () => {
		_.current = !1, g.current = window.setTimeout(() => {
			_.current = !0, s();
		}, 550);
	}, y = () => {
		g.current && window.clearTimeout(g.current);
	}, b = a?.phase === "pending", x = () => {
		_.current ? _.current = !1 : u || d || b || o(!f);
	}, S = u ? "Starting up…" : d ? "No response" : f && p !== void 0 ? `${p}%` : f ? "On" : "Off";
	return /* @__PURE__ */ (0, R.jsxs)("article", {
		className: `light-pill ${f ? "on" : "off"} ${u ? "initialising" : d ? "unavailable" : ""}`,
		children: [/* @__PURE__ */ (0, R.jsxs)("button", {
			type: "button",
			className: "light-pill-button",
			"aria-label": `${f ? "Turn off" : "Turn on"} ${r}. ${S}.${b ? " Waiting for confirmation." : a?.phase === "error" ? ` ${a.error}.` : ""} Long press for controls.`,
			"aria-busy": u || b,
			"aria-disabled": u || d || b,
			"aria-keyshortcuts": "Shift+Enter",
			"aria-pressed": f,
			disabled: b,
			onPointerDown: v,
			onPointerUp: y,
			onPointerCancel: y,
			onPointerLeave: y,
			onKeyDown: (e) => {
				e.key === "Enter" && e.shiftKey && (e.preventDefault(), _.current = !0, s());
			},
			onClick: x,
			children: [/* @__PURE__ */ (0, R.jsx)("span", {
				className: `light-state-icon ${u ? "feedback-connecting" : a ? `feedback-${a.phase}` : ""}`,
				"aria-hidden": "true",
				children: (0, L.createElement)("ha-icon", { icon: h })
			}), /* @__PURE__ */ (0, R.jsxs)("span", {
				className: "light-copy",
				children: [/* @__PURE__ */ (0, R.jsx)("strong", { children: r }), /* @__PURE__ */ (0, R.jsx)("small", { children: S })]
			})]
		}), a?.phase === "error" && /* @__PURE__ */ (0, R.jsx)("span", {
			className: "light-feedback-a11y",
			role: "alert",
			children: a.error
		})]
	});
}
function ht({ adapter: e, entityId: t, name: n, deviceIdentity: r, onClose: i }) {
	let a = e.getEntity(t), o = oe(a), [s, c] = (0, L.useState)(() => typeof a?.attributes.brightness == "number" ? Math.max(1, Math.round(a.attributes.brightness / 2.55)) : 100), l = vt(a?.attributes.min_color_temp_kelvin, 2e3), u = vt(a?.attributes.max_color_temp_kelvin, 6500), [d, f] = (0, L.useState)(() => yt(vt(a?.attributes.color_temp_kelvin, Math.round((l + u) / 2)), l, u, 50)), [p, m] = (0, L.useState)(() => bt(a?.attributes.rgb_color)), [h, g] = (0, L.useState)(() => typeof a?.attributes.effect == "string" ? a.attributes.effect : ""), [_, v] = (0, L.useState)({}), y = (0, L.useRef)(/* @__PURE__ */ new Map()), b = (0, L.useRef)(/* @__PURE__ */ new Map()), x = (e) => {
		let t = b.current.get(e);
		t && window.clearTimeout(t), b.current.delete(e), y.current.delete(e), v((t) => {
			let n = { ...t };
			return delete n[e], n;
		});
	}, S = (e, t) => {
		let n = b.current.get(e);
		n && window.clearTimeout(n), y.current.delete(e), v((n) => ({
			...n,
			[e]: {
				phase: "error",
				error: t
			}
		})), b.current.set(e, window.setTimeout(() => x(e), 950));
	}, ee = async (n, r) => {
		try {
			if (Ct(await e.refreshEntity(t), r)) {
				x(n);
				return;
			}
			S(n, "Home Assistant did not confirm the change");
		} catch {
			S(n, "Could not verify the change with Home Assistant");
		}
	};
	(0, L.useEffect)(() => e.subscribe(() => {
		for (let [n, r] of y.current) {
			if (!Ct(e.getEntity(t), r)) continue;
			let i = b.current.get(n);
			i && window.clearTimeout(i), b.current.delete(n), y.current.delete(n), v((e) => {
				let t = { ...e };
				return delete t[n], t;
			});
		}
	}), [e, t]), (0, L.useEffect)(() => () => {
		for (let e of b.current.values()) window.clearTimeout(e);
	}, []);
	let C = async (n, r, i, a = "turn_on") => {
		if (_[n]?.phase === "pending") return;
		let o = b.current.get(n);
		o && window.clearTimeout(o), y.current.set(n, i), v((e) => ({
			...e,
			[n]: { phase: "pending" }
		})), b.current.set(n, window.setTimeout(() => void ee(n, i), 1e4));
		let s = await e.callService({
			domain: "light",
			service: a,
			target: { entity_id: t },
			data: r
		});
		s.success || S(n, s.error ?? "Action failed");
	}, w = () => void C("brightness", { brightness_pct: s }, {
		kind: "brightness",
		value: s
	}), T = () => void C("temperature", { color_temp_kelvin: d }, {
		kind: "temperature",
		value: d
	}), E = (e) => {
		m(e), C("colour", { rgb_color: xt(e) }, {
			kind: "colour",
			value: e
		});
	}, te = (e) => {
		g(e), e && C("effect", { effect: e }, {
			kind: "effect",
			value: e
		});
	}, D = a?.state === "on", re = () => {
		let e = D ? "off" : "on";
		C("power", {}, {
			kind: "power",
			value: e
		}, `turn_${e}`);
	}, ie = Array.isArray(a?.attributes.effect_list) ? a.attributes.effect_list.filter((e) => typeof e == "string") : [], ae = (e) => `detail-glyph ${_[e] ? `feedback-${_[e].phase}` : ""}`, O = (e) => _[e]?.phase === "pending", k = Object.values(_).find((e) => e?.phase === "error")?.error, se = gt(t);
	return /* @__PURE__ */ (0, R.jsxs)(ne, {
		title: n,
		subtitle: r,
		onClose: i,
		children: [/* @__PURE__ */ (0, R.jsx)("style", { children: ct }), /* @__PURE__ */ (0, R.jsxs)("div", {
			className: "light-detail-controls",
			children: [
				/* @__PURE__ */ (0, R.jsxs)("section", {
					className: "light-control-row power-control",
					"aria-labelledby": `${se}-power-label`,
					children: [
						/* @__PURE__ */ (0, R.jsx)("span", {
							className: ae("power"),
							"aria-hidden": "true",
							children: (0, L.createElement)("ha-icon", { icon: "mdi:power" })
						}),
						/* @__PURE__ */ (0, R.jsx)("span", {
							id: `${se}-power-label`,
							className: "control-label",
							children: "Power"
						}),
						/* @__PURE__ */ (0, R.jsx)("button", {
							type: "button",
							className: "power-toggle",
							role: "switch",
							"aria-checked": D,
							"aria-label": `Turn ${D ? "off" : "on"} ${n}`,
							disabled: O("power"),
							onClick: re,
							children: /* @__PURE__ */ (0, R.jsx)("span", {})
						})
					]
				}),
				o.includes("brightness") && /* @__PURE__ */ (0, R.jsxs)("section", {
					className: "light-control-row",
					"aria-labelledby": `${se}-brightness-label`,
					children: [
						/* @__PURE__ */ (0, R.jsx)("span", {
							className: ae("brightness"),
							"aria-hidden": "true",
							children: (0, L.createElement)("ha-icon", { icon: "mdi:brightness-6" })
						}),
						/* @__PURE__ */ (0, R.jsx)("label", {
							id: `${se}-brightness-label`,
							htmlFor: `${se}-brightness`,
							children: "Brightness"
						}),
						/* @__PURE__ */ (0, R.jsxs)("output", { children: [s, "%"] }),
						/* @__PURE__ */ (0, R.jsx)("input", {
							id: `${se}-brightness`,
							"aria-label": `${n} brightness`,
							type: "range",
							min: "1",
							max: "100",
							value: s,
							disabled: O("brightness"),
							onChange: (e) => c(Number(e.target.value)),
							onPointerUp: w,
							onKeyUp: (e) => {
								St(e.key) && w();
							}
						})
					]
				}),
				o.includes("colour_temperature") && /* @__PURE__ */ (0, R.jsxs)("section", {
					className: "light-control-row",
					"aria-labelledby": `${se}-temperature-label`,
					children: [
						/* @__PURE__ */ (0, R.jsx)("span", {
							className: ae("temperature"),
							"aria-hidden": "true",
							children: (0, L.createElement)("ha-icon", { icon: "mdi:thermometer" })
						}),
						/* @__PURE__ */ (0, R.jsx)("label", {
							id: `${se}-temperature-label`,
							htmlFor: `${se}-temperature`,
							children: "Colour temperature"
						}),
						/* @__PURE__ */ (0, R.jsxs)("output", { children: [d, " K"] }),
						/* @__PURE__ */ (0, R.jsx)("input", {
							id: `${se}-temperature`,
							"aria-label": `${n} colour temperature`,
							type: "range",
							min: l,
							max: u,
							step: "50",
							value: d,
							disabled: O("temperature"),
							onChange: (e) => f(Number(e.target.value)),
							onPointerUp: T,
							onKeyUp: (e) => {
								St(e.key) && T();
							}
						})
					]
				}),
				o.includes("colour") && /* @__PURE__ */ (0, R.jsxs)("section", {
					className: "light-control-row colour-control",
					"aria-labelledby": `${se}-colour-label`,
					children: [
						/* @__PURE__ */ (0, R.jsx)("span", {
							className: ae("colour"),
							"aria-hidden": "true",
							children: (0, L.createElement)("ha-icon", { icon: "mdi:palette" })
						}),
						/* @__PURE__ */ (0, R.jsx)("span", {
							id: `${se}-colour-label`,
							className: "control-label",
							children: "Colour"
						}),
						/* @__PURE__ */ (0, R.jsxs)("div", {
							className: "colour-choices",
							children: [Tt.map((e) => /* @__PURE__ */ (0, R.jsx)("button", {
								type: "button",
								className: "colour-swatch",
								style: { background: e },
								"aria-label": `Set ${n} colour to ${e}`,
								"aria-pressed": p.toLowerCase() === e,
								disabled: O("colour"),
								onClick: () => E(e)
							}, e)), /* @__PURE__ */ (0, R.jsxs)("label", {
								className: "custom-colour",
								"aria-label": `Choose custom colour for ${n}`,
								children: [/* @__PURE__ */ (0, R.jsx)("input", {
									"aria-label": `${n} colour`,
									type: "color",
									value: p,
									disabled: O("colour"),
									onChange: (e) => E(e.target.value)
								}), /* @__PURE__ */ (0, R.jsx)("span", { style: { background: p } })]
							})]
						})
					]
				}),
				o.includes("effects") && /* @__PURE__ */ (0, R.jsxs)("section", {
					className: "light-control-row",
					"aria-labelledby": `${se}-effect-label`,
					children: [
						/* @__PURE__ */ (0, R.jsx)("span", {
							className: ae("effect"),
							"aria-hidden": "true",
							children: (0, L.createElement)("ha-icon", { icon: "mdi:creation" })
						}),
						/* @__PURE__ */ (0, R.jsx)("label", {
							id: `${se}-effect-label`,
							htmlFor: `${se}-effect`,
							children: "Effect"
						}),
						/* @__PURE__ */ (0, R.jsx)("span", {
							className: "select-wrap",
							children: /* @__PURE__ */ (0, R.jsxs)("select", {
								id: `${se}-effect`,
								"aria-label": `${n} effect`,
								value: h,
								disabled: O("effect"),
								onChange: (e) => te(e.target.value),
								children: [/* @__PURE__ */ (0, R.jsx)("option", {
									value: "",
									children: "Choose effect…"
								}), ie.map((e) => /* @__PURE__ */ (0, R.jsx)("option", { children: e }, e))]
							})
						})
					]
				}),
				o.length === 1 && /* @__PURE__ */ (0, R.jsx)("p", { children: "This light supports on/off only." }),
				k && /* @__PURE__ */ (0, R.jsx)("span", {
					className: "light-feedback-a11y",
					role: "alert",
					children: k
				})
			]
		})]
	});
}
function gt(e) {
	return e.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}
function _t(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) t.set(n.areaName, [...t.get(n.areaName) ?? [], n]);
	return t;
}
function vt(e, t) {
	return typeof e == "number" ? e : t;
}
function yt(e, t, n, r) {
	return Math.min(n, Math.max(t, t + Math.round((e - t) / r) * r));
}
function bt(e) {
	return !Array.isArray(e) || e.length < 3 || !e.slice(0, 3).every((e) => typeof e == "number") ? "#ffffff" : `#${e.slice(0, 3).map((e) => Math.max(0, Math.min(255, Math.round(e))).toString(16).padStart(2, "0")).join("")}`;
}
function xt(e) {
	return [
		1,
		3,
		5
	].map((t) => Number.parseInt(e.slice(t, t + 2), 16));
}
function St(e) {
	return [
		"ArrowLeft",
		"ArrowRight",
		"ArrowUp",
		"ArrowDown",
		"Home",
		"End",
		"PageUp",
		"PageDown"
	].includes(e);
}
function Ct(e, t) {
	return e ? t.kind === "power" ? e.state === t.value : t.kind === "brightness" ? typeof e.attributes.brightness == "number" && Math.abs(e.attributes.brightness / 2.55 - Number(t.value)) <= 1 : t.kind === "temperature" ? typeof e.attributes.color_temp_kelvin == "number" && Math.abs(e.attributes.color_temp_kelvin - Number(t.value)) <= 50 : t.kind === "colour" ? bt(e.attributes.rgb_color).toLowerCase() === String(t.value).toLowerCase() : e.attributes.effect === t.value : !1;
}
var L, R, wt, Tt, Et = t((() => {
	L = a(), E(), ae(), A(), xe(), st(), lt(), dt(), R = _(), wt = `${ot}\n${ut}`, Tt = [
		"#ffe0c2",
		"#ffbf78",
		"#ff9f43",
		"#7547f5"
	];
})), Dt = /* @__PURE__ */ r({ default: () => Ot }), Ot = b({
	id: "lights",
	name: "Lights",
	description: "Lighting and ambience",
	icon: "mdi:lightbulb",
	iconTheme: {
		foreground: "#fff6bc",
		gradientStart: "#ffd43b",
		gradientEnd: "#ff9f0a",
		shadow: "#70450055",
		glyphShadow: "#8b570052"
	},
	domains: ["light"],
	phase: 4,
	kind: "app",
	load: () => Promise.resolve().then(() => (Et(), ft)).then((e) => ({ default: e.LightsApp }))
}), kt = Object.values(/* @__PURE__ */ Object.assign({
	"./climate/app.ts": it,
	"./lights/app.ts": Dt
})).map((e) => e.default), At = {
	warm: {
		foreground: "#ffffff",
		gradientStart: "#ffbc76",
		gradientEnd: "#e45f56"
	},
	purple: {
		foreground: "#ffffff",
		gradientStart: "#bf9cff",
		gradientEnd: "#7655cc"
	},
	neutral: {
		foreground: "#ffffff",
		gradientStart: "#d5dce5",
		gradientEnd: "#768599"
	},
	green: {
		foreground: "#ffffff",
		gradientStart: "#8fe0bd",
		gradientEnd: "#238a75"
	},
	pink: {
		foreground: "#ffffff",
		gradientStart: "#ff9bc1",
		gradientEnd: "#b83f77"
	},
	blue: {
		foreground: "#ffffff",
		gradientStart: "#86d5ff",
		gradientEnd: "#267fc4"
	}
}, jt = [
	...kt,
	b({
		id: "climate",
		name: "Climate",
		description: "Temperature and comfort",
		icon: "∿",
		iconTheme: At.warm,
		domains: ["climate", "fan"],
		phase: 4,
		kind: "placeholder"
	}),
	b({
		id: "switches",
		name: "Switches",
		description: "Switches and helpers",
		icon: "⏻",
		iconTheme: At.neutral,
		domains: ["switch", "input_boolean"],
		phase: 4,
		kind: "placeholder"
	}),
	b({
		id: "sensors",
		name: "Sensors",
		description: "Live household readings",
		icon: "◌",
		iconTheme: At.purple,
		domains: ["sensor", "binary_sensor"],
		phase: 4,
		kind: "placeholder"
	}),
	b({
		id: "scenes",
		name: "Scenes",
		description: "Set the mood",
		icon: "✦",
		iconTheme: At.purple,
		domains: ["scene"],
		phase: 4,
		kind: "placeholder"
	}),
	...[
		{
			id: "security",
			name: "Security",
			description: "Alarms and openings",
			icon: "◈",
			iconTheme: At.green,
			domains: ["alarm_control_panel"],
			phase: 6
		},
		{
			id: "cameras",
			name: "Cameras",
			description: "Live views and events",
			icon: "▣",
			iconTheme: At.pink,
			domains: ["camera"],
			phase: 6
		},
		{
			id: "access",
			name: "Access",
			description: "Locks, gates and garages",
			icon: "◇",
			iconTheme: At.green,
			domains: ["lock"],
			phase: 6
		},
		{
			id: "blinds",
			name: "Blinds",
			description: "Covers and shades",
			icon: "☰",
			iconTheme: At.blue,
			domains: ["cover"],
			phase: 6
		},
		{
			id: "energy",
			name: "Energy",
			description: "Power and energy flows",
			icon: "≋",
			iconTheme: At.warm,
			domains: [],
			phase: 6
		},
		{
			id: "media",
			name: "Media",
			description: "Players and speakers",
			icon: "▶",
			iconTheme: At.pink,
			domains: ["media_player"],
			phase: 6
		},
		{
			id: "automations",
			name: "Automations",
			description: "Routines and scripts",
			icon: "⌘",
			iconTheme: At.blue,
			domains: ["automation", "script"],
			phase: 6
		}
	].map((e) => b({
		...e,
		kind: "placeholder"
	})),
	b({
		id: "devices",
		name: "Devices",
		description: "Show, hide and organise devices",
		icon: "▦",
		iconTheme: At.neutral,
		domains: [],
		phase: 2,
		kind: "system"
	}),
	b({
		id: "settings",
		name: "Settings",
		description: "Appearance and HomeOS",
		icon: "⚙",
		iconTheme: At.neutral,
		domains: [],
		phase: 1,
		kind: "system"
	})
].filter((e, t, n) => n.findIndex((t) => t.id === e.id) === t);
function Mt(e) {
	return jt.find((t) => t.id === e);
}
// src/apps/framework/AppHost.tsx
var Nt = new Map(jt.filter((e) => e.load).map((e) => [e.id, (0, f.lazy)(e.load)]));
function Pt({ appId: e, adapter: t, onBack: n, onManage: r }) {
	let i = Mt(e);
	if (!i?.load) return /* @__PURE__ */ (0, v.jsx)(It, {
		onBack: n,
		children: "This app is not installed or cannot be opened."
	});
	let a = Nt.get(e);
	return /* @__PURE__ */ (0, v.jsx)(Ft, {
		onBack: n,
		children: /* @__PURE__ */ (0, v.jsx)(f.Suspense, {
			fallback: /* @__PURE__ */ (0, v.jsx)("main", {
				className: "core-app",
				children: /* @__PURE__ */ (0, v.jsxs)("p", {
					className: "app-loading",
					role: "status",
					children: [
						"Opening ",
						i.name,
						"…"
					]
				})
			}),
			children: (0, f.createElement)(a, {
				adapter: t,
				onBack: n,
				onManage: r
			})
		})
	}, e);
}
var Ft = class extends f.Component {
	state = {};
	static getDerivedStateFromError(e) {
		return { error: e instanceof Error ? e.message : String(e) };
	}
	componentDidCatch(e, t) {
		console.error("HomeOS app failed", e, t.componentStack);
	}
	render() {
		return this.state.error ? /* @__PURE__ */ (0, v.jsx)(It, {
			onBack: this.props.onBack,
			children: this.state.error
		}) : this.props.children;
	}
};
function It({ onBack: e, children: t }) {
	return /* @__PURE__ */ (0, v.jsx)("main", {
		className: "core-app",
		children: /* @__PURE__ */ (0, v.jsxs)("section", {
			className: "app-state error-state",
			role: "alert",
			children: [
				/* @__PURE__ */ (0, v.jsx)("h1", { children: "Could not open app" }),
				/* @__PURE__ */ (0, v.jsx)("p", { children: t }),
				/* @__PURE__ */ (0, v.jsx)("button", {
					type: "button",
					onClick: e,
					children: "Return Home"
				})
			]
		})
	});
}
// src/components/GlassSurface.tsx
function Lt({ children: e, className: t = "", ...n }) {
	return /* @__PURE__ */ (0, v.jsx)("section", {
		className: `glass-surface ${t}`.trim(),
		...n,
		children: e
	});
}
function Rt(e, t) {
	if (!e.discoveryInitialized) return {
		profile: {
			...e,
			discoveryInitialized: !0,
			knownEntities: t.map(pe)
		},
		newEntityIds: []
	};
	let n = t.filter((t) => !e.knownEntities.some((e) => Vt(e, t)));
	if (e.newDevicePolicy === "ask") return {
		profile: e,
		newEntityIds: n.map((e) => e.entity_id)
	};
	let r = Bt(e.knownEntities, n);
	if (e.newDevicePolicy === "auto_include") return {
		profile: {
			...e,
			knownEntities: r
		},
		newEntityIds: []
	};
	let i = { ...e.entityOverrides }, a = { ...e.entityReferences };
	return n.forEach((e) => {
		let t = he(e, a);
		i[t] || (i[t] = {
			included: !1,
			order: Object.keys(i).length
		}), a[t] = pe(e);
	}), {
		profile: {
			...e,
			knownEntities: r,
			entityOverrides: i,
			entityReferences: a
		},
		newEntityIds: []
	};
}
function zt(e, t, n) {
	let r = he(t, e.entityReferences), i = e.entityOverrides[r] ?? {
		order: Object.keys(e.entityOverrides).length,
		included: n
	};
	return {
		...e,
		knownEntities: Bt(e.knownEntities, [t]),
		entityOverrides: {
			...e.entityOverrides,
			[r]: {
				...i,
				included: n
			}
		},
		entityReferences: {
			...e.entityReferences,
			[r]: pe(t)
		}
	};
}
function Bt(e, t) {
	let n = [...e];
	return t.forEach((e) => {
		n.some((t) => Vt(t, e)) || n.push(pe(e));
	}), n;
}
function Vt(e, t) {
	return e.platform && e.uniqueId && t.platform && t.unique_id ? e.platform === t.platform && e.uniqueId === t.unique_id : e.entityId === t.entity_id;
}
// src/components/virtual-range.ts
function Ht(e, t, n, r, i = 4) {
	if (e === 0) return {
		start: 0,
		end: 0
	};
	let a = Math.max(0, Math.floor(t / r) - i), o = Math.ceil((t + n) / r) + i;
	return {
		start: a,
		end: Math.min(e, o)
	};
}
// src/components/VirtualList.tsx
function Ut({ items: e, itemHeight: t, mobileItemHeight: n, height: r, ariaLabel: i, getKey: a, renderItem: o, className: s = "" }) {
	let c = (0, f.useRef)(null), [l, u] = (0, f.useState)(0), [d, p] = (0, f.useState)(() => typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(max-width: 599px)").matches);
	(0, f.useEffect)(() => {
		if (typeof window.matchMedia != "function") return;
		let e = window.matchMedia("(max-width: 599px)"), t = () => p(e.matches);
		return e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, []);
	let m = d && n ? n : t, h = (0, f.useMemo)(() => Ht(e.length, l, r, m), [
		r,
		e.length,
		m,
		l
	]), g = e.slice(h.start, h.end);
	return /* @__PURE__ */ (0, v.jsx)("div", {
		ref: c,
		className: `virtual-list ${s}`.trim(),
		style: { height: r },
		onScroll: (e) => u(e.currentTarget.scrollTop),
		role: "list",
		"aria-label": i,
		tabIndex: 0,
		children: /* @__PURE__ */ (0, v.jsx)("div", {
			className: "virtual-list-space",
			style: { height: e.length * m },
			children: g.map((t, n) => {
				let r = h.start + n;
				return /* @__PURE__ */ (0, v.jsx)("div", {
					className: "virtual-list-item",
					role: "listitem",
					"aria-posinset": r + 1,
					"aria-setsize": e.length,
					style: {
						height: m,
						transform: `translateY(${r * m}px)`
					},
					children: o(t, r)
				}, a(t));
			})
		})
	});
}
// src/core/ids/local-id.ts
function Wt(e, t = globalThis.crypto, n = Date.now, r = Math.random) {
	return typeof t?.randomUUID == "function" ? `${e}-${t.randomUUID()}` : `${e}-${n().toString(36)}-${Math.floor(r() * (2 ** 53 - 1)).toString(36).padStart(11, "0")}`;
}
// src/core/discovery/entity-manager.css?inline
var Gt = ".group-actions{align-items:end;gap:10px;padding-top:12px;display:flex}.group-actions label{flex:1;gap:6px;font-size:.78rem;font-weight:700;display:grid}.group-actions input{border:1px solid var(--edge);min-height:44px;color:var(--text-primary);background:#0002;border-radius:12px;padding:10px 12px}.group-actions button{border:1px solid var(--edge);min-height:44px;color:var(--text-primary);background:#9d2d3d33;border-radius:12px;padding:8px 14px;font-weight:800}@media (width<=599px){.group-actions{flex-direction:column;align-items:stretch}}";
A();
function z({ adapter: e, onBack: t }) {
	let [n, r] = (0, f.useState)(), [i, a] = (0, f.useState)(), [o, s] = (0, f.useState)(!1), [c, l] = (0, f.useState)(""), [u, d] = (0, f.useState)("all"), [p, m] = (0, f.useState)("all"), [h, g] = (0, f.useState)("Loading entities…"), [_, y] = (0, f.useState)(""), [b, x] = (0, f.useState)(""), [S, ee] = (0, f.useState)(""), [C, w] = (0, f.useState)(""), [T, E] = (0, f.useState)(""), [te, D] = (0, f.useState)(""), [ne, re] = (0, f.useState)(""), [ie, ae] = (0, f.useState)("lights"), [oe, O] = (0, f.useState)({}), [k, ce] = (0, f.useState)([]);
	(0, f.useEffect)(() => {
		Promise.all([
			e.getConfiguration(),
			e.getRegistries(),
			e.getInfo()
		]).then(([e, t, n]) => {
			let i = e.configuration.profiles[e.configuration.activeProfileId], o = i ? {
				...i,
				entityReferences: ve(i, t.entities)
			} : void 0, c = o ? Rt(o, t.entities) : void 0, l = c ? {
				...e,
				configuration: {
					...e.configuration,
					profiles: {
						...e.configuration.profiles,
						[c.profile.id]: c.profile
					}
				}
			} : e;
			ce(c?.newEntityIds ?? []), r(l), a(t), s(n.isAdmin), g("Ready");
		}).catch((e) => g(`Could not load entity management: ${String(e)}`));
	}, [e]);
	let A = n?.configuration.profiles[n.configuration.activeProfileId], ue = (0, f.useMemo)(() => new Map([...i?.entities ?? []].sort((e, t) => e.entity_id.localeCompare(t.entity_id)).map((e, t) => [e.entity_id, t])), [i]), de = (0, f.useMemo)(() => !i || !A ? [] : [...i.entities].sort((e, t) => (qt(e, A)?.order ?? ue.get(e.entity_id) ?? 0) - (qt(t, A)?.order ?? ue.get(t.entity_id) ?? 0) || e.entity_id.localeCompare(t.entity_id)).filter((t) => {
		let n = Jt(t, A, k), r = Kt(t, A).toLowerCase(), a = Xt(t, i, e), o = e.getEntity(t.entity_id)?.state === "unavailable";
		return (u === "all" || (u === "included" ? n : !n)) && (p === "all" || (p === "unavailable" ? o : !o)) && (!c || r.includes(c.toLowerCase()) || t.entity_id.includes(c.toLowerCase())) && (!b || a.domain === b) && (!S || a.areaId === S) && (!C || a.floorId === C) && (!T || a.labelIds.includes(T)) && (!te || a.deviceClass === te) && (!ne || a.capabilities.includes(ne));
	}), [
		e,
		S,
		p,
		ne,
		ue,
		te,
		b,
		u,
		C,
		T,
		k,
		A,
		c,
		i
	]), fe = jt.find((e) => e.id === ie), me = A?.apps[ie] ?? {
		inclusionMode: "automatic",
		explicitEntities: [],
		excludedEntities: [],
		rules: []
	}, ye = i && A ? {
		...me,
		explicitEntities: ge(me.explicitEntities, A.entityReferences, i.entities),
		excludedEntities: ge(me.excludedEntities, A.entityReferences, i.entities)
	} : me, j = i && A ? i.entities.filter((t) => le({
		...Xt(t, i, e),
		compatible: fe.domains.length === 0 || fe.domains.includes(t.entity_id.split(".")[0] ?? "")
	}, ye)).length : 0, M = i && A ? _e(A.entityReferences, i.entities) : [], be = [
		c,
		u,
		p,
		b,
		S,
		C,
		T,
		te,
		ne
	].join("|"), xe = (e) => {
		n && r({
			...n,
			configuration: {
				...n.configuration,
				profiles: {
					...n.configuration.profiles,
					[e.id]: e
				}
			}
		});
	}, Se = (e, t) => {
		if (!A || !i) return;
		let n = i.entities.find((t) => t.entity_id === e);
		if (!n) return;
		let r = he(n, A.entityReferences), a = A.entityOverrides[r] ?? {
			included: !0,
			order: Object.keys(A.entityOverrides).length
		};
		xe({
			...A,
			entityOverrides: {
				...A.entityOverrides,
				[r]: {
					...a,
					...t
				}
			},
			entityReferences: {
				...A.entityReferences,
				[r]: pe(n)
			}
		});
	}, N = (e, t) => {
		let n = de.findIndex((t) => t.entity_id === e), r = de[n], i = de[n + t];
		if (!A || !r || n < 0 || !i) return;
		let a = {
			...A,
			entityOverrides: { ...A.entityOverrides }
		}, o = he(r, A.entityReferences), s = he(i, A.entityReferences), c = a.entityOverrides[o]?.order ?? ue.get(r.entity_id) ?? n, l = a.entityOverrides[s]?.order ?? ue.get(i.entity_id) ?? n + t;
		a.entityOverrides[o] = {
			...a.entityOverrides[o] ?? {
				included: !0,
				order: c
			},
			order: l
		}, a.entityOverrides[s] = {
			...a.entityOverrides[s] ?? {
				included: !0,
				order: l
			},
			order: c
		}, a.entityReferences = {
			...a.entityReferences,
			[o]: pe(r),
			[s]: pe(i)
		}, xe(a);
	}, Ce = () => {
		if (!A || !_.trim()) return;
		let e = Wt("group");
		xe({
			...A,
			groups: [...A.groups, {
				id: e,
				name: _.trim(),
				entityIds: []
			}]
		}), y("");
	}, P = (e, t) => {
		A && xe({
			...A,
			groups: A.groups.map((n) => n.id === e ? {
				...n,
				name: t
			} : n)
		});
	}, we = (e) => {
		if (!A) return;
		let t = A.groups.filter((t) => t.id !== e), n = /* @__PURE__ */ new Set([
			...t.flatMap((e) => e.entityIds),
			...Object.keys(A.entityOverrides),
			...Object.values(A.apps).flatMap((e) => [...e.explicitEntities, ...e.excludedEntities])
		]), r = Object.fromEntries(Object.entries(A.entityReferences).filter(([e]) => n.has(e)));
		xe({
			...A,
			groups: t,
			entityReferences: r
		});
	}, Te = (e) => {
		if (!A) return;
		let t = { ...A.entityOverrides }, n = { ...A.entityReferences };
		de.forEach((r, i) => {
			let a = he(r, n);
			t[a] = {
				...t[a] ?? { order: i },
				included: e
			}, n[a] = pe(r);
		}), xe({
			...A,
			entityOverrides: t,
			entityReferences: n
		});
	}, F = (e) => {
		A && xe({
			...A,
			apps: {
				...A.apps,
				[ie]: {
					...me,
					...e
				}
			}
		});
	}, Ee = (e) => {
		if (!A) return;
		let t = he(e, A.entityReferences), n = { ...A.entityOverrides };
		delete n[t];
		let r = A.groups.some((e) => e.entityIds.includes(t)) || Object.values(A.apps).some((e) => e.explicitEntities.includes(t) || e.excludedEntities.includes(t)), i = { ...A.entityReferences };
		r || delete i[t], xe({
			...A,
			entityOverrides: n,
			entityReferences: i
		});
	}, De = (e) => {
		if (!A || !i) return;
		let t = oe[e], n = i.entities.find((e) => e.entity_id === t);
		n && (xe({
			...A,
			entityReferences: {
				...A.entityReferences,
				[e]: pe(n)
			}
		}), O((t) => {
			let n = { ...t };
			return delete n[e], n;
		}));
	}, Oe = (e) => {
		if (!A || !i) return;
		let t = Rt({
			...A,
			newDevicePolicy: e
		}, i.entities);
		xe(t.profile), ce(t.newEntityIds);
	}, ke = (e, t) => {
		if (!A || !i) return;
		let n = i.entities.find((t) => t.entity_id === e);
		n && (xe(zt(A, n, t)), ce((t) => t.filter((t) => t !== e)));
	}, Ae = () => {
		if (!A) return;
		let e = {
			id: Wt("rule"),
			areaIds: S ? [S] : [],
			floorIds: C ? [C] : [],
			labelIds: T ? [T] : [],
			domains: b ? [b] : [...fe.domains],
			deviceClasses: te ? [te] : [],
			capabilities: ne ? [ne] : []
		};
		F({
			inclusionMode: "rules",
			rules: [...me.rules, e]
		});
	}, je = (e) => {
		if (!A) return;
		let t = de.map((e) => he(e, A.entityReferences)), n = { ...A.entityReferences };
		de.forEach((e) => {
			n[he(e, n)] = pe(e);
		});
		let r = e === "select" ? {
			...me,
			explicitEntities: Yt([...me.explicitEntities, ...t]),
			excludedEntities: me.excludedEntities.filter((e) => !t.includes(e))
		} : {
			...me,
			excludedEntities: Yt([...me.excludedEntities, ...t]),
			explicitEntities: me.explicitEntities.filter((e) => !t.includes(e))
		};
		xe({
			...A,
			entityReferences: n,
			apps: {
				...A.apps,
				[ie]: r
			}
		});
	}, Me = (e, t) => {
		if (!A || !i) return;
		let n = i.entities.find((e) => e.entity_id === t);
		if (!n) return;
		let r = he(n, A.entityReferences), a = ge(e.entityIds, A.entityReferences, i.entities).includes(t) ? e.entityIds.filter((e) => e !== r) : [...e.entityIds, r];
		xe({
			...A,
			entityReferences: {
				...A.entityReferences,
				[r]: pe(n)
			},
			groups: A.groups.map((t) => t.id === e.id ? {
				...t,
				entityIds: a
			} : t)
		});
	};
	return /* @__PURE__ */ (0, v.jsxs)("main", {
		className: "manager-shell",
		id: "homeos-content",
		children: [
			/* @__PURE__ */ (0, v.jsx)("style", {
				"data-homeos-styles": "entity-manager",
				children: Gt
			}),
			/* @__PURE__ */ (0, v.jsx)("button", {
				type: "button",
				className: "back-button",
				onClick: t,
				children: "‹ Home"
			}),
			/* @__PURE__ */ (0, v.jsxs)("header", {
				className: "hero",
				children: [
					/* @__PURE__ */ (0, v.jsx)("p", {
						className: "eyebrow",
						children: "Phase 2"
					}),
					/* @__PURE__ */ (0, v.jsx)("h1", { children: "Manage entities" }),
					/* @__PURE__ */ (0, v.jsx)("p", { children: "Organise HomeOS without changing the Home Assistant registry." })
				]
			}),
			/* @__PURE__ */ (0, v.jsxs)("p", {
				className: "manager-status",
				role: "status",
				children: [h, !o && n ? " · Read-only for non-admin users." : ""]
			}),
			/* @__PURE__ */ (0, v.jsxs)("section", {
				className: "manager-tools",
				"aria-label": "Entity filters",
				children: [
					/* @__PURE__ */ (0, v.jsxs)("label", { children: ["Search", /* @__PURE__ */ (0, v.jsx)("input", {
						value: c,
						onChange: (e) => l(e.target.value),
						placeholder: "Name or entity ID"
					})] }),
					/* @__PURE__ */ (0, v.jsx)("div", {
						className: "segmented",
						children: [
							"all",
							"included",
							"excluded"
						].map((e) => /* @__PURE__ */ (0, v.jsx)("button", {
							type: "button",
							"aria-pressed": u === e,
							onClick: () => d(e),
							children: e
						}, e))
					}),
					/* @__PURE__ */ (0, v.jsxs)("label", { children: ["Availability", /* @__PURE__ */ (0, v.jsxs)("select", {
						value: p,
						onChange: (e) => m(e.target.value),
						children: [
							/* @__PURE__ */ (0, v.jsx)("option", {
								value: "all",
								children: "All availability"
							}),
							/* @__PURE__ */ (0, v.jsx)("option", {
								value: "available",
								children: "Available"
							}),
							/* @__PURE__ */ (0, v.jsx)("option", {
								value: "unavailable",
								children: "Unavailable"
							})
						]
					})] }),
					/* @__PURE__ */ (0, v.jsxs)("label", { children: ["Domain", /* @__PURE__ */ (0, v.jsxs)("select", {
						value: b,
						onChange: (e) => x(e.target.value),
						children: [/* @__PURE__ */ (0, v.jsx)("option", {
							value: "",
							children: "All domains"
						}), Yt(i?.entities.map((e) => e.entity_id.split(".")[0] ?? "") ?? []).map((e) => /* @__PURE__ */ (0, v.jsx)("option", { children: e }, e))]
					})] }),
					/* @__PURE__ */ (0, v.jsxs)("label", { children: ["Area", /* @__PURE__ */ (0, v.jsxs)("select", {
						value: S,
						onChange: (e) => ee(e.target.value),
						children: [/* @__PURE__ */ (0, v.jsx)("option", {
							value: "",
							children: "All areas"
						}), i?.areas.map((e) => /* @__PURE__ */ (0, v.jsx)("option", {
							value: e.area_id,
							children: e.name ?? e.area_id
						}, e.area_id))]
					})] }),
					/* @__PURE__ */ (0, v.jsxs)("label", { children: ["Floor", /* @__PURE__ */ (0, v.jsxs)("select", {
						value: C,
						onChange: (e) => w(e.target.value),
						children: [/* @__PURE__ */ (0, v.jsx)("option", {
							value: "",
							children: "All floors"
						}), i?.floors.map((e) => /* @__PURE__ */ (0, v.jsx)("option", {
							value: e.floor_id,
							children: e.name ?? e.floor_id
						}, e.floor_id))]
					})] }),
					/* @__PURE__ */ (0, v.jsxs)("label", { children: ["Label", /* @__PURE__ */ (0, v.jsxs)("select", {
						value: T,
						onChange: (e) => E(e.target.value),
						children: [/* @__PURE__ */ (0, v.jsx)("option", {
							value: "",
							children: "All labels"
						}), i?.labels.map((e) => /* @__PURE__ */ (0, v.jsx)("option", {
							value: e.label_id,
							children: e.name ?? e.label_id
						}, e.label_id))]
					})] }),
					/* @__PURE__ */ (0, v.jsxs)("label", { children: ["Device class", /* @__PURE__ */ (0, v.jsxs)("select", {
						value: te,
						onChange: (e) => D(e.target.value),
						children: [/* @__PURE__ */ (0, v.jsx)("option", {
							value: "",
							children: "All device classes"
						}), Yt(e.getStates().map((e) => typeof e.attributes.device_class == "string" ? e.attributes.device_class : "")).map((e) => /* @__PURE__ */ (0, v.jsx)("option", { children: e }, e))]
					})] }),
					/* @__PURE__ */ (0, v.jsxs)("label", { children: ["Capability", /* @__PURE__ */ (0, v.jsxs)("select", {
						value: ne,
						onChange: (e) => re(e.target.value),
						children: [/* @__PURE__ */ (0, v.jsx)("option", {
							value: "",
							children: "All capabilities"
						}), Object.entries(se).map(([e, t]) => /* @__PURE__ */ (0, v.jsx)("option", {
							value: e,
							children: t
						}, e))]
					})] }),
					/* @__PURE__ */ (0, v.jsxs)("div", {
						className: "bulk-actions",
						children: [/* @__PURE__ */ (0, v.jsx)("button", {
							type: "button",
							onClick: () => Te(!0),
							disabled: !o || de.length === 0,
							children: "Include filtered"
						}), /* @__PURE__ */ (0, v.jsx)("button", {
							type: "button",
							onClick: () => Te(!1),
							disabled: !o || de.length === 0,
							children: "Exclude filtered"
						})]
					})
				]
			}),
			A && /* @__PURE__ */ (0, v.jsxs)("section", {
				className: "new-device-policy",
				children: [
					/* @__PURE__ */ (0, v.jsxs)("div", { children: [/* @__PURE__ */ (0, v.jsx)("p", {
						className: "eyebrow",
						children: "Discovery"
					}), /* @__PURE__ */ (0, v.jsx)("h2", { children: "New-device policy" })] }),
					/* @__PURE__ */ (0, v.jsxs)("label", { children: ["After initial discovery", /* @__PURE__ */ (0, v.jsxs)("select", {
						value: A.newDevicePolicy,
						onChange: (e) => Oe(e.target.value),
						disabled: !o,
						children: [
							/* @__PURE__ */ (0, v.jsx)("option", {
								value: "auto_include",
								children: "Auto include"
							}),
							/* @__PURE__ */ (0, v.jsx)("option", {
								value: "ask",
								children: "Ask before including"
							}),
							/* @__PURE__ */ (0, v.jsx)("option", {
								value: "keep_excluded",
								children: "Keep excluded until added"
							})
						]
					})] }),
					/* @__PURE__ */ (0, v.jsx)("p", { children: "The first registry snapshot is included automatically. This policy applies only to entities discovered later and never resets existing overrides." }),
					k.length > 0 && i && /* @__PURE__ */ (0, v.jsxs)("div", {
						className: "new-entity-list",
						children: [/* @__PURE__ */ (0, v.jsxs)("strong", { children: [
							k.length,
							" new ",
							k.length === 1 ? "entity" : "entities",
							" need a decision"
						] }), k.map((e) => {
							let t = i.entities.find((t) => t.entity_id === e);
							return t ? /* @__PURE__ */ (0, v.jsxs)("article", { children: [
								/* @__PURE__ */ (0, v.jsxs)("span", { children: [Kt(t, A), /* @__PURE__ */ (0, v.jsx)("code", { children: e })] }),
								/* @__PURE__ */ (0, v.jsx)("button", {
									type: "button",
									onClick: () => ke(e, !0),
									disabled: !o,
									children: "Include"
								}),
								/* @__PURE__ */ (0, v.jsx)("button", {
									type: "button",
									onClick: () => ke(e, !1),
									disabled: !o,
									children: "Keep excluded"
								})
							] }, e) : null;
						})]
					})
				]
			}),
			A && /* @__PURE__ */ (0, v.jsxs)("section", {
				className: "policy-editor",
				children: [
					/* @__PURE__ */ (0, v.jsxs)("div", { children: [/* @__PURE__ */ (0, v.jsx)("p", {
						className: "eyebrow",
						children: "App discovery"
					}), /* @__PURE__ */ (0, v.jsx)("h2", { children: "Inclusion policy" })] }),
					/* @__PURE__ */ (0, v.jsxs)("label", { children: ["App", /* @__PURE__ */ (0, v.jsx)("select", {
						value: ie,
						onChange: (e) => ae(e.target.value),
						children: jt.filter((e) => e.id !== "settings").map((e) => /* @__PURE__ */ (0, v.jsx)("option", {
							value: e.id,
							children: e.name
						}, e.id))
					})] }),
					/* @__PURE__ */ (0, v.jsxs)("label", { children: ["Mode", /* @__PURE__ */ (0, v.jsxs)("select", {
						value: me.inclusionMode,
						onChange: (e) => F({ inclusionMode: e.target.value }),
						disabled: !o,
						children: [
							/* @__PURE__ */ (0, v.jsx)("option", {
								value: "automatic",
								children: "Automatic"
							}),
							/* @__PURE__ */ (0, v.jsx)("option", {
								value: "manual",
								children: "Manual"
							}),
							/* @__PURE__ */ (0, v.jsx)("option", {
								value: "rules",
								children: "Rules"
							})
						]
					})] }),
					/* @__PURE__ */ (0, v.jsxs)("div", {
						className: "rule-preview",
						children: [/* @__PURE__ */ (0, v.jsx)("strong", { children: j }), /* @__PURE__ */ (0, v.jsxs)("span", { children: ["entities currently resolve into ", fe.name] })]
					}),
					/* @__PURE__ */ (0, v.jsx)("button", {
						type: "button",
						onClick: Ae,
						disabled: !o,
						children: "Add rule from current filters"
					}),
					/* @__PURE__ */ (0, v.jsxs)("div", {
						className: "app-bulk",
						children: [/* @__PURE__ */ (0, v.jsx)("button", {
							type: "button",
							onClick: () => je("select"),
							disabled: !o,
							children: "Select filtered for app"
						}), /* @__PURE__ */ (0, v.jsx)("button", {
							type: "button",
							onClick: () => je("exclude"),
							disabled: !o,
							children: "Exclude filtered from app"
						})]
					}),
					me.rules.length > 0 && /* @__PURE__ */ (0, v.jsx)("ul", { children: me.rules.map((e) => /* @__PURE__ */ (0, v.jsx)("li", { children: [
						...e.domains,
						...e.areaIds,
						...e.floorIds,
						...e.labelIds,
						...e.deviceClasses,
						...e.capabilities
					].join(" · ") || "All compatible entities" }, e.id)) }),
					/* @__PURE__ */ (0, v.jsx)("p", { children: "Explicit exclusions always override rules and manual selections." })
				]
			}),
			A && /* @__PURE__ */ (0, v.jsxs)("section", {
				className: "group-editor",
				children: [
					/* @__PURE__ */ (0, v.jsxs)("div", { children: [/* @__PURE__ */ (0, v.jsx)("p", {
						className: "eyebrow",
						children: "Virtual groups"
					}), /* @__PURE__ */ (0, v.jsx)("h2", { children: "Independent HomeOS groups" })] }),
					/* @__PURE__ */ (0, v.jsxs)("div", {
						className: "group-create",
						children: [/* @__PURE__ */ (0, v.jsx)("input", {
							"aria-label": "New group name",
							value: _,
							onChange: (e) => y(e.target.value),
							placeholder: "e.g. Evening",
							disabled: !o
						}), /* @__PURE__ */ (0, v.jsx)("button", {
							type: "button",
							onClick: Ce,
							disabled: !o || !_.trim(),
							children: "Add group"
						})]
					}),
					A.groups.map((e) => /* @__PURE__ */ (0, v.jsxs)("details", { children: [
						/* @__PURE__ */ (0, v.jsxs)("summary", { children: [
							e.name,
							" ",
							/* @__PURE__ */ (0, v.jsx)("span", { children: e.entityIds.length })
						] }),
						/* @__PURE__ */ (0, v.jsxs)("div", {
							className: "group-actions",
							children: [/* @__PURE__ */ (0, v.jsxs)("label", { children: ["Group name", /* @__PURE__ */ (0, v.jsx)("input", {
								"aria-label": `Name for ${e.name}`,
								value: e.name,
								onChange: (t) => P(e.id, t.target.value),
								disabled: !o
							})] }), /* @__PURE__ */ (0, v.jsx)("button", {
								type: "button",
								onClick: () => we(e.id),
								disabled: !o,
								children: "Delete group"
							})]
						}),
						/* @__PURE__ */ (0, v.jsx)(Ut, {
							className: "membership-grid",
							items: de,
							itemHeight: 48,
							height: 280,
							ariaLabel: `${e.name} entity membership`,
							getKey: (e) => e.entity_id,
							renderItem: (t) => /* @__PURE__ */ (0, v.jsxs)("label", { children: [/* @__PURE__ */ (0, v.jsx)("input", {
								type: "checkbox",
								checked: !!(i && ge(e.entityIds, A.entityReferences, i.entities).includes(t.entity_id)),
								onChange: () => Me(e, t.entity_id),
								disabled: !o
							}), Kt(t, A)] })
						}, `${e.id}-${be}`)
					] }, e.id))
				]
			}),
			M.length > 0 && i && /* @__PURE__ */ (0, v.jsxs)("section", {
				className: "missing-entities",
				"aria-label": "Missing entities",
				children: [
					/* @__PURE__ */ (0, v.jsxs)("div", { children: [/* @__PURE__ */ (0, v.jsx)("p", {
						className: "eyebrow",
						children: "Needs attention"
					}), /* @__PURE__ */ (0, v.jsx)("h2", { children: "Missing entities" })] }),
					/* @__PURE__ */ (0, v.jsx)("p", { children: "These configured entities are no longer present in Home Assistant. Their HomeOS settings have been preserved. Choose a replacement only when it is the same logical device." }),
					/* @__PURE__ */ (0, v.jsx)("ul", { children: M.map((e) => {
						let t = e.split(".")[0], n = i.entities.filter((e) => e.entity_id.split(".")[0] === t);
						return /* @__PURE__ */ (0, v.jsxs)("li", { children: [
							/* @__PURE__ */ (0, v.jsx)("code", { children: e }),
							/* @__PURE__ */ (0, v.jsxs)("select", {
								"aria-label": `Replacement for ${e}`,
								value: oe[e] ?? "",
								onChange: (t) => O((n) => ({
									...n,
									[e]: t.target.value
								})),
								disabled: !o,
								children: [/* @__PURE__ */ (0, v.jsx)("option", {
									value: "",
									children: "Choose replacement…"
								}), n.map((e) => /* @__PURE__ */ (0, v.jsxs)("option", {
									value: e.entity_id,
									children: [
										Kt(e, A),
										" · ",
										e.entity_id
									]
								}, e.entity_id))]
							}),
							/* @__PURE__ */ (0, v.jsx)("button", {
								type: "button",
								onClick: () => De(e),
								disabled: !o || !oe[e],
								children: "Replace"
							})
						] }, e);
					}) })
				]
			}),
			de.length === 0 ? /* @__PURE__ */ (0, v.jsx)("section", {
				className: "entity-list",
				"aria-label": "Entities",
				children: /* @__PURE__ */ (0, v.jsx)("p", {
					className: "empty-state",
					children: "No entities match these filters."
				})
			}) : /* @__PURE__ */ (0, v.jsx)(Ut, {
				className: "entity-list",
				items: de,
				itemHeight: 112,
				mobileItemHeight: 208,
				height: 720,
				ariaLabel: "Entities",
				getKey: (e) => e.entity_id,
				renderItem: (t, n) => {
					let r = A ? qt(t, A) : void 0, i = !A || Jt(t, A, k);
					return /* @__PURE__ */ (0, v.jsxs)("article", {
						className: `entity-row ${i ? "" : "excluded"}`,
						children: [
							/* @__PURE__ */ (0, v.jsxs)("div", {
								className: "entity-identity",
								children: [
									/* @__PURE__ */ (0, v.jsx)("strong", { children: Kt(t, A) }),
									/* @__PURE__ */ (0, v.jsx)("code", { children: t.entity_id }),
									e.getEntity(t.entity_id)?.state === "unavailable" && /* @__PURE__ */ (0, v.jsx)("span", {
										className: "unavailable-state",
										children: "Unavailable"
									})
								]
							}),
							/* @__PURE__ */ (0, v.jsxs)("label", {
								className: "rename",
								children: ["HomeOS name", /* @__PURE__ */ (0, v.jsx)("input", {
									value: r?.displayName ?? "",
									onChange: (e) => Se(t.entity_id, { displayName: e.target.value }),
									placeholder: "Use HA name",
									disabled: !o
								})]
							}),
							/* @__PURE__ */ (0, v.jsx)("button", {
								type: "button",
								className: "include-button",
								"aria-pressed": i,
								onClick: () => Se(t.entity_id, { included: !i }),
								disabled: !o,
								children: i ? "Included" : "Excluded"
							}),
							/* @__PURE__ */ (0, v.jsx)("button", {
								type: "button",
								className: "reset-button",
								onClick: () => Ee(t),
								disabled: !o || !r,
								children: "Reset override"
							}),
							/* @__PURE__ */ (0, v.jsxs)("div", {
								className: "reorder",
								children: [/* @__PURE__ */ (0, v.jsx)("button", {
									type: "button",
									"aria-label": `Move ${Kt(t, A)} up`,
									onClick: () => N(t.entity_id, -1),
									disabled: !o || n === 0,
									children: "↑"
								}), /* @__PURE__ */ (0, v.jsx)("button", {
									type: "button",
									"aria-label": `Move ${Kt(t, A)} down`,
									onClick: () => N(t.entity_id, 1),
									disabled: !o || n === de.length - 1,
									children: "↓"
								})]
							})
						]
					}, t.entity_id);
				}
			}, be),
			/* @__PURE__ */ (0, v.jsxs)("div", {
				className: "save-bar",
				children: [/* @__PURE__ */ (0, v.jsxs)("span", { children: [de.length, " shown · rendered on demand"] }), /* @__PURE__ */ (0, v.jsx)("button", {
					type: "button",
					onClick: async () => {
						if (n && o) {
							g("Saving…");
							try {
								let t = await e.saveConfiguration(n.revision, n.configuration);
								r(t), g(`Saved revision ${t.revision}.`);
							} catch (e) {
								g(`Save failed: ${String(e)}`);
							}
						}
					},
					disabled: !o || !n,
					children: "Save changes"
				})]
			})
		]
	});
}
function Kt(e, t) {
	return (t ? qt(e, t)?.displayName : void 0) || e.name || e.original_name || e.entity_id;
}
function qt(e, t) {
	return t.entityOverrides[he(e, t.entityReferences)];
}
function Jt(e, t, n) {
	let r = qt(e, t);
	return r ? r.included : !(t.newDevicePolicy === "ask" && n.includes(e.entity_id));
}
function Yt(e) {
	return [...new Set(e.filter(Boolean))].sort();
}
function Xt(e, t, n) {
	let r = t.devices.find((t) => t.id === e.device_id), i = e.area_id ?? r?.area_id ?? void 0, a = t.areas.find((e) => e.area_id === i), o = n.getEntity(e.entity_id), s = typeof o?.attributes.device_class == "string" ? o.attributes.device_class : void 0;
	return {
		entityId: e.entity_id,
		domain: e.entity_id.split(".")[0] ?? "",
		labelIds: Yt([...e.labels ?? [], ...r?.labels ?? []]),
		...i ? { areaId: i } : {},
		...a?.floor_id ? { floorId: a.floor_id } : {},
		...s ? { deviceClass: s } : {},
		capabilities: oe(o)
	};
}
// src/shell/phase-zero.css?inline
var Zt = ":root{color:#17202a;background:#eef3f8;font-family:system-ui,sans-serif}*{box-sizing:border-box}body{margin:0}main{max-width:850px;margin:0 auto;padding:32px 20px 64px}header{margin-bottom:24px}h1{margin:4px 0 8px;font-size:clamp(2rem,5vw,3.5rem)}h2{margin-top:0}.eyebrow{color:#315c8c;text-transform:uppercase;letter-spacing:.08em;font-weight:700}.mode,.status,section{border-radius:12px;margin:16px 0;padding:16px}.mode{font-weight:800}.mode.mock{color:#4b3100;background:#ffe29a;border:2px solid #986500}.mode.home-assistant{color:#063b2d;background:#bcebdc;border:2px solid #16805f}.status{background:#dbe9f8}section{background:#fff;box-shadow:0 2px 12px #243b5314}dl{gap:8px;display:grid}dl div{grid-template-columns:minmax(140px,1fr) 2fr;gap:16px;display:grid}dt{text-transform:capitalize;font-weight:700}dd{overflow-wrap:anywhere;margin:0}label{margin:12px 0 6px;font-weight:700;display:block}input,textarea,button{font:inherit;min-height:44px}input,textarea{border:1px solid #718096;border-radius:8px;width:100%;padding:10px}textarea{resize:vertical;min-height:90px}button{color:#fff;cursor:pointer;background:#1769aa;border:0;border-radius:8px;margin-top:12px;padding:8px 16px;font-weight:700}button:disabled{opacity:.5;cursor:not-allowed}button:focus-visible,input:focus-visible,textarea:focus-visible{outline-offset:2px;outline:3px solid #f09d25}.actions{flex-wrap:wrap;gap:12px;display:flex}@media (width<=520px){dl div{grid-template-columns:1fr;gap:2px}main{padding:20px 12px 48px}}@media (prefers-reduced-motion:reduce){*,:before,:after{scroll-behavior:auto!important;transition:none!important;animation:none!important}}";
// src/shell/PhaseZeroPanel.tsx
function Qt({ adapter: e, onBack: t }) {
	let [, n] = (0, f.useState)(0), [r, i] = (0, f.useState)(), [a, o] = (0, f.useState)(), [s, c] = (0, f.useState)(), [l, u] = (0, f.useState)(""), [d, p] = (0, f.useState)(""), [m, h] = (0, f.useState)("Loading Phase 0 diagnostics…");
	(0, f.useEffect)(() => e.subscribe(() => n((e) => e + 1)), [e]), (0, f.useEffect)(() => {
		let t = !0;
		return Promise.all([
			e.getInfo(),
			e.getRegistries(),
			e.getConfiguration()
		]).then(([e, n, r]) => {
			t && (i(e), o(n), c(r), u(r.configuration.diagnosticNote), h("Diagnostics loaded."));
		}).catch((e) => t && h(`Load failed: ${String(e)}`)), () => {
			t = !1;
		};
	}, [e]);
	let g = async () => {
		if (s) try {
			let t = await e.saveDiagnosticNote(s.revision, l);
			c(t), h(`Configuration saved at revision ${t.revision}.`);
		} catch (e) {
			h(`Save failed: ${String(e)}`);
		}
	}, _ = async (t) => {
		if (!/^light\.[a-z0-9_]+$/.test(d)) {
			h("Enter a valid light.* entity ID.");
			return;
		}
		let n = t === "turn_on" ? "turn on" : "turn off";
		if (!window.confirm(`Explicit test permission required: ${n} ${d}?`)) return;
		let r = await e.callService({
			domain: "light",
			service: t,
			target: { entity_id: d }
		});
		h(r.success ? `${t} accepted; verify confirmed state for ${d}.` : `${t} failed: ${r.error}`);
	}, y = e.getStates(), b = e.getEntity(d);
	return /* @__PURE__ */ (0, v.jsxs)("main", { children: [
		/* @__PURE__ */ (0, v.jsx)("style", { children: Zt }),
		/* @__PURE__ */ (0, v.jsxs)("header", { children: [
			t && /* @__PURE__ */ (0, v.jsx)("button", {
				type: "button",
				className: "back-button",
				onClick: t,
				children: "‹ Settings"
			}),
			/* @__PURE__ */ (0, v.jsx)("p", {
				className: "eyebrow",
				children: "HomeOS · Phase 0"
			}),
			/* @__PURE__ */ (0, v.jsx)("h1", { children: "Technical validation" }),
			/* @__PURE__ */ (0, v.jsx)("p", { children: "This diagnostic surface preserves the validated Phase 0 tools." })
		] }),
		/* @__PURE__ */ (0, v.jsxs)("div", {
			className: `mode ${e.mode}`,
			children: ["Mode: ", e.mode === "mock" ? "STANDALONE MOCK — no real devices" : "HOME ASSISTANT"]
		}),
		/* @__PURE__ */ (0, v.jsx)("p", {
			role: "status",
			"aria-live": "polite",
			className: "status",
			children: m
		}),
		/* @__PURE__ */ (0, v.jsxs)("section", {
			"aria-labelledby": "connection-heading",
			children: [/* @__PURE__ */ (0, v.jsx)("h2", {
				id: "connection-heading",
				children: "Connection"
			}), /* @__PURE__ */ (0, v.jsxs)("dl", { children: [
				/* @__PURE__ */ (0, v.jsxs)("div", { children: [/* @__PURE__ */ (0, v.jsx)("dt", { children: "Adapter" }), /* @__PURE__ */ (0, v.jsx)("dd", { children: e.mode })] }),
				/* @__PURE__ */ (0, v.jsxs)("div", { children: [/* @__PURE__ */ (0, v.jsx)("dt", { children: "Authenticated by HA" }), /* @__PURE__ */ (0, v.jsx)("dd", { children: r?.authenticated ? "Yes" : "No / mock" })] }),
				/* @__PURE__ */ (0, v.jsxs)("div", { children: [/* @__PURE__ */ (0, v.jsx)("dt", { children: "HomeOS version" }), /* @__PURE__ */ (0, v.jsx)("dd", { children: r?.version ?? "Loading" })] }),
				/* @__PURE__ */ (0, v.jsxs)("div", { children: [/* @__PURE__ */ (0, v.jsx)("dt", { children: "States" }), /* @__PURE__ */ (0, v.jsx)("dd", { children: y.length })] })
			] })]
		}),
		/* @__PURE__ */ (0, v.jsxs)("section", {
			"aria-labelledby": "registry-heading",
			children: [/* @__PURE__ */ (0, v.jsx)("h2", {
				id: "registry-heading",
				children: "Registry metadata"
			}), /* @__PURE__ */ (0, v.jsx)("dl", { children: [
				"entities",
				"devices",
				"areas",
				"floors",
				"labels"
			].map((e) => /* @__PURE__ */ (0, v.jsxs)("div", { children: [/* @__PURE__ */ (0, v.jsx)("dt", { children: e }), /* @__PURE__ */ (0, v.jsx)("dd", { children: a?.errors[e] ? `Unavailable: ${a.errors[e]}` : a?.[e].length ?? "Loading" })] }, e)) })]
		}),
		/* @__PURE__ */ (0, v.jsxs)("section", {
			"aria-labelledby": "storage-heading",
			children: [
				/* @__PURE__ */ (0, v.jsx)("h2", {
					id: "storage-heading",
					children: "Persistence probe"
				}),
				/* @__PURE__ */ (0, v.jsx)("label", {
					htmlFor: "note",
					children: "Diagnostic note (safe, non-sensitive)"
				}),
				/* @__PURE__ */ (0, v.jsx)("textarea", {
					id: "note",
					maxLength: 500,
					value: l,
					onChange: (e) => u(e.target.value),
					disabled: r?.isAdmin === !1
				}),
				r?.isAdmin === !1 && /* @__PURE__ */ (0, v.jsx)("p", { children: "Read-only: HomeOS configuration changes require a Home Assistant administrator." }),
				/* @__PURE__ */ (0, v.jsxs)("button", {
					type: "button",
					onClick: g,
					disabled: !s || r?.isAdmin === !1,
					children: ["Save revision ", s ? s.revision + 1 : "…"]
				})
			]
		}),
		/* @__PURE__ */ (0, v.jsxs)("section", {
			"aria-labelledby": "control-heading",
			children: [
				/* @__PURE__ */ (0, v.jsx)("h2", {
					id: "control-heading",
					children: "Explicit test-light control"
				}),
				/* @__PURE__ */ (0, v.jsx)("p", { children: "No entity is preselected. Use only an authorised, non-critical test light." }),
				/* @__PURE__ */ (0, v.jsx)("label", {
					htmlFor: "light-id",
					children: "Test light entity ID"
				}),
				/* @__PURE__ */ (0, v.jsx)("input", {
					id: "light-id",
					value: d,
					onChange: (e) => p(e.target.value.trim()),
					placeholder: "light.authorised_test",
					autoComplete: "off"
				}),
				/* @__PURE__ */ (0, v.jsxs)("p", { children: ["Confirmed state: ", /* @__PURE__ */ (0, v.jsx)("strong", { children: b?.state ?? "not found" })] }),
				/* @__PURE__ */ (0, v.jsxs)("div", {
					className: "actions",
					children: [/* @__PURE__ */ (0, v.jsx)("button", {
						type: "button",
						onClick: () => _("turn_on"),
						disabled: !d,
						children: "Turn on…"
					}), /* @__PURE__ */ (0, v.jsx)("button", {
						type: "button",
						onClick: () => _("turn_off"),
						disabled: !d,
						children: "Turn off…"
					})]
				})
			]
		})
	] });
}
// src/themes/theme.ts
var $t = {
	theme: "system",
	glass: "full"
};
function en(e) {
	let t = document.documentElement;
	t.dataset.homeosTheme = e.theme, t.dataset.homeosGlass = e.glass;
}
// src/shell/shell.css?inline
var tn = ":root,.homeos-shell,.homeos-route-root{color:var(--text-primary);background:var(--wallpaper);--space-1:4px;--space-2:8px;--space-3:12px;--space-4:16px;--space-6:24px;--space-8:32px;--radius-card:24px;--radius-icon:22%;--touch-target:44px;--transition:.22s;--blur:20px;--text-primary:#f7fbff;--text-secondary:#c5d2e1;--text-muted:#91a2b5;--accent:#84caff;--accent-strong:#2599ed;--focus:#ffd166;--surface:#11213794;--surface-strong:#111f32c7;--edge:#fff3;--wallpaper:linear-gradient(#04111e2e,#04111e24),url(/homeos_static/wallpapers/homeos-alpine-dusk-landscape.jpg) center/cover no-repeat fixed;--lightningcss-light: ;--lightningcss-dark:initial;color-scheme:dark;font-family:ui-rounded,-apple-system,BlinkMacSystemFont,SF Pro Display,Segoe UI,sans-serif}:root[data-homeos-theme=light],.homeos-shell[data-homeos-theme=light],.homeos-route-root[data-homeos-theme=light]{--text-primary:#132034;--text-secondary:#3f5269;--text-muted:#65788f;--surface:#ffffff9e;--surface-strong:#ffffffdb;--edge:#ffffffbf;--wallpaper:linear-gradient(#ffffff1f,#ffffff14),url(/homeos_static/wallpapers/homeos-alpine-dawn-landscape.jpg) center/cover no-repeat fixed;--lightningcss-light:initial;--lightningcss-dark: ;color-scheme:light}@media (prefers-color-scheme:light){:root[data-homeos-theme=system],.homeos-shell[data-homeos-theme=system],.homeos-route-root[data-homeos-theme=system]{--text-primary:#132034;--text-secondary:#3f5269;--text-muted:#65788f;--surface:#ffffff9e;--surface-strong:#ffffffdb;--edge:#ffffffbf;--wallpaper:linear-gradient(#ffffff1f,#ffffff14),url(/homeos_static/wallpapers/homeos-alpine-dawn-landscape.jpg) center/cover no-repeat fixed;--lightningcss-light:initial;--lightningcss-dark: ;color-scheme:light}}:root[data-homeos-glass=reduced],.homeos-shell[data-homeos-glass=reduced],.homeos-route-root[data-homeos-glass=reduced]{--blur:8px;--surface:#142337d1}:root[data-homeos-glass=opaque],.homeos-shell[data-homeos-glass=opaque],.homeos-route-root[data-homeos-glass=opaque]{--blur:0px;--surface:#182a41;--surface-strong:#122136}:root[data-homeos-wallpaper=aurora]{--wallpaper:radial-gradient(circle at 12% 10%,#1a8f85 0,transparent 42%),radial-gradient(circle at 85% 30%,#694f9e 0,transparent 38%),linear-gradient(145deg,#071d29,#16263e)}:root[data-homeos-wallpaper=sunset]{--wallpaper:radial-gradient(circle at 75% 12%,#d46b66 0,transparent 42%),radial-gradient(circle at 18% 45%,#6b3c73 0,transparent 42%),linear-gradient(145deg,#20152b,#17243b)}:root[data-homeos-wallpaper=midnight]{--wallpaper:radial-gradient(circle at 50% -10%,#263f64 0,transparent 45%),linear-gradient(160deg,#050a12,#101b2d 70%,#070b14)}*{box-sizing:border-box}@media (width<=599px){:root,.homeos-shell,.homeos-route-root{--wallpaper:linear-gradient(#04111e29,#04111e1f),url(/homeos_static/wallpapers/homeos-alpine-dusk-portrait.jpg) center/cover no-repeat fixed}:root[data-homeos-theme=light],.homeos-shell[data-homeos-theme=light],.homeos-route-root[data-homeos-theme=light]{--wallpaper:linear-gradient(#ffffff17,#ffffff0d),url(/homeos_static/wallpapers/homeos-alpine-dawn-portrait.jpg) center/cover no-repeat fixed}}@media (width<=599px) and (prefers-color-scheme:light){:root[data-homeos-theme=system],.homeos-shell[data-homeos-theme=system],.homeos-route-root[data-homeos-theme=system]{--wallpaper:linear-gradient(#ffffff17,#ffffff0d),url(/homeos_static/wallpapers/homeos-alpine-dawn-portrait.jpg) center/cover no-repeat fixed}}body{min-width:320px;min-height:100vh;margin:0}.homeos-route-root{min-height:100vh;color:var(--text-primary);background:var(--wallpaper)}.app-route{isolation:isolate;background:var(--surface-strong);position:relative}.app-route:before{content:\"\";z-index:-2;background:var(--wallpaper);filter:blur(9px)saturate(92%);position:fixed;inset:-24px;transform:scale(1.018)}.app-route:after{content:\"\";z-index:-1;pointer-events:none;background:#040d1b1a;position:fixed;inset:0}.app-route[data-homeos-glass=reduced]:before{filter:blur(4px)saturate(96%)}.app-route[data-homeos-glass=opaque]:before{background:var(--surface-strong);filter:none;transform:none}.app-route[data-homeos-glass=opaque]:after{background:0 0}button,input,textarea{font:inherit}button{min-height:var(--touch-target)}button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible,summary:focus-visible{outline:3px solid var(--focus);outline-offset:3px}.homeos-shell{background:var(--wallpaper);min-height:100vh;color:var(--text-primary);transition:color var(--transition), background var(--transition);background-attachment:fixed}.skip-link{z-index:20;color:#111;background:#fff;border-radius:12px;padding:10px 14px;position:fixed;top:8px;left:8px;transform:translateY(-160%)}.skip-link:focus{transform:translateY(0)}.sidebar{z-index:10;background:var(--surface-strong);border-right:1px solid var(--edge);width:92px;-webkit-backdrop-filter:blur(var(--blur)) saturate(140%);backdrop-filter:blur(var(--blur)) saturate(140%);flex-direction:column;align-items:center;gap:28px;padding:24px 12px;display:flex;position:fixed;inset:0 auto 0 0}.brand-mark{border-radius:var(--radius-icon);color:#07223a;background:linear-gradient(145deg,#91d4ff,#278ad0);place-items:center;width:48px;height:48px;font-size:1.35rem;font-weight:900;display:grid;box-shadow:inset 0 1px #fffa,0 10px 30px #00152d66}.sidebar nav{gap:12px;width:100%;display:grid}.sidebar button,.bottom-nav button{color:var(--text-secondary);cursor:pointer;transition:background var(--transition),color var(--transition),transform var(--transition);background:0 0;border:0;border-radius:16px}.sidebar button{justify-items:center;gap:4px;padding:9px 4px;font-size:.72rem;display:grid}.sidebar button span:first-child{font-size:1.35rem}.sidebar button.active,.bottom-nav button.active{background:color-mix(in srgb,var(--accent) 22%,transparent);color:var(--text-primary)}.connection-dot{color:var(--text-muted);text-align:center;justify-items:center;gap:6px;margin-top:auto;font-size:.65rem;display:grid}.connection-dot span{background:#f1bc57;border-radius:50%;width:9px;height:9px;box-shadow:0 0 0 4px #f1bc5722}.connection-dot.online span{background:#6ee7a8;box-shadow:0 0 0 4px #6ee7a822}.shell-content{width:min(1180px,100%);margin-inline:auto;padding:clamp(18px,4vw,48px)}.hero{max-width:760px;margin-bottom:32px}.eyebrow{color:var(--accent);letter-spacing:.14em;text-transform:uppercase;margin:0 0 6px;font-size:.72rem;font-weight:800}.hero h1{letter-spacing:-.055em;margin:0;font-size:clamp(2.4rem,7vw,5rem);line-height:.98}.hero p:last-child{color:var(--text-secondary);font-size:clamp(1rem,2vw,1.2rem)}.glass-surface{border:1px solid var(--edge);border-radius:var(--radius-card);background:var(--surface);-webkit-backdrop-filter:blur(var(--blur)) saturate(145%);backdrop-filter:blur(var(--blur)) saturate(145%);padding:clamp(20px,3vw,30px);position:relative;overflow:hidden;box-shadow:inset 0 1px #ffffff1f,0 20px 60px #0010202e}.glass-surface:before{content:\"\";pointer-events:none;background:linear-gradient(145deg,#ffffff14,#0000 38%);position:absolute;inset:0}.summary{justify-content:space-between;align-items:center;gap:20px;margin-bottom:14px;display:flex}.manage-callout{border:1px solid var(--edge);background:var(--surface);width:100%;color:var(--text-primary);text-align:left;cursor:pointer;-webkit-backdrop-filter:blur(var(--blur));backdrop-filter:blur(var(--blur));border-radius:18px;justify-content:space-between;align-items:center;gap:16px;margin-bottom:40px;padding:16px 20px;display:flex}.manage-callout span:first-child{gap:3px;display:grid}.manage-callout small{color:var(--text-secondary)}.summary h2,.settings-shell h2{margin:4px 0 0;font-size:clamp(1.45rem,3vw,2rem)}.status-chip,.phase-label{border:1px solid var(--edge);color:var(--text-secondary);background:#ffffff0e;border-radius:999px;padding:7px 11px;font-size:.75rem}.section-heading{justify-content:space-between;align-items:end;margin-bottom:18px;display:flex}.section-heading h2{margin:0;font-size:1.8rem}.section-heading>span{color:var(--text-muted)}.app-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;display:grid}.app-tile{border:1px solid var(--edge);border-radius:var(--radius-card);background:var(--surface);min-height:190px;color:var(--text-primary);text-align:left;cursor:pointer;-webkit-backdrop-filter:blur(var(--blur));backdrop-filter:blur(var(--blur));transition:transform var(--transition),background var(--transition);flex-direction:column;align-items:flex-start;gap:8px;padding:20px;display:flex;position:relative}.app-tile:hover{background:color-mix(in srgb,var(--surface) 85%,white 15%);transform:translateY(-3px)}.app-icon{border-radius:var(--radius-icon);background:linear-gradient(145deg,var(--app-icon-start,#86d5ff),var(--app-icon-end,#267fc4));width:58px;height:58px;color:var(--app-icon-foreground,white);box-shadow:inset 0 1px #fff9,0 12px 25px var(--app-icon-shadow,#00142a55);place-items:center;margin-bottom:8px;font-size:1.8rem;display:grid}.app-icon ha-icon{--mdc-icon-size:35px;filter:drop-shadow(0 2px 2px var(--app-glyph-shadow,transparent))}.app-name{font-size:1.05rem;font-weight:800}.app-description{color:var(--text-secondary);font-size:.82rem;line-height:1.35}.phase-label{margin-top:auto;padding:4px 8px;font-size:.65rem}.settings-shell{max-width:850px}.settings-shell>.glass-surface{margin-bottom:18px}.settings-shell fieldset{border:0;margin:24px 0 0;padding:0}.settings-shell legend{margin-bottom:10px;font-weight:750}.segmented{border:1px solid var(--edge);background:#00000016;border-radius:16px;grid-template-columns:repeat(3,1fr);gap:6px;padding:5px;display:grid}.segmented button{color:var(--text-secondary);text-transform:capitalize;cursor:pointer;background:0 0;border:0;border-radius:12px}.segmented button[aria-pressed=true]{background:var(--surface-strong);color:var(--text-primary);box-shadow:0 4px 16px #0010202b}.row-action{border:1px solid var(--edge);width:100%;color:var(--text-primary);cursor:pointer;text-align:left;background:#ffffff0a;border-radius:16px;justify-content:space-between;align-items:center;margin-top:18px;padding:12px 14px;display:flex}.version{color:var(--text-muted);font-size:.78rem}.bottom-nav{display:none}.fatal-error{background:var(--wallpaper);min-height:100vh;color:var(--text-primary);place-content:center;padding:32px;display:grid}.back-button{color:inherit;background:0 0;border:1px solid;margin:0 0 20px}.manager-shell{min-height:100vh;color:var(--text-primary);background:var(--wallpaper);padding:clamp(24px,5vw,64px)}.manager-shell>.hero{margin-bottom:20px}.manager-status,.manager-tools,.group-editor,.entity-list,.save-bar{max-width:1180px;margin-inline:auto}.manager-status{color:var(--text-secondary)}.manager-tools,.group-editor{border:1px solid var(--edge);border-radius:var(--radius-card);background:var(--surface);-webkit-backdrop-filter:blur(var(--blur));backdrop-filter:blur(var(--blur));margin-bottom:16px;padding:20px}.manager-tools{grid-template-columns:minmax(240px,1fr) auto;align-items:end;gap:16px;display:grid}.manager-tools label,.rename{gap:6px;font-size:.78rem;font-weight:700;display:grid}.manager-tools input,.group-create input,.rename input{border:1px solid var(--edge);min-height:44px;color:var(--text-primary);background:#0002;border-radius:12px;padding:10px 12px}.group-editor h2{margin:4px 0 16px}.group-create{gap:8px;display:flex}.group-create input{flex:1}.group-create button,.save-bar button{background:var(--accent-strong);color:#fff;border:0;border-radius:12px;padding:8px 18px;font-weight:800}.group-editor details{border-top:1px solid var(--edge);padding:12px 0}.group-editor summary{cursor:pointer;font-weight:800}.group-editor summary span{color:var(--text-muted)}.membership-grid{grid-template-columns:repeat(3,1fr);gap:8px;max-height:280px;padding:12px 0;display:grid;overflow:auto}.membership-grid label{align-items:center;gap:8px;font-size:.8rem;display:flex}.entity-list{gap:8px;padding-bottom:88px;display:grid}.entity-row{border:1px solid var(--edge);background:var(--surface);-webkit-backdrop-filter:blur(var(--blur));backdrop-filter:blur(var(--blur));border-radius:18px;grid-template-columns:minmax(180px,1.2fr) minmax(180px,1fr) auto auto;align-items:center;gap:14px;padding:14px 16px;display:grid}.entity-row.excluded{opacity:.68}.entity-identity{gap:4px;min-width:0;display:grid}.entity-identity code{color:var(--text-muted);text-overflow:ellipsis;overflow:hidden}.include-button,.reorder button{border:1px solid var(--edge);color:var(--text-primary);background:#ffffff0b;border-radius:12px}.include-button[aria-pressed=true]{background:#2d9d6d55}.reorder{gap:5px;display:flex}.reorder button{width:44px}.save-bar{z-index:12;border:1px solid var(--edge);background:var(--surface-strong);-webkit-backdrop-filter:blur(var(--blur));backdrop-filter:blur(var(--blur));border-radius:18px;justify-content:space-between;align-items:center;padding:12px 16px;display:flex;position:fixed;inset:auto 20px 18px;box-shadow:0 14px 40px #0006}.manager-status,.policy-editor{max-width:1180px;margin-inline:auto}.manager-tools{grid-template-columns:repeat(4,minmax(140px,1fr))}.manager-tools label,.policy-editor label{gap:6px;font-size:.78rem;font-weight:700;display:grid}.manager-tools select,.policy-editor select{border:1px solid var(--edge);background:var(--surface-strong);min-height:44px;color:var(--text-primary);border-radius:12px;padding:10px 12px}.bulk-actions{gap:8px;display:flex}.bulk-actions button,.policy-editor button{border:1px solid var(--edge);min-height:44px;color:var(--text-primary);background:#ffffff0d;border-radius:12px;padding:8px 12px}.policy-editor{border:1px solid var(--edge);border-radius:var(--radius-card);background:var(--surface);-webkit-backdrop-filter:blur(var(--blur));backdrop-filter:blur(var(--blur));grid-template-columns:1fr 180px 180px 1fr auto;align-items:end;gap:16px;margin-bottom:16px;padding:20px;display:grid}.policy-editor h2{margin:4px 0 0}.rule-preview{display:grid}.rule-preview strong{font-size:1.7rem}.rule-preview span,.policy-editor>p{color:var(--text-secondary);font-size:.78rem}.policy-editor ul,.policy-editor>p{grid-column:1/-1}.new-device-policy{border:1px solid var(--edge);border-radius:var(--radius-card);background:var(--surface);max-width:1180px;-webkit-backdrop-filter:blur(var(--blur));backdrop-filter:blur(var(--blur));grid-template-columns:1fr minmax(220px,280px);align-items:end;gap:16px;margin:0 auto 16px;padding:20px;display:grid}.new-device-policy h2{margin:4px 0 0}.new-device-policy label{gap:6px;font-size:.78rem;font-weight:700;display:grid}.new-device-policy select{border:1px solid var(--edge);background:var(--surface-strong);min-height:44px;color:var(--text-primary);border-radius:12px;padding:10px 12px}.new-device-policy>p,.new-entity-list{grid-column:1/-1}.new-device-policy>p{color:var(--text-secondary);margin:0;font-size:.82rem}.new-entity-list{gap:8px;display:grid}.new-entity-list article{border-top:1px solid var(--edge);grid-template-columns:1fr auto auto;align-items:center;gap:8px;padding:10px 0;display:grid}.new-entity-list span{gap:3px;min-width:0;display:grid}.new-entity-list code{color:var(--text-muted);text-overflow:ellipsis;overflow:hidden}.new-entity-list button{border:1px solid var(--edge);min-height:40px;color:var(--text-primary);background:#ffffff0d;border-radius:12px;padding:7px 11px}.missing-entities{border-radius:var(--radius-card);background:var(--surface);max-width:1180px;-webkit-backdrop-filter:blur(var(--blur));backdrop-filter:blur(var(--blur));border:1px solid #d99a3d88;margin:0 auto 16px;padding:20px}.missing-entities h2{margin:4px 0 8px}.missing-entities p{color:var(--text-secondary)}.missing-entities code{color:var(--text-primary)}@media (width<=1023px){.app-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.manager-tools,.policy-editor{grid-template-columns:repeat(2,1fr)}}@media (width<=599px){.shell-content{width:100%;margin:0;padding:18px 12px 88px}.hero h1{font-size:3rem}.summary{flex-direction:column;align-items:flex-start}.app-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.app-tile{min-height:170px;padding:16px}.app-icon{width:52px;height:52px}.segmented{grid-template-columns:1fr}.manager-shell{padding:24px 12px 100px}.manager-tools,.policy-editor,.new-device-policy{grid-template-columns:1fr}.policy-editor ul,.policy-editor>p,.new-device-policy>p,.new-entity-list{grid-column:1}.new-entity-list article{grid-template-columns:1fr 1fr}.new-entity-list article span{grid-column:1/-1}.entity-row{grid-template-columns:1fr auto}.rename{grid-column:1/-1}.membership-grid{grid-template-columns:1fr}.save-bar{inset:auto 10px 10px}.save-bar span{font-size:.72rem}}.entity-row{grid-template-columns:minmax(180px,1.2fr) minmax(180px,1fr) auto auto auto}.include-button,.reset-button,.reorder button{min-height:44px}.reset-button{border:1px solid var(--edge);color:var(--text-primary);background:#ffffff0b;border-radius:12px}.unavailable-state{background:#a94a4555;border-radius:999px;width:max-content;padding:2px 7px;font-size:.7rem;font-weight:800}.missing-entities ul{gap:8px;padding:0;list-style:none;display:grid}.missing-entities li{grid-template-columns:minmax(180px,1fr) minmax(240px,2fr) auto;align-items:center;gap:10px;display:grid}.missing-entities select,.missing-entities button{border:1px solid var(--edge);background:var(--surface-strong);min-height:44px;color:var(--text-primary);border-radius:12px}@media (width<=599px){.entity-row{grid-template-columns:1fr auto}.missing-entities li{grid-template-columns:1fr}}@media (prefers-reduced-motion:reduce){*,:before,:after{scroll-behavior:auto!important;transition:none!important;animation:none!important}}.virtual-list{overscroll-behavior:contain;scrollbar-gutter:stable;position:relative;overflow:auto}.virtual-list:focus-visible{outline:3px solid var(--focus);outline-offset:3px}.virtual-list-space{width:100%;position:relative}.virtual-list-item{padding-bottom:8px;position:absolute;inset:0 0 auto}.entity-list.virtual-list{max-width:1180px;margin-inline:auto;padding-bottom:0;display:block}.entity-list .entity-row{min-height:100%}.membership-grid.virtual-list{padding:0;display:block}.membership-grid .virtual-list-item{padding:4px 0}.membership-grid .virtual-list-item label{min-height:40px;padding:0 4px}";
// src/home-screen/folder-management.ts
function nn(e) {
	return new Set(e.items.flatMap((e) => e.type === "folder" ? e.appIds : []));
}
function rn(e) {
	let t = nn(e);
	return e.items.filter((e) => e.type !== "app" || !t.has(e.appId));
}
function an(e, t, n, r, i) {
	let a = e.pages.find((e) => e.id === t), o = r.trim(), s = a ? nn(a) : /* @__PURE__ */ new Set(), c = a?.items.filter((t) => t.type === "app" && !e.dock.includes(t.id) && !s.has(t.appId)) ?? [], l = [...new Set(i)].filter((e) => c.some((t) => t.appId === e)), u = c.find((e) => e.appId === l[0]);
	if (!a || !o || !u || l.length === 0 || a.items.some((e) => e.id === n)) return e;
	let d = {
		id: n,
		type: "folder",
		name: o,
		appIds: l,
		position: { ...u.position }
	};
	return fn(e, {
		...a,
		items: [...a.items, d]
	});
}
function on(e, t, n, r) {
	let i = r.trim();
	return i ? dn(e, t, n, (e) => ({
		...e,
		name: i
	})) : e;
}
function sn(e, t, n) {
	let r = e.pages.find((e) => e.id === t);
	return !r || !r.items.some((e) => e.id === n && e.type === "folder") ? e : fn(e, {
		...r,
		items: r.items.filter((e) => e.id !== n)
	});
}
function cn(e, t, n, r) {
	let i = e.pages.find((e) => e.id === t), a = i?.items.some((t) => t.type === "app" && t.appId === r && !e.dock.includes(t.id));
	return !i || !a ? e : fn(e, {
		...i,
		items: i.items.map((e) => e.type === "folder" && e.id !== n ? {
			...e,
			appIds: e.appIds.filter((e) => e !== r)
		} : e)
	}, n, (e) => e.appIds.includes(r) ? e : {
		...e,
		appIds: [...e.appIds, r]
	});
}
function ln(e, t, n, r) {
	return dn(e, t, n, (e) => ({
		...e,
		appIds: e.appIds.filter((e) => e !== r)
	}));
}
function un(e, t, n, r, i) {
	return dn(e, t, n, (e) => {
		let t = e.appIds.indexOf(r), n = i === "up" ? t - 1 : t + 1;
		if (t < 0 || n < 0 || n >= e.appIds.length) return e;
		let a = [...e.appIds];
		return [a[t], a[n]] = [a[n], a[t]], {
			...e,
			appIds: a
		};
	});
}
function dn(e, t, n, r) {
	let i = e.pages.find((e) => e.id === t);
	return !i || !i.items.some((e) => e.id === n && e.type === "folder") ? e : fn(e, i, n, r);
}
function fn(e, t, n, r) {
	let i = n && r ? {
		...t,
		items: t.items.map((e) => e.id === n && e.type === "folder" ? r(e) : e)
	} : t;
	return {
		...e,
		pages: e.pages.map((e) => e.id === i.id ? i : e)
	};
}
// src/home-screen/layout-engine.ts
function pn(e, t = "medium") {
	if (e < 600) {
		let n = e < 360 ? {
			small: 54,
			medium: 64,
			large: 70
		} : e < 400 ? {
			small: 58,
			medium: 70,
			large: 78
		} : {
			small: 64,
			medium: 78,
			large: 90
		}, r = Math.max(0, e - 40);
		return Math.max(2, Math.min(6, Math.floor((r + 16) / (n[t] + 16))));
	}
	return e < 1024 ? 6 : e < 1440 ? 8 : 12;
}
function mn(e, t) {
	return e.x < t.x + t.width && e.x + e.width > t.x && e.y < t.y + t.height && e.y + e.height > t.y;
}
function hn(e, t, n, r) {
	return En(t, n) && !e.some((e) => e.id !== r && mn(e.position, t));
}
function gn(e, t, n, r, i) {
	let a = Tn(n, r);
	if (!On(a, i) && hn(e, a, r, t.id)) return Dn(t, a);
	let o = Math.max(a.y + e.length * 4 + 8, 16);
	for (let n = 1; n <= o + r; n += 1) {
		let s = [];
		for (let e = 0; e <= o; e += 1) for (let t = 0; t <= r - a.width; t += 1) Math.abs(t - a.x) + Math.abs(e - a.y) === n && s.push({
			...a,
			x: t,
			y: e
		});
		s.sort((e, t) => e.y - t.y || e.x - t.x);
		let c = s.find((n) => !On(n, i) && hn(e, n, r, t.id));
		if (c) return Dn(t, c);
	}
	return Dn(t, {
		...a,
		x: 0,
		y: o + 1
	});
}
function _n(e, t, n) {
	return [...e].sort((e, t) => e.position.y - t.position.y || e.position.x - t.position.x || e.id.localeCompare(t.id)).reduce((e, r) => {
		let i = Math.min(r.position.width, n), a = Math.max(1, t - r.position.width), o = Math.max(0, n - i), s = Math.round(r.position.x / a * o);
		return [...e, gn(e, r, {
			...r.position,
			x: s,
			width: i
		}, n)];
	}, []);
}
function vn(e, t, n) {
	return t === n ? [...e] : e.map((e) => {
		let r = Math.min(e.position.width, n), i = Math.max(1, t - e.position.width), a = Math.max(0, n - r);
		return Dn(e, {
			...e.position,
			x: Math.round(e.position.x / i * a),
			width: r
		});
	});
}
function yn(e, t, n, r, i) {
	let a = _n(e, r, i).find((e) => e.id !== t && mn(e.position, n));
	return a ? e.find((e) => e.id === a.id) : void 0;
}
function bn(e, t, n, r, i, a) {
	let o = _n(e, i, a), s = o.find((e) => e.id === t);
	if (!s || s.position.width !== 1 || s.position.height !== 1) return [...e];
	let c = s.position.y * a + s.position.x, l = r * a + n;
	if (c === l) return [...e];
	let u = /* @__PURE__ */ new Map();
	for (let e of o) if (e.id !== t) for (let t = e.position.y; t < e.position.y + e.position.height; t += 1) for (let n = e.position.x; n < e.position.x + e.position.width; n += 1) u.set(t * a + n, e);
	let d = u.get(l);
	if (!d) {
		let o = a === 1 ? 0 : Math.round(n / (a - 1) * (i - 1));
		return e.map((e) => e.id === t ? Dn(e, {
			...e.position,
			x: o,
			y: r
		}) : e);
	}
	if (d.position.width !== 1 || d.position.height !== 1) return [...e];
	let f = (Math.max(r, ...o.map((e) => e.position.y + e.position.height - 1)) + 2) * a - 1, p = (e) => {
		for (let t = l + e; t >= 0 && t <= f; t += e) {
			let e = u.get(t);
			if (!e) return t;
			if (e.position.width !== 1 || e.position.height !== 1) return;
		}
	}, m = p(-1), h = p(1), g = c < l ? -1 : 1, _ = [m, h].filter((e) => e !== void 0);
	if (_.length === 0) return [...e];
	_.sort((e, t) => Math.abs(e - l) - Math.abs(t - l) || (Math.sign(e - l) === g ? -1 : 1));
	let v = _[0], y = /* @__PURE__ */ new Map();
	if (v > l) for (let e = v; e > l; --e) {
		let t = u.get(e - 1);
		t && y.set(t.id, e);
	}
	else for (let e = v; e < l; e += 1) {
		let t = u.get(e + 1);
		t && y.set(t.id, e);
	}
	return y.set(t, l), e.map((e) => {
		let t = y.get(e.id);
		if (t === void 0) return e;
		let n = t % a, r = Math.floor(t / a), o = a === 1 ? 0 : Math.round(n / (a - 1) * (i - 1));
		return Dn(e, {
			...e.position,
			x: o,
			y: r
		});
	});
}
function xn(e, t, n, r) {
	let i = e.find((e) => e.id === t);
	if (!i) return [...e];
	let a = n === "left" ? [-1, 0] : n === "right" ? [1, 0] : n === "up" ? [0, -1] : [0, 1], o = gn(e, i, {
		...i.position,
		x: i.position.x + a[0],
		y: i.position.y + a[1]
	}, r, i.position);
	return e.map((e) => e.id === t ? o : e);
}
function Sn(e, t, n, r, i) {
	let a = e.find((e) => e.id === t);
	if (!a) return [...e];
	let o = Tn({
		...a.position,
		x: n,
		y: r
	}, i), s = e.filter((e) => e.id !== t && mn(e.position, o));
	if (s.some((e) => e.position.width !== a.position.width || e.position.height !== a.position.height)) return [...e];
	let c = [...e.filter((e) => e.id !== t && !s.some((t) => t.id === e.id)), Dn(a, o)];
	for (let e of s) c.push(gn(c, e, a.position, i));
	let l = new Map(c.map((e) => [e.id, e]));
	return e.map((e) => l.get(e.id) ?? e);
}
function Cn(e, t, n) {
	let r = Number.isFinite(e) && e > 0 ? e : t;
	return (Number.isFinite(r) && r > 0 ? r : 1) + (Number.isFinite(n) && n > 0 ? n : 0);
}
function wn(e, t, n, r, i) {
	let a = e.find((e) => e.id === t);
	if (!a) return [...e];
	let o = Tn({
		...a.position,
		width: n,
		height: r
	}, i);
	return hn(e, o, i, t) ? e.map((e) => e.id === t ? Dn(a, o) : e) : [...e];
}
function Tn(e, t) {
	let n = Math.max(1, Math.min(Math.trunc(e.width), t)), r = Math.max(1, Math.min(Math.trunc(e.height), 12));
	return {
		x: Math.max(0, Math.min(Math.trunc(e.x), t - n)),
		y: Math.max(0, Math.trunc(e.y)),
		width: n,
		height: r
	};
}
function En(e, t) {
	return Number.isInteger(e.x) && Number.isInteger(e.y) && Number.isInteger(e.width) && Number.isInteger(e.height) && e.x >= 0 && e.y >= 0 && e.width >= 1 && e.height >= 1 && e.x + e.width <= t;
}
function Dn(e, t) {
	return {
		...e,
		position: t
	};
}
function On(e, t) {
	return !!(t && e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height);
}
function kn(e) {
	let t = /* @__PURE__ */ new Set(["climate", "switches"]), n = [...e.filter((e) => !t.has(e.id)), ...e.filter((e) => t.has(e.id))].map((e, t) => ({
		id: `app-${e.id}`,
		type: "app",
		appId: e.id,
		position: {
			x: Math.round(t % 4 / 3 * 11),
			y: Math.floor(t / 4),
			width: 1,
			height: 1
		}
	})), r = [...t].map((e) => `app-${e}`).filter((e) => n.some((t) => t.id === e));
	return {
		pages: [{
			id: "main",
			name: "Home",
			items: n
		}],
		dock: r,
		columns: 12
	};
}
// src/home-screen/page-management.ts
function An(e, t, n) {
	let r = n.trim();
	return !r || e.pages.some((e) => e.id === t) ? e : {
		...e,
		pages: [...e.pages, {
			id: t,
			name: r,
			items: []
		}]
	};
}
function jn(e, t, n) {
	let r = n.trim();
	return r ? {
		...e,
		pages: e.pages.map((e) => e.id === t ? {
			...e,
			name: r
		} : e)
	} : e;
}
function Mn(e, t, n) {
	let r = e.pages.findIndex((e) => e.id === t), i = n === "left" ? r - 1 : r + 1;
	if (r < 0 || i < 0 || i >= e.pages.length) return e;
	let a = [...e.pages];
	return [a[r], a[i]] = [a[i], a[r]], {
		...e,
		pages: a
	};
}
function Nn(e, t, n, r, i) {
	if (n === r) return e;
	let a = e.pages.find((e) => e.id === n), o = e.pages.find((e) => e.id === r), s = a?.items.find((e) => e.id === t);
	if (!a || !o || !s || e.dock.includes(t)) return e;
	let c = gn(o.items, s, s.position, i);
	return {
		...e,
		pages: e.pages.map((e) => e.id === n ? {
			...e,
			items: e.items.filter((e) => e.id !== t)
		} : e.id === r ? {
			...e,
			items: [...e.items, c]
		} : e)
	};
}
function Pn(e, t, n) {
	if (e.pages.length <= 1) return e;
	let r = e.pages.find((e) => e.id === t), i = e.pages.filter((e) => e.id !== t);
	if (!r || i.length === e.pages.length) return e;
	let a = i[0], o = r.items.reduce((e, t) => ({
		...e,
		items: [...e.items, gn(e.items, t, t.position, n)]
	}), a);
	return {
		...e,
		pages: i.map((e) => e.id === a.id ? o : e)
	};
}
// src/home-screen/launcher-management.ts
function Fn(e, t, n, r, i) {
	if (e.pages.some((e) => e.items.some((e) => e.type === "app" && e.appId === r))) return e;
	let a = e.pages.find((e) => e.id === t);
	if (!a) return e;
	let o = {
		x: 0,
		y: a.items.reduce((e, t) => Math.max(e, t.position.y + t.position.height), 0),
		width: 1,
		height: 1
	}, s = {
		id: n,
		type: "app",
		appId: r,
		position: o
	};
	return Rn(e, t, [...a.items, gn(a.items, s, o, i)]);
}
function In(e, t) {
	let n = e.pages.flatMap((e) => e.items).find((e) => e.id === t);
	return !n || n.type !== "app" ? e : {
		...e,
		dock: e.dock.filter((e) => e !== t),
		pages: e.pages.map((e) => ({
			...e,
			items: e.items.filter((e) => e.id !== t).map((e) => e.type === "folder" ? {
				...e,
				appIds: e.appIds.filter((e) => e !== n.appId)
			} : e).filter((e) => e.type !== "folder" || e.appIds.length > 0)
		}))
	};
}
function Ln(e, t, n, r = 6) {
	let i = e.pages.flatMap((e) => e.items).find((e) => e.id === t);
	return !i || i.type !== "app" || n === e.dock.includes(t) || n && e.dock.length >= r ? e : {
		...e,
		dock: n ? [...e.dock, t] : e.dock.filter((e) => e !== t)
	};
}
function Rn(e, t, n) {
	return {
		...e,
		pages: e.pages.map((e) => e.id === t ? {
			...e,
			items: n
		} : e)
	};
}
// src/widgets/registry.tsx
A();
function zn({ configuration: e }) {
	let t = e.showSeconds === !0, n = e.hour12 !== !1, [r, i] = (0, f.useState)(() => /* @__PURE__ */ new Date());
	return (0, f.useEffect)(() => {
		let e = window.setInterval(() => i(/* @__PURE__ */ new Date()), t ? 1e3 : 3e4);
		return () => window.clearInterval(e);
	}, [t]), /* @__PURE__ */ (0, v.jsxs)("div", {
		className: "clock-widget",
		children: [/* @__PURE__ */ (0, v.jsx)("time", {
			dateTime: r.toISOString(),
			children: new Intl.DateTimeFormat(void 0, {
				hour: "numeric",
				minute: "2-digit",
				second: t ? "2-digit" : void 0,
				hour12: n
			}).format(r)
		}), /* @__PURE__ */ (0, v.jsx)("span", { children: new Intl.DateTimeFormat(void 0, {
			weekday: "long",
			day: "numeric",
			month: "short"
		}).format(r) })]
	});
}
function Bn(e) {
	let [t, n] = (0, f.useState)(!1), [r, i] = (0, f.useState)("");
	return {
		pending: t,
		message: r,
		run: async (r, a) => {
			if (t) return;
			n(!0), i("");
			let o = await e.callService(r);
			n(!1), i(o.success ? a : o.error || "Action failed");
		}
	};
}
function Vn(e, t) {
	let n = typeof e.entityId == "string" ? e.entityId : "";
	return {
		entityId: n,
		entity: t.getEntity(n),
		name: typeof e.name == "string" && e.name.trim() ? e.name.trim() : void 0
	};
}
function Hn({ configuration: e, adapter: t, interactive: n }) {
	let { entityId: r, entity: i, name: a } = Vn(e, t), { pending: o, message: s, run: c } = Bn(t), l = typeof i?.attributes.brightness == "number" ? Math.round(i.attributes.brightness / 2.55) : 0, [u, d] = (0, f.useState)(), p = u ?? l;
	if (!i) return /* @__PURE__ */ (0, v.jsx)(Gn, {
		name: a || r || "Light",
		state: r ? "Entity not found" : "Choose an entity",
		error: !0
	});
	let m = i.state === "unavailable" || i.state === "unknown", h = oe(i).includes("brightness"), g = !n || m || o, _ = () => void c({
		domain: "light",
		service: i.state === "on" ? "turn_off" : "turn_on",
		target: { entity_id: r }
	}, "Command sent"), y = () => void c({
		domain: "light",
		service: "turn_on",
		target: { entity_id: r },
		data: { brightness_pct: p }
	}, "Brightness sent");
	return /* @__PURE__ */ (0, v.jsxs)("div", {
		className: "control-widget light-widget",
		children: [
			/* @__PURE__ */ (0, v.jsxs)("div", { children: [/* @__PURE__ */ (0, v.jsx)("strong", { children: a || Jn(i) }), /* @__PURE__ */ (0, v.jsx)("span", { children: m ? "Unavailable" : i.state === "on" ? "On" : "Off" })] }),
			/* @__PURE__ */ (0, v.jsx)("button", {
				type: "button",
				"aria-label": `${i.state === "on" ? "Turn off" : "Turn on"} ${a || Jn(i)}`,
				"aria-pressed": i.state === "on",
				disabled: g,
				onClick: _,
				children: o ? "…" : i.state === "on" ? "On" : "Off"
			}),
			h && /* @__PURE__ */ (0, v.jsxs)("label", { children: [
				"Brightness ",
				/* @__PURE__ */ (0, v.jsx)("input", {
					type: "range",
					min: "1",
					max: "100",
					value: p || 1,
					disabled: g,
					"aria-label": `${a || Jn(i)} brightness`,
					onChange: (e) => d(Number(e.target.value)),
					onPointerUp: y,
					onKeyUp: y
				}),
				/* @__PURE__ */ (0, v.jsxs)("span", { children: [p, "%"] })
			] }),
			s && /* @__PURE__ */ (0, v.jsx)("small", {
				role: s === "Action failed" ? "alert" : "status",
				children: s
			})
		]
	});
}
function Un({ configuration: e, adapter: t, interactive: n }) {
	let { entityId: r, entity: i, name: a } = Vn(e, t), { pending: o, message: s, run: c } = Bn(t);
	if (!i) return /* @__PURE__ */ (0, v.jsx)(Gn, {
		name: a || r || "Climate",
		state: r ? "Entity not found" : "Choose an entity",
		error: !0
	});
	let l = i.state === "unavailable" || i.state === "unknown", u = Kn(i.attributes.current_temperature), d = Kn(i.attributes.temperature), f = Kn(i.attributes.min_temp) ?? 7, p = Kn(i.attributes.max_temp) ?? 35, m = Kn(i.attributes.target_temp_step) ?? .5, h = typeof i.attributes.temperature_unit == "string" ? i.attributes.temperature_unit : "°", g = (e) => {
		if (d === void 0) return;
		let t = Math.min(p, Math.max(f, Math.round((d + e * m) / m) * m));
		c({
			domain: "climate",
			service: "set_temperature",
			target: { entity_id: r },
			data: { temperature: t }
		}, "Temperature sent");
	};
	return /* @__PURE__ */ (0, v.jsxs)("div", {
		className: "control-widget climate-widget",
		children: [
			/* @__PURE__ */ (0, v.jsxs)("div", { children: [/* @__PURE__ */ (0, v.jsx)("strong", { children: a || Jn(i) }), /* @__PURE__ */ (0, v.jsx)("span", { children: l ? "Unavailable" : i.state })] }),
			/* @__PURE__ */ (0, v.jsxs)("div", {
				className: "climate-readings",
				children: [/* @__PURE__ */ (0, v.jsxs)("span", { children: ["Current ", /* @__PURE__ */ (0, v.jsxs)("b", { children: [u ?? "—", u !== void 0 && h] })] }), /* @__PURE__ */ (0, v.jsxs)("span", { children: ["Target ", /* @__PURE__ */ (0, v.jsxs)("b", { children: [d ?? "—", d !== void 0 && h] })] })]
			}),
			/* @__PURE__ */ (0, v.jsxs)("div", {
				className: "stepper",
				"aria-label": `${a || Jn(i)} target temperature`,
				children: [/* @__PURE__ */ (0, v.jsx)("button", {
					type: "button",
					"aria-label": "Decrease target temperature",
					disabled: !n || l || o || d === void 0 || d <= f,
					onClick: () => g(-1),
					children: "−"
				}), /* @__PURE__ */ (0, v.jsx)("button", {
					type: "button",
					"aria-label": "Increase target temperature",
					disabled: !n || l || o || d === void 0 || d >= p,
					onClick: () => g(1),
					children: "+"
				})]
			}),
			s && /* @__PURE__ */ (0, v.jsx)("small", {
				role: "status",
				children: s
			})
		]
	});
}
function Wn({ configuration: e, adapter: t, interactive: n }) {
	let { entityId: r, entity: i, name: a } = Vn(e, t), { pending: o, message: s, run: c } = Bn(t);
	if (!i) return /* @__PURE__ */ (0, v.jsx)(Gn, {
		name: a || r || "Scene",
		state: r ? "Entity not found" : "Choose an entity",
		error: !0
	});
	let l = i.state === "unavailable" || i.state === "unknown";
	return /* @__PURE__ */ (0, v.jsxs)("div", {
		className: "control-widget scene-widget",
		children: [
			/* @__PURE__ */ (0, v.jsxs)("div", { children: [/* @__PURE__ */ (0, v.jsx)("strong", { children: a || Jn(i) }), /* @__PURE__ */ (0, v.jsx)("span", { children: l ? "Unavailable" : "Ready" })] }),
			/* @__PURE__ */ (0, v.jsx)("button", {
				type: "button",
				disabled: !n || l || o,
				onClick: () => void c({
					domain: "scene",
					service: "turn_on",
					target: { entity_id: r }
				}, "Scene activated"),
				children: o ? "Activating…" : "Activate"
			}),
			s && /* @__PURE__ */ (0, v.jsx)("small", {
				role: "status",
				children: s
			})
		]
	});
}
function Gn({ name: e, state: t, error: n = !1 }) {
	return /* @__PURE__ */ (0, v.jsxs)("div", {
		className: `entity-widget-state ${n ? "widget-error" : "unavailable"}`,
		role: "status",
		children: [/* @__PURE__ */ (0, v.jsx)("strong", { children: e }), /* @__PURE__ */ (0, v.jsx)("span", { children: t })]
	});
}
function Kn(e) {
	return typeof e == "number" && Number.isFinite(e) ? e : void 0;
}
function qn({ configuration: e, adapter: t }) {
	let n = typeof e.entityId == "string" ? e.entityId : "", r = t.getEntity(n), i = typeof e.name == "string" ? e.name.trim() : "";
	if (!r) return /* @__PURE__ */ (0, v.jsxs)("div", {
		className: "entity-widget-state widget-error",
		role: "status",
		children: [/* @__PURE__ */ (0, v.jsx)("strong", { children: i || n || "Entity" }), /* @__PURE__ */ (0, v.jsx)("span", { children: n ? "Entity not found" : "Choose an entity" })]
	});
	let a = i || Jn(r);
	if (r.state === "unavailable" || r.state === "unknown") return /* @__PURE__ */ (0, v.jsxs)("div", {
		className: "entity-widget-state unavailable",
		role: "status",
		children: [/* @__PURE__ */ (0, v.jsx)("strong", { children: a }), /* @__PURE__ */ (0, v.jsx)("span", { children: r.state === "unknown" ? "Unknown" : "Unavailable" })]
	});
	let o = typeof r.attributes.unit_of_measurement == "string" ? r.attributes.unit_of_measurement : "";
	return /* @__PURE__ */ (0, v.jsxs)("div", {
		className: "entity-widget-state",
		children: [/* @__PURE__ */ (0, v.jsx)("strong", { children: a }), /* @__PURE__ */ (0, v.jsxs)("span", {
			className: "entity-widget-value",
			children: [r.state, o && /* @__PURE__ */ (0, v.jsxs)("small", { children: [" ", o] })]
		})]
	});
}
function Jn(e) {
	return typeof e.attributes.friendly_name == "string" ? e.attributes.friendly_name : e.entity_id;
}
function Yn(e) {
	return typeof e.entityId == "string" && (!e.entityId || e.entityId.includes(".")) && typeof e.name == "string" && e.name.length <= 80;
}
var Xn = [{
	width: 2,
	height: 1
}, {
	width: 2,
	height: 2
}], Zn = [
	{
		id: "clock",
		name: "Clock",
		description: "Local time and date",
		icon: "◷",
		defaultSize: {
			width: 2,
			height: 1
		},
		supportedSizes: [
			{
				width: 2,
				height: 1
			},
			{
				width: 2,
				height: 2
			},
			{
				width: 4,
				height: 1
			}
		],
		defaultConfiguration: {
			showSeconds: !1,
			hour12: !0
		},
		validateConfiguration: (e) => typeof e.showSeconds == "boolean" && typeof e.hour12 == "boolean",
		component: zn
	},
	{
		id: "light",
		name: "Light",
		description: "Toggle and brightness",
		icon: "◌",
		defaultSize: {
			width: 2,
			height: 2
		},
		supportedSizes: [
			{
				width: 2,
				height: 1
			},
			{
				width: 2,
				height: 2
			},
			{
				width: 4,
				height: 2
			}
		],
		defaultConfiguration: {
			entityId: "",
			name: ""
		},
		validateConfiguration: Yn,
		supportsEntity: (e) => e.entity_id.startsWith("light."),
		component: Hn
	},
	{
		id: "climate",
		name: "Climate",
		description: "Temperature and target",
		icon: "◐",
		defaultSize: {
			width: 2,
			height: 2
		},
		supportedSizes: [{
			width: 2,
			height: 2
		}, {
			width: 4,
			height: 2
		}],
		defaultConfiguration: {
			entityId: "",
			name: ""
		},
		validateConfiguration: Yn,
		supportsEntity: (e) => e.entity_id.startsWith("climate."),
		component: Un
	},
	{
		id: "scene",
		name: "Scene",
		description: "Activate a scene",
		icon: "▶",
		defaultSize: {
			width: 2,
			height: 1
		},
		supportedSizes: [{
			width: 2,
			height: 1
		}, {
			width: 2,
			height: 2
		}],
		defaultConfiguration: {
			entityId: "",
			name: ""
		},
		validateConfiguration: Yn,
		supportsEntity: (e) => e.entity_id.startsWith("scene."),
		component: Wn
	},
	{
		id: "sensor",
		name: "Sensor",
		description: "Live sensor reading",
		icon: "◉",
		defaultSize: {
			width: 2,
			height: 1
		},
		supportedSizes: [...Xn],
		defaultConfiguration: {
			entityId: "",
			name: ""
		},
		validateConfiguration: Yn,
		supportsEntity: (e) => e.entity_id.startsWith("sensor.") || e.entity_id.startsWith("binary_sensor."),
		component: qn
	},
	{
		id: "battery",
		name: "Battery",
		description: "Battery level and status",
		icon: "▰",
		defaultSize: {
			width: 2,
			height: 1
		},
		supportedSizes: [...Xn],
		defaultConfiguration: {
			entityId: "",
			name: ""
		},
		validateConfiguration: Yn,
		supportsEntity: (e) => e.attributes.device_class === "battery",
		component: qn
	},
	{
		id: "generic",
		name: "Generic Entity",
		description: "State from any entity",
		icon: "◇",
		defaultSize: {
			width: 2,
			height: 1
		},
		supportedSizes: [...Xn],
		defaultConfiguration: {
			entityId: "",
			name: ""
		},
		validateConfiguration: Yn,
		supportsEntity: () => !0,
		component: qn
	}
];
function Qn(e) {
	return Zn.find((t) => t.id === e);
}
var $n = class extends f.Component {
	state = { failed: !1 };
	static getDerivedStateFromError() {
		return { failed: !0 };
	}
	componentDidCatch() {}
	render() {
		return this.state.failed ? /* @__PURE__ */ (0, v.jsxs)("div", {
			className: "widget-error",
			role: "alert",
			children: [this.props.name, " could not be displayed."]
		}) : this.props.children;
	}
};
// src/widgets/widget-management.ts
function er(e, t, n, r, i) {
	let a = e.pages.find((e) => e.id === t);
	if (!a || a.items.some((e) => e.id === n)) return e;
	let o = {
		x: 0,
		y: a.items.reduce((e, t) => Math.max(e, t.position.y + t.position.height), 0),
		...r.defaultSize
	}, s = {
		id: n,
		type: "widget",
		widgetType: r.id,
		configuration: structuredClone(r.defaultConfiguration),
		position: o
	}, c = gn(a.items, s, o, i);
	return ar(e, t, [...a.items, c]);
}
function tr(e, t, n, r, i) {
	return i.validateConfiguration(r) ? ir(e, t, n, (e) => ({
		...e,
		configuration: structuredClone(r)
	})) : e;
}
function nr(e, t, n, r, i, a, o) {
	if (!a.supportedSizes.some((e) => e.width === r && e.height === i)) return e;
	let s = e.pages.find((e) => e.id === t);
	if (!s) return e;
	let c = wn(s.items, n, r, i, o);
	return c.every((e, t) => e === s.items[t]) ? e : ar(e, t, c);
}
function rr(e, t, n) {
	let r = e.pages.find((e) => e.id === t);
	return !r || !r.items.some((e) => e.id === n && e.type === "widget") ? e : ar(e, t, r.items.filter((e) => e.id !== n));
}
function ir(e, t, n, r) {
	let i = e.pages.find((e) => e.id === t);
	return !i || !i.items.some((e) => e.id === n && e.type === "widget") ? e : ar(e, t, i.items.map((e) => e.id === n && e.type === "widget" ? r(e) : e));
}
function ar(e, t, n) {
	return {
		...e,
		pages: e.pages.map((e) => e.id === t ? {
			...e,
			items: n
		} : e)
	};
}
// src/home-screen/home-screen.css?inline
var or = ".home-layout{min-height:calc(100vh - 96px)}.home-layout .sr-only{clip:rect(0,0,0,0)!important;white-space:nowrap!important;border:0!important;width:1px!important;height:1px!important;margin:-1px!important;padding:0!important;position:absolute!important;overflow:hidden!important}.home-layout .section-heading{align-items:center}.edit-layout,.edit-toolbar button,.page-tabs button{border:1px solid var(--edge);background:var(--surface);color:var(--text-primary);border-radius:14px;padding:8px 14px}.home-layout-status{min-height:1.3em;color:var(--text-muted);font-size:.78rem}.home-grid{--home-row-height:112px;grid-template-columns:repeat(var(--home-columns),minmax(0,1fr));grid-auto-rows:var(--home-row-height);gap:14px;min-height:112px;display:grid}.home-launcher{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;min-width:0;position:relative}.launcher-button{width:100%;min-width:44px;height:100%;min-height:44px;color:var(--text-primary);-webkit-tap-highlight-color:transparent;background:0 0;border:0;border-radius:18px;align-content:center;place-items:center;gap:7px;display:grid}.launcher-button *{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-user-drag:none}.app-icon-wrap{place-items:center;display:grid;position:relative}.launcher-button .app-icon{isolation:isolate;position:relative}.launcher-button .app-icon:after{content:\"\";z-index:0;border:1.5px solid color-mix(in srgb,var(--pickup-ring,var(--accent)) 70%,white);border-radius:calc(var(--radius-icon) + 1px);opacity:0;pointer-events:none;position:absolute;inset:-1px}.launcher-button .app-icon ha-icon{z-index:1;position:relative}.launcher-button .app-icon{width:58px;height:58px;margin:0}.launcher-name{text-overflow:ellipsis;white-space:nowrap;max-width:100%;font-size:.76rem;font-weight:800;overflow:hidden}.home-layout[data-show-labels=false] .launcher-name{display:none}.home-layout[data-icon-size=small] .launcher-button .app-icon{width:46px;height:46px}.home-layout[data-icon-size=large] .launcher-button .app-icon{width:70px;height:70px}.app-badge{border:2px solid var(--surface-strong);color:#fff;background:#e24355;border-radius:999px;place-items:center;min-width:22px;min-height:22px;padding:2px 6px;font-size:.67rem;font-weight:900;display:grid;position:absolute;top:-7px;right:-9px}.home-layout.editing .home-launcher:not(.dragging) .app-icon-wrap,.home-layout.editing .home-launcher:not(.dragging) .folder-icon{transform-origin:50% 70%;animation:.24s ease-in-out infinite alternate launcher-jiggle}.home-layout.editing .home-launcher:nth-child(2n):not(.dragging) .app-icon-wrap,.home-layout.editing .home-launcher:nth-child(2n):not(.dragging) .folder-icon{animation-direction:alternate-reverse;animation-delay:-.12s}@keyframes launcher-jiggle{0%{transform:rotate(-1.1deg)}to{transform:rotate(1.1deg)}}@keyframes launcher-pickup-ring{0%{opacity:.58;transform:scale(1)}72%{opacity:.2}to{opacity:0;transform:scale(1.18)}}@media (prefers-reduced-motion:reduce){.home-layout.editing .home-launcher:not(.dragging) .app-icon-wrap,.home-layout.editing .home-launcher:not(.dragging) .folder-icon{outline:2px solid color-mix(in srgb,var(--focus) 55%,transparent);outline-offset:3px;animation:none}.home-layout.editing .home-launcher.pickup-feedback .app-icon:after{opacity:.48;animation:none;transform:scale(1.08)}}.home-layout.editing .home-launcher{touch-action:none}.home-layout.editing .home-launcher:not(.dock-launcher){cursor:grab}.home-layout.editing .home-launcher.dragging,.home-layout.editing .home-widget.dragging{z-index:20;cursor:grabbing;opacity:.9;transform:translate(var(--drag-x),var(--drag-y));filter:drop-shadow(0 16px 18px #00000047);transition:none}.home-layout.editing .home-launcher.dragging .launcher-button{transition:transform .16s cubic-bezier(.2,.8,.25,1);transform:scale(1.08)}.home-layout.editing .home-widget.dragging{transform:translate(var(--drag-x),var(--drag-y)) scale(1.08)}.home-layout.editing .home-launcher.pickup-feedback .app-icon:after{animation:.65s cubic-bezier(.2,.7,.25,1) launcher-pickup-ring}.home-grid.is-dragging{cursor:grabbing}.grid-drop-preview{z-index:1;width:100%;aspect-ratio:var(--item-width,1) / var(--item-height,1);border:2px solid color-mix(in srgb,var(--focus) 72%,white);background:color-mix(in srgb,var(--focus) 14%,transparent);box-shadow:0 0 0 4px color-mix(in srgb,var(--focus) 9%,transparent);box-sizing:border-box;pointer-events:none;border-radius:20px;align-self:start;transition:grid-column .14s,grid-row .14s}.launcher-moves{z-index:2;pointer-events:none;grid-template-columns:repeat(2,1fr);gap:2px;display:grid;position:absolute;inset:4px}.launcher-moves button{background:var(--surface-strong);min-height:32px;color:var(--text-primary);pointer-events:auto;opacity:.9;border:0;border-radius:9px}.launcher-edit-bar{z-index:1000;top:max(14px,env(safe-area-inset-top));right:max(14px,env(safe-area-inset-right));pointer-events:none;justify-content:flex-end;gap:8px;height:44px;margin:0;display:flex;position:fixed;overflow:visible}.launcher-edit-bar button{pointer-events:auto;border:1px solid color-mix(in srgb,var(--edge) 75%,transparent);background:color-mix(in srgb,var(--surface-strong) 88%,transparent);width:44px;height:44px;color:var(--text-primary);-webkit-backdrop-filter:blur(var(--blur));backdrop-filter:blur(var(--blur));border-radius:999px;place-items:center;padding:0;font-size:1.45rem;font-weight:800;line-height:1;display:grid;box-shadow:0 8px 24px #0000002e}.launcher-edit-bar .done-layout{background:var(--accent-strong);color:#fff}.edit-details{margin-top:12px}.edit-toolbar{border:1px solid var(--edge);background:var(--surface-strong);-webkit-backdrop-filter:blur(var(--blur));backdrop-filter:blur(var(--blur));border-radius:18px;justify-content:flex-end;gap:8px;margin:0 0 16px;padding:10px;display:flex}.edit-toolbar .primary{background:var(--accent-strong);color:#fff}.page-tabs{gap:8px;margin-bottom:16px;display:flex}.page-dots{justify-content:center;gap:8px;margin:14px 0 4px;display:flex}.page-dots button{background:color-mix(in srgb,var(--text-primary) 35%,transparent);border:0;border-radius:999px;width:9px;min-width:9px;height:9px;min-height:9px;padding:0}.page-dots button[aria-selected=true]{background:var(--text-primary);width:22px}.launcher-gallery{border:1px solid var(--edge);background:var(--surface);border-radius:20px;gap:10px;margin:0 0 16px;padding:14px;display:grid}.launcher-gallery>div:last-child{grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;display:grid}.launcher-gallery button{border:1px solid var(--edge);background:var(--surface-strong);color:var(--text-primary);border-radius:14px;justify-items:center;gap:4px;padding:10px;display:grid}.launcher-gallery button:disabled{opacity:.55}.launcher-gallery .app-icon{margin:0}.launcher-gallery small{color:var(--text-muted);text-align:center;font-size:.68rem}.page-tabs button[aria-selected=true]{background:var(--accent-strong)}.page-editor{border:1px solid var(--edge);background:var(--surface);border-radius:18px;grid-template-columns:minmax(150px,1fr) repeat(4,auto);gap:8px;margin:0 0 16px;padding:12px;display:grid}.appearance-editor{border:1px solid var(--edge);background:var(--surface);border-radius:20px;grid-template-columns:repeat(4,minmax(130px,1fr));gap:10px;margin:0 0 16px;padding:14px;display:grid}.appearance-editor>div:first-child,.badge-apps{grid-column:1/-1}.appearance-editor label{color:var(--text-muted);gap:5px;font-size:.75rem;font-weight:800;display:grid}.appearance-editor select{border:1px solid var(--edge);background:var(--surface-strong);min-height:40px;color:var(--text-primary);border-radius:10px;padding:7px 10px}.badge-apps{grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:6px;display:grid}.badge-apps label{align-items:center;gap:6px;display:flex}.page-editor label{color:var(--text-muted);gap:4px;font-size:.72rem;font-weight:800;display:grid}.page-editor input,.page-editor button,.move-page-select{border:1px solid var(--edge);background:var(--surface-strong);min-height:36px;color:var(--text-primary);border-radius:10px;padding:7px 10px}.move-page-select{z-index:3;width:calc(100% - 8px);font-size:.7rem;position:absolute;bottom:4px;left:4px;right:4px}.launcher-actions{z-index:4;gap:3px;display:grid;position:absolute;inset:auto 4px 4px}.launcher-actions button{border:1px solid var(--edge);background:var(--surface-strong);min-height:30px;color:var(--text-primary);border-radius:8px;font-size:.62rem}.move-page-select+.launcher-actions{bottom:42px}.launcher-actions:has(+.move-page-select){bottom:42px}.home-layout.editing:not(.customizing) .launcher-actions,.home-layout.editing:not(.customizing) .move-page-select,.home-layout.editing:not(.customizing) .widget-edit{display:none}.home-layout.editing:not(.customizing) .launcher-moves{clip-path:inset(50%);white-space:nowrap;width:1px;height:1px;overflow:hidden}.folder-editor,.folder-contents{border:1px solid var(--edge);background:var(--surface);border-radius:20px;margin:0 0 16px;padding:14px}.folder-editor{gap:10px;display:grid}.folder-editor input,.folder-editor select,.folder-editor button,.folder-contents button{border:1px solid var(--edge);background:var(--surface-strong);min-height:36px;color:var(--text-primary);border-radius:10px;padding:7px 10px}.folder-candidates{flex-wrap:wrap;gap:10px;display:flex}.folder-candidates label{align-items:center;gap:6px;display:flex}.folder-icon{background:var(--accent-soft);border-radius:14px;grid-template-columns:repeat(2,22px);grid-auto-rows:22px;gap:3px;padding:7px;font-size:.9rem;display:grid}.selected-folder-editor{border-top:1px solid var(--edge);grid-template-columns:1fr auto auto;gap:8px;padding-top:10px;display:grid}.selected-folder-editor h4,.selected-folder-editor ol{grid-column:1/-1}.selected-folder-editor li{grid-template-columns:1fr auto auto auto;align-items:center;gap:6px;margin-bottom:6px;display:grid}.folder-apps{grid-template-columns:repeat(auto-fit,minmax(90px,1fr));gap:10px;display:grid}.folder-apps button{place-items:center;gap:6px;display:grid}.widget-gallery{border:1px solid var(--edge);background:var(--surface);border-radius:20px;gap:12px;margin:0 0 16px;padding:14px;display:grid}.widget-gallery-grid{grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;display:grid}.widget-gallery-grid>button{text-align:left;border:1px solid var(--edge);background:var(--surface-strong);color:var(--text-primary);border-radius:14px;grid-template-columns:auto 1fr;gap:3px 8px;padding:12px;display:grid}.widget-gallery-grid>button span{grid-row:1/3;font-size:1.5rem}.widget-gallery-grid small{color:var(--text-muted)}.home-widget{border:1px solid var(--edge);background:var(--surface);min-width:0;color:var(--text-primary);-webkit-backdrop-filter:blur(var(--blur));backdrop-filter:blur(var(--blur));border-radius:24px;place-items:center;display:grid;position:relative;overflow:hidden}.clock-widget{place-items:center;gap:4px;display:grid}.clock-widget time{letter-spacing:-.04em;font-size:clamp(1.5rem,4vw,2.7rem);font-weight:800}.clock-widget span{color:var(--text-muted);font-size:.78rem}.entity-widget-state{text-align:center;place-items:center;gap:8px;padding:14px;display:grid}.entity-widget-state strong{text-overflow:ellipsis;white-space:nowrap;max-width:100%;overflow:hidden}.entity-widget-value{letter-spacing:-.04em;font-size:clamp(1.6rem,4vw,2.8rem);font-weight:800;line-height:1}.entity-widget-value small{color:var(--text-muted);letter-spacing:0;font-size:.45em}.entity-widget-state.unavailable{color:var(--text-muted)}.control-widget{align-content:center;gap:10px;width:100%;height:100%;padding:14px;display:grid}.control-widget>div:first-child{justify-content:space-between;align-items:center;gap:8px;display:flex}.control-widget>div:first-child span,.control-widget small{color:var(--text-muted);font-size:.72rem}.control-widget>button,.stepper button{border:1px solid var(--edge);background:var(--surface-strong);min-height:42px;color:var(--text-primary);border-radius:13px}.light-widget>button[aria-pressed=true]{background:color-mix(in srgb,#ffd166 45%,var(--surface-strong))}.light-widget label{grid-template-columns:auto 1fr auto;align-items:center;gap:8px;font-size:.72rem;display:grid}.light-widget input{min-width:0;accent-color:var(--accent)}.climate-readings{grid-template-columns:1fr 1fr;gap:8px;display:grid}.climate-readings span{color:var(--text-muted);font-size:.7rem;display:grid}.climate-readings b{color:var(--text-primary);font-size:1.35rem}.stepper{grid-template-columns:1fr 1fr;gap:8px;display:grid}.scene-widget>button{background:color-mix(in srgb,var(--accent-strong) 70%,var(--surface))}.widget-edit{z-index:3;border:1px solid var(--edge);background:var(--surface-strong);min-height:32px;color:var(--text-primary);border-radius:9px;position:absolute;bottom:8px;left:8px;right:8px}.selected-widget-editor{border-top:1px solid var(--edge);grid-template-columns:repeat(auto-fit,minmax(150px,auto));gap:10px;padding-top:10px;display:grid}.selected-widget-editor h4{grid-column:1/-1}.selected-widget-editor label{align-items:center;gap:7px;display:flex}.selected-widget-editor select,.selected-widget-editor input,.selected-widget-editor button{border:1px solid var(--edge);background:var(--surface-strong);min-height:36px;color:var(--text-primary);border-radius:10px;padding:7px 10px}.widget-sizes{flex-wrap:wrap;gap:6px;display:flex}.widget-sizes button[aria-pressed=true]{background:var(--accent-strong);color:#fff}.widget-error{color:var(--danger,#b42318);padding:12px}.home-dock{border:1px solid var(--edge);background:var(--surface-strong);width:min(520px,100%);-webkit-backdrop-filter:blur(var(--blur));backdrop-filter:blur(var(--blur));border-radius:24px;justify-content:center;gap:12px;margin:22px auto 0;padding:12px;display:flex}.home-dock.accepting-drop{border-color:color-mix(in srgb,var(--focus) 70%,var(--edge));box-shadow:0 0 0 4px color-mix(in srgb,var(--focus) 10%,transparent)}.dock-drop-preview{border:2px dashed color-mix(in srgb,var(--focus) 75%,white);background:color-mix(in srgb,var(--focus) 12%,transparent);border-radius:20px;flex:0 96px;height:88px}.dock-launcher{flex:0 96px;height:88px}.dock-launcher .launcher-name{display:none}.home-placeholder{border:1px solid var(--edge);background:var(--surface);color:var(--text-secondary);border-radius:22px;place-items:center;display:grid}@media (width<=599px){.home-grid{--home-row-height:100px;gap:6px 10px}.home-layout[data-icon-size=small] .launcher-button .app-icon{width:64px;height:64px}.home-layout[data-icon-size=medium] .launcher-button .app-icon{width:78px;height:78px}.home-layout[data-icon-size=large] .launcher-button .app-icon{width:90px;height:90px}.home-layout[data-icon-size=small] .launcher-button .app-icon ha-icon{--mdc-icon-size:38px}.home-layout[data-icon-size=medium] .launcher-button .app-icon ha-icon{--mdc-icon-size:47px}.home-layout[data-icon-size=large] .launcher-button .app-icon ha-icon{--mdc-icon-size:54px}.launcher-button{gap:5px}.launcher-name{font-size:.84rem}.folder-icon{border-radius:20px;grid-template-columns:repeat(2,27px);grid-auto-rows:27px;gap:4px;padding:10px}.app-badge{min-width:24px;min-height:24px;font-size:.72rem;top:-6px;right:-7px}.home-dock{gap:8px;margin-bottom:14px;padding:10px;position:relative}.dock-launcher{flex-basis:104px;height:100px}.edit-toolbar{flex-wrap:wrap}.edit-toolbar button{flex:1}.page-editor{grid-template-columns:1fr 1fr}.page-editor label{grid-column:1/-1}.appearance-editor{grid-template-columns:1fr 1fr}.home-layout[data-icon-size=small] .home-grid{--home-row-height:88px}.home-layout[data-icon-size=large] .home-grid{--home-row-height:114px}.home-layout[data-icon-size=small] .dock-launcher{height:88px}.home-layout[data-icon-size=large] .dock-launcher{height:114px}.home-layout[data-icon-size=small] .home-grid{--home-launcher-track:64px}.home-layout[data-icon-size=medium] .home-grid{--home-launcher-track:78px}.home-layout[data-icon-size=large] .home-grid{--home-launcher-track:90px}.home-grid{grid-template-columns:repeat(var(--home-columns),var(--home-launcher-track));box-sizing:border-box;justify-content:center;column-gap:16px;padding-inline:8px}.home-grid .app-icon-wrap,.home-grid .folder-icon,.home-grid .launcher-name{position:relative;left:-6px}.home-grid .app-icon-wrap,.home-grid .folder-icon{justify-self:start}.home-widget{width:100%;height:auto;aspect-ratio:var(--item-width) / var(--item-height);align-self:start}}@media (width<=399px){.home-layout[data-icon-size=small] .home-grid{--home-launcher-track:58px}.home-layout[data-icon-size=medium] .home-grid{--home-launcher-track:70px}.home-layout[data-icon-size=large] .home-grid{--home-launcher-track:78px}.home-layout[data-icon-size=small] .launcher-button .app-icon{width:58px;height:58px}.home-layout[data-icon-size=medium] .launcher-button .app-icon{width:70px;height:70px}.home-layout[data-icon-size=large] .launcher-button .app-icon{width:78px;height:78px}}@media (width<=359px){.home-layout[data-icon-size=small] .home-grid{--home-launcher-track:54px}.home-layout[data-icon-size=medium] .home-grid{--home-launcher-track:64px}.home-layout[data-icon-size=large] .home-grid{--home-launcher-track:70px}.home-layout[data-icon-size=small] .launcher-button .app-icon{width:54px;height:54px}.home-layout[data-icon-size=medium] .launcher-button .app-icon{width:64px;height:64px}.home-layout[data-icon-size=large] .launcher-button .app-icon{width:70px;height:70px}}";
// src/home-screen/HomeScreen.tsx
function sr({ adapter: e, apps: t, onOpenApp: n }) {
	let [r, i] = (0, f.useState)(), [a, o] = (0, f.useState)(!1), [s, c] = (0, f.useState)(), [l, u] = (0, f.useState)(), [d, p] = (0, f.useState)(), [m, h] = (0, f.useState)(), [g, _] = (0, f.useState)([]), [y, b] = (0, f.useState)("main"), [x, S] = (0, f.useState)(!1), [ee, C] = (0, f.useState)(!1), [w, T] = (0, f.useState)("Loading layout…"), [E, te] = (0, f.useState)(() => window.innerWidth), [D, ne] = (0, f.useState)(), [re, ie] = (0, f.useState)(), [ae, oe] = (0, f.useState)({
		x: 0,
		y: 0
	}), [O, k] = (0, f.useState)(), [se, ce] = (0, f.useState)(), [A, le] = (0, f.useState)(""), [ue, de] = (0, f.useState)(""), [fe, pe] = (0, f.useState)(""), [me, he] = (0, f.useState)([]), [ge, _e] = (0, f.useState)(), [ve, ye] = (0, f.useState)(""), [j, M] = (0, f.useState)(), be = (0, f.useRef)(null), xe = (0, f.useRef)(null), Se = (0, f.useRef)(void 0), N = (0, f.useRef)({}), Ce = (0, f.useRef)(void 0), P = (0, f.useRef)(!1), we = (0, f.useRef)(void 0), Te = (0, f.useMemo)(() => kn(t), [t]);
	if ((0, f.useEffect)(() => {
		Promise.all([e.getConfiguration(), e.getInfo()]).then(([e, t]) => {
			let n = e.configuration.profiles[e.configuration.activeProfileId], r = br(hr(n && n.homeScreen.pages.some((e) => e.items.length > 0) ? n.homeScreen : Te));
			if (i(e), o(t.isAdmin), c(structuredClone(r)), u(structuredClone(r)), n) {
				let e = {
					...n.appearance,
					badgeApps: n.appearance.badgeApps ?? {}
				};
				p(structuredClone(e)), h(structuredClone(e));
			}
			b(r.pages[0]?.id ?? "main"), de(r.pages[0]?.name ?? "Home"), T(n?.homeScreen.pages.some((e) => e.items.length > 0) ? "Layout loaded." : "Recommended layout ready to save.");
		}).catch((e) => T(`Could not load layout: ${Sr(e)}`));
	}, [e, Te]), (0, f.useEffect)(() => {
		let e = () => te(window.innerWidth);
		return window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
	}, []), (0, f.useEffect)(() => {
		d && (document.documentElement.dataset.homeosWallpaper = d.wallpaper);
	}, [d]), !s || !d) return /* @__PURE__ */ (0, v.jsx)("p", {
		className: "home-layout-status",
		role: "status",
		children: w
	});
	let F = s.pages.find((e) => e.id === y) ?? s.pages[0], Ee = pn(E, d.iconSize), De = new Set(s.dock), Oe = se ?? F.items, ke = _n(rn({
		...F,
		items: Oe
	}).filter((e) => !De.has(e.id)), 12, Ee), Ae = D ? _n(rn(F).filter((e) => !De.has(e.id)), 12, Ee).find((e) => e.id === D)?.position : void 0, je = ke.map((e) => e.id === D && Ae ? {
		...e,
		position: Ae
	} : e), Me = s.pages.flatMap((e) => e.items), Ne = s.dock.map((e) => Me.find((t) => t.id === e)).filter((e) => !!e), Pe = (e) => {
		_((e) => [...e.slice(-19), {
			homeScreen: structuredClone(s),
			appearance: structuredClone(d)
		}]), c(e);
	}, Fe = (e) => {
		_((e) => [...e.slice(-19), {
			homeScreen: structuredClone(s),
			appearance: structuredClone(d)
		}]), p(e);
	}, Ie = (e, t) => {
		let n = s.pages.map((n) => n.id === F.id ? {
			...n,
			items: xn(n.items, e, t, 12)
		} : n);
		Pe({
			...s,
			pages: n
		});
	}, Le = (e) => {
		we.current !== void 0 && window.clearTimeout(we.current), ie(e), we.current = window.setTimeout(() => {
			ie(void 0), we.current = void 0;
		}, 700);
	}, Re = (e, t) => {
		if (x || !a) return;
		let n = e.currentTarget, r = window.setTimeout(() => {
			P.current = !0, window.setTimeout(() => {
				P.current = !1;
			}, 750), S(!0), C(!1), T("Editing home screen. Drag items to rearrange, then choose Done."), t && (Se.current = {
				itemId: t,
				pointerId: e.pointerId,
				startX: e.clientX,
				startY: e.clientY,
				active: !0
			}, n.setPointerCapture?.(e.pointerId), ne(t), oe({
				x: 0,
				y: 0
			}), Le(t)), Ce.current = void 0;
		}, 550);
		Ce.current = {
			pointerId: e.pointerId,
			startX: e.clientX,
			startY: e.clientY,
			timer: r
		};
	}, ze = (e, t) => {
		t.target.closest(".launcher-moves,.launcher-actions,.move-page-select,.widget-edit") || (x ? (Se.current = {
			itemId: e,
			pointerId: t.pointerId,
			startX: t.clientX,
			startY: t.clientY,
			active: !1
		}, t.currentTarget.setPointerCapture?.(t.pointerId), ne(e), oe({
			x: 0,
			y: 0
		}), Le(e)) : Re(t, e));
	}, Be = (e) => {
		let t = Se.current;
		if (!t || t.pointerId !== e.pointerId || !t.active && Math.hypot(e.clientX - t.startX, e.clientY - t.startY) < 8) return;
		t.active = !0, e.currentTarget.setPointerCapture?.(e.pointerId), ne(t.itemId), oe({
			x: e.clientX - t.startX,
			y: e.clientY - t.startY
		});
		let n = xe.current?.getBoundingClientRect();
		if (n && mr(e.clientX, e.clientY, n)) {
			let r = s.dock.filter((e) => e !== t.itemId);
			if (!s.dock.includes(t.itemId) && r.length >= 6) {
				k(void 0), ce(void 0), N.current = {}, e.preventDefault();
				return;
			}
			let i = n.width / Math.max(1, r.length + 1), a = {
				destination: "dock",
				index: Math.max(0, Math.min(r.length, Math.floor((e.clientX - n.left) / i)))
			};
			k(a), ce(void 0), N.current = { preview: a }, e.preventDefault();
		} else {
			if (be.current) {
				let n = F.items.find((e) => e.id === t.itemId), r = n ? pr(e.clientX, e.clientY, be.current, Ee, n.position.width, n.position.height) : void 0;
				if (r) {
					let i = F.items.filter((e) => !De.has(e.id) || e.id === t.itemId), a = {
						x: r.displayX,
						y: r.y,
						width: r.width,
						height: r.height
					}, o = yn(i, t.itemId, a, 12, Ee), s = o?.position.x ?? r.canonicalX, c = o?.position.y ?? r.y, l = {
						...n.position,
						x: s,
						y: c
					};
					if (i.some((e) => e.id !== t.itemId && mn(e.position, l) && (e.position.width !== l.width || e.position.height !== l.height))) {
						k(void 0), ce(void 0), N.current = {}, e.preventDefault();
						return;
					}
					let u = o ? bn(i, t.itemId, r.displayX, r.y, 12, Ee) : Sn(i, t.itemId, s, c, 12), d = new Map(u.map((e) => [e.id, e])), f = F.items.map((e) => d.get(e.id) ?? e), p = r;
					k(p), ce(f), N.current = {
						preview: p,
						items: f
					};
				}
			}
			e.preventDefault();
		}
	}, Ve = (e) => {
		let t = Se.current;
		Se.current = void 0, ne(void 0), oe({
			x: 0,
			y: 0
		});
		let n = N.current;
		if (N.current = {}, k(void 0), ce(void 0), t?.active && t.pointerId === e.pointerId && n.preview) {
			if (n.preview.destination === "dock") {
				let e = s.dock.filter((e) => e !== t.itemId);
				if (!s.dock.includes(t.itemId) && e.length >= 6) return;
				e.splice(n.preview.index, 0, t.itemId), Pe({
					...s,
					dock: e
				});
			} else if (n.items) {
				let e = s.pages.map((e) => e.id === F.id ? {
					...e,
					items: n.items
				} : e);
				Pe({
					...s,
					dock: s.dock.filter((e) => e !== t.itemId),
					pages: e
				});
			}
			T("Layout changed. Choose Done to keep it.");
		}
	}, He = async () => {
		if (!r || !a) return;
		T("Saving layout…");
		let t = r.configuration.activeProfileId;
		if (r.configuration.profiles[t]) try {
			let n = await e.getConfiguration(), r = n.configuration.profiles[t];
			if (!r) throw Error("Active profile no longer exists");
			let a = {
				...n.configuration,
				profiles: {
					...n.configuration.profiles,
					[t]: {
						...r,
						homeScreen: s,
						appearance: d
					}
				}
			}, o = await e.saveConfiguration(n.revision, a);
			i(o), u(structuredClone(s)), h(structuredClone(d)), _([]), S(!1), C(!1), T(`Layout saved at revision ${o.revision}.`);
		} catch (e) {
			T(`Layout save failed: ${Sr(e)}`);
		}
	}, Ue = () => {
		l && c(structuredClone(l)), m && p(structuredClone(m)), _([]), S(!1), C(!1), T("Layout changes cancelled.");
	}, We = () => {
		let e = g.at(-1);
		e && (c(e.homeScreen), p(e.appearance), _((e) => e.slice(0, -1)));
	}, Ge = (e) => {
		let t = s.pages.find((t) => t.id === e);
		b(e), de(t?.name ?? "");
	}, Ke = (e) => {
		e.target.closest(".home-launcher,.home-widget") || Re(e);
	}, qe = (e) => {
		let t = Ce.current;
		if (!t || t.pointerId !== e.pointerId) return;
		window.clearTimeout(t.timer), Ce.current = void 0;
		let n = e.clientX - t.startX, r = e.clientY - t.startY;
		if (Math.abs(n) < 50 || Math.abs(n) <= Math.abs(r)) return;
		P.current = !0, window.setTimeout(() => {
			P.current = !1;
		}, 0);
		let i = s.pages.findIndex((e) => e.id === F.id), a = s.pages[i + (n < 0 ? 1 : -1)];
		a && Ge(a.id);
	}, Je = () => {
		let e = A.trim();
		if (!e) return;
		let t = Wt("page");
		Pe(An(s, t, e)), b(t), de(e), le("");
	}, Ye = () => {
		let e = Pn(s, F.id, 12);
		e !== s && (Pe(e), b(e.pages[0].id), de(e.pages[0].name));
	}, Xe = (e, t) => {
		Pe(Nn(s, e, F.id, t, 12)), T("Launcher moved. Save to keep it.");
	}, Ze = F.items.find((e) => e.id === ge && e.type === "folder"), Qe = nn(F), $e = F.items.filter((e) => e.type === "app" && !De.has(e.id) && !Qe.has(e.appId)), et = () => {
		let e = Wt("folder"), t = an(s, F.id, e, fe, me);
		t !== s && (Pe(t), _e(e), ye(fe.trim()), pe(""), he([]));
	}, tt = F.items.find((e) => e.id === j && e.type === "widget"), nt = (e) => {
		let t = Qn(e);
		if (!t) return;
		let n = Wt("widget");
		Pe(er(s, F.id, n, t, 12)), M(n);
	}, I = new Set(s.pages.flatMap((e) => e.items.filter((e) => e.type === "app").map((e) => e.appId))), rt = (e) => Pe(Fn(s, F.id, Wt("app"), e, 12)), it = (e) => Pe(In(s, e)), at = (e) => Pe(Ln(s, e, !s.dock.includes(e))), ot = (e) => {
		P.current ? P.current = !1 : n(e);
	};
	return /* @__PURE__ */ (0, v.jsxs)("section", {
		className: `home-layout ${x ? "editing" : ""} ${ee ? "customizing" : ""}`,
		style: {
			"--drag-x": `${ae.x}px`,
			"--drag-y": `${ae.y}px`
		},
		"data-icon-size": d.iconSize,
		"data-show-labels": d.showLabels,
		"aria-labelledby": "home-layout-title",
		children: [
			/* @__PURE__ */ (0, v.jsx)("style", {
				"data-homeos-styles": "home-screen",
				children: or
			}),
			/* @__PURE__ */ (0, v.jsxs)("div", {
				className: "section-heading",
				children: [/* @__PURE__ */ (0, v.jsxs)("div", { children: [/* @__PURE__ */ (0, v.jsx)("p", {
					className: "eyebrow",
					children: "Home screen"
				}), /* @__PURE__ */ (0, v.jsx)("h2", {
					id: "home-layout-title",
					children: F.name
				})] }), !x && /* @__PURE__ */ (0, v.jsx)("button", {
					type: "button",
					className: "edit-layout",
					onClick: () => {
						S(!0), C(!1), T("Editing home screen. Drag items to rearrange, then choose Done.");
					},
					disabled: !a,
					children: "Edit"
				})]
			}),
			/* @__PURE__ */ (0, v.jsxs)("p", {
				className: "home-layout-status",
				role: "status",
				children: [w, a ? "" : " Read-only for non-admin users."]
			}),
			x && /* @__PURE__ */ (0, v.jsxs)("div", {
				className: "launcher-edit-bar",
				"aria-label": "Home screen editing controls",
				children: [
					/* @__PURE__ */ (0, v.jsx)("button", {
						type: "button",
						className: "customize-layout",
						"aria-label": "Customize Home Screen",
						"aria-pressed": ee,
						onClick: () => C((e) => !e),
						children: "＋"
					}),
					g.length > 0 && /* @__PURE__ */ (0, v.jsx)("button", {
						type: "button",
						className: "undo-layout",
						"aria-label": "Undo last home screen change",
						onClick: We,
						children: "↶"
					}),
					/* @__PURE__ */ (0, v.jsx)("button", {
						type: "button",
						className: "done-layout",
						"aria-label": "Done editing",
						onClick: () => void He(),
						children: "✓"
					})
				]
			}),
			x && ee && /* @__PURE__ */ (0, v.jsxs)("div", {
				className: "edit-details",
				children: [
					/* @__PURE__ */ (0, v.jsx)("div", {
						className: "page-tabs",
						role: "tablist",
						"aria-label": "Home screen pages",
						children: s.pages.map((e) => /* @__PURE__ */ (0, v.jsx)("button", {
							type: "button",
							role: "tab",
							"aria-selected": e.id === F.id,
							onClick: () => Ge(e.id),
							children: e.name
						}, e.id))
					}),
					/* @__PURE__ */ (0, v.jsxs)("div", {
						className: "edit-toolbar",
						"aria-label": "Advanced layout editing controls",
						children: [
							/* @__PURE__ */ (0, v.jsx)("button", {
								type: "button",
								onClick: We,
								disabled: g.length === 0,
								children: "Undo"
							}),
							/* @__PURE__ */ (0, v.jsx)("button", {
								type: "button",
								onClick: () => Pe(Te),
								children: "Restore defaults"
							}),
							/* @__PURE__ */ (0, v.jsx)("button", {
								type: "button",
								onClick: Ue,
								children: "Cancel"
							})
						]
					}),
					/* @__PURE__ */ (0, v.jsxs)("section", {
						className: "appearance-editor",
						"aria-label": "Home screen appearance",
						children: [
							/* @__PURE__ */ (0, v.jsxs)("div", { children: [/* @__PURE__ */ (0, v.jsx)("p", {
								className: "eyebrow",
								children: "Appearance"
							}), /* @__PURE__ */ (0, v.jsx)("h3", { children: "Home screen style" })] }),
							/* @__PURE__ */ (0, v.jsxs)("label", { children: ["Wallpaper", /* @__PURE__ */ (0, v.jsxs)("select", {
								value: d.wallpaper,
								onChange: (e) => Fe({
									...d,
									wallpaper: e.target.value
								}),
								children: [
									/* @__PURE__ */ (0, v.jsx)("option", {
										value: "default-blue",
										children: "Blue"
									}),
									/* @__PURE__ */ (0, v.jsx)("option", {
										value: "aurora",
										children: "Aurora"
									}),
									/* @__PURE__ */ (0, v.jsx)("option", {
										value: "sunset",
										children: "Sunset"
									}),
									/* @__PURE__ */ (0, v.jsx)("option", {
										value: "midnight",
										children: "Midnight"
									})
								]
							})] }),
							/* @__PURE__ */ (0, v.jsxs)("label", { children: ["Icon size", /* @__PURE__ */ (0, v.jsxs)("select", {
								value: d.iconSize,
								onChange: (e) => Fe({
									...d,
									iconSize: e.target.value
								}),
								children: [
									/* @__PURE__ */ (0, v.jsx)("option", {
										value: "small",
										children: "Small"
									}),
									/* @__PURE__ */ (0, v.jsx)("option", {
										value: "medium",
										children: "Medium"
									}),
									/* @__PURE__ */ (0, v.jsx)("option", {
										value: "large",
										children: "Large"
									})
								]
							})] }),
							/* @__PURE__ */ (0, v.jsxs)("label", { children: [/* @__PURE__ */ (0, v.jsx)("input", {
								type: "checkbox",
								checked: d.showLabels,
								onChange: (e) => Fe({
									...d,
									showLabels: e.target.checked
								})
							}), "Show labels"] }),
							/* @__PURE__ */ (0, v.jsxs)("label", { children: [/* @__PURE__ */ (0, v.jsx)("input", {
								type: "checkbox",
								checked: d.badgesEnabled,
								onChange: (e) => Fe({
									...d,
									badgesEnabled: e.target.checked
								})
							}), "Show badges"] }),
							/* @__PURE__ */ (0, v.jsx)("div", {
								className: "badge-apps",
								children: jt.map((e) => /* @__PURE__ */ (0, v.jsxs)("label", { children: [
									/* @__PURE__ */ (0, v.jsx)("input", {
										type: "checkbox",
										checked: d.badgeApps[e.id] !== !1,
										disabled: !d.badgesEnabled,
										onChange: (t) => Fe({
											...d,
											badgeApps: {
												...d.badgeApps,
												[e.id]: t.target.checked
											}
										})
									}),
									e.name,
									" badges"
								] }, e.id))
							})
						]
					}),
					x && /* @__PURE__ */ (0, v.jsxs)("div", {
						className: "page-editor",
						"aria-label": "Page editing controls",
						children: [
							/* @__PURE__ */ (0, v.jsxs)("label", { children: ["Page name", /* @__PURE__ */ (0, v.jsx)("input", {
								"aria-label": "Current page name",
								value: ue,
								maxLength: 80,
								onChange: (e) => de(e.target.value)
							})] }),
							/* @__PURE__ */ (0, v.jsx)("button", {
								type: "button",
								onClick: () => Pe(jn(s, F.id, ue)),
								disabled: !ue.trim() || ue.trim() === F.name,
								children: "Rename"
							}),
							/* @__PURE__ */ (0, v.jsx)("button", {
								type: "button",
								onClick: () => Pe(Mn(s, F.id, "left")),
								disabled: s.pages[0]?.id === F.id,
								children: "Move page left"
							}),
							/* @__PURE__ */ (0, v.jsx)("button", {
								type: "button",
								onClick: () => Pe(Mn(s, F.id, "right")),
								disabled: s.pages.at(-1)?.id === F.id,
								children: "Move page right"
							}),
							/* @__PURE__ */ (0, v.jsx)("button", {
								type: "button",
								onClick: Ye,
								disabled: s.pages.length === 1,
								children: "Delete page"
							}),
							/* @__PURE__ */ (0, v.jsxs)("label", { children: ["New page", /* @__PURE__ */ (0, v.jsx)("input", {
								"aria-label": "New page name",
								value: A,
								maxLength: 80,
								onChange: (e) => le(e.target.value)
							})] }),
							/* @__PURE__ */ (0, v.jsx)("button", {
								type: "button",
								onClick: Je,
								disabled: !A.trim() || s.pages.length >= 20,
								children: "Add page"
							})
						]
					}),
					x && /* @__PURE__ */ (0, v.jsxs)("section", {
						className: "launcher-gallery",
						"aria-label": "App launcher gallery",
						children: [/* @__PURE__ */ (0, v.jsxs)("div", { children: [/* @__PURE__ */ (0, v.jsx)("p", {
							className: "eyebrow",
							children: "Apps"
						}), /* @__PURE__ */ (0, v.jsx)("h3", { children: "Add launchers" })] }), /* @__PURE__ */ (0, v.jsx)("div", { children: jt.map((e) => /* @__PURE__ */ (0, v.jsxs)("button", {
							type: "button",
							disabled: I.has(e.id),
							onClick: () => rt(e.id),
							children: [
								/* @__PURE__ */ (0, v.jsx)(vr, { app: e }),
								/* @__PURE__ */ (0, v.jsx)("span", { children: e.name }),
								/* @__PURE__ */ (0, v.jsx)("small", { children: I.has(e.id) ? "Already added" : e.description })
							]
						}, e.id)) })]
					}),
					x && /* @__PURE__ */ (0, v.jsxs)("section", {
						className: "folder-editor",
						"aria-label": "Folder editing controls",
						children: [
							/* @__PURE__ */ (0, v.jsxs)("div", { children: [/* @__PURE__ */ (0, v.jsx)("p", {
								className: "eyebrow",
								children: "Folders"
							}), /* @__PURE__ */ (0, v.jsx)("h3", { children: "Group app launchers" })] }),
							/* @__PURE__ */ (0, v.jsxs)("label", { children: ["New folder name", /* @__PURE__ */ (0, v.jsx)("input", {
								"aria-label": "New folder name",
								value: fe,
								maxLength: 80,
								onChange: (e) => pe(e.target.value)
							})] }),
							/* @__PURE__ */ (0, v.jsx)("div", {
								className: "folder-candidates",
								children: $e.map((e) => {
									let t = jt.find((t) => t.id === e.appId);
									return t && /* @__PURE__ */ (0, v.jsxs)("label", { children: [/* @__PURE__ */ (0, v.jsx)("input", {
										type: "checkbox",
										checked: me.includes(e.appId),
										onChange: () => he((t) => t.includes(e.appId) ? t.filter((t) => t !== e.appId) : [...t, e.appId])
									}), t.name] }, e.id);
								})
							}),
							/* @__PURE__ */ (0, v.jsx)("button", {
								type: "button",
								onClick: et,
								disabled: !fe.trim() || me.length === 0,
								children: "Add folder"
							}),
							Ze && /* @__PURE__ */ (0, v.jsx)(fr, {
								folder: Ze,
								apps: jt,
								pageItems: F.items,
								name: ve || Ze.name,
								onNameChange: ye,
								onUpdate: (e) => Pe(e),
								configuration: s,
								pageId: F.id,
								onDelete: () => {
									Pe(sn(s, F.id, Ze.id)), _e(void 0), ye("");
								}
							})
						]
					}),
					/* @__PURE__ */ (0, v.jsxs)("section", {
						className: "widget-gallery",
						"aria-label": "Widget gallery",
						children: [
							/* @__PURE__ */ (0, v.jsxs)("div", { children: [/* @__PURE__ */ (0, v.jsx)("p", {
								className: "eyebrow",
								children: "Widgets"
							}), /* @__PURE__ */ (0, v.jsx)("h3", { children: "Add a widget" })] }),
							/* @__PURE__ */ (0, v.jsx)("div", {
								className: "widget-gallery-grid",
								children: Zn.map((e) => /* @__PURE__ */ (0, v.jsxs)("button", {
									type: "button",
									onClick: () => nt(e.id),
									children: [
										/* @__PURE__ */ (0, v.jsx)("span", {
											"aria-hidden": "true",
											children: e.icon
										}),
										/* @__PURE__ */ (0, v.jsx)("strong", { children: e.name }),
										/* @__PURE__ */ (0, v.jsx)("small", { children: e.description })
									]
								}, e.id))
							}),
							tt && /* @__PURE__ */ (0, v.jsx)(lr, {
								item: tt,
								adapter: e,
								configuration: s,
								pageId: F.id,
								onUpdate: Pe,
								onDelete: () => {
									Pe(rr(s, F.id, tt.id)), M(void 0);
								}
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, v.jsxs)("div", {
				ref: be,
				className: `home-grid ${D ? "is-dragging" : ""}`,
				style: { "--home-columns": Ee },
				onPointerDown: Ke,
				onPointerUp: qe,
				onPointerCancel: qe,
				children: [O?.destination === "grid" && /* @__PURE__ */ (0, v.jsx)("div", {
					className: "grid-drop-preview",
					"aria-hidden": "true",
					style: {
						gridColumn: `${O.displayX + 1} / span ${O.width}`,
						gridRow: `${O.y + 1} / span ${O.height}`,
						"--item-width": O.width,
						"--item-height": O.height
					}
				}), je.map((t) => t.type === "folder" ? /* @__PURE__ */ (0, v.jsx)(dr, {
					item: t,
					apps: jt,
					editing: x,
					dragging: D === t.id,
					onOpenApp: ot,
					onSelect: () => {
						_e(t.id), ye(t.name);
					},
					onMove: Ie,
					onPointerDown: ze,
					onPointerMove: Be,
					onPointerUp: Ve,
					onPointerCancel: Ve
				}, t.id) : t.type === "widget" ? /* @__PURE__ */ (0, v.jsx)(cr, {
					item: t,
					adapter: e,
					editing: x,
					dragging: D === t.id,
					onSelect: () => M(t.id),
					onMove: Ie,
					onPointerDown: ze,
					onPointerMove: Be,
					onPointerUp: Ve,
					onPointerCancel: Ve
				}, t.id) : /* @__PURE__ */ (0, v.jsx)(_r, {
					item: t,
					apps: jt,
					editing: x,
					dragging: D === t.id,
					pickup: re === t.id,
					pages: s.pages.filter((e) => e.id !== F.id),
					docked: s.dock.includes(t.id),
					badge: d.badgesEnabled && d.badgeApps[t.appId] !== !1 ? yr(t.appId, e) : void 0,
					onOpenApp: ot,
					onMove: Ie,
					onMoveToPage: Xe,
					onRemove: it,
					onToggleDock: at,
					onPointerDown: ze,
					onPointerMove: Be,
					onPointerUp: Ve,
					onPointerCancel: Ve
				}, t.id))]
			}),
			s.pages.length > 1 && !x && /* @__PURE__ */ (0, v.jsx)("div", {
				className: "page-dots",
				role: "tablist",
				"aria-label": "Home screen pages",
				children: s.pages.map((e) => /* @__PURE__ */ (0, v.jsx)("button", {
					type: "button",
					role: "tab",
					"aria-label": `Open ${e.name} page`,
					"aria-selected": e.id === F.id,
					onClick: () => Ge(e.id)
				}, e.id))
			}),
			!x && Ze && /* @__PURE__ */ (0, v.jsxs)("div", {
				className: "folder-contents",
				"aria-label": `${Ze.name} folder`,
				children: [/* @__PURE__ */ (0, v.jsxs)("div", {
					className: "section-heading",
					children: [/* @__PURE__ */ (0, v.jsx)("h3", { children: Ze.name }), /* @__PURE__ */ (0, v.jsx)("button", {
						type: "button",
						onClick: () => _e(void 0),
						children: "Close folder"
					})]
				}), /* @__PURE__ */ (0, v.jsx)("div", {
					className: "folder-apps",
					children: Ze.appIds.map((e) => {
						let r = t.find((t) => t.id === e);
						return r && /* @__PURE__ */ (0, v.jsxs)("button", {
							type: "button",
							onClick: () => n(r.id),
							"aria-label": `${r.name}: ${r.description}`,
							children: [/* @__PURE__ */ (0, v.jsx)(vr, { app: r }), /* @__PURE__ */ (0, v.jsx)("span", { children: r.name })]
						}, e);
					})
				})]
			}),
			(Ne.length > 0 || x) && /* @__PURE__ */ (0, v.jsx)("div", {
				ref: xe,
				className: `home-dock ${O?.destination === "dock" ? "accepting-drop" : ""}`,
				"aria-label": "Dock",
				children: gr(Ne, O).map((t, n) => t === null ? /* @__PURE__ */ (0, v.jsx)("div", {
					className: "dock-drop-preview",
					"aria-hidden": "true"
				}, `dock-preview-${n}`) : /* @__PURE__ */ (0, v.jsx)(_r, {
					item: t,
					apps: jt,
					editing: x,
					dragging: D === t.id,
					pickup: re === t.id,
					docked: !0,
					badge: t.type === "app" && d.badgesEnabled && d.badgeApps[t.appId] !== !1 ? yr(t.appId, e) : void 0,
					onOpenApp: ot,
					onMove: Ie,
					onRemove: it,
					onToggleDock: at,
					onPointerDown: ze,
					onPointerMove: Be,
					onPointerUp: Ve,
					onPointerCancel: Ve,
					dock: !0
				}, t.id))
			})
		]
	});
}
function cr({ item: e, adapter: t, editing: n, dragging: r, onSelect: i, onMove: a, onPointerDown: o, onPointerMove: s, onPointerUp: c, onPointerCancel: l }) {
	let u = Qn(e.widgetType);
	if (!u) return /* @__PURE__ */ (0, v.jsxs)("div", {
		className: "home-widget widget-error",
		style: xr(e),
		role: "alert",
		children: [
			"Unknown widget: ",
			e.widgetType,
			n && /* @__PURE__ */ (0, v.jsx)("button", {
				type: "button",
				className: "widget-edit",
				onClick: i,
				children: "Manage unavailable widget"
			})
		]
	});
	let d = u.component;
	return /* @__PURE__ */ (0, v.jsxs)("div", {
		className: `home-widget ${r ? "dragging" : ""}`,
		style: xr(e),
		onPointerDown: (t) => o(e.id, t),
		onPointerMove: s,
		onPointerUp: c,
		onPointerCancel: l,
		children: [/* @__PURE__ */ (0, v.jsx)($n, {
			name: u.name,
			children: /* @__PURE__ */ (0, v.jsx)(d, {
				configuration: e.configuration,
				adapter: t,
				interactive: !n
			})
		}), n && /* @__PURE__ */ (0, v.jsxs)(v.Fragment, { children: [/* @__PURE__ */ (0, v.jsxs)("button", {
			type: "button",
			className: "widget-edit",
			onClick: i,
			children: ["Configure ", u.name]
		}), /* @__PURE__ */ (0, v.jsxs)("div", {
			className: "launcher-moves",
			"aria-label": `Move ${u.name} widget`,
			children: [
				/* @__PURE__ */ (0, v.jsx)("button", {
					type: "button",
					"aria-label": `Move ${u.name} widget left`,
					onClick: () => a(e.id, "left"),
					children: "←"
				}),
				/* @__PURE__ */ (0, v.jsx)("button", {
					type: "button",
					"aria-label": `Move ${u.name} widget up`,
					onClick: () => a(e.id, "up"),
					children: "↑"
				}),
				/* @__PURE__ */ (0, v.jsx)("button", {
					type: "button",
					"aria-label": `Move ${u.name} widget down`,
					onClick: () => a(e.id, "down"),
					children: "↓"
				}),
				/* @__PURE__ */ (0, v.jsx)("button", {
					type: "button",
					"aria-label": `Move ${u.name} widget right`,
					onClick: () => a(e.id, "right"),
					children: "→"
				})
			]
		})] })]
	});
}
function lr({ item: e, adapter: t, configuration: n, pageId: r, onUpdate: i, onDelete: a }) {
	let o = Qn(e.widgetType);
	if (!o) return /* @__PURE__ */ (0, v.jsxs)("div", {
		className: "selected-widget-editor",
		role: "alert",
		children: ["This widget type is unavailable.", /* @__PURE__ */ (0, v.jsx)("button", {
			type: "button",
			onClick: a,
			children: "Remove widget"
		})]
	});
	let s = o.supportsEntity ? t.getStates().filter(o.supportsEntity).sort((e, t) => ur(e).localeCompare(ur(t))) : [];
	return /* @__PURE__ */ (0, v.jsxs)("div", {
		className: "selected-widget-editor",
		children: [
			/* @__PURE__ */ (0, v.jsxs)("h4", { children: ["Configure ", o.name] }),
			o.id === "clock" && /* @__PURE__ */ (0, v.jsxs)(v.Fragment, { children: [/* @__PURE__ */ (0, v.jsxs)("label", { children: [/* @__PURE__ */ (0, v.jsx)("input", {
				type: "checkbox",
				checked: e.configuration.showSeconds === !0,
				onChange: (t) => i(tr(n, r, e.id, {
					...e.configuration,
					showSeconds: t.target.checked
				}, o))
			}), "Show seconds"] }), /* @__PURE__ */ (0, v.jsxs)("label", { children: [/* @__PURE__ */ (0, v.jsx)("input", {
				type: "checkbox",
				checked: e.configuration.hour12 !== !1,
				onChange: (t) => i(tr(n, r, e.id, {
					...e.configuration,
					hour12: t.target.checked
				}, o))
			}), "Use 12-hour time"] })] }),
			o.supportsEntity && /* @__PURE__ */ (0, v.jsxs)(v.Fragment, { children: [
				/* @__PURE__ */ (0, v.jsxs)("label", { children: ["Entity", /* @__PURE__ */ (0, v.jsxs)("select", {
					"aria-label": `${o.name} entity`,
					value: typeof e.configuration.entityId == "string" ? e.configuration.entityId : "",
					onChange: (t) => i(tr(n, r, e.id, {
						...e.configuration,
						entityId: t.target.value
					}, o)),
					children: [/* @__PURE__ */ (0, v.jsx)("option", {
						value: "",
						disabled: !0,
						children: "Choose an entity…"
					}), s.map((e) => /* @__PURE__ */ (0, v.jsx)("option", {
						value: e.entity_id,
						children: ur(e)
					}, e.entity_id))]
				})] }),
				/* @__PURE__ */ (0, v.jsxs)("label", { children: ["Custom name", /* @__PURE__ */ (0, v.jsx)("input", {
					"aria-label": `${o.name} custom name`,
					maxLength: 80,
					value: typeof e.configuration.name == "string" ? e.configuration.name : "",
					onChange: (t) => i(tr(n, r, e.id, {
						...e.configuration,
						name: t.target.value
					}, o))
				})] }),
				s.length === 0 && /* @__PURE__ */ (0, v.jsx)("p", {
					role: "status",
					children: "No compatible entities are available."
				})
			] }),
			/* @__PURE__ */ (0, v.jsx)("div", {
				className: "widget-sizes",
				"aria-label": `${o.name} widget sizes`,
				children: o.supportedSizes.map((t) => /* @__PURE__ */ (0, v.jsxs)("button", {
					type: "button",
					"aria-pressed": e.position.width === t.width && e.position.height === t.height,
					onClick: () => i(nr(n, r, e.id, t.width, t.height, o, 12)),
					children: [
						t.width,
						" × ",
						t.height
					]
				}, `${t.width}x${t.height}`))
			}),
			/* @__PURE__ */ (0, v.jsx)("button", {
				type: "button",
				onClick: a,
				children: "Remove widget"
			})
		]
	});
}
function ur(e) {
	return typeof e.attributes.friendly_name == "string" ? e.attributes.friendly_name : e.entity_id;
}
function dr({ item: e, apps: t, editing: n, dragging: r, onOpenApp: i, onSelect: a, onMove: o, onPointerDown: s, onPointerMove: c, onPointerUp: l, onPointerCancel: u }) {
	let d = e.appIds.map((e) => t.find((t) => t.id === e)).filter((e) => !!e);
	return /* @__PURE__ */ (0, v.jsxs)("div", {
		className: `home-launcher folder-launcher ${r ? "dragging" : ""}`,
		style: xr(e),
		onPointerDown: (t) => s(e.id, t),
		onPointerMove: c,
		onPointerUp: l,
		onPointerCancel: u,
		children: [/* @__PURE__ */ (0, v.jsxs)("button", {
			type: "button",
			className: "launcher-button",
			onClick: () => n ? a() : d.length === 1 ? i(d[0].id) : a(),
			"aria-label": `${e.name} folder, ${d.length} apps`,
			children: [/* @__PURE__ */ (0, v.jsx)("span", {
				className: "folder-icon",
				"aria-hidden": "true",
				children: d.slice(0, 4).map((e) => /* @__PURE__ */ (0, v.jsx)("span", { children: e.icon.startsWith("mdi:") ? (0, f.createElement)("ha-icon", { icon: e.icon }) : e.icon }, e.id))
			}), /* @__PURE__ */ (0, v.jsx)("span", {
				className: "launcher-name",
				children: e.name
			})]
		}), n && /* @__PURE__ */ (0, v.jsxs)("div", {
			className: "launcher-moves",
			"aria-label": `Move ${e.name}`,
			children: [
				/* @__PURE__ */ (0, v.jsx)("button", {
					type: "button",
					"aria-label": `Move ${e.name} left`,
					onClick: () => o(e.id, "left"),
					children: "←"
				}),
				/* @__PURE__ */ (0, v.jsx)("button", {
					type: "button",
					"aria-label": `Move ${e.name} up`,
					onClick: () => o(e.id, "up"),
					children: "↑"
				}),
				/* @__PURE__ */ (0, v.jsx)("button", {
					type: "button",
					"aria-label": `Move ${e.name} down`,
					onClick: () => o(e.id, "down"),
					children: "↓"
				}),
				/* @__PURE__ */ (0, v.jsx)("button", {
					type: "button",
					"aria-label": `Move ${e.name} right`,
					onClick: () => o(e.id, "right"),
					children: "→"
				})
			]
		})]
	});
}
function fr({ folder: e, apps: t, pageItems: n, name: r, configuration: i, pageId: a, onNameChange: o, onUpdate: s, onDelete: c }) {
	let l = n.filter((t) => t.type === "app" && !e.appIds.includes(t.appId) && !i.dock.includes(t.id));
	return /* @__PURE__ */ (0, v.jsxs)("div", {
		className: "selected-folder-editor",
		children: [
			/* @__PURE__ */ (0, v.jsxs)("h4", { children: ["Edit ", e.name] }),
			/* @__PURE__ */ (0, v.jsxs)("label", { children: ["Folder name", /* @__PURE__ */ (0, v.jsx)("input", {
				"aria-label": `Name for ${e.name} folder`,
				value: r,
				maxLength: 80,
				onChange: (e) => o(e.target.value)
			})] }),
			/* @__PURE__ */ (0, v.jsx)("button", {
				type: "button",
				onClick: () => s(on(i, a, e.id, r)),
				disabled: !r.trim() || r.trim() === e.name,
				children: "Rename folder"
			}),
			/* @__PURE__ */ (0, v.jsx)("button", {
				type: "button",
				onClick: c,
				children: "Delete folder"
			}),
			/* @__PURE__ */ (0, v.jsx)("ol", { children: e.appIds.map((n, r) => {
				let o = t.find((e) => e.id === n);
				return /* @__PURE__ */ (0, v.jsxs)("li", { children: [
					/* @__PURE__ */ (0, v.jsx)("span", { children: o?.name ?? n }),
					/* @__PURE__ */ (0, v.jsx)("button", {
						type: "button",
						"aria-label": `Move ${o?.name ?? n} up in ${e.name}`,
						disabled: r === 0,
						onClick: () => s(un(i, a, e.id, n, "up")),
						children: "↑"
					}),
					/* @__PURE__ */ (0, v.jsx)("button", {
						type: "button",
						"aria-label": `Move ${o?.name ?? n} down in ${e.name}`,
						disabled: r === e.appIds.length - 1,
						onClick: () => s(un(i, a, e.id, n, "down")),
						children: "↓"
					}),
					/* @__PURE__ */ (0, v.jsx)("button", {
						type: "button",
						"aria-label": `Remove ${o?.name ?? n} from ${e.name}`,
						onClick: () => s(ln(i, a, e.id, n)),
						children: "Remove"
					})
				] }, n);
			}) }),
			l.length > 0 && /* @__PURE__ */ (0, v.jsxs)("label", { children: ["Add app", /* @__PURE__ */ (0, v.jsxs)("select", {
				"aria-label": `Add app to ${e.name}`,
				defaultValue: "",
				onChange: (t) => {
					t.target.value && s(cn(i, a, e.id, t.target.value)), t.target.value = "";
				},
				children: [/* @__PURE__ */ (0, v.jsx)("option", {
					value: "",
					disabled: !0,
					children: "Choose app…"
				}), l.map((e) => {
					let n = t.find((t) => t.id === e.appId);
					return n && /* @__PURE__ */ (0, v.jsx)("option", {
						value: e.appId,
						children: n.name
					}, e.id);
				})]
			})] })
		]
	});
}
function pr(e, t, n, r, i, a) {
	let o = n.getBoundingClientRect(), s = window.getComputedStyle(n), c = s.gridTemplateColumns.split(/\s+/).map(Number.parseFloat).filter(Number.isFinite), l = Number.parseFloat(s.columnGap || s.gap || "0") || 0, u = Number.parseFloat(s.rowGap || s.gap || "0") || 0, d = Number.parseFloat(s.paddingLeft) || 0, f = Number.parseFloat(s.paddingRight) || 0;
	c.length !== r && (c = Array.from({ length: r }, () => Math.max(1, (o.width - d - f - l * Math.max(0, r - 1)) / r)));
	let p = c[0] ?? 1, m = c.reduce((e, t) => e + t, 0) + l * Math.max(0, r - 1), h = Math.max(0, o.width - d - f), g = o.left + d + Math.max(0, (h - m) / 2), _ = Math.min(i, r), v = Math.max(0, r - _), y = Math.round((e - g - p / 2) / Math.max(1, p + l)), b = Math.max(0, Math.min(v, y)), x = n.querySelector(".home-launcher,.home-widget")?.getBoundingClientRect().height ?? 0, S = Number.parseFloat(s.getPropertyValue("--home-row-height")), ee = Cn(S, x, u);
	if (e < o.left || e > o.right || t < o.top - ee / 2 || t > o.bottom + ee * 3) return;
	let C = Math.max(0, Math.round((t - o.top - Math.max(S, x) / 2) / ee)), w = Math.max(0, 12 - i);
	return {
		destination: "grid",
		displayX: b,
		canonicalX: v === 0 ? 0 : Math.round(b / v * w),
		y: C,
		width: _,
		height: a
	};
}
function mr(e, t, n) {
	return e >= n.left && e <= n.right && t >= n.top && t <= n.bottom;
}
function hr(e) {
	let t = e.columns ?? 4;
	return t === 12 ? e : {
		...e,
		columns: 12,
		pages: e.pages.map((e) => ({
			...e,
			items: vn(e.items, t, 12)
		}))
	};
}
function gr(e, t) {
	if (t?.destination !== "dock") return e;
	let n = [...e];
	return n.splice(Math.min(t.index, n.length), 0, null), n;
}
function _r({ item: e, apps: t, editing: n, dragging: r = !1, pickup: i = !1, pages: a = [], docked: o = !1, badge: s, onOpenApp: c, onMove: l, onMoveToPage: u, onRemove: d, onToggleDock: f, onPointerDown: p, onPointerMove: m, onPointerUp: h, onPointerCancel: g, dock: _ = !1 }) {
	if (e.type !== "app") return /* @__PURE__ */ (0, v.jsx)("div", {
		className: "home-placeholder",
		style: _ ? void 0 : xr(e),
		children: e.type === "folder" ? e.name : e.widgetType
	});
	let y = t.find((t) => t.id === e.appId);
	return y ? /* @__PURE__ */ (0, v.jsxs)("div", {
		className: `home-launcher ${_ ? "dock-launcher" : ""} ${r ? "dragging" : ""} ${i ? "pickup-feedback" : ""}`,
		style: _ ? void 0 : xr(e),
		onPointerDown: (t) => p?.(e.id, t),
		onPointerMove: m,
		onPointerUp: h,
		onPointerCancel: g,
		children: [/* @__PURE__ */ (0, v.jsxs)("button", {
			type: "button",
			className: "launcher-button",
			onClick: () => !n && c(y.id),
			"aria-label": `${y.name}: ${y.description}${s ? `, ${s}` : ""}`,
			"aria-describedby": n && !_ ? `${e.id}-drag-help` : void 0,
			children: [/* @__PURE__ */ (0, v.jsxs)("span", {
				className: "app-icon-wrap",
				children: [/* @__PURE__ */ (0, v.jsx)(vr, { app: y }), !!s && /* @__PURE__ */ (0, v.jsx)("span", {
					className: "app-badge",
					"aria-hidden": "true",
					children: s
				})]
			}), /* @__PURE__ */ (0, v.jsx)("span", {
				className: "launcher-name",
				children: y.name
			})]
		}), n && /* @__PURE__ */ (0, v.jsxs)(v.Fragment, { children: [
			/* @__PURE__ */ (0, v.jsx)("span", {
				className: "sr-only",
				id: `${e.id}-drag-help`,
				children: "Drag to reposition, or use the directional move buttons."
			}),
			!_ && /* @__PURE__ */ (0, v.jsxs)("div", {
				className: "launcher-moves",
				"aria-label": `Move ${y.name}`,
				children: [
					/* @__PURE__ */ (0, v.jsx)("button", {
						type: "button",
						"aria-label": `Move ${y.name} left`,
						onClick: () => l(e.id, "left"),
						children: "←"
					}),
					/* @__PURE__ */ (0, v.jsx)("button", {
						type: "button",
						"aria-label": `Move ${y.name} up`,
						onClick: () => l(e.id, "up"),
						children: "↑"
					}),
					/* @__PURE__ */ (0, v.jsx)("button", {
						type: "button",
						"aria-label": `Move ${y.name} down`,
						onClick: () => l(e.id, "down"),
						children: "↓"
					}),
					/* @__PURE__ */ (0, v.jsx)("button", {
						type: "button",
						"aria-label": `Move ${y.name} right`,
						onClick: () => l(e.id, "right"),
						children: "→"
					})
				]
			}),
			/* @__PURE__ */ (0, v.jsxs)("div", {
				className: "launcher-actions",
				children: [/* @__PURE__ */ (0, v.jsx)("button", {
					type: "button",
					onClick: () => f?.(e.id),
					children: o ? "Remove from dock" : "Add to dock"
				}), /* @__PURE__ */ (0, v.jsxs)("button", {
					type: "button",
					onClick: () => d?.(e.id),
					children: ["Remove ", y.name]
				})]
			}),
			!_ && a.length > 0 && /* @__PURE__ */ (0, v.jsxs)("select", {
				className: "move-page-select",
				"aria-label": `Move ${y.name} to page`,
				defaultValue: "",
				onChange: (t) => {
					t.target.value && u?.(e.id, t.target.value);
				},
				children: [/* @__PURE__ */ (0, v.jsx)("option", {
					value: "",
					disabled: !0,
					children: "Move to page…"
				}), a.map((e) => /* @__PURE__ */ (0, v.jsx)("option", {
					value: e.id,
					children: e.name
				}, e.id))]
			})
		] })]
	}) : null;
}
function vr({ app: e }) {
	let t = e.iconTheme, n = {
		"--pickup-ring": t?.gradientEnd ?? "var(--accent)",
		...t ? {
			"--app-icon-start": t.gradientStart,
			"--app-icon-end": t.gradientEnd,
			"--app-icon-foreground": t.foreground,
			"--app-icon-shadow": t.shadow ?? "#00142a55",
			"--app-glyph-shadow": t.glyphShadow ?? "transparent"
		} : {}
	};
	return /* @__PURE__ */ (0, v.jsx)("span", {
		className: "app-icon",
		style: n,
		"aria-hidden": "true",
		children: e.icon.startsWith("mdi:") ? (0, f.createElement)("ha-icon", { icon: e.icon }) : e.icon
	});
}
function yr(e, t) {
	return t.getStates().filter((t) => {
		let n = t.entity_id.split(".")[0];
		return e === "lights" ? n === "light" && t.state === "on" : e === "access" ? n === "lock" && t.state === "unlocked" : e === "climate" ? n === "climate" && ![
			"off",
			"unavailable",
			"unknown"
		].includes(t.state) : e === "security" ? n === "alarm_control_panel" && ![
			"disarmed",
			"unavailable",
			"unknown"
		].includes(t.state) : e === "automations" && n === "automation" && t.state === "on";
	}).length || void 0;
}
function br(e) {
	let t = structuredClone(e);
	for (let e of ["devices", "settings"]) t.pages.some((t) => t.items.some((t) => t.type === "app" && t.appId === e)) || (t = Fn(t, t.pages[0].id, `app-${e}`, e, 12));
	let n = new Set(t.pages.flatMap((e) => e.items.filter((e) => e.type === "app" && ["devices", "settings"].includes(e.appId)).map((e) => e.id))), r = [
		"app-lights",
		"app-climate",
		"app-switches"
	], i = t.dock.length === r.length && r.every((e) => t.dock.includes(e));
	return {
		...t,
		dock: t.dock.filter((e) => !n.has(e) && !(i && e === "app-lights"))
	};
}
function xr(e) {
	return {
		gridColumn: `${e.position.x + 1} / span ${e.position.width}`,
		gridRow: `${e.position.y + 1} / span ${e.position.height}`,
		"--item-width": e.position.width,
		"--item-height": e.position.height
	};
}
function Sr(e) {
	if (e instanceof Error) return e.message;
	if (typeof e == "object" && e) {
		let t = e, n = typeof t.message == "string" ? t.message : void 0, r = typeof t.code == "string" ? t.code : void 0;
		if (n && r) return `${n} (${r})`;
		if (n) return n;
	}
	return String(e);
}
// src/control-centre/control-centre.css?inline
var Cr = ".control-centre-trigger{z-index:18;border:1px solid var(--edge);background:var(--surface-strong);width:48px;height:48px;color:var(--text-primary);-webkit-backdrop-filter:blur(var(--blur));backdrop-filter:blur(var(--blur));border-radius:16px;font-size:1.4rem;position:fixed;top:18px;right:22px}.control-centre{z-index:30;border:1px solid var(--edge);background:color-mix(in srgb,var(--surface-strong) 94%,transparent);width:min(430px,100% - 24px);color:var(--text-primary);-webkit-backdrop-filter:blur(28px);backdrop-filter:blur(28px);border-radius:28px;padding:20px;position:fixed;inset:12px 12px 12px auto;overflow:auto;box-shadow:0 24px 80px #0009}.control-centre header,.control-centre footer{justify-content:space-between;align-items:center;gap:10px;display:flex}.control-centre header p{color:var(--accent);letter-spacing:.14em;margin:0;font-size:.68rem;font-weight:900}.control-centre h2{margin:3px 0}.control-centre header button,.control-centre footer button,.control-editor button{border:1px solid var(--edge);background:var(--surface);color:var(--text-primary);border-radius:12px;padding:8px 13px}.control-message{min-height:1.2em;color:var(--text-muted);font-size:.75rem}.control-editor{border:1px solid var(--edge);background:var(--surface);border-radius:16px;grid-template-columns:1fr 1fr auto;gap:8px;margin-bottom:14px;padding:12px;display:grid}.control-editor label{gap:4px;font-size:.7rem;font-weight:800;display:grid}.control-editor select{border:1px solid var(--edge);background:var(--surface-strong);min-height:40px;color:var(--text-primary);border-radius:10px;padding:7px}.control-grid{grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px;display:grid}.control-item{border:1px solid var(--edge);background:var(--surface);border-radius:20px;min-height:104px;position:relative;overflow:hidden}.control-item.wide{grid-column:1/-1}.control-item>button{width:100%;height:100%;color:var(--text-primary);text-align:left;background:0 0;border:0;align-content:center;justify-items:start;gap:5px;padding:16px;display:grid}.control-item>button span,.control-item small{color:var(--text-muted);font-size:.72rem}.control-item small{position:absolute;bottom:8px;left:16px}.control-edit-actions{grid-template-columns:1fr 1fr;gap:3px;display:grid;position:absolute;inset:4px}.control-edit-actions button{border:1px solid var(--edge);background:var(--surface-strong);color:var(--text-primary);border-radius:8px;font-size:.68rem}.control-centre footer{justify-content:flex-end}@media (width<=599px){.control-centre-trigger{top:auto;bottom:86px;right:20px}.control-centre{width:calc(100% - 16px);inset:8px}.control-editor{grid-template-columns:1fr}.control-grid{grid-template-columns:1fr 1fr}}";
// src/control-centre/ControlCentre.tsx
function wr({ adapter: e, onOpenApp: t }) {
	let [n, r] = (0, f.useState)(!1), [i, a] = (0, f.useState)(!1), [o, s] = (0, f.useState)(), [c, l] = (0, f.useState)([]), [u, d] = (0, f.useState)([]), [p, m] = (0, f.useState)(!1), [h, g] = (0, f.useState)("entity"), [_, y] = (0, f.useState)(""), [b, x] = (0, f.useState)(""), S = async () => {
		let [t, n] = await Promise.all([e.getConfiguration(), e.getInfo()]), r = t.configuration.profiles[t.configuration.activeProfileId]?.controlCentre.items ?? [];
		s(t), l(structuredClone(r)), d(structuredClone(r)), m(n.isAdmin);
	};
	(0, f.useEffect)(() => {
		n && S().catch((e) => x(String(e)));
	}, [n]);
	let ee = o?.configuration.profiles[o.configuration.activeProfileId], C = (0, f.useMemo)(() => h === "app" ? jt.map((e) => ({
		id: e.id,
		name: e.name
	})) : h === "group" ? (ee?.groups ?? []).map((e) => ({
		id: e.id,
		name: e.name
	})) : e.getStates().filter((e) => h === "scene" ? e.entity_id.startsWith("scene.") : h === "script" ? e.entity_id.startsWith("script.") : !e.entity_id.startsWith("scene.") && !e.entity_id.startsWith("script.")).map((e) => ({
		id: e.entity_id,
		name: Er(e)
	})).sort((e, t) => e.name.localeCompare(t.name)), [
		e,
		h,
		ee?.groups
	]), w = () => {
		let e = C.find((e) => e.id === _);
		!e || c.length >= 24 || (l((t) => [...t, {
			id: Wt("control"),
			type: h,
			targetId: _,
			name: e.name,
			size: "small"
		}]), y(""));
	}, T = (e, t) => l((n) => {
		let r = e + t;
		if (r < 0 || r >= n.length) return n;
		let i = [...n];
		return [i[e], i[r]] = [i[r], i[e]], i;
	}), E = async () => {
		if (o && ee && p) {
			x("Saving…");
			try {
				let t = await e.getConfiguration(), n = t.configuration.profiles[t.configuration.activeProfileId];
				if (!n) throw Error("Active profile no longer exists");
				let r = {
					...t.configuration,
					profiles: {
						...t.configuration.profiles,
						[n.id]: {
							...n,
							controlCentre: { items: c }
						}
					}
				}, i = await e.saveConfiguration(t.revision, r);
				s(i), d(structuredClone(c)), a(!1), x(`Saved revision ${i.revision}.`);
			} catch (e) {
				x(`Save failed: ${String(e)}`);
			}
		}
	};
	return /* @__PURE__ */ (0, v.jsxs)(v.Fragment, { children: [
		/* @__PURE__ */ (0, v.jsx)("style", {
			"data-homeos-styles": "control-centre",
			children: Cr
		}),
		/* @__PURE__ */ (0, v.jsx)("button", {
			type: "button",
			className: "control-centre-trigger",
			"aria-label": "Open Control Centre",
			onClick: () => r(!0),
			children: "⌁"
		}),
		n && /* @__PURE__ */ (0, v.jsxs)("aside", {
			className: "control-centre",
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": "control-centre-title",
			children: [
				/* @__PURE__ */ (0, v.jsxs)("header", { children: [/* @__PURE__ */ (0, v.jsxs)("div", { children: [/* @__PURE__ */ (0, v.jsx)("p", { children: "HOMEOS" }), /* @__PURE__ */ (0, v.jsx)("h2", {
					id: "control-centre-title",
					children: "Control Centre"
				})] }), /* @__PURE__ */ (0, v.jsx)("button", {
					type: "button",
					"aria-label": "Close Control Centre",
					onClick: () => r(!1),
					children: "×"
				})] }),
				/* @__PURE__ */ (0, v.jsx)("p", {
					className: "control-message",
					role: "status",
					children: b
				}),
				i && /* @__PURE__ */ (0, v.jsxs)("section", {
					className: "control-editor",
					"aria-label": "Control Centre editor",
					children: [
						/* @__PURE__ */ (0, v.jsxs)("label", { children: ["Control type", /* @__PURE__ */ (0, v.jsxs)("select", {
							value: h,
							onChange: (e) => {
								g(e.target.value), y("");
							},
							children: [
								/* @__PURE__ */ (0, v.jsx)("option", {
									value: "entity",
									children: "Entity"
								}),
								/* @__PURE__ */ (0, v.jsx)("option", {
									value: "scene",
									children: "Scene"
								}),
								/* @__PURE__ */ (0, v.jsx)("option", {
									value: "script",
									children: "Script"
								}),
								/* @__PURE__ */ (0, v.jsx)("option", {
									value: "group",
									children: "Group"
								}),
								/* @__PURE__ */ (0, v.jsx)("option", {
									value: "app",
									children: "App"
								})
							]
						})] }),
						/* @__PURE__ */ (0, v.jsxs)("label", { children: ["Target", /* @__PURE__ */ (0, v.jsxs)("select", {
							value: _,
							onChange: (e) => y(e.target.value),
							children: [/* @__PURE__ */ (0, v.jsx)("option", {
								value: "",
								children: "Choose…"
							}), C.map((e) => /* @__PURE__ */ (0, v.jsx)("option", {
								value: e.id,
								children: e.name
							}, e.id))]
						})] }),
						/* @__PURE__ */ (0, v.jsx)("button", {
							type: "button",
							onClick: w,
							disabled: !_,
							children: "Add control"
						})
					]
				}),
				/* @__PURE__ */ (0, v.jsxs)("div", {
					className: "control-grid",
					children: [c.length === 0 && /* @__PURE__ */ (0, v.jsx)("p", { children: "No controls yet." }), c.map((n, a) => /* @__PURE__ */ (0, v.jsx)(Tr, {
						item: n,
						adapter: e,
						profile: ee,
						onOpenApp: (e) => {
							t(e), r(!1);
						},
						editing: i,
						onRemove: () => l((e) => e.filter((e) => e.id !== n.id)),
						onResize: () => l((e) => e.map((e) => e.id === n.id ? {
							...e,
							size: e.size === "small" ? "wide" : "small"
						} : e)),
						onMoveUp: () => T(a, -1),
						onMoveDown: () => T(a, 1),
						first: a === 0,
						last: a === c.length - 1
					}, n.id))]
				}),
				/* @__PURE__ */ (0, v.jsx)("footer", { children: i ? /* @__PURE__ */ (0, v.jsxs)(v.Fragment, { children: [/* @__PURE__ */ (0, v.jsx)("button", {
					type: "button",
					onClick: () => {
						l(structuredClone(u)), a(!1), x("Changes cancelled.");
					},
					children: "Cancel"
				}), /* @__PURE__ */ (0, v.jsx)("button", {
					type: "button",
					onClick: () => void E(),
					children: "Save"
				})] }) : /* @__PURE__ */ (0, v.jsx)("button", {
					type: "button",
					onClick: () => a(!0),
					disabled: !p,
					children: "Edit controls"
				}) })
			]
		})
	] });
}
function Tr({ item: e, adapter: t, profile: n, onOpenApp: r, editing: i, onRemove: a, onResize: o, onMoveUp: s, onMoveDown: c, first: l, last: u }) {
	let [d, p] = (0, f.useState)(""), m = t.getEntity(e.targetId), h = async () => {
		if (e.type === "app") return r(e.targetId);
		if (e.type === "group") {
			let r = n?.groups.find((t) => t.id === e.targetId), i = [...new Set((r?.entityIds ?? []).filter((e) => e.startsWith("light.")))];
			if (!i.length) return p("No compatible lights");
			let a = i.some((e) => t.getEntity(e)?.state === "on"), o = await t.callService({
				domain: "light",
				service: a ? "turn_off" : "turn_on",
				target: { entity_id: i }
			});
			return p(o.success ? "Command sent" : o.error || "Action failed");
		}
		if (e.type === "scene" || e.type === "script") {
			let n = await t.callService({
				domain: e.type,
				service: "turn_on",
				target: { entity_id: e.targetId }
			});
			return p(n.success ? "Activated" : n.error || "Action failed");
		}
		if (m?.entity_id.startsWith("light.")) {
			let n = await t.callService({
				domain: "light",
				service: m.state === "on" ? "turn_off" : "turn_on",
				target: { entity_id: e.targetId }
			});
			return p(n.success ? "Command sent" : n.error || "Action failed");
		}
		p(m ? `${m.state}${typeof m.attributes.unit_of_measurement == "string" ? ` ${m.attributes.unit_of_measurement}` : ""}` : "Unavailable");
	};
	return /* @__PURE__ */ (0, v.jsxs)("article", {
		className: `control-item ${e.size}`,
		children: [
			/* @__PURE__ */ (0, v.jsxs)("button", {
				type: "button",
				onClick: () => void h(),
				disabled: i,
				"aria-label": `${e.name} control`,
				children: [/* @__PURE__ */ (0, v.jsx)("strong", { children: e.name }), /* @__PURE__ */ (0, v.jsx)("span", { children: e.type === "entity" && m ? m.state : e.type })]
			}),
			d && /* @__PURE__ */ (0, v.jsx)("small", {
				role: "status",
				children: d
			}),
			i && /* @__PURE__ */ (0, v.jsxs)("div", {
				className: "control-edit-actions",
				children: [
					/* @__PURE__ */ (0, v.jsx)("button", {
						type: "button",
						onClick: s,
						disabled: l,
						"aria-label": `Move ${e.name} up`,
						children: "↑"
					}),
					/* @__PURE__ */ (0, v.jsx)("button", {
						type: "button",
						onClick: c,
						disabled: u,
						"aria-label": `Move ${e.name} down`,
						children: "↓"
					}),
					/* @__PURE__ */ (0, v.jsx)("button", {
						type: "button",
						onClick: o,
						children: e.size === "small" ? "Wide" : "Small"
					}),
					/* @__PURE__ */ (0, v.jsx)("button", {
						type: "button",
						onClick: a,
						children: "Remove"
					})
				]
			})
		]
	});
}
function Er(e) {
	return typeof e.attributes.friendly_name == "string" ? e.attributes.friendly_name : e.entity_id;
}
// src/shell/HomeOSShell.tsx
function Dr({ adapter: e }) {
	let [, t] = (0, f.useState)(0), [n, r] = (0, f.useState)("home"), [i, a] = (0, f.useState)(), [o, s] = (0, f.useState)(), [c, l] = (0, f.useState)($t);
	(0, f.useEffect)(() => e.subscribe(() => t((e) => e + 1)), [e]), (0, f.useEffect)(() => {
		e.getInfo().then(s);
	}, [e]), (0, f.useEffect)(() => en(c), [c]);
	let u = e.getStates(), d = [...new Set(u.map((e) => e.entity_id.split(".")[0]))].sort().join("|"), p = (0, f.useMemo)(() => {
		let e = new Set(d.split("|").filter(Boolean));
		return jt.filter((t) => ["settings", "devices"].includes(t.id) || t.domains.some((t) => e.has(t)));
	}, [d]), m = (e) => {
		e === "settings" && r("settings"), e === "devices" && r("manage"), Mt(e)?.load && (a(e), r("app"));
	};
	return n === "diagnostics" ? /* @__PURE__ */ (0, v.jsxs)("div", {
		className: "homeos-route-root app-route",
		"data-homeos-theme": c.theme,
		"data-homeos-glass": c.glass,
		children: [
			/* @__PURE__ */ (0, v.jsx)("style", { children: tn }),
			/* @__PURE__ */ (0, v.jsx)(Qt, {
				adapter: e,
				onBack: () => r("settings")
			}),
			/* @__PURE__ */ (0, v.jsx)(wr, {
				adapter: e,
				onOpenApp: m
			})
		]
	}) : n === "manage" ? /* @__PURE__ */ (0, v.jsxs)("div", {
		className: "homeos-route-root app-route",
		"data-homeos-theme": c.theme,
		"data-homeos-glass": c.glass,
		children: [
			/* @__PURE__ */ (0, v.jsx)("style", { children: tn }),
			/* @__PURE__ */ (0, v.jsx)(z, {
				adapter: e,
				onBack: () => r("home")
			}),
			/* @__PURE__ */ (0, v.jsx)(wr, {
				adapter: e,
				onOpenApp: m
			})
		]
	}) : n === "app" && i ? /* @__PURE__ */ (0, v.jsxs)("div", {
		className: "homeos-route-root app-route",
		"data-homeos-theme": c.theme,
		"data-homeos-glass": c.glass,
		children: [
			/* @__PURE__ */ (0, v.jsx)("style", { children: tn }),
			/* @__PURE__ */ (0, v.jsx)("div", {
				className: "shell-content",
				children: /* @__PURE__ */ (0, v.jsx)(Pt, {
					appId: i,
					adapter: e,
					onBack: () => r("home"),
					onManage: () => r("manage")
				})
			}),
			/* @__PURE__ */ (0, v.jsx)(wr, {
				adapter: e,
				onOpenApp: m
			})
		]
	}) : /* @__PURE__ */ (0, v.jsxs)("div", {
		className: `homeos-shell ${n === "home" ? "" : "app-route"}`,
		"data-homeos-theme": c.theme,
		"data-homeos-glass": c.glass,
		children: [
			/* @__PURE__ */ (0, v.jsx)("style", { children: tn }),
			/* @__PURE__ */ (0, v.jsx)("a", {
				className: "skip-link",
				href: "#homeos-content",
				children: "Skip to content"
			}),
			/* @__PURE__ */ (0, v.jsx)("main", {
				id: "homeos-content",
				className: "shell-content",
				children: n === "home" ? /* @__PURE__ */ (0, v.jsx)(sr, {
					adapter: e,
					apps: p,
					onOpenApp: m
				}) : /* @__PURE__ */ (0, v.jsx)(Or, {
					appearance: c,
					onChange: l,
					onBack: () => r("home"),
					onDiagnostics: () => r("diagnostics"),
					version: o?.version
				})
			}),
			/* @__PURE__ */ (0, v.jsx)(wr, {
				adapter: e,
				onOpenApp: m
			})
		]
	});
}
function Or({ appearance: e, onChange: t, onBack: n, onDiagnostics: r, version: i }) {
	return /* @__PURE__ */ (0, v.jsxs)("div", {
		className: "settings-shell",
		children: [
			/* @__PURE__ */ (0, v.jsx)("button", {
				type: "button",
				className: "back-button",
				onClick: n,
				children: "← Home"
			}),
			/* @__PURE__ */ (0, v.jsxs)("header", {
				className: "hero",
				children: [
					/* @__PURE__ */ (0, v.jsx)("p", {
						className: "eyebrow",
						children: "HomeOS"
					}),
					/* @__PURE__ */ (0, v.jsx)("h1", { children: "Settings" }),
					/* @__PURE__ */ (0, v.jsx)("p", { children: "Shape the interface without changing Home Assistant." })
				]
			}),
			/* @__PURE__ */ (0, v.jsxs)(Lt, {
				"aria-labelledby": "appearance-title",
				children: [
					/* @__PURE__ */ (0, v.jsx)("p", {
						className: "eyebrow",
						children: "Display"
					}),
					/* @__PURE__ */ (0, v.jsx)("h2", {
						id: "appearance-title",
						children: "Appearance"
					}),
					/* @__PURE__ */ (0, v.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, v.jsx)("legend", { children: "Theme" }), /* @__PURE__ */ (0, v.jsx)("div", {
						className: "segmented",
						children: [
							"system",
							"light",
							"dark"
						].map((n) => /* @__PURE__ */ (0, v.jsx)("button", {
							type: "button",
							"aria-pressed": e.theme === n,
							onClick: () => t({
								...e,
								theme: n
							}),
							children: n
						}, n))
					})] }),
					/* @__PURE__ */ (0, v.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, v.jsx)("legend", { children: "Glass quality" }), /* @__PURE__ */ (0, v.jsx)("div", {
						className: "segmented",
						children: [
							"full",
							"reduced",
							"opaque"
						].map((n) => /* @__PURE__ */ (0, v.jsx)("button", {
							type: "button",
							"aria-pressed": e.glass === n,
							onClick: () => t({
								...e,
								glass: n
							}),
							children: n
						}, n))
					})] })
				]
			}),
			/* @__PURE__ */ (0, v.jsxs)(Lt, {
				"aria-labelledby": "system-title",
				children: [
					/* @__PURE__ */ (0, v.jsx)("p", {
						className: "eyebrow",
						children: "System"
					}),
					/* @__PURE__ */ (0, v.jsx)("h2", {
						id: "system-title",
						children: "Diagnostics"
					}),
					/* @__PURE__ */ (0, v.jsx)("p", { children: "Connection, registries and the Phase 0 validation tools." }),
					/* @__PURE__ */ (0, v.jsxs)("button", {
						className: "row-action",
						type: "button",
						onClick: r,
						children: ["Open diagnostics ", /* @__PURE__ */ (0, v.jsx)("span", {
							"aria-hidden": "true",
							children: "›"
						})]
					}),
					/* @__PURE__ */ (0, v.jsxs)("p", {
						className: "version",
						children: ["HomeOS ", i ?? "loading"]
					})
				]
			})
		]
	});
}
// src/main.tsx
var kr = class extends HTMLElement {
	root;
	adapter;
	set hass(e) {
		this.adapter ? this.adapter.updateHass(e) : (this.adapter = new h(e), this.mount(this.adapter));
	}
	connectedCallback() {}
	disconnectedCallback() {
		this.root?.unmount(), this.root = void 0;
	}
	mount(e) {
		this.root = (0, p.createRoot)(this), this.root.render(/* @__PURE__ */ (0, v.jsx)(f.StrictMode, { children: /* @__PURE__ */ (0, v.jsx)(y, { children: /* @__PURE__ */ (0, v.jsx)(Dr, { adapter: e }) }) }));
	}
};
customElements.get("homeos-panel") || customElements.define("homeos-panel", kr);
