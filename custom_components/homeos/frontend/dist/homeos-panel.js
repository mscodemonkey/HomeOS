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
}, i = /* @__PURE__ */ n(((e, t) => {
	(function() {
		function n(e, t) {
			Object.defineProperty(a.prototype, e, { get: function() {
				console.warn("%s(...) is deprecated in plain JavaScript React classes. %s", t[0], t[1]);
			} });
		}
		function r(e) {
			return typeof e != "object" || !e ? null : (e = xe && e[xe] || e["@@iterator"], typeof e == "function" ? e : null);
		}
		function i(e, t) {
			e = (e = e.constructor) && (e.displayName || e.name) || "ReactClass";
			var n = e + "." + t;
			Se[n] || (console.error("Can't call %s on a component that is not yet mounted. This is a no-op, but it might indicate a bug in your application. Instead, assign to `this.state` directly or define a `state = {};` class property with the desired state in the %s component.", t, e), Se[n] = !0);
		}
		function a(e, t, n) {
			this.props = e, this.context = t, this.refs = A, this.updater = n || Ce;
		}
		function o() {}
		function s(e, t, n) {
			this.props = e, this.context = t, this.refs = A, this.updater = n || Ce;
		}
		function c() {}
		function l(e) {
			return "" + e;
		}
		function u(e) {
			try {
				l(e);
				var t = !1;
			} catch {
				t = !0;
			}
			if (t) {
				t = console;
				var n = t.error, r = typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
				return n.call(t, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", r), l(e);
			}
		}
		function d(e) {
			if (e == null) return null;
			if (typeof e == "function") return e.$$typeof === De ? null : e.displayName || e.name || null;
			if (typeof e == "string") return e;
			switch (e) {
				case me: return "Fragment";
				case E: return "Profiler";
				case T: return "StrictMode";
				case ge: return "Suspense";
				case _e: return "SuspenseList";
				case ye: return "Activity";
				case be: return "ViewTransition";
			}
			if (typeof e == "object") switch (typeof e.tag == "number" && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), e.$$typeof) {
				case pe: return "Portal";
				case D: return e.displayName || "Context";
				case he: return (e._context.displayName || "Context") + ".Consumer";
				case O:
					var t = e.render;
					return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
				case ve: return t = e.displayName || null, t === null ? d(e.type) || "Memo" : t;
				case k:
					t = e._payload, e = e._init;
					try {
						return d(e(t));
					} catch {}
			}
			return null;
		}
		function f(e) {
			if (e === me) return "<>";
			if (typeof e == "object" && e && e.$$typeof === k) return "<...>";
			try {
				var t = d(e);
				return t ? "<" + t + ">" : "<...>";
			} catch {
				return "<...>";
			}
		}
		function p() {
			var e = j.A;
			return e === null ? null : e.getOwner();
		}
		function m() {
			return Error("react-stack-top-frame");
		}
		function h(e) {
			if (Oe.call(e, "key")) {
				var t = Object.getOwnPropertyDescriptor(e, "key").get;
				if (t && t.isReactWarning) return !1;
			}
			return e.key !== void 0;
		}
		function g(e, t) {
			function n() {
				M || (M = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", t));
			}
			n.isReactWarning = !0, Object.defineProperty(e, "key", {
				get: n,
				configurable: !0
			});
		}
		function _() {
			var e = d(this.type);
			return je[e] || (je[e] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release.")), e = this.props.ref, e === void 0 ? null : e;
		}
		function v(e, t, n, r, i, a) {
			var o = n.ref;
			return e = {
				$$typeof: fe,
				type: e,
				key: t,
				props: n,
				_owner: r
			}, (o === void 0 ? null : o) === null ? Object.defineProperty(e, "ref", {
				enumerable: !1,
				value: null
			}) : Object.defineProperty(e, "ref", {
				enumerable: !1,
				get: _
			}), e._store = {}, Object.defineProperty(e._store, "validated", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: 0
			}), Object.defineProperty(e, "_debugInfo", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: null
			}), Object.defineProperty(e, "_debugStack", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: i
			}), Object.defineProperty(e, "_debugTask", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: a
			}), Object.freeze && (Object.freeze(e.props), Object.freeze(e)), e;
		}
		function y(e, t) {
			return t = v(e.type, t, e.props, e._owner, e._debugStack, e._debugTask), e._store && (t._store.validated = e._store.validated), t;
		}
		function b(e) {
			x(e) ? e._store && (e._store.validated = 1) : typeof e == "object" && e && e.$$typeof === k && (e._payload.status === "fulfilled" ? x(e._payload.value) && e._payload.value._store && (e._payload.value._store.validated = 1) : e._store && (e._store.validated = 1));
		}
		function x(e) {
			return typeof e == "object" && !!e && e.$$typeof === fe;
		}
		function ee(e) {
			var t = {
				"=": "=0",
				":": "=2"
			};
			return "$" + e.replace(/[=:]/g, function(e) {
				return t[e];
			});
		}
		function te(e, t) {
			return typeof e == "object" && e && e.key != null ? (u(e.key), ee("" + e.key)) : t.toString(36);
		}
		function ne(e) {
			switch (e.status) {
				case "fulfilled": return e.value;
				case "rejected": throw e.reason;
				default: switch (typeof e.status == "string" ? e.then(c, c) : (e.status = "pending", e.then(function(t) {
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
		function re(e, t, n, i, a) {
			var o = typeof e;
			(o === "undefined" || o === "boolean") && (e = null);
			var s = !1;
			if (e === null) s = !0;
			else switch (o) {
				case "bigint":
				case "string":
				case "number":
					s = !0;
					break;
				case "object": switch (e.$$typeof) {
					case fe:
					case pe:
						s = !0;
						break;
					case k: return s = e._init, re(s(e._payload), t, n, i, a);
				}
			}
			if (s) {
				s = e, a = a(s);
				var c = i === "" ? "." + te(s, 0) : i;
				return Ee(a) ? (n = "", c != null && (n = c.replace(Pe, "$&/") + "/"), re(a, t, n, "", function(e) {
					return e;
				})) : a != null && (x(a) && (a.key != null && (s && s.key === a.key || u(a.key)), n = y(a, n + (a.key == null || s && s.key === a.key ? "" : ("" + a.key).replace(Pe, "$&/") + "/") + c), i !== "" && s != null && x(s) && s.key == null && s._store && !s._store.validated && (n._store.validated = 2), a = n), t.push(a)), 1;
			}
			if (s = 0, c = i === "" ? "." : i + ":", Ee(e)) for (var l = 0; l < e.length; l++) i = e[l], o = c + te(i, l), s += re(i, t, n, o, a);
			else if (l = r(e), typeof l == "function") for (l === e.entries && (N || console.warn("Using Maps as children is not supported. Use an array of keyed ReactElements instead."), N = !0), e = l.call(e), l = 0; !(i = e.next()).done;) i = i.value, o = c + te(i, l++), s += re(i, t, n, o, a);
			else if (o === "object") {
				if (typeof e.then == "function") return re(ne(e), t, n, i, a);
				throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
			}
			return s;
		}
		function ie(e, t, n) {
			if (e == null) return e;
			var r = [], i = 0;
			return re(e, r, "", "", function(e) {
				return t.call(n, e, i++);
			}), r;
		}
		function S(e) {
			if (e._status === -1) {
				var t = null, n = null, r = e._ioInfo;
				r != null && (r.start = r.end = performance.now(), r.value = new Promise(function(e, r) {
					t = e, n = r;
				})), r = e._result;
				var i = r();
				if (i.then(function(n) {
					if (e._status === 0 || e._status === -1) {
						e._status = 1, e._result = n;
						var r = e._ioInfo;
						if (r != null) {
							r.end = performance.now();
							var a = n?.default;
							t(a), r.value.status = "fulfilled", r.value.value = a;
						}
						i.status === void 0 && (i.status = "fulfilled", i.value = n);
					}
				}, function(t) {
					if (e._status === 0 || e._status === -1) {
						e._status = 2, e._result = t;
						var r = e._ioInfo;
						r != null && (r.end = performance.now(), r.value.then(c, c), n(t), r.value.status = "rejected", r.value.reason = t), i.status === void 0 && (i.status = "rejected", i.reason = t);
					}
				}), r = e._ioInfo, r != null) {
					var a = i.displayName;
					typeof a == "string" && (r.name = a);
				}
				e._status === -1 && (e._status = 0, e._result = i);
			}
			if (e._status === 1) return r = e._result, r === void 0 && console.error("lazy: Expected the result of a dynamic import() call. Instead received: %s\n\nYour code should look like: \n  const MyComponent = lazy(() => import('./MyComponent'))\n\nDid you accidentally put curly braces around the import?", r), "default" in r || console.error("lazy: Expected the result of a dynamic import() call. Instead received: %s\n\nYour code should look like: \n  const MyComponent = lazy(() => import('./MyComponent'))", r), r.default;
			throw e._result;
		}
		function C() {
			var e = j.H;
			return e === null && console.error("Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem."), e;
		}
		function ae() {
			j.asyncTransitions--;
		}
		function oe(e) {
			var t = j.T, n = {};
			n.types = t === null ? null : t.types, n._updatedFibers = /* @__PURE__ */ new Set(), j.T = n;
			try {
				var r = e(), i = j.S;
				i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && (j.asyncTransitions++, r.then(ae, ae), r.then(c, P));
			} catch (e) {
				P(e);
			} finally {
				t === null && n._updatedFibers && (e = n._updatedFibers.size, n._updatedFibers.clear(), 10 < e && console.warn("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table.")), t !== null && n.types !== null && (t.types !== null && t.types !== n.types && console.error("We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React."), t.types = n.types), j.T = t;
			}
		}
		function se(e) {
			var t = j.T;
			if (t !== null) {
				var n = t.types;
				n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
			} else j.asyncTransitions === 0 && console.error("addTransitionType can only be called inside a `startTransition()` callback. It must be associated with a specific Transition."), oe(se.bind(null, e));
		}
		function ce(e) {
			if (Fe === null) try {
				var n = ("require" + Math.random()).slice(0, 7);
				Fe = (t && t[n]).call(t, "timers").setImmediate;
			} catch {
				Fe = function(e) {
					!1 === F && (F = !0, typeof MessageChannel > "u" && console.error("This browser does not have a MessageChannel implementation, so enqueuing tasks via await act(async () => ...) will fail. Please file an issue at https://github.com/facebook/react/issues if you encounter this warning."));
					var t = new MessageChannel();
					t.port1.onmessage = e, t.port2.postMessage(void 0);
				};
			}
			return Fe(e);
		}
		function w(e) {
			return 1 < e.length && typeof AggregateError == "function" ? AggregateError(e) : e[0];
		}
		function le(e, t) {
			t !== Ie - 1 && console.error("You seem to have overlapping act() calls, this is not supported. Be sure to await previous act() calls before making a new one. "), Ie = t;
		}
		function ue(e, t, n) {
			var r = j.actQueue;
			if (r !== null) {
				if (r.length !== 0) try {
					de(r), ce(function() {
						return ue(e, t, n);
					});
					return;
				} catch (e) {
					j.thrownErrors.push(e);
				}
				else j.actQueue = null;
			}
			0 < j.thrownErrors.length ? (r = w(j.thrownErrors), j.thrownErrors.length = 0, n(r)) : t(e);
		}
		function de(e) {
			if (!Re) {
				Re = !0;
				var t = 0;
				try {
					for (; t < e.length; t++) {
						var n = e[t];
						do {
							j.didUsePromise = !1;
							var r = n(!1);
							if (r !== null) {
								if (j.didUsePromise) {
									e[t] = n, e.splice(0, t);
									return;
								}
								n = r;
							} else break;
						} while (1);
					}
					e.length = 0;
				} catch (n) {
					e.splice(0, t + 1), j.thrownErrors.push(n);
				} finally {
					Re = !1;
				}
			}
		}
		typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
		var fe = Symbol.for("react.transitional.element"), pe = Symbol.for("react.portal"), me = Symbol.for("react.fragment"), T = Symbol.for("react.strict_mode"), E = Symbol.for("react.profiler"), he = Symbol.for("react.consumer"), D = Symbol.for("react.context"), O = Symbol.for("react.forward_ref"), ge = Symbol.for("react.suspense"), _e = Symbol.for("react.suspense_list"), ve = Symbol.for("react.memo"), k = Symbol.for("react.lazy"), ye = Symbol.for("react.activity"), be = Symbol.for("react.view_transition"), xe = Symbol.iterator, Se = {}, Ce = {
			isMounted: function() {
				return !1;
			},
			enqueueForceUpdate: function(e) {
				i(e, "forceUpdate");
			},
			enqueueReplaceState: function(e) {
				i(e, "replaceState");
			},
			enqueueSetState: function(e) {
				i(e, "setState");
			}
		}, we = Object.assign, A = {};
		Object.freeze(A), a.prototype.isReactComponent = {}, a.prototype.setState = function(e, t) {
			if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
			this.updater.enqueueSetState(this, e, t, "setState");
		}, a.prototype.forceUpdate = function(e) {
			this.updater.enqueueForceUpdate(this, e, "forceUpdate");
		};
		var Te = {
			isMounted: ["isMounted", "Instead, make sure to clean up subscriptions and pending requests in componentWillUnmount to prevent memory leaks."],
			replaceState: ["replaceState", "Refactor your code to use setState instead (see https://github.com/facebook/react/issues/3236)."]
		};
		for (Be in Te) Te.hasOwnProperty(Be) && n(Be, Te[Be]);
		o.prototype = a.prototype, Te = s.prototype = new o(), Te.constructor = s, we(Te, a.prototype), Te.isPureReactComponent = !0;
		var Ee = Array.isArray, De = Symbol.for("react.client.reference"), j = {
			H: null,
			A: null,
			T: null,
			S: null,
			actQueue: null,
			asyncTransitions: 0,
			isBatchingLegacy: !1,
			didScheduleLegacyUpdate: !1,
			didUsePromise: !1,
			thrownErrors: [],
			getCurrentStack: null,
			recentlyCreatedOwnerStacks: 0
		}, Oe = Object.prototype.hasOwnProperty, ke = console.createTask ? console.createTask : function() {
			return null;
		};
		Te = { react_stack_bottom_frame: function(e) {
			return e();
		} };
		var M, Ae, je = {}, Me = Te.react_stack_bottom_frame.bind(Te, m)(), Ne = ke(f(m)), N = !1, Pe = /\/+/g, P = typeof reportError == "function" ? reportError : function(e) {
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
		}, F = !1, Fe = null, Ie = 0, Le = !1, Re = !1, ze = typeof queueMicrotask == "function" ? function(e) {
			queueMicrotask(function() {
				return queueMicrotask(e);
			});
		} : ce;
		Te = Object.freeze({
			__proto__: null,
			c: function(e) {
				return C().useMemoCache(e);
			}
		});
		var Be = {
			map: ie,
			forEach: function(e, t, n) {
				ie(e, function() {
					t.apply(this, arguments);
				}, n);
			},
			count: function(e) {
				var t = 0;
				return ie(e, function() {
					t++;
				}), t;
			},
			toArray: function(e) {
				return ie(e, function(e) {
					return e;
				}) || [];
			},
			only: function(e) {
				if (!x(e)) throw Error("React.Children.only expected to receive a single React element child.");
				return e;
			}
		};
		e.Activity = ye, e.Children = Be, e.Component = a, e.Fragment = me, e.Profiler = E, e.PureComponent = s, e.StrictMode = T, e.Suspense = ge, e.ViewTransition = be, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = j, e.__COMPILER_RUNTIME = Te, e.act = function(e) {
			var t = j.actQueue, n = Ie;
			Ie++;
			var r = j.actQueue = t === null ? [] : t, i = !1;
			try {
				var a = e();
			} catch (e) {
				j.thrownErrors.push(e);
			}
			if (0 < j.thrownErrors.length) throw le(t, n), e = w(j.thrownErrors), j.thrownErrors.length = 0, e;
			if (typeof a == "object" && a && typeof a.then == "function") {
				var o = a;
				return ze(function() {
					i || Le || (Le = !0, console.error("You called act(async () => ...) without await. This could lead to unexpected testing behaviour, interleaving multiple act calls and mixing their scopes. You should - await act(async () => ...);"));
				}), { then: function(e, a) {
					i = !0, o.then(function(i) {
						if (le(t, n), n === 0) {
							try {
								de(r), ce(function() {
									return ue(i, e, a);
								});
							} catch (e) {
								j.thrownErrors.push(e);
							}
							if (0 < j.thrownErrors.length) {
								var o = w(j.thrownErrors);
								j.thrownErrors.length = 0, a(o);
							}
						} else e(i);
					}, function(e) {
						le(t, n), 0 < j.thrownErrors.length && (e = w(j.thrownErrors), j.thrownErrors.length = 0), a(e);
					});
				} };
			}
			var s = a;
			if (le(t, n), n === 0 && (de(r), r.length !== 0 && ze(function() {
				i || Le || (Le = !0, console.error("A component suspended inside an `act` scope, but the `act` call was not awaited. When testing React components that depend on asynchronous data, you must await the result:\n\nawait act(() => ...)"));
			}), j.actQueue = null), 0 < j.thrownErrors.length) throw e = w(j.thrownErrors), j.thrownErrors.length = 0, e;
			return { then: function(e, t) {
				i = !0, n === 0 ? (j.actQueue = r, ce(function() {
					return ue(s, e, t);
				})) : e(s);
			} };
		}, e.addTransitionType = se, e.cache = function(e) {
			return function() {
				return e.apply(null, arguments);
			};
		}, e.cacheSignal = function() {
			return null;
		}, e.captureOwnerStack = function() {
			var e = j.getCurrentStack;
			return e === null ? null : e();
		}, e.cloneElement = function(e, t, n) {
			if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
			var r = we({}, e.props), i = e.key, a = e._owner;
			if (t != null) {
				var o;
				e: {
					if (Oe.call(t, "ref") && (o = Object.getOwnPropertyDescriptor(t, "ref").get) && o.isReactWarning) {
						o = !1;
						break e;
					}
					o = t.ref !== void 0;
				}
				for (s in o && (a = p()), h(t) && (u(t.key), i = "" + t.key), t) !Oe.call(t, s) || s === "key" || s === "__self" || s === "__source" || s === "ref" && t.ref === void 0 || (r[s] = t[s]);
			}
			var s = arguments.length - 2;
			if (s === 1) r.children = n;
			else if (1 < s) {
				o = Array(s);
				for (var c = 0; c < s; c++) o[c] = arguments[c + 2];
				r.children = o;
			}
			for (r = v(e.type, i, r, a, e._debugStack, e._debugTask), i = 2; i < arguments.length; i++) b(arguments[i]);
			return r;
		}, e.createContext = function(e) {
			return e = {
				$$typeof: D,
				_currentValue: e,
				_currentValue2: e,
				_threadCount: 0,
				Provider: null,
				Consumer: null
			}, e.Provider = e, e.Consumer = {
				$$typeof: he,
				_context: e
			}, e._currentRenderer = null, e._currentRenderer2 = null, e;
		}, e.createElement = function(e, t, n) {
			for (var r = 2; r < arguments.length; r++) b(arguments[r]);
			var i;
			r = {};
			var a = null;
			if (t != null) for (i in Ae || !("__self" in t) || "key" in t || (Ae = !0, console.warn("Your app (or one of its dependencies) is using an outdated JSX transform. Update to the modern JSX transform for faster performance: https://react.dev/link/new-jsx-transform")), h(t) && (u(t.key), a = "" + t.key), t) Oe.call(t, i) && i !== "key" && i !== "__self" && i !== "__source" && (r[i] = t[i]);
			var o = arguments.length - 2;
			if (o === 1) r.children = n;
			else if (1 < o) {
				for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
				Object.freeze && Object.freeze(s), r.children = s;
			}
			if (e && e.defaultProps) for (i in o = e.defaultProps, o) r[i] === void 0 && (r[i] = o[i]);
			return a && g(r, typeof e == "function" ? e.displayName || e.name || "Unknown" : e), (i = 1e4 > j.recentlyCreatedOwnerStacks++) ? (s = Error.stackTraceLimit, Error.stackTraceLimit = 10, o = Error("react-stack-top-frame"), Error.stackTraceLimit = s) : o = Me, v(e, a, r, p(), o, i ? ke(f(e)) : Ne);
		}, e.createRef = function() {
			var e = { current: null };
			return Object.seal(e), e;
		}, e.forwardRef = function(e) {
			e != null && e.$$typeof === ve ? console.error("forwardRef requires a render function but received a `memo` component. Instead of forwardRef(memo(...)), use memo(forwardRef(...)).") : typeof e == "function" ? e.length !== 0 && e.length !== 2 && console.error("forwardRef render functions accept exactly two parameters: props and ref. %s", e.length === 1 ? "Did you forget to use the ref parameter?" : "Any additional parameter will be undefined.") : console.error("forwardRef requires a render function but was given %s.", e === null ? "null" : typeof e), e != null && e.defaultProps != null && console.error("forwardRef render functions do not support defaultProps. Did you accidentally pass a React component?");
			var t = {
				$$typeof: O,
				render: e
			}, n;
			return Object.defineProperty(t, "displayName", {
				enumerable: !1,
				configurable: !0,
				get: function() {
					return n;
				},
				set: function(t) {
					n = t, e.name || e.displayName || (Object.defineProperty(e, "name", { value: t }), e.displayName = t);
				}
			}), t;
		}, e.isValidElement = x, e.lazy = function(e) {
			e = {
				_status: -1,
				_result: e
			};
			var t = {
				$$typeof: k,
				_payload: e,
				_init: S
			}, n = {
				name: "lazy",
				start: -1,
				end: -1,
				value: null,
				owner: null,
				debugStack: Error("react-stack-top-frame"),
				debugTask: console.createTask ? console.createTask("lazy()") : null
			};
			return e._ioInfo = n, t._debugInfo = [{ awaited: n }], t;
		}, e.memo = function(e, t) {
			e ?? console.error("memo: The first argument must be a component. Instead received: %s", e === null ? "null" : typeof e), t = {
				$$typeof: ve,
				type: e,
				compare: t === void 0 ? null : t
			};
			var n;
			return Object.defineProperty(t, "displayName", {
				enumerable: !1,
				configurable: !0,
				get: function() {
					return n;
				},
				set: function(t) {
					n = t, e.name || e.displayName || (Object.defineProperty(e, "name", { value: t }), e.displayName = t);
				}
			}), t;
		}, e.startTransition = oe, e.unstable_useCacheRefresh = function() {
			return C().useCacheRefresh();
		}, e.use = function(e) {
			return C().use(e);
		}, e.useActionState = function(e, t, n) {
			return C().useActionState(e, t, n);
		}, e.useCallback = function(e, t) {
			return C().useCallback(e, t);
		}, e.useContext = function(e) {
			var t = C();
			return e.$$typeof === he && console.error("Calling useContext(Context.Consumer) is not supported and will cause bugs. Did you mean to call useContext(Context) instead?"), t.useContext(e);
		}, e.useDebugValue = function(e, t) {
			return C().useDebugValue(e, t);
		}, e.useDeferredValue = function(e, t) {
			return C().useDeferredValue(e, t);
		}, e.useEffect = function(e, t) {
			return e ?? console.warn("React Hook useEffect requires an effect callback. Did you forget to pass a callback to the hook?"), C().useEffect(e, t);
		}, e.useEffectEvent = function(e) {
			return C().useEffectEvent(e);
		}, e.useId = function() {
			return C().useId();
		}, e.useImperativeHandle = function(e, t, n) {
			return C().useImperativeHandle(e, t, n);
		}, e.useInsertionEffect = function(e, t) {
			return e ?? console.warn("React Hook useInsertionEffect requires an effect callback. Did you forget to pass a callback to the hook?"), C().useInsertionEffect(e, t);
		}, e.useLayoutEffect = function(e, t) {
			return e ?? console.warn("React Hook useLayoutEffect requires an effect callback. Did you forget to pass a callback to the hook?"), C().useLayoutEffect(e, t);
		}, e.useMemo = function(e, t) {
			return C().useMemo(e, t);
		}, e.useOptimistic = function(e, t) {
			return C().useOptimistic(e, t);
		}, e.useReducer = function(e, t, n) {
			return C().useReducer(e, t, n);
		}, e.useRef = function(e) {
			return C().useRef(e);
		}, e.useState = function(e) {
			return C().useState(e);
		}, e.useSyncExternalStore = function(e, t, n) {
			return C().useSyncExternalStore(e, t, n);
		}, e.useTransition = function() {
			return C().useTransition();
		}, e.version = "19.3.1", typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
	})();
})), a = /* @__PURE__ */ n(((e, t) => {
	t.exports = i();
})), o = /* @__PURE__ */ n(((e) => {
	(function() {
		function t() {
			if (x = !1, re) {
				var t = e.unstable_now();
				C = t;
				var n = !0;
				try {
					e: {
						y = !1, b && (b = !1, te(ie), ie = -1), v = !0;
						var a = _;
						try {
							t: {
								for (o(t), g = r(p); g !== null && !(g.expirationTime > t && c());) {
									var u = g.callback;
									if (typeof u == "function") {
										g.callback = null, _ = g.priorityLevel;
										var d = u(g.expirationTime <= t);
										if (t = e.unstable_now(), typeof d == "function") {
											g.callback = d, o(t), n = !0;
											break t;
										}
										g === r(p) && i(p), o(t);
									} else i(p);
									g = r(p);
								}
								if (g !== null) n = !0;
								else {
									var f = r(m);
									f !== null && l(s, f.startTime - t), n = !1;
								}
							}
							break e;
						} finally {
							g = null, _ = a, v = !1;
						}
						n = void 0;
					}
				} finally {
					n ? ae() : re = !1;
				}
			}
		}
		function n(e, t) {
			var n = e.length;
			for (e.push(t); 0 < n;) {
				var r = n - 1 >>> 1, i = e[r];
				if (0 < a(i, t)) e[r] = t, e[n] = i, n = r;
				else break;
			}
		}
		function r(e) {
			return e.length === 0 ? null : e[0];
		}
		function i(e) {
			if (e.length === 0) return null;
			var t = e[0], n = e.pop();
			if (n !== t) {
				e[0] = n;
				for (var r = 0, i = e.length, o = i >>> 1; r < o;) {
					var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
					if (0 > a(c, n)) l < i && 0 > a(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
					else if (l < i && 0 > a(u, n)) e[r] = u, e[l] = n, r = l;
					else break;
				}
			}
			return t;
		}
		function a(e, t) {
			var n = e.sortIndex - t.sortIndex;
			return n === 0 ? e.id - t.id : n;
		}
		function o(e) {
			for (var t = r(m); t !== null;) {
				if (t.callback === null) i(m);
				else if (t.startTime <= e) i(m), t.sortIndex = t.expirationTime, n(p, t);
				else break;
				t = r(m);
			}
		}
		function s(e) {
			if (b = !1, o(e), !y) {
				if (r(p) !== null) y = !0, re || (re = !0, ae());
				else {
					var t = r(m);
					t !== null && l(s, t.startTime - e);
				}
			}
		}
		function c() {
			return x ? !0 : !(e.unstable_now() - C < S);
		}
		function l(t, n) {
			ie = ee(function() {
				t(e.unstable_now());
			}, n);
		}
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error()), e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
			var u = performance;
			e.unstable_now = function() {
				return u.now();
			};
		} else {
			var d = Date, f = d.now();
			e.unstable_now = function() {
				return d.now() - f;
			};
		}
		var p = [], m = [], h = 1, g = null, _ = 3, v = !1, y = !1, b = !1, x = !1, ee = typeof setTimeout == "function" ? setTimeout : null, te = typeof clearTimeout == "function" ? clearTimeout : null, ne = typeof setImmediate < "u" ? setImmediate : null, re = !1, ie = -1, S = 5, C = -1;
		if (typeof ne == "function") var ae = function() {
			ne(t);
		};
		else if (typeof MessageChannel < "u") {
			var oe = new MessageChannel(), se = oe.port2;
			oe.port1.onmessage = t, ae = function() {
				se.postMessage(null);
			};
		} else ae = function() {
			ee(t, 0);
		};
		e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
			e.callback = null;
		}, e.unstable_forceFrameRate = function(e) {
			0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : S = 0 < e ? Math.floor(1e3 / e) : 5;
		}, e.unstable_getCurrentPriorityLevel = function() {
			return _;
		}, e.unstable_next = function(e) {
			switch (_) {
				case 1:
				case 2:
				case 3:
					var t = 3;
					break;
				default: t = _;
			}
			var n = _;
			_ = t;
			try {
				return e();
			} finally {
				_ = n;
			}
		}, e.unstable_requestPaint = function() {
			x = !0;
		}, e.unstable_runWithPriority = function(e, t) {
			switch (e) {
				case 1:
				case 2:
				case 3:
				case 4:
				case 5: break;
				default: e = 3;
			}
			var n = _;
			_ = e;
			try {
				return t();
			} finally {
				_ = n;
			}
		}, e.unstable_scheduleCallback = function(t, i, a) {
			var o = e.unstable_now();
			switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, t) {
				case 1:
					var c = -1;
					break;
				case 2:
					c = 250;
					break;
				case 5:
					c = 0x3fffffff;
					break;
				case 4:
					c = 1e4;
					break;
				default: c = 5e3;
			}
			return c = a + c, t = {
				id: h++,
				callback: i,
				priorityLevel: t,
				startTime: a,
				expirationTime: c,
				sortIndex: -1
			}, a > o ? (t.sortIndex = a, n(m, t), r(p) === null && t === r(m) && (b ? (te(ie), ie = -1) : b = !0, l(s, a - o))) : (t.sortIndex = c, n(p, t), y || v || (y = !0, re || (re = !0, ae()))), t;
		}, e.unstable_shouldYield = c, e.unstable_wrapCallback = function(e) {
			var t = _;
			return function() {
				var n = _;
				_ = t;
				try {
					return e.apply(this, arguments);
				} finally {
					_ = n;
				}
			};
		}, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
	})();
})), s = /* @__PURE__ */ n(((e, t) => {
	t.exports = o();
})), c = /* @__PURE__ */ n(((e) => {
	(function() {
		function t() {}
		function n(e) {
			return "" + e;
		}
		function r(e, t, r) {
			var i = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
			if (i == null) i = null;
			else if (i === p) i = p;
			else {
				try {
					n(i);
					var a = !1;
				} catch {
					a = !0;
				}
				a && (console.error("The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", typeof Symbol == "function" && Symbol.toStringTag && i[Symbol.toStringTag] || i.constructor.name || "Object"), n(i)), i = "" + i;
			}
			return {
				$$typeof: d,
				key: i,
				children: e,
				containerInfo: t,
				implementation: r
			};
		}
		function i(e, t) {
			if (e === "font") return "";
			if (typeof t == "string") return t === "use-credentials" ? t : "";
		}
		function o(e) {
			return e === null ? "`null`" : e === void 0 ? "`undefined`" : e === "" ? "an empty string" : "something with type \"" + typeof e + "\"";
		}
		function s(e) {
			return e === null ? "`null`" : e === void 0 ? "`undefined`" : e === "" ? "an empty string" : typeof e == "string" ? JSON.stringify(e) : typeof e == "number" ? "`" + e + "`" : "something with type \"" + typeof e + "\"";
		}
		function c() {
			var e = m.H;
			return e === null && console.error("Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem."), e;
		}
		typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
		var l = a(), u = {
			d: {
				f: t,
				r: function() {
					throw Error("Invalid form element. requestFormReset must be passed a form that was rendered by React.");
				},
				D: t,
				C: t,
				L: t,
				m: t,
				X: t,
				S: t,
				M: t
			},
			p: 0,
			findDOMNode: null
		}, d = Symbol.for("react.portal"), f = Symbol.for("react.recoverable"), p = Symbol.for("react.optimistic_key"), m = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
		typeof Map == "function" && Map.prototype != null && typeof Map.prototype.forEach == "function" && typeof Set == "function" && Set.prototype != null && typeof Set.prototype.clear == "function" && typeof Set.prototype.forEach == "function" || console.error("React depends on Map and Set built-in types. Make sure that you load a polyfill in older browsers. https://reactjs.org/link/react-polyfills"), e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = u, e.browser = function(e) {
			return {
				$$typeof: f,
				_reason: e
			};
		}, e.createPortal = function(e, t) {
			var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
			if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error("Target container is not a DOM element.");
			return r(e, t, null, n);
		}, e.flushSync = function(e) {
			var t = m.T, n = u.p;
			try {
				if (m.T = null, u.p = 2, e) return e();
			} finally {
				m.T = t, u.p = n, u.d.f() && console.error("flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.");
			}
		}, e.preconnect = function(e, t) {
			typeof e == "string" && e ? t != null && typeof t != "object" ? console.error("ReactDOM.preconnect(): Expected the `options` argument (second) to be an object but encountered %s instead. The only supported option at this time is `crossOrigin` which accepts a string.", s(t)) : t != null && typeof t.crossOrigin != "string" && console.error("ReactDOM.preconnect(): Expected the `crossOrigin` option (second argument) to be a string but encountered %s instead. Try removing this option or passing a string value instead.", o(t.crossOrigin)) : console.error("ReactDOM.preconnect(): Expected the `href` argument (first) to be a non-empty string but encountered %s instead.", o(e)), typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, u.d.C(e, t));
		}, e.prefetchDNS = function(e) {
			if (typeof e != "string" || !e) console.error("ReactDOM.prefetchDNS(): Expected the `href` argument (first) to be a non-empty string but encountered %s instead.", o(e));
			else if (1 < arguments.length) {
				var t = arguments[1];
				typeof t == "object" && t.hasOwnProperty("crossOrigin") ? console.error("ReactDOM.prefetchDNS(): Expected only one argument, `href`, but encountered %s as a second argument instead. This argument is reserved for future options and is currently disallowed. It looks like the you are attempting to set a crossOrigin property for this DNS lookup hint. Browsers do not perform DNS queries using CORS and setting this attribute on the resource hint has no effect. Try calling ReactDOM.prefetchDNS() with just a single string argument, `href`.", s(t)) : console.error("ReactDOM.prefetchDNS(): Expected only one argument, `href`, but encountered %s as a second argument instead. This argument is reserved for future options and is currently disallowed. Try calling ReactDOM.prefetchDNS() with just a single string argument, `href`.", s(t));
			}
			typeof e == "string" && u.d.D(e);
		}, e.preinit = function(e, t) {
			if (typeof e == "string" && e ? typeof t != "object" || !t ? console.error("ReactDOM.preinit(): Expected the `options` argument (second) to be an object with an `as` property describing the type of resource to be preinitialized but encountered %s instead.", s(t)) : t.as !== "style" && t.as !== "script" && console.error("ReactDOM.preinit(): Expected the `as` property in the `options` argument (second) to contain a valid value describing the type of resource to be preinitialized but encountered %s instead. Valid values for `as` are \"style\" and \"script\".", s(t.as)) : console.error("ReactDOM.preinit(): Expected the `href` argument (first) to be a non-empty string but encountered %s instead.", o(e)), typeof e == "string" && t && typeof t.as == "string") {
				var n = t.as, r = i(n, t.crossOrigin), a = typeof t.integrity == "string" ? t.integrity : void 0, c = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
				n === "style" ? u.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
					crossOrigin: r,
					integrity: a,
					fetchPriority: c
				}) : n === "script" && u.d.X(e, {
					crossOrigin: r,
					integrity: a,
					fetchPriority: c,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0
				});
			}
		}, e.preinitModule = function(e, t) {
			var n = "";
			typeof e == "string" && e || (n += " The `href` argument encountered was " + o(e) + "."), t !== void 0 && typeof t != "object" ? n += " The `options` argument encountered was " + o(t) + "." : t && "as" in t && t.as !== "script" && (n += " The `as` option encountered was " + s(t.as) + "."), n ? console.error("ReactDOM.preinitModule(): Expected up to two arguments, a non-empty `href` string and, optionally, an `options` object with a valid `as` property.%s", n) : (n = t && typeof t.as == "string" ? t.as : "script", n === "script" || (n = s(n), console.error("ReactDOM.preinitModule(): Currently the only supported \"as\" type for this function is \"script\" but received \"%s\" instead. This warning was generated for `href` \"%s\". In the future other module types will be supported, aligning with the import-attributes proposal. Learn more here: (https://github.com/tc39/proposal-import-attributes)", n, e))), typeof e == "string" && (typeof t == "object" && t ? (t.as == null || t.as === "script") && (n = i(t.as, t.crossOrigin), u.d.M(e, {
				crossOrigin: n,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
			})) : t ?? u.d.M(e));
		}, e.preload = function(e, t) {
			var n = "";
			if (typeof e == "string" && e || (n += " The `href` argument encountered was " + o(e) + "."), typeof t != "object" || !t ? n += " The `options` argument encountered was " + o(t) + "." : typeof t.as == "string" && t.as || (n += " The `as` option encountered was " + o(t.as) + "."), n && console.error("ReactDOM.preload(): Expected two arguments, a non-empty `href` string and an `options` object with an `as` property valid for a `<link rel=\"preload\" as=\"...\" />` tag.%s", n), typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
				n = t.as;
				var r = i(n, t.crossOrigin);
				u.d.L(e, n, {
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
			var n = "";
			typeof e == "string" && e || (n += " The `href` argument encountered was " + o(e) + "."), t !== void 0 && typeof t != "object" ? n += " The `options` argument encountered was " + o(t) + "." : t && "as" in t && typeof t.as != "string" && (n += " The `as` option encountered was " + o(t.as) + "."), n && console.error("ReactDOM.preloadModule(): Expected two arguments, a non-empty `href` string and, optionally, an `options` object with an `as` property valid for a `<link rel=\"modulepreload\" as=\"...\" />` tag.%s", n), typeof e == "string" && (t ? (n = i(t.as, t.crossOrigin), u.d.m(e, {
				as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
				crossOrigin: n,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
			})) : u.d.m(e));
		}, e.requestFormReset = function(e) {
			u.d.r(e);
		}, e.unstable_batchedUpdates = function(e, t) {
			return e(t);
		}, e.useFormState = function(e, t, n) {
			return c().useFormState(e, t, n);
		}, e.useFormStatus = function() {
			return c().useHostTransitionStatus();
		}, e.version = "19.3.1", typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
	})();
})), l = /* @__PURE__ */ n(((e, t) => {
	t.exports = c();
})), u = /* @__PURE__ */ n(((e) => {
	(function() {
		function t(e, t) {
			for (e = e.memoizedState; e !== null && 0 < t;) e = e.next, t--;
			return e;
		}
		function n(e, t, r, i) {
			if (r >= t.length) return i;
			var a = t[r], o = Km(e) ? e.slice() : z({}, e);
			return o[a] = n(e[a], t, r + 1, i), o;
		}
		function r(e, t, n) {
			if (t.length !== n.length) console.warn("copyWithRename() expects paths of the same length");
			else {
				for (var r = 0; r < n.length - 1; r++) if (t[r] !== n[r]) {
					console.warn("copyWithRename() expects paths to be the same except for the deepest key");
					return;
				}
				return i(e, t, n, 0);
			}
		}
		function i(e, t, n, r) {
			var a = t[r], o = Km(e) ? e.slice() : z({}, e);
			return r + 1 === t.length ? (o[n[r]] = o[a], Km(o) ? o.splice(a, 1) : delete o[a]) : o[a] = i(e[a], t, n, r + 1), o;
		}
		function o(e, t, n) {
			var r = t[n], i = Km(e) ? e.slice() : z({}, e);
			return n + 1 === t.length ? (Km(i) ? i.splice(r, 1) : delete i[r], i) : (i[r] = o(e[r], t, n + 1), i);
		}
		function c() {
			return !1;
		}
		function u() {
			return null;
		}
		function d() {
			console.error("Do not call Hooks inside useEffect(...), useMemo(...), or other built-in Hooks. You can only call Hooks at the top level of your React function. For more information, see https://react.dev/link/rules-of-hooks");
		}
		function f() {
			console.error("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().");
		}
		function p() {}
		function m() {}
		function h(e) {
			var t = [];
			return e.forEach(function(e) {
				t.push(e);
			}), t.sort().join(", ");
		}
		function g(e, t, n, r) {
			return new Mr(e, t, n, r);
		}
		function _(e, t) {
			e.context === R1 && (Yp(e.current, 2, t, e, null, null), ou());
		}
		function v(e, t) {
			if (z1 !== null) {
				var n = t.staleFamilies;
				t = t.updatedFamilies, Lu(), jr(e.current, t, n), ou();
			}
		}
		function y(e) {
			z1 = e;
		}
		function b(e) {
			return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
		}
		function x(e) {
			for (var t = e, n = t; n && !n.alternate;) t = n, t.flags & 4098 && (e = t.return), n = t.return;
			for (; t.return;) t = t.return;
			return t.tag === 3 ? e : null;
		}
		function ee(e) {
			if (e.tag === 13) {
				var t = e.memoizedState;
				if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
			}
			return null;
		}
		function te(e) {
			if (e.tag === 31) {
				var t = e.memoizedState;
				if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
			}
			return null;
		}
		function ne(e) {
			if (x(e) !== e) throw Error("Unable to find node on an unmounted component.");
		}
		function re(e) {
			var t = e.alternate;
			if (!t) {
				if (t = x(e), t === null) throw Error("Unable to find node on an unmounted component.");
				return t === e ? e : null;
			}
			for (var n = e, r = t;;) {
				var i = n.return;
				if (i === null) break;
				var a = i.alternate;
				if (a === null) {
					if (r = i.return, r !== null) {
						n = r;
						continue;
					}
					break;
				}
				if (i.child === a.child) {
					for (a = i.child; a;) {
						if (a === n) return ne(i), e;
						if (a === r) return ne(i), t;
						a = a.sibling;
					}
					throw Error("Unable to find node on an unmounted component.");
				}
				if (n.return !== r.return) n = i, r = a;
				else {
					for (var o = !1, s = i.child; s;) {
						if (s === n) {
							o = !0, n = i, r = a;
							break;
						}
						if (s === r) {
							o = !0, r = i, n = a;
							break;
						}
						s = s.sibling;
					}
					if (!o) {
						for (s = a.child; s;) {
							if (s === n) {
								o = !0, n = a, r = i;
								break;
							}
							if (s === r) {
								o = !0, r = a, n = i;
								break;
							}
							s = s.sibling;
						}
						if (!o) throw Error("Child was not found in either parent set. This indicates a bug in React related to the return pointer. Please file an issue.");
					}
				}
				if (n.alternate !== r) throw Error("Return fibers should always be each others' alternates. This error is likely caused by a bug in React. Please file an issue.");
			}
			if (n.tag !== 3) throw Error("Unable to find node on an unmounted component.");
			return n.stateNode.current === n ? e : t;
		}
		function ie(e) {
			var t = e.tag;
			if (t === 5 || t === 26 || t === 27 || t === 6) return e;
			for (e = e.child; e !== null;) {
				if (t = ie(e), t !== null) return t;
				e = e.sibling;
			}
			return null;
		}
		function S(e, t, n, r, i) {
			C(e.child, !1, t, n, r, i);
		}
		function C(e, t, n, r, i, a) {
			for (; e !== null;) {
				if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && C(e.child, t, n, r, i, a)) return !0;
				e = e.sibling;
			}
			return !1;
		}
		function ae(e) {
			for (e = e.return; e !== null;) {
				if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
				e = e.return;
			}
			return null;
		}
		function oe(e) {
			var t = !1;
			for (e = e.return; e !== null && (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);) e = e.return;
			return t;
		}
		function se(e) {
			var t = [null, null], n = ae(e);
			return n === null || ce(t, e, n.child, { foundSelf: !1 }), t;
		}
		function ce(e, t, n, r) {
			for (; n !== null;) {
				if (n === t) r.foundSelf = !0;
				else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
					if (r.foundSelf) return e[1] = n, !0;
					e[0] = n;
				} else if ((n.tag !== 22 || n.memoizedState === null) && ce(e, t, n.child, r)) return !0;
				n = n.sibling;
			}
			return !1;
		}
		function w(e) {
			switch (e.tag) {
				case 5:
				case 27:
				case 6: return e.stateNode;
				case 3: return e.stateNode.containerInfo;
				default: throw Error("Expected to find a host node. This is a bug in React.");
			}
		}
		function le(e, t, n) {
			return e === n || e === t && (wm = e, !0);
		}
		function ue(e, t, n) {
			return e === n ? (Tm = e, !1) : e === t && (Tm !== null && (wm = e), !0);
		}
		function de(e) {
			if (e === null) return null;
			do
				e = e === null ? null : e.return;
			while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
			return e || null;
		}
		function fe(e, t, n) {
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
		function pe(e) {
			return typeof e != "object" || !e ? null : (e = Wm && e[Wm] || e["@@iterator"], typeof e == "function" ? e : null);
		}
		function me(e) {
			if (e == null) return null;
			if (typeof e == "function") return e.$$typeof === Gm ? null : e.displayName || e.name || null;
			if (typeof e == "string") return e;
			switch (e) {
				case km: return "Fragment";
				case jm: return "Profiler";
				case Am: return "StrictMode";
				case Fm: return "Suspense";
				case Im: return "SuspenseList";
				case zm: return "Activity";
				case Hm: return "ViewTransition";
			}
			if (typeof e == "object") switch (typeof e.tag == "number" && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), e.$$typeof) {
				case Om: return "Portal";
				case Nm: return e.displayName || "Context";
				case Mm: return (e._context.displayName || "Context") + ".Consumer";
				case Pm:
					var t = e.render;
					return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
				case Lm: return t = e.displayName || null, t === null ? me(e.type) || "Memo" : t;
				case Rm:
					t = e._payload, e = e._init;
					try {
						return me(e(t));
					} catch {}
			}
			return null;
		}
		function T(e) {
			return typeof e.tag == "number" ? E(e) : typeof e.name == "string" ? e.name : null;
		}
		function E(e) {
			var t = e.type;
			switch (e.tag) {
				case 31: return "Activity";
				case 24: return "Cache";
				case 9: return (t._context.displayName || "Context") + ".Consumer";
				case 10: return t.displayName || "Context";
				case 18: return "DehydratedFragment";
				case 11: return e = t.render, e = e.displayName || e.name || "", t.displayName || (e === "" ? "ForwardRef" : "ForwardRef(" + e + ")");
				case 7: return "Fragment";
				case 26:
				case 27:
				case 5: return t;
				case 4: return "Portal";
				case 3: return "Root";
				case 6: return "Text";
				case 16: return me(t);
				case 8: return t === Am ? "StrictMode" : "Mode";
				case 22:
					if (e.return !== null) return E(e.return);
					break;
				case 12: return "Profiler";
				case 21: return "Scope";
				case 13: return "Suspense";
				case 19: return "SuspenseList";
				case 25: return "TracingMarker";
				case 30: return "ViewTransition";
				case 1:
				case 0:
				case 14:
				case 15:
					if (typeof t == "function") return t.displayName || t.name || null;
					if (typeof t == "string") return t;
					break;
				case 29:
					if (t = e._debugInfo, t != null) {
						for (var n = t.length - 1; 0 <= n; n--) if (typeof t[n].name == "string") return t[n].name;
					}
					if (e.return !== null) return E(e.return);
			}
			return null;
		}
		function he(e) {
			return { current: e };
		}
		function D(e, t) {
			0 > Zm ? console.error("Unexpected pop.") : (t !== Xm[Zm] && console.error("Unexpected Fiber popped."), e.current = Ym[Zm], Ym[Zm] = null, Xm[Zm] = null, Zm--);
		}
		function O(e, t, n) {
			Zm++, Ym[Zm] = e.current, Xm[Zm] = n, e.current = t;
		}
		function ge(e) {
			return e === null && console.error("Expected host context to exist. This error is likely caused by a bug in React. Please file an issue."), e;
		}
		function _e(e, t) {
			O(eh, t, e), O($m, e, e), O(Qm, null, e);
			var n = t.nodeType;
			switch (n) {
				case 9:
				case 11:
					n = n === 9 ? "#document" : "#fragment", t = (t = t.documentElement) && (t = t.namespaceURI) ? qd(t) : _6;
					break;
				default: if (n = t.tagName, t = t.namespaceURI) t = qd(t), t = Jd(t, n);
				else switch (n) {
					case "svg":
						t = v6;
						break;
					case "math":
						t = y6;
						break;
					default: t = _6;
				}
			}
			n = n.toLowerCase(), n = Zt(null, n), n = {
				context: t,
				ancestorInfo: n
			}, D(Qm, e), O(Qm, n, e);
		}
		function ve(e) {
			D(Qm, e), D($m, e), D(eh, e);
		}
		function k() {
			return ge(Qm.current);
		}
		function ye(e) {
			var t = e.memoizedState;
			t !== null && ($6._currentValue = t.memoizedState, O(th, e, e)), t = ge(Qm.current);
			var n = e.type, r = Jd(t.context, n);
			n = Zt(t.ancestorInfo, n), r = {
				context: r,
				ancestorInfo: n
			}, t !== r && (O($m, e, e), O(Qm, r, e));
		}
		function be(e) {
			$m.current === e && (D(Qm, e), D($m, e)), th.current === e && (D(th, e), $6._currentValue = Q6);
		}
		function xe() {}
		function Se() {
			if (nh === 0) {
				rh = console.log, ih = console.info, ah = console.warn, oh = console.error, sh = console.group, ch = console.groupCollapsed, lh = console.groupEnd;
				var e = {
					configurable: !0,
					enumerable: !0,
					value: xe,
					writable: !0
				};
				Object.defineProperties(console, {
					info: e,
					log: e,
					warn: e,
					error: e,
					group: e,
					groupCollapsed: e,
					groupEnd: e
				});
			}
			nh++;
		}
		function Ce() {
			if (nh--, nh === 0) {
				var e = {
					configurable: !0,
					enumerable: !0,
					writable: !0
				};
				Object.defineProperties(console, {
					log: z({}, e, { value: rh }),
					info: z({}, e, { value: ih }),
					warn: z({}, e, { value: ah }),
					error: z({}, e, { value: oh }),
					group: z({}, e, { value: sh }),
					groupCollapsed: z({}, e, { value: ch }),
					groupEnd: z({}, e, { value: lh })
				});
			}
			0 > nh && console.error("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
		}
		function we(e) {
			var t = Error.prepareStackTrace;
			if (Error.prepareStackTrace = void 0, e = e.stack, Error.prepareStackTrace = t, e.startsWith("Error: react-stack-top-frame\n") && (e = e.slice(29)), t = e.indexOf("\n"), t !== -1 && (e = e.slice(t + 1)), t = e.indexOf("react_stack_bottom_frame"), t !== -1 && (t = e.lastIndexOf("\n", t)), t !== -1) e = e.slice(0, t);
			else return "";
			return e;
		}
		function A(e) {
			if (uh === void 0) try {
				throw Error();
			} catch (e) {
				var t = e.stack.trim().match(/\n( *(at )?)/);
				uh = t && t[1] || "", dh = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
			}
			return "\n" + uh + e + dh;
		}
		function Te(e, t) {
			if (!e || fh) return "";
			var n = ph.get(e);
			if (n !== void 0) return n;
			fh = !0, n = Error.prepareStackTrace, Error.prepareStackTrace = void 0;
			var r = null;
			r = B.H, B.H = null, Se();
			try {
				var i = { DetermineComponentFrameRoot: function() {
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
				i.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
				var a = Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot, "name");
				a && a.configurable && Object.defineProperty(i.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
				var o = i.DetermineComponentFrameRoot(), s = o[0], c = o[1];
				if (s && c) {
					var l = s.split("\n"), u = c.split("\n");
					for (o = a = 0; a < l.length && !l[a].includes("DetermineComponentFrameRoot");) a++;
					for (; o < u.length && !u[o].includes("DetermineComponentFrameRoot");) o++;
					if (a === l.length || o === u.length) for (a = l.length - 1, o = u.length - 1; 1 <= a && 0 <= o && l[a] !== u[o];) o--;
					for (; 1 <= a && 0 <= o; a--, o--) if (l[a] !== u[o]) {
						if (a !== 1 || o !== 1) do
							if (a--, o--, 0 > o || l[a] !== u[o]) {
								var d = "\n" + l[a].replace(" at new ", " at ");
								return e.displayName && d.includes("<anonymous>") && (d = d.replace("<anonymous>", e.displayName)), typeof e == "function" && ph.set(e, d), d;
							}
						while (1 <= a && 0 <= o);
						break;
					}
				}
			} finally {
				fh = !1, B.H = r, Ce(), Error.prepareStackTrace = n;
			}
			return l = (l = e ? e.displayName || e.name : "") ? A(l) : "", typeof e == "function" && ph.set(e, l), l;
		}
		function Ee(e, t) {
			switch (e.tag) {
				case 26:
				case 27:
				case 5: return A(e.type);
				case 16: return A("Lazy");
				case 13: return e.child !== t && t !== null ? A("Suspense Fallback") : A("Suspense");
				case 19: return A("SuspenseList");
				case 0:
				case 15: return Te(e.type, !1);
				case 11: return Te(e.type.render, !1);
				case 1: return Te(e.type, !0);
				case 31: return A("Activity");
				case 30: return A("ViewTransition");
				default: return "";
			}
		}
		function De(e) {
			try {
				var t = "", n = null;
				do {
					t += Ee(e, n);
					var r = e._debugInfo;
					if (r) for (var i = r.length - 1; 0 <= i; i--) {
						var a = r[i];
						if (typeof a.name == "string") {
							var o = t;
							e: {
								var s = a.name, c = a.env, l = a.debugLocation;
								if (l != null) {
									var u = we(l), d = u.lastIndexOf("\n"), f = d === -1 ? u : u.slice(d + 1);
									if (f.indexOf(s) !== -1) {
										var p = "\n" + f;
										break e;
									}
								}
								p = A(s + (c ? " [" + c + "]" : ""));
							}
							t = o + p;
						}
					}
					n = e, e = e.return;
				} while (e);
				return t;
			} catch (e) {
				return "\nError generating stack: " + e.message + "\n" + e.stack;
			}
		}
		function j(e) {
			return (e = e ? e.displayName || e.name : "") ? A(e) : "";
		}
		function Oe() {
			if (mh === null) return null;
			var e = mh._debugOwner;
			return e == null ? null : T(e);
		}
		function ke() {
			if (mh === null) return "";
			var e = mh;
			try {
				var t = "";
				switch (e.tag === 6 && (e = e.return), e.tag) {
					case 26:
					case 27:
					case 5:
						t += A(e.type);
						break;
					case 13:
						t += A("Suspense");
						break;
					case 19:
						t += A("SuspenseList");
						break;
					case 31:
						t += A("Activity");
						break;
					case 30:
						t += A("ViewTransition");
						break;
					case 0:
					case 15:
					case 1:
						e._debugOwner || t !== "" || (t += j(e.type));
						break;
					case 11: e._debugOwner || t !== "" || (t += j(e.type.render));
				}
				for (; e;) if (typeof e.tag == "number") {
					var n = e;
					e = n._debugOwner;
					var r = n._debugStack;
					if (e && r) {
						var i = we(r);
						i !== "" && (t += "\n" + i);
					}
				} else if (e.debugStack != null) {
					var a = e.debugStack;
					(e = e.owner) && a && (t += "\n" + we(a));
				} else break;
				var o = t;
			} catch (e) {
				o = "\nError generating stack: " + e.message + "\n" + e.stack;
			}
			return o;
		}
		function M(e, t, n, r, i, a, o) {
			var s = mh;
			Ae(e);
			try {
				return e !== null && e._debugTask ? e._debugTask.run(t.bind(null, n, r, i, a, o)) : t(n, r, i, a, o);
			} finally {
				Ae(s);
			}
			throw Error("runWithFiberInDEV should never be called in production. This is a bug in React.");
		}
		function Ae(e) {
			B.getCurrentStack = e === null ? null : ke, hh = !1, mh = e;
		}
		function je(e) {
			return typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
		}
		function Me(e) {
			try {
				return Ne(e), !1;
			} catch {
				return !0;
			}
		}
		function Ne(e) {
			return "" + e;
		}
		function N(e, t) {
			if (Me(e)) return console.error("The provided `%s` attribute is an unsupported type %s. This value must be coerced to a string before using it here.", t, je(e)), Ne(e);
		}
		function Pe(e, t) {
			if (Me(e)) return console.error("The provided `%s` CSS property is an unsupported type %s. This value must be coerced to a string before using it here.", t, je(e)), Ne(e);
		}
		function P(e) {
			if (Me(e)) return console.error("Form field values (value, checked, defaultValue, or defaultChecked props) must be strings, not %s. This value must be coerced to a string before using it here.", je(e)), Ne(e);
		}
		function F(e) {
			if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u") return !1;
			var t = __REACT_DEVTOOLS_GLOBAL_HOOK__;
			if (t.isDisabled) return !0;
			if (!t.supportsFiber) return console.error("The installed version of React DevTools is too old and will not work with the current version of React. Please update React DevTools. https://react.dev/link/react-devtools"), !0;
			try {
				Ah = t.inject(e), jh = t;
			} catch (e) {
				console.error("React instrumentation encountered an error: %o.", e);
			}
			return !!t.checkDCE;
		}
		function Fe(e) {
			if (typeof Oh == "function" && kh(e), jh && typeof jh.setStrictMode == "function") try {
				jh.setStrictMode(Ah, e);
			} catch (e) {
				Mh || (Mh = !0, console.error("React instrumentation encountered an error: %o", e));
			}
		}
		function Ie(e) {
			return e >>>= 0, e === 0 ? 32 : 31 - (Fh(e) / Ih | 0) | 0;
		}
		function Le(e) {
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
				default: return console.error("Should have found matching lanes. This is a bug in React."), e;
			}
		}
		function Re(e, t, n) {
			var r = e.pendingLanes;
			if (r === 0) return 0;
			var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
			e = e.warmLanes;
			var s = r & 0x7ffffff;
			return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = Le(n))) : i = Le(o) : i = Le(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = Le(n))) : i = Le(o)) : i = Le(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
		}
		function ze(e, t) {
			return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
		}
		function Be(e, t) {
			t & 8 && (t |= t & 32);
			var n = e.entangledLanes;
			if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
				var r = 31 - Ph(n), i = 1 << r;
				t |= e[r], n &= ~i;
			}
			return t;
		}
		function Ve(e, t) {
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
				case 4194304:
				case 8388608:
				case 16777216:
				case 33554432:
				case 67108864:
				case 0x8000000:
				case 268435456:
				case 536870912:
				case 0x40000000: return -1;
				default: return console.error("Should have found matching lanes. This is a bug in React."), -1;
			}
		}
		function He() {
			var e = zh;
			return zh <<= 1, !(zh & 62914560) && (zh = 4194304), e;
		}
		function Ue(e) {
			for (var t = [], n = 0; 31 > n; n++) t.push(e);
			return t;
		}
		function We(e, t) {
			e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
		}
		function Ge(e, t, n, r, i, a) {
			var o = e.pendingLanes;
			e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
			var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
			for (n = o & ~n; 0 < n;) {
				var u = 31 - Ph(n), d = 1 << u;
				s[u] = 0, c[u] = -1;
				var f = l[u];
				if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
					var p = f[u];
					p !== null && (p.lane &= -536870913);
				}
				n &= ~d;
			}
			r !== 0 && Ke(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
		}
		function Ke(e, t, n) {
			e.pendingLanes |= t, e.suspendedLanes &= ~t;
			var r = 31 - Ph(t);
			e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
		}
		function qe(e, t) {
			var n = e.entangledLanes |= t;
			for (e = e.entanglements; n;) {
				var r = 31 - Ph(n), i = 1 << r;
				i & t | e[r] & t && (e[r] |= t), n &= ~i;
			}
		}
		function Je(e, t) {
			var n = t & -t;
			return n = n & 42 ? 1 : Ye(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
		}
		function Ye(e) {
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
		function Xe(e, t, n) {
			if (Nh) for (e = e.pendingUpdatersLaneMap; 0 < n;) {
				var r = 31 - Ph(n), i = 1 << r;
				e[r].add(t), n &= ~i;
			}
		}
		function Ze(e, t) {
			if (Nh) for (var n = e.pendingUpdatersLaneMap, r = e.memoizedUpdaters; 0 < t;) {
				var i = 31 - Ph(t);
				e = 1 << i, i = n[i], 0 < i.size && (i.forEach(function(e) {
					var t = e.alternate;
					t !== null && r.has(t) || r.add(e);
				}), i.clear()), t &= ~e;
			}
		}
		function Qe(e) {
			return e &= -e, Bh !== 0 && Bh < e ? Vh !== 0 && Vh < e ? e & 0x7ffffff ? Hh : Uh : Vh : Bh;
		}
		function $e() {
			var e = qm.p;
			return e === 0 ? (e = window.event, e === void 0 ? Hh : om(e.type)) : e;
		}
		function et(e, t) {
			var n = qm.p;
			try {
				return qm.p = e, t();
			} finally {
				qm.p = n;
			}
		}
		function tt(e) {
			delete e[Gh], delete e[Kh], delete e[Yh], delete e[Xh];
		}
		function nt(e) {
			var t;
			if (t = e[Gh]) return t;
			for (var n = e.parentNode; n;) {
				if (t = n[qh] || n[Gh]) {
					if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = cp(e); e !== null;) {
						if (n = e[Gh]) return n;
						e = cp(e);
					}
					return t;
				}
				e = n, n = e.parentNode;
			}
			return null;
		}
		function rt(e) {
			if (e = e[Gh] || e[qh]) {
				var t = e.tag;
				if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
			}
			return null;
		}
		function it(e) {
			var t = e.tag;
			if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
			throw Error("getNodeFromInstance: Invalid argument.");
		}
		function at(e) {
			var t = e[Zh];
			return t ||= e[Zh] = {
				hoistableStyles: /* @__PURE__ */ new Map(),
				hoistableScripts: /* @__PURE__ */ new Map()
			}, t;
		}
		function ot(e) {
			e[Qh] = !0;
		}
		function st(e) {
			e[$h] = void 0;
		}
		function ct(e, t) {
			lt(e, t), lt(e + "Capture", t);
		}
		function lt(e, t) {
			tg[e] && console.error("EventRegistry: More than one plugin attempted to publish the same registration name, `%s`.", e), tg[e] = t;
			var n = e.toLowerCase();
			for (ng[n] = e, e === "onDoubleClick" && (ng.ondblclick = e), e = 0; e < t.length; e++) eg.add(t[e]);
		}
		function ut(e, t) {
			rg[t.type] || t.onChange || t.onInput || t.readOnly || t.disabled || t.value == null || console.error(e === "select" ? "You provided a `value` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultValue`. Otherwise, set `onChange`." : "You provided a `value` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultValue`. Otherwise, set either `onChange` or `readOnly`."), t.onChange || t.readOnly || t.disabled || t.checked == null || console.error("You provided a `checked` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultChecked`. Otherwise, set either `onChange` or `readOnly`.");
		}
		function dt(e) {
			return gh.call(og, e) ? !0 : gh.call(ag, e) ? !1 : ig.test(e) ? og[e] = !0 : (ag[e] = !0, console.error("Invalid attribute name: `%s`", e), !1);
		}
		function ft() {
			var e = sg;
			return sg = !1, e;
		}
		function pt(e, t, n) {
			if (dt(t)) {
				if (!e.hasAttribute(t)) {
					switch (typeof n) {
						case "symbol":
						case "object":
						case "function": return n;
						case "boolean": if (!1 === n) return n;
					}
					return n === void 0 ? void 0 : null;
				}
				return e = t.toLowerCase() === "nonce" ? e.nonce : e.getAttribute(t), e === "" && !0 === n || (N(n, t), e === "" + n ? n : e);
			}
		}
		function mt(e, t, n) {
			if (dt(t)) {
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
					N(n, t), e.setAttribute(t, n);
				}
			}
		}
		function ht(e, t, n) {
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
				N(n, t), e.setAttribute(t, n);
			}
		}
		function gt(e, t, n, r) {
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
				N(r, n), e.setAttributeNS(t, n, r);
			}
		}
		function _t(e) {
			switch (typeof e) {
				case "bigint":
				case "boolean":
				case "number":
				case "string":
				case "undefined": return e;
				case "object": return P(e), e;
				default: return "";
			}
		}
		function vt(e) {
			var t = e.type;
			return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
		}
		function yt(e, t, n) {
			var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
			if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
				var i = r.get, a = r.set;
				return Object.defineProperty(e, t, {
					configurable: !0,
					get: function() {
						return i.call(this);
					},
					set: function(e) {
						P(e), n = "" + e, a.call(this, e);
					}
				}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
					getValue: function() {
						return n;
					},
					setValue: function(e) {
						P(e), n = "" + e;
					},
					stopTracking: function() {
						e._valueTracker = null, delete e[t];
					}
				};
			}
		}
		function bt(e) {
			if (!e._valueTracker) {
				var t = vt(e) ? "checked" : "value";
				e._valueTracker = yt(e, t, "" + e[t]);
			}
		}
		function xt(e) {
			if (!e) return !1;
			var t = e._valueTracker;
			if (!t) return !0;
			var n = t.getValue(), r = "";
			return e && (r = vt(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n && (t.setValue(e), !0);
		}
		function St(e) {
			return e.replace(cg, function(e) {
				return "\\" + e.charCodeAt(0).toString(16) + " ";
			});
		}
		function Ct(e, t) {
			t.checked === void 0 || t.defaultChecked === void 0 || ug || (console.error("%s contains an input of type %s with both checked and defaultChecked props. Input elements must be either controlled or uncontrolled (specify either the checked prop, or the defaultChecked prop, but not both). Decide between using a controlled or uncontrolled input element and remove one of these props. More info: https://react.dev/link/controlled-components", Oe() || "A component", t.type), ug = !0), t.value === void 0 || t.defaultValue === void 0 || lg || (console.error("%s contains an input of type %s with both value and defaultValue props. Input elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled input element and remove one of these props. More info: https://react.dev/link/controlled-components", Oe() || "A component", t.type), lg = !0);
		}
		function wt(e, t, n, r, i, a, o, s) {
			e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? (N(o, "type"), e.type = o) : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + _t(t)) : e.value !== "" + _t(t) && (e.value = "" + _t(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : Et(e, _t(n)) : o === "number" && e.value == t ? Et(e, _t(e.value)) : Et(e, _t(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? (N(s, "name"), e.name = "" + _t(s)) : e.removeAttribute("name");
		}
		function Tt(e, t, n, r, i, a, o, s) {
			if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (N(a, "type"), e.type = a), t != null || n != null) {
				if (!(a !== "submit" && a !== "reset" || t != null)) {
					bt(e);
					return;
				}
				n = n == null ? "" : "" + _t(n), t = t == null ? n : "" + _t(t), s || t === e.value || (e.value = t), e.defaultValue = t;
			}
			r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (N(o, "name"), e.name = o), bt(e);
		}
		function Et(e, t) {
			e.defaultValue !== "" + t && (e.defaultValue = "" + t);
		}
		function Dt(e, t) {
			t.value ?? (typeof t.children == "object" && t.children !== null ? Sm.Children.forEach(t.children, function(e) {
				e == null || typeof e == "string" || typeof e == "number" || typeof e == "bigint" || fg || (fg = !0, console.error("Cannot infer the option value of complex children. Pass a `value` prop or use a plain string as children to <option>."));
			}) : t.dangerouslySetInnerHTML == null || pg || (pg = !0, console.error("Pass a `value` prop if you set dangerouslyInnerHTML so React knows which value should be selected."))), t.selected == null || dg || (console.error("Use the `defaultValue` or `value` props on <select> instead of setting `selected` on <option>."), dg = !0);
		}
		function Ot() {
			var e = Oe();
			return e ? "\n\nCheck the render method of `" + e + "`." : "";
		}
		function kt(e, t, n, r) {
			if (e = e.options, t) {
				t = {};
				for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
				for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
			} else {
				for (n = "" + _t(n), t = null, i = 0; i < e.length; i++) {
					if (e[i].value === n) {
						e[i].selected = !0, r && (e[i].defaultSelected = !0);
						return;
					}
					t !== null || e[i].disabled || (t = e[i]);
				}
				t !== null && (t.selected = !0);
			}
		}
		function At(e, t) {
			for (e = 0; e < hg.length; e++) {
				var n = hg[e];
				if (t[n] != null) {
					var r = Km(t[n]);
					t.multiple && !r ? console.error("The `%s` prop supplied to <select> must be an array if `multiple` is true.%s", n, Ot()) : !t.multiple && r && console.error("The `%s` prop supplied to <select> must be a scalar value if `multiple` is false.%s", n, Ot());
				}
			}
			t.value === void 0 || t.defaultValue === void 0 || mg || (console.error("Select elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled select element and remove one of these props. More info: https://react.dev/link/controlled-components"), mg = !0);
		}
		function jt(e, t) {
			t.value === void 0 || t.defaultValue === void 0 || gg || (console.error("%s contains a textarea with both value and defaultValue props. Textarea elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled textarea and remove one of these props. More info: https://react.dev/link/controlled-components", Oe() || "A component"), gg = !0), t.children != null && t.value == null && console.error("Use the `defaultValue` or `value` props instead of setting children on <textarea>.");
		}
		function Mt(e, t, n) {
			t != null && (t = "" + _t(t), t !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + _t(n);
		}
		function Nt(e, t, n, r) {
			if (t == null) {
				if (r != null) {
					if (n != null) throw Error("If you supply `defaultValue` on a <textarea>, do not pass children.");
					if (Km(r)) {
						if (1 < r.length) throw Error("<textarea> can only have at most one child.");
						r = r[0];
					}
					n = r;
				}
				n ??= "", t = n;
			}
			n = _t(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), bt(e);
		}
		function Pt(e, t) {
			return e.serverProps === void 0 && e.serverTail.length === 0 && e.children.length === 1 && 3 < e.distanceFromLeaf && e.distanceFromLeaf > 15 - t ? Pt(e.children[0], t) : e;
		}
		function Ft(e) {
			return "  " + "  ".repeat(e);
		}
		function It(e) {
			return "+ " + "  ".repeat(e);
		}
		function Lt(e) {
			return "- " + "  ".repeat(e);
		}
		function Rt(e) {
			switch (e.tag) {
				case 26:
				case 27:
				case 5: return e.type;
				case 16: return "Lazy";
				case 31: return "Activity";
				case 13: return "Suspense";
				case 19: return "SuspenseList";
				case 0:
				case 15: return e = e.type, e.displayName || e.name || null;
				case 11: return e = e.type.render, e.displayName || e.name || null;
				case 1: return e = e.type, e.displayName || e.name || null;
				default: return null;
			}
		}
		function zt(e, t) {
			return _g.test(e) ? (e = JSON.stringify(e), e.length > t - 2 ? 8 > t ? "{\"...\"}" : "{" + e.slice(0, t - 7) + "...\"}" : "{" + e + "}") : e.length > t ? 5 > t ? "{\"...\"}" : e.slice(0, t - 3) + "..." : e;
		}
		function Bt(e, t, n) {
			var r = 120 - 2 * n;
			if (t === null) return It(n) + zt(e, r) + "\n";
			if (typeof t == "string") {
				for (var i = 0; i < t.length && i < e.length && t.charCodeAt(i) === e.charCodeAt(i); i++);
				return i > r - 8 && 10 < i && (e = "..." + e.slice(i - 8), t = "..." + t.slice(i - 8)), It(n) + zt(e, r) + "\n" + Lt(n) + zt(t, r) + "\n";
			}
			return Ft(n) + zt(e, r) + "\n";
		}
		function Vt(e) {
			return Object.prototype.toString.call(e).replace(/^\[object (.*)\]$/, function(e, t) {
				return t;
			});
		}
		function Ht(e, t) {
			switch (typeof e) {
				case "string": return e = JSON.stringify(e), e.length > t ? 5 > t ? "\"...\"" : e.slice(0, t - 4) + "...\"" : e;
				case "object":
					if (e === null) return "null";
					if (Km(e)) return "[...]";
					if (e.$$typeof === Dm) return (t = me(e.type)) ? "<" + t + ">" : "<...>";
					var n = Vt(e);
					if (n === "Object") {
						for (var r in n = "", t -= 2, e) if (e.hasOwnProperty(r)) {
							var i = JSON.stringify(r);
							if (i !== "\"" + r + "\"" && (r = i), t -= r.length - 2, i = Ht(e[r], 15 > t ? t : 15), t -= i.length, 0 > t) {
								n += n === "" ? "..." : ", ...";
								break;
							}
							n += (n === "" ? "" : ",") + r + ":" + i;
						}
						return "{" + n + "}";
					}
					return n;
				case "function": return (t = e.displayName || e.name) ? "function " + t : "function";
				default: return String(e);
			}
		}
		function Ut(e, t) {
			return typeof e != "string" || _g.test(e) ? "{" + Ht(e, t - 2) + "}" : e.length > t - 2 ? 5 > t ? "\"...\"" : "\"" + e.slice(0, t - 5) + "...\"" : "\"" + e + "\"";
		}
		function Wt(e, t, n) {
			var r = 120 - n.length - e.length, i = [], a;
			for (a in t) if (t.hasOwnProperty(a) && a !== "children") {
				var o = Ut(t[a], 120 - n.length - a.length - 1);
				r -= a.length + o.length + 2, i.push(a + "=" + o);
			}
			return i.length === 0 ? n + "<" + e + ">\n" : 0 < r ? n + "<" + e + " " + i.join(" ") + ">\n" : n + "<" + e + "\n" + n + "  " + i.join("\n" + n + "  ") + "\n" + n + ">\n";
		}
		function Gt(e, t, n) {
			var r = "", i = z({}, t), a;
			for (a in e) if (e.hasOwnProperty(a)) {
				delete i[a];
				var o = 120 - 2 * n - a.length - 2, s = Ht(e[a], o);
				t.hasOwnProperty(a) ? (o = Ht(t[a], o), r += It(n) + a + ": " + s + "\n", r += Lt(n) + a + ": " + o + "\n") : r += It(n) + a + ": " + s + "\n";
			}
			for (var c in i) i.hasOwnProperty(c) && (e = Ht(i[c], 120 - 2 * n - c.length - 2), r += Lt(n) + c + ": " + e + "\n");
			return r;
		}
		function Kt(e, t, n, r) {
			var i = "", a = /* @__PURE__ */ new Map();
			for (l in n) n.hasOwnProperty(l) && a.set(l.toLowerCase(), l);
			if (a.size === 1 && a.has("children")) i += Wt(e, t, Ft(r));
			else {
				for (var o in t) if (t.hasOwnProperty(o) && o !== "children") {
					var s = 120 - 2 * (r + 1) - o.length - 1, c = a.get(o.toLowerCase());
					if (c !== void 0) {
						a.delete(o.toLowerCase());
						var l = t[o];
						c = n[c];
						var u = Ut(l, s);
						s = Ut(c, s), typeof l == "object" && l && typeof c == "object" && c && Vt(l) === "Object" && Vt(c) === "Object" && (2 < Object.keys(l).length || 2 < Object.keys(c).length || -1 < u.indexOf("...") || -1 < s.indexOf("...")) ? i += Ft(r + 1) + o + "={{\n" + Gt(l, c, r + 2) + Ft(r + 1) + "}}\n" : (i += It(r + 1) + o + "=" + u + "\n", i += Lt(r + 1) + o + "=" + s + "\n");
					} else i += Ft(r + 1) + o + "=" + Ut(t[o], s) + "\n";
				}
				a.forEach(function(e) {
					if (e !== "children") {
						var t = 120 - 2 * (r + 1) - e.length - 1;
						i += Lt(r + 1) + e + "=" + Ut(n[e], t) + "\n";
					}
				}), i = i === "" ? Ft(r) + "<" + e + ">\n" : Ft(r) + "<" + e + "\n" + i + Ft(r) + ">\n";
			}
			return e = n.children, t = t.children, typeof e == "string" || typeof e == "number" || typeof e == "bigint" ? (a = "", (typeof t == "string" || typeof t == "number" || typeof t == "bigint") && (a = "" + t), i += Bt(a, "" + e, r + 1)) : (typeof t == "string" || typeof t == "number" || typeof t == "bigint") && (i = e == null ? i + Bt("" + t, null, r + 1) : i + Bt("" + t, void 0, r + 1)), i;
		}
		function qt(e, t) {
			var n = Rt(e);
			if (n === null) {
				for (n = "", e = e.child; e;) n += qt(e, t), e = e.sibling;
				return n;
			}
			return Ft(t) + "<" + n + ">\n";
		}
		function Jt(e, t) {
			var n = Pt(e, t);
			if (n !== e && (e.children.length !== 1 || e.children[0] !== n)) return Ft(t) + "...\n" + Jt(n, t + 1);
			n = "";
			var r = e.fiber._debugInfo;
			if (r) for (var i = 0; i < r.length; i++) {
				var a = r[i].name;
				typeof a == "string" && (n += Ft(t) + "<" + a + ">\n", t++);
			}
			if (r = "", i = e.fiber.pendingProps, e.fiber.tag === 6) r = Bt(i, e.serverProps, t), t++;
			else if (a = Rt(e.fiber), a !== null) {
				if (e.serverProps === void 0) {
					r = t;
					var o = 120 - 2 * r - a.length - 2, s = "";
					for (l in i) if (i.hasOwnProperty(l) && l !== "children") {
						var c = Ut(i[l], 15);
						if (o -= l.length + c.length + 2, 0 > o) {
							s += " ...";
							break;
						}
						s += " " + l + "=" + c;
					}
					r = Ft(r) + "<" + a + s + ">\n", t++;
				} else e.serverProps === null ? (r = Wt(a, i, It(t)), t++) : typeof e.serverProps == "string" ? console.error("Should not have matched a non HostText fiber to a Text node. This is a bug in React.") : (r = Kt(a, i, e.serverProps, t), t++);
			}
			var l = "";
			for (i = e.fiber.child, a = 0; i && a < e.children.length;) o = e.children[a], o.fiber === i ? (l += Jt(o, t), a++) : l += qt(i, t), i = i.sibling;
			for (i && 0 < e.children.length && (l += Ft(t) + "...\n"), i = e.serverTail, e.serverProps === null && t--, e = 0; e < i.length; e++) a = i[e], l = typeof a == "string" ? l + (Lt(t) + zt(a, 120 - 2 * t) + "\n") : l + Wt(a.type, a.props, Lt(t));
			return n + r + l;
		}
		function Yt(e) {
			try {
				return "\n\n" + Jt(e, 0);
			} catch {
				return "";
			}
		}
		function Xt(e, t, n) {
			for (var r = t, i = null, a = 0; r;) r === e && (a = 0), i = {
				fiber: r,
				children: i === null ? [] : [i],
				serverProps: r === t ? n : r === e ? null : void 0,
				serverTail: [],
				distanceFromLeaf: a
			}, a++, r = r.return;
			return i === null ? "" : Yt(i).replaceAll(/^[+-]/gm, ">");
		}
		function Zt(e, t) {
			var n = z({}, e || Sg), r = { tag: t };
			return yg.indexOf(t) !== -1 && (n.aTagInScope = null, n.buttonTagInScope = null, n.nobrTagInScope = null), bg.indexOf(t) !== -1 && (n.pTagInButtonScope = null), vg.indexOf(t) !== -1 && t !== "address" && t !== "div" && t !== "p" && (n.listItemTagAutoclosing = null, n.dlItemTagAutoclosing = null), n.current = r, t === "form" && (n.formTag = r), t === "a" && (n.aTagInScope = r), t === "button" && (n.buttonTagInScope = r), t === "nobr" && (n.nobrTagInScope = r), t === "p" && (n.pTagInButtonScope = r), t === "li" && (n.listItemTagAutoclosing = r), (t === "dd" || t === "dt") && (n.dlItemTagAutoclosing = r), t === "#document" || t === "html" ? n.containerTagInScope = null : n.containerTagInScope ||= r, e !== null || t !== "#document" && t !== "html" && t !== "body" ? !0 === n.implicitRootScope && (n.implicitRootScope = !1) : n.implicitRootScope = !0, n;
		}
		function Qt(e, t, n) {
			switch (t) {
				case "tr": return e === "th" || e === "td" || e === "style" || e === "script" || e === "template";
				case "tbody":
				case "thead":
				case "tfoot": return e === "tr" || e === "style" || e === "script" || e === "template";
				case "colgroup": return e === "col" || e === "template";
				case "table": return e === "caption" || e === "colgroup" || e === "tbody" || e === "tfoot" || e === "thead" || e === "style" || e === "script" || e === "template";
				case "head": return e === "base" || e === "basefont" || e === "bgsound" || e === "link" || e === "meta" || e === "title" || e === "noscript" || e === "noframes" || e === "style" || e === "script" || e === "template";
				case "html":
					if (n) break;
					return e === "head" || e === "body" || e === "frameset";
				case "frameset": return e === "frame";
				case "#document": if (!n) return e === "html";
			}
			switch (e) {
				case "h1":
				case "h2":
				case "h3":
				case "h4":
				case "h5":
				case "h6": return t !== "h1" && t !== "h2" && t !== "h3" && t !== "h4" && t !== "h5" && t !== "h6";
				case "rp":
				case "rt": return xg.indexOf(t) === -1;
				case "caption":
				case "col":
				case "colgroup":
				case "input": return t !== "select";
				case "frameset":
				case "frame":
				case "tbody":
				case "td":
				case "tfoot":
				case "th":
				case "thead":
				case "tr": return t == null;
				case "head": return n || t === null;
				case "html": return n && t === "#document" || t === null;
				case "body": return n && (t === "#document" || t === "html") || t === null;
			}
			return !0;
		}
		function $t(e, t) {
			switch (e) {
				case "address":
				case "article":
				case "aside":
				case "blockquote":
				case "center":
				case "details":
				case "dialog":
				case "dir":
				case "div":
				case "dl":
				case "fieldset":
				case "figcaption":
				case "figure":
				case "footer":
				case "header":
				case "hgroup":
				case "main":
				case "menu":
				case "nav":
				case "ol":
				case "p":
				case "section":
				case "summary":
				case "ul":
				case "pre":
				case "listing":
				case "table":
				case "hr":
				case "xmp":
				case "h1":
				case "h2":
				case "h3":
				case "h4":
				case "h5":
				case "h6": return t.pTagInButtonScope;
				case "form": return t.formTag || t.pTagInButtonScope;
				case "li": return t.listItemTagAutoclosing;
				case "dd":
				case "dt": return t.dlItemTagAutoclosing;
				case "button": return t.buttonTagInScope;
				case "a": return t.aTagInScope;
				case "nobr": return t.nobrTagInScope;
			}
			return null;
		}
		function en(e, t) {
			for (; e;) {
				switch (e.tag) {
					case 5:
					case 26:
					case 27: if (e.type === t) return e;
				}
				e = e.return;
			}
			return null;
		}
		function tn(e, t) {
			t ||= Sg;
			var n = t.current;
			if (t = (n = Qt(e, n && n.tag, t.implicitRootScope) ? null : n) ? null : $t(e, t), t = n || t, !t) return !0;
			var r = t.tag;
			if (t = String(!!n) + "|" + e + "|" + r, Cg[t]) return !1;
			Cg[t] = !0;
			var i = (t = mh) ? en(t.return, r) : null, a = t !== null && i !== null ? Xt(i, t, null) : "", o = "<" + e + ">";
			return n ? (n = "", r === "table" && e === "tr" && (n += " Add a <tbody>, <thead> or <tfoot> to your code to match the DOM tree generated by the browser."), console.error("In HTML, %s cannot be a child of <%s>.%s\nThis will cause a hydration error.%s", o, r, n, a)) : console.error("In HTML, %s cannot be a descendant of <%s>.\nThis will cause a hydration error.%s", o, r, a), t && (e = t.return, i === null || e === null || i === e && e._debugOwner === t._debugOwner || M(i, function() {
				console.error("<%s> cannot contain a nested %s.\nSee this log for the ancestor stack trace.", r, o);
			})), !1;
		}
		function nn(e, t, n) {
			if (n || Qt("#text", t, !1)) return !0;
			if (n = "#text|" + t, Cg[n]) return !1;
			Cg[n] = !0;
			var r = (n = mh) ? en(n, t) : null;
			return n = n !== null && r !== null ? Xt(r, n, n.tag === 6 ? null : { children: null }) : "", /\S/.test(e) ? console.error("In HTML, text nodes cannot be a child of <%s>.\nThis will cause a hydration error.%s", t, n) : console.error("In HTML, whitespace text nodes cannot be a child of <%s>. Make sure you don't have any extra whitespace between tags on each line of your source code.\nThis will cause a hydration error.%s", t, n), !1;
		}
		function rn(e, t) {
			if (t) {
				var n = e.firstChild;
				if (n && n === e.lastChild && n.nodeType === 3) {
					n.nodeValue = t;
					return;
				}
			}
			e.textContent = t;
		}
		function an(e) {
			return e.replace(kg, function(e, t) {
				return t.toUpperCase();
			});
		}
		function on(e, t, n) {
			var r = t.indexOf("--") === 0;
			r || (-1 < t.indexOf("-") ? jg.hasOwnProperty(t) && jg[t] || (jg[t] = !0, console.error("Unsupported style property %s. Did you mean %s?", t, an(t.replace(Og, "ms-")))) : Dg.test(t) ? jg.hasOwnProperty(t) && jg[t] || (jg[t] = !0, console.error("Unsupported vendor-prefixed style property %s. Did you mean %s?", t, t.charAt(0).toUpperCase() + t.slice(1))) : !Ag.test(n) || Mg.hasOwnProperty(n) && Mg[n] || (Mg[n] = !0, console.error("Style property values shouldn't contain a semicolon. Try \"%s: %s\" instead.", t, n.replace(Ag, ""))), typeof n == "number" && (isNaN(n) ? Ng || (Ng = !0, console.error("`NaN` is an invalid value for the `%s` css style property.", t)) : isFinite(n) || Pg || (Pg = !0, console.error("`Infinity` is an invalid value for the `%s` css style property.", t)))), n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Fg.has(t) ? t === "float" ? e.cssFloat = n : (Pe(n, t), e[t] = ("" + n).trim()) : e[t] = n + "px";
		}
		function sn(e, t, n) {
			if (t != null && typeof t != "object") throw Error("The `style` prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX.");
			if (t && Object.freeze(t), e = e.style, n != null) {
				if (t) {
					var r = {};
					if (n) {
						for (var i in n) if (n.hasOwnProperty(i) && !t.hasOwnProperty(i)) for (var a = wg[i] || [i], o = 0; o < a.length; o++) r[a[o]] = i;
					}
					for (var s in t) if (t.hasOwnProperty(s) && (!n || n[s] !== t[s])) for (i = wg[s] || [s], a = 0; a < i.length; a++) r[i[a]] = s;
					for (var c in s = {}, t) for (i = wg[c] || [c], a = 0; a < i.length; a++) s[i[a]] = c;
					for (var l in c = {}, r) if (i = r[l], (a = s[l]) && i !== a && (o = i + "," + a, !c[o])) {
						c[o] = !0, o = console;
						var u = t[i];
						o.error.call(o, "%s a style property during rerender (%s) when a conflicting property is set (%s) can lead to styling bugs. To avoid this, don't mix shorthand and non-shorthand properties for the same value; instead, replace the shorthand with separate values.", u == null || typeof u == "boolean" || u === "" ? "Removing" : "Updating", i, a);
					}
				}
				for (var d in n) !n.hasOwnProperty(d) || t != null && t.hasOwnProperty(d) || (d.indexOf("--") === 0 ? e.setProperty(d, "") : d === "float" ? e.cssFloat = "" : e[d] = "", sg = !0);
				for (var f in t) l = t[f], t.hasOwnProperty(f) && n[f] !== l && (on(e, f, l), sg = !0);
			} else for (r in t) t.hasOwnProperty(r) && on(e, r, t[r]);
		}
		function cn(e) {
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
		function ln(e) {
			return Rg.get(e) || e;
		}
		function un(e, t) {
			if (gh.call(Vg, t) && Vg[t]) return !0;
			if (Ug.test(t)) {
				if (e = "aria-" + t.slice(4).toLowerCase(), e = Bg.hasOwnProperty(e) ? e : null, e == null) return console.error("Invalid ARIA attribute `%s`. ARIA attributes follow the pattern aria-* and must be lowercase.", t), Vg[t] = !0;
				if (t !== e) return console.error("Invalid ARIA attribute `%s`. Did you mean `%s`?", t, e), Vg[t] = !0;
			}
			if (Hg.test(t)) {
				if (e = t.toLowerCase(), e = Bg.hasOwnProperty(e) ? e : null, e == null) return Vg[t] = !0, !1;
				t !== e && (console.error("Unknown ARIA attribute `%s`. Did you mean `%s`?", t, e), Vg[t] = !0);
			}
			return !0;
		}
		function dn(e, t) {
			var n = [], r;
			for (r in t) un(e, r) || n.push(r);
			t = n.map(function(e) {
				return "`" + e + "`";
			}).join(", "), n.length === 1 ? console.error("Invalid aria prop %s on <%s> tag. For details, see https://react.dev/link/invalid-aria-props", t, e) : 1 < n.length && console.error("Invalid aria props %s on <%s> tag. For details, see https://react.dev/link/invalid-aria-props", t, e);
		}
		function fn(e, t, n, r) {
			if (gh.call(Gg, t) && Gg[t]) return !0;
			var i = t.toLowerCase();
			if (i === "onfocusin" || i === "onfocusout") return console.error("React uses onFocus and onBlur instead of onFocusIn and onFocusOut. All React events are normalized to bubble, so onFocusIn and onFocusOut are not needed/supported by React."), Gg[t] = !0;
			if (typeof n == "function" && (e === "form" && t === "action" || e === "input" && t === "formAction" || e === "button" && t === "formAction")) return !0;
			if (r != null) {
				if (e = r.possibleRegistrationNames, r.registrationNameDependencies.hasOwnProperty(t)) return !0;
				if (r = e.hasOwnProperty(i) ? e[i] : null, r != null) return console.error("Invalid event handler property `%s`. Did you mean `%s`?", t, r), Gg[t] = !0;
				if (Kg.test(t)) return console.error("Unknown event handler property `%s`. It will be ignored.", t), Gg[t] = !0;
			} else if (Kg.test(t)) return qg.test(t) && console.error("Invalid event handler property `%s`. React events use the camelCase naming convention, for example `onClick`.", t), Gg[t] = !0;
			if (Jg.test(t) || Yg.test(t)) return !0;
			if (i === "innerhtml") return console.error("Directly setting property `innerHTML` is not permitted. For more information, lookup documentation on `dangerouslySetInnerHTML`."), Gg[t] = !0;
			if (i === "aria") return console.error("The `aria` attribute is reserved for future use in React. Pass individual `aria-` attributes instead."), Gg[t] = !0;
			if (i === "is" && n != null && typeof n != "string") return console.error("Received a `%s` for a string attribute `is`. If this is expected, cast the value to a string.", typeof n), Gg[t] = !0;
			if (typeof n == "number" && isNaN(n)) return console.error("Received NaN for the `%s` attribute. If this is expected, cast the value to a string.", t), Gg[t] = !0;
			if (zg.hasOwnProperty(i)) {
				if (i = zg[i], i !== t) return console.error("Invalid DOM property `%s`. Did you mean `%s`?", t, i), Gg[t] = !0;
			} else if (t !== i) return console.error("React does not recognize the `%s` prop on a DOM element. If you intentionally want it to appear in the DOM as a custom attribute, spell it as lowercase `%s` instead. If you accidentally passed it from a parent component, remove it from the DOM element.", t, i), Gg[t] = !0;
			switch (t) {
				case "dangerouslySetInnerHTML":
				case "children":
				case "style":
				case "suppressContentEditableWarning":
				case "suppressHydrationWarning":
				case "defaultValue":
				case "defaultChecked":
				case "innerHTML":
				case "ref":
				case "innerText":
				case "textContent": return !0;
			}
			switch (typeof n) {
				case "boolean": switch (t) {
					case "autoFocus":
					case "checked":
					case "multiple":
					case "muted":
					case "selected":
					case "contentEditable":
					case "spellCheck":
					case "draggable":
					case "value":
					case "autoReverse":
					case "externalResourcesRequired":
					case "focusable":
					case "preserveAlpha":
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
					case "capture":
					case "download":
					case "inert": return !0;
					default: return i = t.toLowerCase().slice(0, 5), i === "data-" || i === "aria-" || (n ? console.error("Received `%s` for a non-boolean attribute `%s`.\n\nIf you want to write it to the DOM, pass a string instead: %s=\"%s\" or %s={value.toString()}.", n, t, t, n, t) : console.error("Received `%s` for a non-boolean attribute `%s`.\n\nIf you want to write it to the DOM, pass a string instead: %s=\"%s\" or %s={value.toString()}.\n\nIf you used to conditionally omit it with %s={condition && value}, pass %s={condition ? value : undefined} instead.", n, t, t, n, t, t, t), Gg[t] = !0);
				}
				case "function":
				case "symbol": return Gg[t] = !0, !1;
				case "string": if (n === "false" || n === "true") {
					switch (t) {
						case "checked":
						case "selected":
						case "multiple":
						case "muted":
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
						case "inert": break;
						default: return !0;
					}
					console.error("Received the string `%s` for the boolean attribute `%s`. %s Did you mean %s={%s}?", n, t, n === "false" ? "The browser will interpret it as a truthy value." : "Although this works, it will not work as expected if you pass the string \"false\".", t, n), Gg[t] = !0;
				}
			}
			return !0;
		}
		function pn(e, t, n) {
			var r = [], i;
			for (i in t) fn(e, i, t[i], n) || r.push(i);
			t = r.map(function(e) {
				return "`" + e + "`";
			}).join(", "), r.length === 1 ? console.error("Invalid value for prop %s on <%s> tag. Either remove it from the element, or pass a string or number value to keep it in the DOM. For details, see https://react.dev/link/attribute-behavior ", t, e) : 1 < r.length && console.error("Invalid values for props %s on <%s> tag. Either remove them from the element, or pass a string or number value to keep them in the DOM. For details, see https://react.dev/link/attribute-behavior ", t, e);
		}
		function mn(e) {
			return Xg.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
		}
		function hn() {}
		function gn(e) {
			return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
		}
		function _n(e) {
			var t = rt(e);
			if (t && (e = t.stateNode)) {
				var n = e[Kh] || null;
				switch (e = t.stateNode, t.type) {
					case "input":
						if (wt(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
							for (n = e; n.parentNode;) n = n.parentNode;
							for (N(t, "name"), n = n.querySelectorAll("input[name=\"" + St("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
								var r = n[t];
								if (r !== e && r.form === e.form) {
									var i = r[Kh] || null;
									if (!i) throw Error("ReactDOMInput: Mixing React and non-React radio inputs with the same `name` is not supported.");
									wt(r, i.value, i.defaultValue, i.defaultValue, i.checked, i.defaultChecked, i.type, i.name);
								}
							}
							for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && xt(r);
						}
						break;
					case "textarea":
						Mt(e, n.value, n.defaultValue);
						break;
					case "select": t = n.value, t != null && kt(e, !!n.multiple, t, !1);
				}
			}
		}
		function vn(e, t, n) {
			if (e_) return e(t, n);
			e_ = !0;
			try {
				return e(t);
			} finally {
				if (e_ = !1, (Qg !== null || $g !== null) && (ou(), Qg && (t = Qg, e = $g, $g = Qg = null, _n(t), e))) for (t = 0; t < e.length; t++) _n(e[t]);
			}
		}
		function yn(e, t) {
			var n = e.stateNode;
			if (n === null) return null;
			var r = n[Kh] || null;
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
			if (n && typeof n != "function") throw Error("Expected `" + t + "` listener to be a function, instead got a value of `" + typeof n + "` type.");
			return n;
		}
		function bn() {
			if (o_) return o_;
			var e, t = a_, n = t.length, r, i = "value" in i_ ? i_.value : i_.textContent, a = i.length;
			for (e = 0; e < n && t[e] === i[e]; e++);
			var o = n - e;
			for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
			return o_ = i.slice(e, 1 < r ? 1 - r : void 0);
		}
		function xn(e) {
			var t = e.keyCode;
			return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
		}
		function Sn() {
			return !0;
		}
		function Cn() {
			return !1;
		}
		function wn(e) {
			function t(t, n, r, i, a) {
				for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
				return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? Sn : Cn, this.isPropagationStopped = Cn, this;
			}
			return z(t.prototype, {
				preventDefault: function() {
					this.defaultPrevented = !0;
					var e = this.nativeEvent;
					e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = Sn);
				},
				stopPropagation: function() {
					var e = this.nativeEvent;
					e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = Sn);
				},
				persist: function() {},
				isPersistent: Sn
			}), t;
		}
		function Tn(e) {
			var t = this.nativeEvent;
			return t.getModifierState ? t.getModifierState(e) : (e = w_[e]) ? !!t[e] : !1;
		}
		function En() {
			return Tn;
		}
		function Dn(e, t) {
			switch (e) {
				case "keyup": return M_.indexOf(t.keyCode) !== -1;
				case "keydown": return t.keyCode !== N_;
				case "keypress":
				case "mousedown":
				case "focusout": return !0;
				default: return !1;
			}
		}
		function On(e) {
			return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
		}
		function kn(e, t) {
			switch (e) {
				case "compositionend": return On(t);
				case "keypress": return t.which === R_ ? (B_ = !0, z_) : null;
				case "textInput": return e = t.data, e === z_ && B_ ? null : e;
				default: return null;
			}
		}
		function An(e, t) {
			if (V_) return e === "compositionend" || !P_ && Dn(e, t) ? (e = bn(), o_ = a_ = i_ = null, V_ = !1, e) : null;
			switch (e) {
				case "paste": return null;
				case "keypress":
					if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
						if (t.char && 1 < t.char.length) return t.char;
						if (t.which) return String.fromCharCode(t.which);
					}
					return null;
				case "compositionend": return L_ && t.locale !== "ko" ? null : t.data;
				default: return null;
			}
		}
		function jn(e) {
			var t = e && e.nodeName && e.nodeName.toLowerCase();
			return t === "input" ? !!H_[e.type] : t === "textarea";
		}
		function Mn(e) {
			if (!t_) return !1;
			e = "on" + e;
			var t = e in document;
			return t ||= (t = document.createElement("div"), t.setAttribute(e, "return;"), typeof t[e] == "function"), t;
		}
		function Nn(e, t, n, r) {
			Qg ? $g ? $g.push(r) : $g = [r] : Qg = r, t = vd(t, "onChange"), 0 < t.length && (n = new c_("onChange", "change", null, n, r), e.push({
				event: n,
				listeners: t
			}));
		}
		function Pn(e) {
			fd(e, 0);
		}
		function Fn(e) {
			if (xt(it(e))) return e;
		}
		function In(e, t) {
			if (e === "change") return t;
		}
		function Ln() {
			U_ && (U_.detachEvent("onpropertychange", Rn), W_ = U_ = null);
		}
		function Rn(e) {
			if (e.propertyName === "value" && Fn(W_)) {
				var t = [];
				Nn(t, W_, e, gn(e)), vn(Pn, t);
			}
		}
		function zn(e, t, n) {
			e === "focusin" ? (Ln(), U_ = t, W_ = n, U_.attachEvent("onpropertychange", Rn)) : e === "focusout" && Ln();
		}
		function Bn(e) {
			if (e === "selectionchange" || e === "keyup" || e === "keydown") return Fn(W_);
		}
		function Vn(e, t) {
			if (e === "click") return Fn(t);
		}
		function Hn(e, t) {
			if (e === "input" || e === "change") return Fn(t);
		}
		function Un(e, t) {
			return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
		}
		function Wn(e, t) {
			if (K_(e, t)) return !0;
			if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
			var n = Object.keys(e), r = Object.keys(t);
			if (n.length !== r.length) return !1;
			for (r = 0; r < n.length; r++) {
				var i = n[r];
				if (!gh.call(t, i) || !K_(e[i], t[i])) return !1;
			}
			return !0;
		}
		function Gn(e) {
			if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
			try {
				return e.activeElement || e.body;
			} catch {
				return e.body;
			}
		}
		function Kn(e) {
			for (; e && e.firstChild;) e = e.firstChild;
			return e;
		}
		function qn(e, t) {
			var n = Kn(e);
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
				n = Kn(n);
			}
		}
		function Jn(e, t) {
			return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Jn(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
		}
		function Yn(e) {
			e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
			for (var t = Gn(e.document); t instanceof e.HTMLIFrameElement;) {
				try {
					var n = typeof t.contentWindow.location.href == "string";
				} catch {
					n = !1;
				}
				if (n) e = t.contentWindow;
				else break;
				t = Gn(e.document);
			}
			return t;
		}
		function Xn(e) {
			var t = e && e.nodeName && e.nodeName.toLowerCase();
			return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
		}
		function Zn(e, t, n) {
			var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
			Z_ || J_ == null || J_ !== Gn(r) || (r = J_, "selectionStart" in r && Xn(r) ? r = {
				start: r.selectionStart,
				end: r.selectionEnd
			} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
				anchorNode: r.anchorNode,
				anchorOffset: r.anchorOffset,
				focusNode: r.focusNode,
				focusOffset: r.focusOffset
			}), X_ && Wn(X_, r) || (X_ = r, r = vd(Y_, "onSelect"), 0 < r.length && (t = new c_("onSelect", "select", null, t, n), e.push({
				event: t,
				listeners: r
			}), t.target = J_)));
		}
		function Qn(e, t) {
			var n = {};
			return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
		}
		function $n(e) {
			if ($_[e]) return $_[e];
			if (!Q_[e]) return e;
			var t = Q_[e], n;
			for (n in t) if (t.hasOwnProperty(n) && n in e1) return $_[e] = t[n];
			return e;
		}
		function er(e, t) {
			c1.set(e, t), ct(t, [e]);
		}
		function tr(e, t) {
			if (e.name != null && e.name !== "auto") return e.name;
			if (t.autoName !== null) return t.autoName;
			e = i3.identifierPrefix;
			var n = u1++;
			return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
		}
		function nr(e) {
			if (e == null || typeof e == "string") return e;
			var t = null, n = p3;
			if (n !== null) for (var r = 0; r < n.length; r++) {
				var i = e[n[r]];
				if (i != null) {
					if (i === "none") return "none";
					t = t == null ? i : t + (" " + i);
				}
			}
			return t ?? e.default;
		}
		function rr(e, t) {
			return e = nr(e), t = nr(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
		}
		function ir(e) {
			for (var t = _1, n = 0; n < e.length && n < x1; n++) {
				var r = e[n];
				if (typeof r == "object" && r) {
					if (Km(r) && r.length === 2 && typeof r[0] == "string") {
						if (t !== _1 && t !== b1) return v1;
						t = b1;
					} else return v1;
				} else {
					if (typeof r == "function" || typeof r == "string" && 50 < r.length || t !== _1 && t !== y1 || typeof r == "bigint") return v1;
					t = y1;
				}
			}
			return t;
		}
		function ar(e, t, n, r) {
			if (!ArrayBuffer.isView(e)) {
				var i = 0, a;
				for (a in e) if (gh.call(e, a) && a[0] !== "_" && (i++, sr(a, e[a], t, n, r), i >= x1)) {
					t.push([r + "\xA0\xA0".repeat(n) + "Only " + x1 + " properties are shown. React will not log more properties of this object.", ""]);
					break;
				}
			}
		}
		function or(e) {
			return "$$typeof" in e && gh.call(e, "$$typeof") ? e.$$typeof : void 0;
		}
		function sr(e, t, n, r, i) {
			switch (typeof t) {
				case "object":
					if (t === null) {
						t = "null";
						break;
					}
					if (or(t) === Dm) {
						var a = me(t.type) || "…", o = t.key;
						t = t.props;
						var s = Object.keys(t), c = s.length;
						if (o == null && c === 0) {
							t = "<" + a + " />";
							break;
						}
						if (3 > r || c === 1 && s[0] === "children" && o == null) {
							t = "<" + a + " … />";
							break;
						}
						for (var l in n.push([i + "\xA0\xA0".repeat(r) + e, "<" + a]), o !== null && sr("key", o, n, r + 1, i), e = !1, o = 0, t) if (o++, l === "children" ? t.children != null && (!Km(t.children) || 0 < t.children.length) && (e = !0) : gh.call(t, l) && l[0] !== "_" && sr(l, t[l], n, r + 1, i), o >= x1) break;
						n.push(["", e ? ">…</" + a + ">" : "/>"]);
						return;
					}
					if (a = Object.prototype.toString.call(t), a = a.slice(8, a.length - 1), ArrayBuffer.isView(t)) {
						t = t.length, t = typeof t == "number" ? a + "(" + t + ")" : a;
						break;
					}
					if (a === "Array") {
						if (l = t.length > x1, o = ir(t), o === y1 || o === _1) {
							t = JSON.stringify(l ? t.slice(0, x1).concat("…") : t);
							break;
						}
						if (o === b1) {
							for (n.push([i + "\xA0\xA0".repeat(r) + e, ""]), e = 0; e < t.length && e < x1; e++) a = t[e], sr(a[0], a[1], n, r + 1, i);
							l && sr(x1.toString(), "…", n, r + 1, i);
							return;
						}
					}
					if (a === "Promise") {
						if (t.status === "fulfilled") {
							if (a = n.length, sr(e, t.value, n, r, i), n.length > a) {
								n = n[a], n[1] = "Promise<" + (n[1] || "Object") + ">";
								return;
							}
						} else if (t.status === "rejected" && (a = n.length, sr(e, t.reason, n, r, i), n.length > a)) {
							n = n[a], n[1] = "Rejected Promise<" + n[1] + ">";
							return;
						}
						n.push(["\xA0\xA0".repeat(r) + e, "Promise"]);
						return;
					}
					a === "Object" && (l = Object.getPrototypeOf(t)) && typeof l.constructor == "function" && (a = l.constructor.name), n.push([i + "\xA0\xA0".repeat(r) + e, a === "Object" ? 3 > r ? "" : "…" : a]), 3 > r && ar(t, n, r + 1, i);
					return;
				case "function":
					t = t.name, t = t === "" || typeof t != "string" ? "() => {}" : t + "() {}";
					break;
				case "string":
					t = t === g1 ? "…" : JSON.stringify(1024 <= t.length ? t.slice(0, 1023) + "…" : t);
					break;
				case "undefined":
					t = "undefined";
					break;
				case "boolean":
					t = t ? "true" : "false";
					break;
				default: t = String(t);
			}
			n.push([i + "\xA0\xA0".repeat(r) + e, t]);
		}
		function cr(e, t, n, r) {
			var i = !0, a = 0;
			for (s in e) {
				if (a > x1) {
					n.push(["Previous object has more than " + x1 + " properties. React will not attempt to diff objects with too many properties.", ""]), i = !1;
					break;
				}
				s in t || (n.push([S1 + "\xA0\xA0".repeat(r) + s, "…"]), i = !1), a++;
			}
			for (var o in a = 0, t) {
				if (a > x1) {
					n.push(["Next object has more than " + x1 + " properties. React will not attempt to diff objects with too many properties.", ""]), i = !1;
					break;
				}
				if (o in e) {
					var s = e[o], c = t[o];
					if (s !== c) {
						if (r === 0 && o === "children") {
							i = "\xA0\xA0".repeat(r) + o, n.push([S1 + i, "…"], [C1 + i, "…"]), i = !1;
							continue;
						}
						if (!(3 <= r)) {
							if (typeof s == "object" && typeof c == "object" && s !== null && c !== null && or(s) === or(c)) {
								if (or(c) === Dm) {
									if (s.type === c.type && s.key === c.key) {
										s = me(c.type) || "…", i = "\xA0\xA0".repeat(r) + o, s = "<" + s + " … />", n.push([S1 + i, s], [C1 + i, s]), i = !1;
										continue;
									}
								} else {
									var l = Object.prototype.toString.call(s), u = Object.prototype.toString.call(c);
									if (l === u && (u === "[object Object]" || u === "[object Array]")) {
										l = [w1 + "\xA0\xA0".repeat(r) + o, u === "[object Array]" ? "Array" : ""], n.push(l), u = n.length, cr(s, c, n, r + 1) ? u === n.length && (l[1] = "Referentially unequal but deeply equal objects. Consider memoization.") : i = !1;
										continue;
									}
								}
							} else if (typeof s == "function" && typeof c == "function" && s.name === c.name && s.length === c.length && (l = Function.prototype.toString.call(s), u = Function.prototype.toString.call(c), l === u)) {
								s = c.name === "" ? "() => {}" : c.name + "() {}", n.push([w1 + "\xA0\xA0".repeat(r) + o, s + " Referentially unequal function closure. Consider memoization."]);
								continue;
							}
						}
						sr(o, s, n, r, S1), sr(o, c, n, r, C1), i = !1;
					}
				} else n.push([C1 + "\xA0\xA0".repeat(r) + o, "…"]), i = !1;
				a++;
			}
			return i;
		}
		function lr(e) {
			H = e & 63 ? "Blocking" : e & 64 ? "Gesture" : e & 4194176 ? "Transition" : e & 62914560 ? "Suspense" : e & 0x7c000000 ? "Idle" : "Other";
		}
		function ur(e, t, n, r) {
			T1 && (k1.start = t, k1.end = n, O1.color = "warning", O1.tooltipText = r, O1.properties = null, (e = e._debugTask) ? e.run(performance.measure.bind(performance, r, k1)) : performance.measure(r, k1), performance.clearMeasures(r));
		}
		function dr(e, t, n) {
			ur(e, t, n, "Reconnect");
		}
		function fr(e, t, n, r, i) {
			var a = E(e);
			if (a !== null && T1) {
				var o = e.alternate, s = e.actualDuration;
				if (o === null || o.child !== e.child) for (var c = e.child; c !== null; c = c.sibling) s -= c.actualDuration;
				s = .5 > s ? r ? "tertiary-light" : "primary-light" : 10 > s ? r ? "tertiary" : "primary" : 100 > s ? r ? "tertiary-dark" : "primary-dark" : "error";
				var l = e.memoizedProps;
				r = e._debugTask, l !== null && o !== null && o.memoizedProps !== l ? (c = [A1], l = cr(o.memoizedProps, l, c, 0), 1 < c.length ? (l && !D1 && (o.lanes & i) === 0 && 100 < e.actualDuration ? (D1 = !0, c[0] = M1, O1.color = "warning", O1.tooltipText = j1) : (O1.color = s, O1.tooltipText = a), O1.properties = c, k1.start = t, k1.end = n, e = "​" + a, r == null ? performance.measure(e, k1) : r.run(performance.measure.bind(performance, e, k1)), performance.clearMeasures(e)) : r == null ? console.timeStamp(a, t, n, E1, void 0, s) : r.run(console.timeStamp.bind(console, a, t, n, E1, void 0, s))) : r == null ? console.timeStamp(a, t, n, E1, void 0, s) : r.run(console.timeStamp.bind(console, a, t, n, E1, void 0, s));
			}
		}
		function pr(e, t, n, r) {
			if (T1) {
				var i = E(e);
				if (i !== null) {
					for (var a = null, o = [], s = 0; s < r.length; s++) {
						var c = r[s];
						a == null && c.source !== null && (a = c.source._debugTask), c = c.value, o.push(["Error", typeof c == "object" && c && typeof c.message == "string" ? String(c.message) : String(c)]);
					}
					e.key !== null && sr("key", e.key, o, 0, ""), e.memoizedProps !== null && ar(e.memoizedProps, o, 0, ""), a ??= e._debugTask, e = {
						start: t,
						end: n,
						detail: { devtools: {
							color: "error",
							track: E1,
							tooltipText: e.tag === 13 ? "Hydration failed" : "Error boundary caught an error",
							properties: o
						} }
					}, i = "​" + i, a ? a.run(performance.measure.bind(performance, i, e)) : performance.measure(i, e), performance.clearMeasures(i);
				}
			}
		}
		function mr(e, t, n, r, i) {
			if (i !== null) {
				if (T1) {
					var a = E(e);
					if (a !== null) {
						r = [];
						for (var o = 0; o < i.length; o++) {
							var s = i[o].value;
							r.push(["Error", typeof s == "object" && s && typeof s.message == "string" ? String(s.message) : String(s)]);
						}
						e.key !== null && sr("key", e.key, r, 0, ""), e.memoizedProps !== null && ar(e.memoizedProps, r, 0, ""), t = {
							start: t,
							end: n,
							detail: { devtools: {
								color: "error",
								track: E1,
								tooltipText: "A lifecycle or effect errored",
								properties: r
							} }
						}, e = e._debugTask, n = "​" + a, e ? e.run(performance.measure.bind(performance, n, t)) : performance.measure(n, t), performance.clearMeasures(n);
					}
				}
			} else a = E(e), a !== null && T1 && (i = 1 > r ? "secondary-light" : 100 > r ? "secondary" : 500 > r ? "secondary-dark" : "error", (e = e._debugTask) ? e.run(console.timeStamp.bind(console, a, t, n, E1, void 0, i)) : console.timeStamp(a, t, n, E1, void 0, i));
		}
		function hr(e, t, n, r) {
			!T1 || t <= e || (n = (n & 738197653) === n ? "tertiary-dark" : "primary-dark", r ? r.run(console.timeStamp.bind(console, "Prewarm", e, t, H, V, n)) : console.timeStamp("Prewarm", e, t, H, V, n));
		}
		function gr(e, t, n, r) {
			!T1 || t <= e || (n = (n & 738197653) === n ? "tertiary-dark" : "primary-dark", r ? r.run(console.timeStamp.bind(console, "Suspended", e, t, H, V, n)) : console.timeStamp("Suspended", e, t, H, V, n));
		}
		function _r(e, t, n, r) {
			!T1 || t <= e || (r ? r.run(console.timeStamp.bind(console, "Errored", e, t, H, V, "error")) : console.timeStamp("Errored", e, t, H, V, "error"));
		}
		function vr(e, t, n, r) {
			!T1 || t <= e || (r ? r.run(console.timeStamp.bind(console, n, e, t, H, V, "secondary-light")) : console.timeStamp(n, e, t, H, V, "secondary-light"));
		}
		function yr(e, t, n, r, i) {
			if (T1 && !(t <= e)) {
				for (var a = [], o = 0; o < n.length; o++) {
					var s = n[o].value;
					a.push(["Error", typeof s == "object" && s && typeof s.message == "string" ? String(s.message) : String(s)]);
				}
				e = {
					start: e,
					end: t,
					detail: { devtools: {
						color: "error",
						track: H,
						trackGroup: V,
						tooltipText: r ? "Remaining Effects Errored" : "Commit Errored",
						properties: a
					} }
				}, i ? i.run(performance.measure.bind(performance, "Errored", e)) : performance.measure("Errored", e), performance.clearMeasures("Errored");
			}
		}
		function br(e, t, n, r, i) {
			n === null ? !T1 || t <= e || (i ? i.run(console.timeStamp.bind(console, r ? "Commit Interrupted View Transition" : "Commit", e, t, H, V, r ? "error" : "secondary-dark")) : console.timeStamp(r ? "Commit Interrupted View Transition" : "Commit", e, t, H, V, r ? "error" : "secondary-dark")) : yr(e, t, n, !1, i);
		}
		function xr(e, t, n) {
			!T1 || t <= e || (n ? n.run(console.timeStamp.bind(console, "Animating", e, t, H, V, "secondary-dark")) : console.timeStamp("Animating", e, t, H, V, "secondary-dark"));
		}
		function Sr() {
			for (var e = I1, t = L1 = I1 = 0; t < e;) {
				var n = F1[t];
				F1[t++] = null;
				var r = F1[t];
				F1[t++] = null;
				var i = F1[t];
				F1[t++] = null;
				var a = F1[t];
				if (F1[t++] = null, r !== null && i !== null) {
					var o = r.pending;
					o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
				}
				a !== 0 && Er(n, i, a);
			}
		}
		function Cr(e, t, n, r) {
			F1[I1++] = e, F1[I1++] = t, F1[I1++] = n, F1[I1++] = r, L1 |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
		}
		function wr(e, t, n, r) {
			return Cr(e, t, n, r), Dr(e);
		}
		function Tr(e, t) {
			return Cr(e, null, null, t), Dr(e);
		}
		function Er(e, t, n) {
			e.lanes |= n;
			var r = e.alternate;
			r !== null && (r.lanes |= n);
			for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & N1 || (i = !0)), e = a, a = a.return;
			return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - Ph(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
		}
		function Dr(e) {
			if (v3 > _3) throw C3 = v3 = 0, w3 = y3 = null, Error("Maximum update depth exceeded. This can happen when a component repeatedly calls setState inside componentWillUpdate or componentDidUpdate. React limits the number of nested updates to prevent infinite loops.");
			C3 > S3 && (C3 = 0, w3 = null, console.error("Maximum update depth exceeded. This can happen when a component calls setState inside useEffect, but useEffect either doesn't have a dependency array, or one of the dependencies changes on every render.")), e.alternate === null && e.flags & 4098 && Yu(e);
			for (var t = e, n = t.return; n !== null;) t.alternate === null && t.flags & 4098 && Yu(e), t = n, n = t.return;
			return t.tag === 3 ? t.stateNode : null;
		}
		function Or(e) {
			if (z1 === null) return e;
			var t = z1(e);
			return t === void 0 ? e : t.current;
		}
		function kr(e, t) {
			if (z1 === null) return !1;
			var n = z1, r = e.elementType;
			t = t.type;
			var i = !1, a = typeof t == "object" && t ? t.$$typeof : null;
			switch (e.tag) {
				case 1:
					typeof t == "function" && (i = !0);
					break;
				case 0:
					(typeof t == "function" || a === Rm) && (i = !0);
					break;
				case 11:
					(a === Pm || a === Rm) && (i = !0);
					break;
				case 14:
				case 15:
					(a === Lm || a === Rm) && (i = !0);
					break;
				default: return !1;
			}
			return !!(i && (e = n(r), e !== void 0 && e === n(t)));
		}
		function Ar(e) {
			z1 !== null && typeof WeakSet == "function" && (B1 === null && (B1 = /* @__PURE__ */ new WeakSet()), B1.add(e));
		}
		function jr(e, t, n) {
			do {
				var r = e, i = r.alternate, a = r.child, o = r.sibling, s = r.tag, c = r.type, l = r.elementType, u = null;
				switch (r = null, s) {
					case 0:
					case 1:
						u = c;
						break;
					case 15:
						u = c, r = l;
						break;
					case 14:
						r = l;
						break;
					case 11: u = c.render, r = l;
				}
				if (z1 === null) throw Error("Expected resolveFamily to be set during hot reload.");
				var d = z1;
				if (c = l = !1, u !== null && (u = d(u), u !== void 0 && (n.has(u) ? c = !0 : t.has(u) && (s === 1 ? c = !0 : l = !0))), c || r === null || (s = d(r), s !== void 0 && n.has(s) ? c = !0 : typeof r == "object" && r.$$typeof === Rm && (s = r._payload, s._status === 1 && (s = d(s._result.default), s !== void 0 && n.has(s) && (c = !0)))), B1 !== null && (B1.has(e) || i !== null && B1.has(i)) && (c = !0), c && (e._debugNeedsRemount = !0), (c || l) && (i = Tr(e, 2), i !== null && tu(i, e, 2)), a === null || c || jr(a, t, n), o === null) break;
				e = o;
			} while (1);
		}
		function Mr(e, t, n, r) {
			this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null, this.actualDuration = -0, this.actualStartTime = -1.1, this.treeBaseDuration = this.selfBaseDuration = -0, this._debugTask = this._debugStack = this._debugOwner = this._debugInfo = null, this._debugNeedsRemount = !1, this._debugHookTypes = null, G1 || typeof Object.preventExtensions != "function" || Object.preventExtensions(this);
		}
		function Nr(e) {
			return e = e.prototype, !(!e || !e.isReactComponent);
		}
		function Pr(e, t) {
			var n = e.alternate;
			switch (n === null ? (n = g(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n._debugOwner = e._debugOwner, n._debugStack = e._debugStack, n._debugTask = e._debugTask, n._debugHookTypes = e._debugHookTypes, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null, n.actualDuration = -0, n.actualStartTime = -1.1), n.flags = e.flags & 0x47f00000, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
				lanes: t.lanes,
				firstContext: t.firstContext,
				_debugThenableState: t._debugThenableState
			}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n.selfBaseDuration = e.selfBaseDuration, n.treeBaseDuration = e.treeBaseDuration, n._debugInfo = e._debugInfo, n._debugNeedsRemount = e._debugNeedsRemount, n.tag) {
				case 0:
				case 15:
				case 14:
				case 1:
				case 11: n.type = Or(e.type);
			}
			return n;
		}
		function Fr(e, t) {
			e.flags &= 0x47f00002;
			var n = e.alternate;
			return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null, e.selfBaseDuration = 0, e.treeBaseDuration = 0) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
				lanes: t.lanes,
				firstContext: t.firstContext,
				_debugThenableState: t._debugThenableState
			}, e.selfBaseDuration = n.selfBaseDuration, e.treeBaseDuration = n.treeBaseDuration), e;
		}
		function Ir(e, t, n, r, i, a) {
			var o = 0, s = Or(e);
			if (typeof s == "function") Nr(s) && (o = 1);
			else if (typeof s == "string") o = k(), o = Pp(e, n, o) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
			else e: switch (s) {
				case zm: return t = g(31, n, t, i), t.elementType = zm, t.lanes = a, t;
				case km: return Rr(n.children, i, a, t);
				case Am:
					o = 8, i |= H1, i |= U1;
					break;
				case jm: return e = n, r = i, typeof e.id != "string" && console.error("Profiler must specify an \"id\" of type `string` as a prop. Received the type `%s` instead.", typeof e.id), t = g(12, e, t, r | W), t.elementType = jm, t.lanes = a, t.stateNode = {
					effectDuration: 0,
					passiveEffectDuration: 0
				}, t;
				case Fm: return t = g(13, n, t, i), t.elementType = Fm, t.lanes = a, t;
				case Im: return t = g(19, n, t, i), t.elementType = Im, t.lanes = a, t;
				case Bm:
				case Hm: return e = i | W1, t = g(30, n, t, e), t.elementType = Hm, t.lanes = a, t.stateNode = {
					autoName: null,
					paired: null,
					clones: null,
					ref: null
				}, t;
				default:
					if (typeof s == "object" && s) switch (s.$$typeof) {
						case Nm:
							o = 10;
							break e;
						case Mm:
							o = 9;
							break e;
						case Pm:
							o = 11;
							break e;
						case Lm:
							o = 14;
							break e;
						case Rm:
							o = 16, s = null;
							break e;
					}
					n = "", (e === void 0 || typeof e == "object" && e && Object.keys(e).length === 0) && (n += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports."), e === null ? s = "null" : Km(e) ? s = "array" : e !== void 0 && e.$$typeof === Dm ? (s = "<" + (me(e.type) || "Unknown") + " />", n = " Did you accidentally export a JSX literal instead of a component?") : s = typeof e, (o = r ? T(r) : null) && (n += "\n\nCheck the render method of `" + o + "`."), o = 29, n = Error("Element type is invalid: expected a string (for built-in components) or a class/function (for composite components) but got: " + (s + ".") + n), s = null;
			}
			return t = g(o, n, t, i), t.elementType = e, t.type = s, t.lanes = a, t._debugOwner = r, t;
		}
		function Lr(e, t, n) {
			return t = Ir(e.type, e.key, e.props, e._owner, t, n), t._debugOwner = e._owner, t._debugStack = e._debugStack, t._debugTask = e._debugTask, t;
		}
		function Rr(e, t, n, r) {
			return e = g(7, e, r, t), e.lanes = n, e;
		}
		function zr(e, t, n) {
			return e = g(6, e, null, t), e.lanes = n, e;
		}
		function Br(e) {
			var t = g(18, null, null, U);
			return t.stateNode = e, t;
		}
		function Vr(e, t, n) {
			return t = g(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
				containerInfo: e.containerInfo,
				pendingChildren: null,
				implementation: e.implementation
			}, t;
		}
		function Hr(e, t) {
			if (typeof e == "object" && e) {
				var n = K1.get(e);
				return n === void 0 ? (t = {
					value: e,
					source: t,
					stack: De(t)
				}, K1.set(e, t), t) : n;
			}
			return {
				value: e,
				source: t,
				stack: De(t)
			};
		}
		function Ur(e, t) {
			Yr(), q1[J1++] = X1, q1[J1++] = Y1, Y1 = e, X1 = t;
		}
		function Wr(e, t, n) {
			Yr(), Z1[Q1++] = e0, Z1[Q1++] = t0, Z1[Q1++] = $1, $1 = e;
			var r = e0;
			e = t0;
			var i = 32 - Ph(r) - 1;
			r &= ~(1 << i), n += 1;
			var a = 32 - Ph(t) + i;
			if (30 < a) {
				var o = i - i % 5;
				a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, e0 = 1 << 32 - Ph(t) + i | n << i | r, t0 = a + e;
			} else e0 = 1 << a | n << i | r, t0 = e;
		}
		function Gr(e) {
			Yr(), e.return !== null && (Ur(e, 1), Wr(e, 1, 0));
		}
		function Kr(e) {
			for (; e === Y1;) Y1 = q1[--J1], q1[J1] = null, X1 = q1[--J1], q1[J1] = null;
			for (; e === $1;) $1 = Z1[--Q1], Z1[Q1] = null, t0 = Z1[--Q1], Z1[Q1] = null, e0 = Z1[--Q1], Z1[Q1] = null;
		}
		function qr() {
			return Yr(), $1 === null ? null : {
				id: e0,
				overflow: t0
			};
		}
		function Jr(e, t) {
			Yr(), Z1[Q1++] = e0, Z1[Q1++] = t0, Z1[Q1++] = $1, e0 = t.id, t0 = t.overflow, $1 = e;
		}
		function Yr() {
			G || console.error("Expected to be hydrating. This is a bug in React. Please file an issue.");
		}
		function Xr(e, t) {
			if (e.return === null) {
				if (a0 === null) a0 = {
					fiber: e,
					children: [],
					serverProps: void 0,
					serverTail: [],
					distanceFromLeaf: t
				};
				else {
					if (a0.fiber !== e) throw Error("Saw multiple hydration diff roots in a pass. This is a bug in React.");
					a0.distanceFromLeaf > t && (a0.distanceFromLeaf = t);
				}
				return a0;
			}
			var n = Xr(e.return, t + 1).children;
			return 0 < n.length && n[n.length - 1].fiber === e ? (n = n[n.length - 1], n.distanceFromLeaf > t && (n.distanceFromLeaf = t), n) : (t = {
				fiber: e,
				children: [],
				serverProps: void 0,
				serverTail: [],
				distanceFromLeaf: t
			}, n.push(t), t);
		}
		function Zr() {
			G && console.error("We should not be hydrating here. This is a bug in React. Please file a bug.");
		}
		function Qr(e, t) {
			i0 || (e = Xr(e, 0), e.serverProps = null, t !== null && (t = ap(t), e.serverTail.push(t)));
		}
		function $r(e) {
			var t = 1 < arguments.length && arguments[1] !== void 0 && arguments[1], n = "", r = a0;
			throw r !== null && (a0 = null, n = Yt(r)), ai(Hr(Error("Hydration failed because the server rendered " + (t ? "text" : "HTML") + " didn't match the client. As a result this tree will be regenerated on the client. This can happen if a SSR-ed Client Component used:\n\n- A server/client branch `if (typeof window !== 'undefined')`.\n- Variable input such as `Date.now()` or `Math.random()` which changes each time it's called.\n- Date formatting in a user's locale which doesn't match the server.\n- External changing data without sending a snapshot of it along with the HTML.\n- Invalid HTML tag nesting.\n\nIt can also happen if the client has a browser extension installed which messes with the HTML before React loaded.\n\nhttps://react.dev/link/hydration-mismatch" + n), e)), c0;
		}
		function ei(e) {
			var t = e.stateNode, n = e.type, r = e.memoizedProps;
			switch (t[Gh] = e, t[Kh] = r, xd(n, r), n) {
				case "dialog":
					R("cancel", t), R("close", t);
					break;
				case "iframe":
				case "object":
				case "embed":
					R("load", t);
					break;
				case "video":
				case "audio":
					for (n = 0; n < z3.length; n++) R(z3[n], t);
					break;
				case "source":
					R("error", t);
					break;
				case "img":
				case "image":
				case "link":
					R("error", t), R("load", t);
					break;
				case "details":
					R("toggle", t);
					break;
				case "input":
					ut("input", r), R("invalid", t), Ct(t, r), Tt(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
					break;
				case "option":
					Dt(t, r);
					break;
				case "select":
					ut("select", r), R("invalid", t), At(t, r);
					break;
				case "textarea": ut("textarea", r), R("invalid", t), jt(t, r), Nt(t, r.value, r.defaultValue, r.children);
			}
			n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || kd(t.textContent, n) ? (r.popover != null && (R("beforetoggle", t), R("toggle", t)), r.onScroll != null && R("scroll", t), r.onScrollEnd != null && R("scrollend", t), r.onClick != null && (t.onclick = hn), t = !0) : t = !1, t || $r(e, !0);
		}
		function ti(e) {
			for (n0 = e.return; n0;) switch (n0.tag) {
				case 5:
				case 31:
				case 13:
					s0 = !1;
					return;
				case 27:
				case 3:
					s0 = !0;
					return;
				default: n0 = n0.return;
			}
		}
		function ni(e) {
			if (e !== n0) return !1;
			if (!G) return ti(e), G = !0, !1;
			var t = e.tag, n;
			if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || Zd(e.type, e.memoizedProps)), n = !n), n && r0) {
				for (n = r0; n;) {
					var r = Xr(e, 0), i = ap(n);
					r.serverTail.push(i), n = i.type === "Suspense" ? sp(n) : ip(n.nextSibling);
				}
				$r(e);
			}
			if (ti(e), t === 13) {
				if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error("Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.");
				r0 = sp(e);
			} else if (t === 31) {
				if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error("Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.");
				r0 = sp(e);
			} else t === 27 ? (t = r0, lf(e.type) ? (e = F6, F6 = null, r0 = e) : r0 = t) : r0 = n0 ? ip(e.stateNode.nextSibling) : null;
			return !0;
		}
		function ri() {
			r0 = n0 = null, i0 = G = !1;
		}
		function ii() {
			var e = o0;
			return e !== null && (L4 === null ? L4 = e : L4.push.apply(L4, e), o0 = null), e;
		}
		function ai(e) {
			o0 === null ? o0 = [e] : o0.push(e);
		}
		function oi() {
			var e = a0;
			if (e !== null) {
				a0 = null;
				for (var t = Yt(e); 0 < e.children.length;) e = e.children[0];
				M(e.fiber, function() {
					console.error("A tree hydrated but some attributes of the server rendered HTML didn't match the client properties. This won't be patched up. This can happen if a SSR-ed Client Component used:\n\n- A server/client branch `if (typeof window !== 'undefined')`.\n- Variable input such as `Date.now()` or `Math.random()` which changes each time it's called.\n- Date formatting in a user's locale which doesn't match the server.\n- External changing data without sending a snapshot of it along with the HTML.\n- Invalid HTML tag nesting.\n\nIt can also happen if the client has a browser extension installed which messes with the HTML before React loaded.\n\n%s%s", "https://react.dev/link/hydration-mismatch", t);
				});
			}
		}
		function si() {
			p0 = f0 = null, m0 = !1;
		}
		function ci(e, t, n) {
			O(l0, t._currentValue, e), t._currentValue = n, O(u0, t._currentRenderer, e), t._currentRenderer !== void 0 && t._currentRenderer !== null && t._currentRenderer !== d0 && console.error("Detected multiple renderers concurrently rendering the same context provider. This is currently unsupported."), t._currentRenderer = d0;
		}
		function li(e, t) {
			e._currentValue = l0.current;
			var n = u0.current;
			D(u0, t), e._currentRenderer = n, D(l0, t);
		}
		function ui(e, t, n) {
			for (; e !== null;) {
				var r = e.alternate;
				if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
				e = e.return;
			}
			e !== n && console.error("Expected to find the propagation root when scheduling context work. This error is likely caused by a bug in React. Please file an issue.");
		}
		function di(e, t, n, r) {
			var i = e.child;
			for (i !== null && (i.return = e); i !== null;) {
				var a = i.dependencies;
				if (a !== null) {
					var o = i.child;
					a = a.firstContext;
					e: for (; a !== null;) {
						var s = a;
						a = i;
						for (var c = 0; c < t.length; c++) if (s.context === t[c]) {
							a.lanes |= n, s = a.alternate, s !== null && (s.lanes |= n), ui(a.return, n, e), r || (o = null);
							break e;
						}
						a = s.next;
					}
				} else if (i.tag === 18) {
					if (o = i.return, o === null) throw Error("We just came from a parent so we must have had a parent. This is a bug in React.");
					o.lanes |= n, a = o.alternate, a !== null && (a.lanes |= n), ui(o, n, e), o = null;
				} else i.tag === 13 && i.memoizedState !== null && i.memoizedState.dehydrated === null ? (i.lanes |= n, o = i.alternate, o !== null && (o.lanes |= n), ui(i.return, n, e), o = i.child, o = o === null ? null : o.sibling) : o = i.child;
				if (o !== null) o.return = i;
				else for (o = i; o !== null;) {
					if (o === e) {
						o = null;
						break;
					}
					if (i = o.sibling, i !== null) {
						i.return = o.return, o = i;
						break;
					}
					o = o.return;
				}
				i = o;
			}
		}
		function fi(e, t, n, r) {
			e = null;
			for (var i = t, a = !1; i !== null;) {
				if (!a) {
					if (i.flags & 524288) a = !0;
					else if (i.flags & 262144) break;
				}
				if (i.tag === 10) {
					var o = i.alternate;
					if (o === null) throw Error("Should have a current fiber. This is a bug in React.");
					if (o = o.memoizedProps, o !== null) {
						var s = i.type;
						K_(i.pendingProps.value, o.value) || (e === null ? e = [s] : e.push(s));
					}
				} else if (i === th.current) {
					if (o = i.alternate, o === null) throw Error("Should have a current fiber. This is a bug in React.");
					o.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e === null ? e = [$6] : e.push($6));
				}
				i = i.return;
			}
			return e !== null && di(t, e, n, r), t.flags |= 262144, e !== null;
		}
		function pi(e) {
			for (e = e.firstContext; e !== null;) {
				if (!K_(e.context._currentValue, e.memoizedValue)) return !0;
				e = e.next;
			}
			return !1;
		}
		function mi(e) {
			f0 = e, p0 = null, e = e.dependencies, e !== null && (e.firstContext = null);
		}
		function hi(e) {
			return m0 && console.error("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo()."), _i(f0, e);
		}
		function gi(e, t) {
			return f0 === null && mi(e), _i(e, t);
		}
		function _i(e, t) {
			var n = t._currentValue;
			if (t = {
				context: t,
				memoizedValue: n,
				next: null
			}, p0 === null) {
				if (e === null) throw Error("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().");
				p0 = t, e.dependencies = {
					lanes: 0,
					firstContext: t,
					_debugThenableState: null
				}, e.flags |= 524288;
			} else p0 = p0.next = t;
			return n;
		}
		function vi() {
			return {
				controller: new h0(),
				data: /* @__PURE__ */ new Map(),
				refCount: 0
			};
		}
		function yi(e) {
			e.controller.signal.aborted && console.warn("A cache instance was retained after it was already freed. This likely indicates a bug in React."), e.refCount++;
		}
		function bi(e) {
			e.refCount--, 0 > e.refCount && console.warn("A cache instance was released after it was already freed. This likely indicates a bug in React."), e.refCount === 0 && g0(_0, function() {
				e.controller.abort();
			});
		}
		function xi(e, t) {
			if (e.pendingLanes & 4194048) {
				var n = e.transitionTypes;
				for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
					var r = t[e];
					n.indexOf(r) === -1 && n.push(r);
				}
			}
		}
		function Si(e) {
			var t = e.transitionTypes;
			return e.transitionTypes = null, t;
		}
		function Ci(e, t, n) {
			e & 127 ? 0 > P0 && (P0 = b0(), F0 = x0(t), L0 = t, n != null && (R0 = E(n)), (Z & (i4 | a4)) !== r4 && (M0 = !0, I0 = S0), e = ef(), t = $d(), e !== V0 || t !== B0 ? V0 = -1.1 : t !== null && (I0 = S0), z0 = e, B0 = t) : e & 4194048 && 0 > G0 && (G0 = b0(), q0 = x0(t), J0 = t, n != null && (Y0 = E(n)), 0 > W0) && (e = ef(), t = $d(), (e !== Q0 || t !== Z0) && (Q0 = -1.1), X0 = e, Z0 = t);
		}
		function wi(e) {
			if (0 > P0) {
				P0 = b0(), F0 = e._debugTask == null ? null : e._debugTask, (Z & (i4 | a4)) !== r4 && (I0 = S0);
				var t = ef(), n = $d();
				t !== V0 || n !== B0 ? V0 = -1.1 : n !== null && (I0 = S0), z0 = t, B0 = n;
			}
			0 > G0 && (G0 = b0(), q0 = e._debugTask == null ? null : e._debugTask, 0 > W0) && (e = ef(), t = $d(), (e !== Q0 || t !== Z0) && (Q0 = -1.1), X0 = e, Z0 = t);
		}
		function Ti() {
			var e = k0;
			return k0 = 0, e;
		}
		function Ei(e) {
			var t = k0;
			return k0 = e, t;
		}
		function Di(e) {
			var t = k0;
			return k0 += e, t;
		}
		function Oi() {
			q = K = -1.1;
		}
		function ki() {
			var e = K;
			return K = -1.1, e;
		}
		function Ai(e) {
			0 <= e && (K = e);
		}
		function ji() {
			var e = A0;
			return A0 = -0, e;
		}
		function Mi(e) {
			0 <= e && (A0 = e);
		}
		function Ni() {
			var e = j0;
			return j0 = null, e;
		}
		function Pi() {
			var e = M0;
			return M0 = !1, e;
		}
		function Fi(e) {
			O0 = b0(), 0 > e.actualStartTime && (e.actualStartTime = O0);
		}
		function Ii(e) {
			if (0 <= O0) {
				var t = b0() - O0;
				e.actualDuration += t, e.selfBaseDuration = t, O0 = -1;
			}
		}
		function Li(e) {
			if (0 <= O0) {
				var t = b0() - O0;
				e.actualDuration += t, O0 = -1;
			}
		}
		function Ri() {
			if (0 <= O0) {
				var e = b0(), t = e - O0;
				O0 = -1, k0 += t, A0 += t, q = e;
			}
		}
		function zi(e) {
			j0 === null && (j0 = []), j0.push(e), D0 === null && (D0 = []), D0.push(e);
		}
		function Bi() {
			O0 = b0(), 0 > K && (K = O0);
		}
		function Vi(e) {
			for (var t = e.child; t;) e.actualDuration += t.actualDuration, t = t.sibling;
		}
		function Hi(e, t) {
			if (cv === null) {
				var n = cv = [];
				lv = 0, uv = cd(), dv = {
					status: "pending",
					value: void 0,
					then: function(e) {
						n.push(e);
					}
				};
			}
			return lv++, t.then(Ui, Ui), t;
		}
		function Ui() {
			if (--lv === 0 && (-1 < G0 || (W0 = -1.1), y0 = null, cv !== null)) {
				dv !== null && (dv.status = "fulfilled");
				var e = cv;
				cv = null, uv = 0, dv = null;
				for (var t = 0; t < e.length; t++) (0, e[t])();
			}
		}
		function Wi(e, t) {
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
		function Gi() {
			var e = pv.current;
			return e === null ? p4.pooledCache : e;
		}
		function Ki(e, t) {
			t === null ? O(pv, pv.current, e) : O(pv, t.pool, e);
		}
		function qi() {
			var e = Gi();
			return e === null ? null : {
				parent: v0._currentValue,
				pool: e
			};
		}
		function Ji() {
			return {
				didWarnAboutUncachedPromise: !1,
				thenables: []
			};
		}
		function Yi(e) {
			return e = e.status, e === "fulfilled" || e === "rejected";
		}
		function Xi(e, t, n, r) {
			B.actQueue !== null && (B.didUsePromise = !0);
			var i = e.thenables;
			if (n = i[n], n === void 0 ? i.push(t) : n !== t && (e.didWarnAboutUncachedPromise || (e.didWarnAboutUncachedPromise = !0, console.error("A component was suspended by an uncached promise. Creating promises inside a Client Component or hook is not yet supported, except via a Suspense-compatible library or framework.")), t.then(hn, hn), t = n), t._debugInfo === void 0) {
				e = performance.now(), i = t.displayName;
				var a = {
					name: typeof i == "string" ? i : "Promise",
					start: e,
					end: e,
					value: t
				};
				t._debugInfo = [{ awaited: a }], t.status !== "fulfilled" && t.status !== "rejected" && (e = function() {
					a.end = performance.now();
				}, t.then(e, e));
			}
			switch (t.status) {
				case "fulfilled": return t.value;
				case "rejected": throw r = t.reason, $i(r), r === void 0 && !("reason" in t) ? Error("A rejected Promise was passed to React without a `reason` property. React threw a generic error from where the Promise was used to assist in identifying the problematic Promise. Make sure that instrumented Promises correctly set the `reason` property when setting `status` to `'rejected'`.") : r;
				default:
					if (typeof t.status == "string") t.then(hn, hn);
					else {
						if (e = p4, e !== null && 100 < e.shellSuspendCounter) throw Error("An unknown Component is an async Client Component. Only Server Components can be async at the moment. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.");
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
						case "rejected": throw r = t.reason, $i(r), r;
					}
					throw Xv = t, Zv = !0, Yv || r === null || r.alternate !== null || (qv = r, Jv = Error("This library called use() to suspend in a previous render but did not call use() when it finished. This indicates an incorrect use of use(). Learn more: https://react.dev/warnings/conditional-use-of-use")), Uv;
			}
		}
		function Zi(e) {
			try {
				return Hv(e);
			} catch (e) {
				throw typeof e == "object" && e && typeof e.then == "function" ? (Xv = e, Zv = !0, Uv) : e;
			}
		}
		function Qi() {
			if (Xv === null) throw Error("Expected a suspended thenable. This is a bug in React. Please file an issue.");
			var e = Xv;
			return Xv = null, Zv = !1, e;
		}
		function $i(e) {
			if (e === Uv || e === Gv) throw Error("Hooks are not supported inside an async component. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.");
		}
		function ea(e, t) {
			return e === t ? !0 : e.tag !== t.tag || e.type !== t.type || e.key !== t.key || e.index !== t.index || e.tag === 3 && e.stateNode !== t.stateNode || e.return === null || t.return === null ? !1 : ea(e.return, t.return);
		}
		function ta(e) {
			var t = J;
			return e != null && (J = t === null ? e : t.concat(e)), t;
		}
		function na() {
			var e = J;
			if (e != null) {
				for (var t = e.length - 1; 0 <= t; t--) if (e[t].name != null) {
					var n = e[t].debugTask;
					if (n != null) return n;
				}
			}
			return null;
		}
		function ra(e, t, n) {
			for (var r = Object.keys(e.props), i = 0; i < r.length; i++) {
				var a = r[i];
				if (a !== "children" && a !== "key" && a !== "ref") {
					t === null && (t = Lr(e, n.mode, 0), t._debugInfo = J, t.return = n), M(t, function(e) {
						console.error("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key`, `ref`, and `children` props.", e);
					}, a);
					break;
				}
			}
		}
		function ia(e) {
			var t = $v;
			return $v += 1, Qv === null && (Qv = Ji()), Xi(Qv, e, t, null);
		}
		function aa(e, t) {
			t = t.props.ref, e.ref = t === void 0 ? null : t;
		}
		function oa(e, t) {
			throw t.$$typeof === Em ? Error("A React Element from an older version of React was rendered. This is not supported. It can happen if:\n- Multiple copies of the \"react\" package is used.\n- A library pre-bundled an old copy of \"react\" or \"react/jsx-runtime\".\n- A compiler tries to \"inline\" JSX instead of using the runtime.") : (e = Object.prototype.toString.call(t), Error("Objects are not valid as a React child (found: " + (e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e) + "). If you meant to render a collection of children, use an array instead."));
		}
		function sa(e, t) {
			var n = na();
			n === null ? oa(e, t) : n.run(oa.bind(null, e, t));
		}
		function ca(e, t) {
			var n = E(e) || "Component";
			ry[n] || (ry[n] = !0, t = t.displayName || t.name || "Component", e.tag === 3 ? console.error("Functions are not valid as a React child. This may happen if you return %s instead of <%s /> from render. Or maybe you meant to call this function rather than return it.\n  root.render(%s)", t, t, t) : console.error("Functions are not valid as a React child. This may happen if you return %s instead of <%s /> from render. Or maybe you meant to call this function rather than return it.\n  <%s>{%s}</%s>", t, t, n, t, n));
		}
		function la(e, t) {
			var n = na();
			n === null ? ca(e, t) : n.run(ca.bind(null, e, t));
		}
		function ua(e, t) {
			var n = E(e) || "Component";
			iy[n] || (iy[n] = !0, t = String(t), e.tag === 3 ? console.error("Symbols are not valid as a React child.\n  root.render(%s)", t) : console.error("Symbols are not valid as a React child.\n  <%s>%s</%s>", n, t, n));
		}
		function da(e, t) {
			var n = na();
			n === null ? ua(e, t) : n.run(ua.bind(null, e, t));
		}
		function fa(e) {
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
			function i(e, t) {
				return e = Pr(e, t), e.index = 0, e.sibling = null, e;
			}
			function a(t, n, r) {
				return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 0x8000002, n) : (r = r.index, r < n ? (t.flags |= 2, n) : r)) : (t.flags |= 1048576, n);
			}
			function o(t) {
				return e && t.alternate === null && (t.flags |= 0x8000002), t;
			}
			function s(e, t, n, r) {
				return t === null || t.tag !== 6 ? (t = zr(n, e.mode, r), t.return = e, t._debugOwner = e, t._debugTask = e._debugTask, t._debugInfo = J, t) : (t = i(t, n), t.return = e, t._debugInfo = J, t);
			}
			function c(e, t, n, r) {
				var a = n.type;
				return a === km ? (t = u(e, t, n.props.children, r, n.key), aa(t, n), ra(n, t, e), t) : t !== null && (t.elementType === a || kr(t, n) || typeof a == "object" && a && a.$$typeof === Rm && Zi(a) === t.type) ? (t = i(t, n.props), aa(t, n), t.return = e, t._debugOwner = n._owner, t._debugInfo = J, t) : (t = Lr(n, e.mode, r), aa(t, n), t.return = e, t._debugInfo = J, t);
			}
			function l(e, t, n, r) {
				return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = Vr(n, e.mode, r), t.return = e, t._debugInfo = J, t) : (t = i(t, n.children || []), t.return = e, t._debugInfo = J, t);
			}
			function u(e, t, n, r, a) {
				return t === null || t.tag !== 7 ? (t = Rr(n, e.mode, r, a), t.return = e, t._debugOwner = e, t._debugTask = e._debugTask, t._debugInfo = J, t) : (t = i(t, n), t.return = e, t._debugInfo = J, t);
			}
			function d(e, t, n) {
				if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = zr("" + t, e.mode, n), t.return = e, t._debugOwner = e, t._debugTask = e._debugTask, t._debugInfo = J, t;
				if (typeof t == "object" && t) {
					switch (t.$$typeof) {
						case Dm: return n = Lr(t, e.mode, n), aa(n, t), n.return = e, e = ta(t._debugInfo), n._debugInfo = J, J = e, n;
						case Om: return t = Vr(t, e.mode, n), t.return = e, t._debugInfo = J, t;
						case Rm:
							var r = ta(t._debugInfo);
							return t = Zi(t), e = d(e, t, n), J = r, e;
					}
					if (Km(t) || pe(t)) return n = Rr(t, e.mode, n, null), n.return = e, n._debugOwner = e, n._debugTask = e._debugTask, e = ta(t._debugInfo), n._debugInfo = J, J = e, n;
					if (typeof t.then == "function") return r = ta(t._debugInfo), e = d(e, ia(t), n), J = r, e;
					if (t.$$typeof === Nm) return d(e, gi(e, t), n);
					sa(e, t);
				}
				return typeof t == "function" && la(e, t), typeof t == "symbol" && da(e, t), null;
			}
			function f(e, t, n, r) {
				var i = t === null ? null : t.key;
				if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? s(e, t, "" + n, r) : null;
				if (typeof n == "object" && n) {
					switch (n.$$typeof) {
						case Dm: return n.key === i ? (i = ta(n._debugInfo), e = c(e, t, n, r), J = i, e) : null;
						case Om: return n.key === i ? l(e, t, n, r) : null;
						case Rm: return i = ta(n._debugInfo), n = Zi(n), e = f(e, t, n, r), J = i, e;
					}
					if (Km(n) || pe(n)) return i === null ? (i = ta(n._debugInfo), e = u(e, t, n, r, null), J = i, e) : null;
					if (typeof n.then == "function") return i = ta(n._debugInfo), e = f(e, t, ia(n), r), J = i, e;
					if (n.$$typeof === Nm) return f(e, t, gi(e, n), r);
					sa(e, n);
				}
				return typeof n == "function" && la(e, n), typeof n == "symbol" && da(e, n), null;
			}
			function p(e, t, n, r, i) {
				if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, s(t, e, "" + r, i);
				if (typeof r == "object" && r) {
					switch (r.$$typeof) {
						case Dm: return n = e.get(r.key === null ? n : r.key) || null, e = ta(r._debugInfo), t = c(t, n, r, i), J = e, t;
						case Om: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
						case Rm:
							var a = ta(r._debugInfo);
							return r = Zi(r), t = p(e, t, n, r, i), J = a, t;
					}
					if (Km(r) || pe(r)) return n = e.get(n) || null, e = ta(r._debugInfo), t = u(t, n, r, i, null), J = e, t;
					if (typeof r.then == "function") return a = ta(r._debugInfo), t = p(e, t, n, ia(r), i), J = a, t;
					if (r.$$typeof === Nm) return p(e, t, n, gi(t, r), i);
					sa(t, r);
				}
				return typeof r == "function" && la(t, r), typeof r == "symbol" && da(t, r), null;
			}
			function h(e, t, n, r) {
				if (typeof n != "object" || !n) return r;
				switch (n.$$typeof) {
					case Dm:
					case Om:
						m(e, t, n);
						var i = n.key;
						if (typeof i != "string") break;
						if (r === null) {
							r = /* @__PURE__ */ new Set(), r.add(i);
							break;
						}
						if (!r.has(i)) {
							r.add(i);
							break;
						}
						M(t, function() {
							console.error("Encountered two children with the same key, `%s`. Keys should be unique so that components maintain their identity across updates. Non-unique keys may cause children to be duplicated and/or omitted — the behavior is unsupported and could change in a future version.", i);
						});
						break;
					case Rm: n = Zi(n), h(e, t, n, r);
				}
				return r;
			}
			function _(i, o, s, c) {
				for (var l = null, u = null, m = null, g = o, _ = o = 0, v = null; g !== null && _ < s.length; _++) {
					g.index > _ ? (v = g, g = null) : v = g.sibling;
					var y = f(i, g, s[_], c);
					if (y === null) {
						g === null && (g = v);
						break;
					}
					l = h(i, y, s[_], l), e && g && y.alternate === null && t(i, g), o = a(y, o, _), m === null ? u = y : m.sibling = y, m = y, g = v;
				}
				if (_ === s.length) return n(i, g), G && Ur(i, _), u;
				if (g === null) {
					for (; _ < s.length; _++) g = d(i, s[_], c), g !== null && (l = h(i, g, s[_], l), o = a(g, o, _), m === null ? u = g : m.sibling = g, m = g);
					return G && Ur(i, _), u;
				}
				for (g = r(g); _ < s.length; _++) v = p(g, i, _, s[_], c), v !== null && (l = h(i, v, s[_], l), e && (y = v.alternate, y !== null && g.delete(y.key === null ? _ : y.key)), o = a(v, o, _), m === null ? u = v : m.sibling = v, m = v);
				return e && g.forEach(function(e) {
					return t(i, e);
				}), G && Ur(i, _), u;
			}
			function v(i, o, s, c) {
				if (s == null) throw Error("An iterable object provided no iterator.");
				for (var l = null, u = null, m = o, g = o = 0, _ = null, v = null, y = s.next(); m !== null && !y.done; g++, y = s.next()) {
					m.index > g ? (_ = m, m = null) : _ = m.sibling;
					var b = f(i, m, y.value, c);
					if (b === null) {
						m === null && (m = _);
						break;
					}
					v = h(i, b, y.value, v), e && m && b.alternate === null && t(i, m), o = a(b, o, g), u === null ? l = b : u.sibling = b, u = b, m = _;
				}
				if (y.done) return n(i, m), G && Ur(i, g), l;
				if (m === null) {
					for (; !y.done; g++, y = s.next()) m = d(i, y.value, c), m !== null && (v = h(i, m, y.value, v), o = a(m, o, g), u === null ? l = m : u.sibling = m, u = m);
					return G && Ur(i, g), l;
				}
				for (m = r(m); !y.done; g++, y = s.next()) _ = p(m, i, g, y.value, c), _ !== null && (v = h(i, _, y.value, v), e && (y = _.alternate, y !== null && m.delete(y.key === null ? g : y.key)), o = a(_, o, g), u === null ? l = _ : u.sibling = _, u = _);
				return e && m.forEach(function(e) {
					return t(i, e);
				}), G && Ur(i, g), l;
			}
			function y(e, r, a, s) {
				if (typeof a == "object" && a && a.type === km && a.key === null && a.props.ref === void 0 && (ra(a, null, e), a = a.props.children), typeof a == "object" && a) {
					switch (a.$$typeof) {
						case Dm:
							var c = ta(a._debugInfo);
							e: {
								for (var l = a.key; r !== null;) {
									if (r.key === l) {
										if (l = a.type, l === km) {
											if (r.tag === 7) {
												n(e, r.sibling), s = i(r, a.props.children), aa(s, a), s.return = e, s._debugOwner = a._owner, s._debugInfo = J, ra(a, s, e), e = s;
												break e;
											}
										} else if (r.elementType === l || kr(r, a) || typeof l == "object" && l && l.$$typeof === Rm && Zi(l) === r.type) {
											n(e, r.sibling), s = i(r, a.props), aa(s, a), s.return = e, s._debugOwner = a._owner, s._debugInfo = J, e = s;
											break e;
										}
										n(e, r);
										break;
									}
									t(e, r), r = r.sibling;
								}
								a.type === km ? (s = Rr(a.props.children, e.mode, s, a.key), aa(s, a), s.return = e, s._debugOwner = e, s._debugTask = e._debugTask, s._debugInfo = J, ra(a, s, e), e = s) : (s = Lr(a, e.mode, s), aa(s, a), s.return = e, s._debugInfo = J, e = s);
							}
							return e = o(e), J = c, e;
						case Om:
							e: {
								for (c = a, a = c.key; r !== null;) {
									if (r.key === a) {
										if (r.tag === 4 && r.stateNode.containerInfo === c.containerInfo && r.stateNode.implementation === c.implementation) {
											n(e, r.sibling), s = i(r, c.children || []), s.return = e, e = s;
											break e;
										}
										n(e, r);
										break;
									}
									t(e, r), r = r.sibling;
								}
								s = Vr(c, e.mode, s), s.return = e, e = s;
							}
							return o(e);
						case Rm: return c = ta(a._debugInfo), a = Zi(a), e = y(e, r, a, s), J = c, e;
					}
					if (Km(a)) return _(e, r, a, s);
					if (pe(a)) {
						if (c = a, a = pe(c), typeof a != "function") throw Error("An object is not an iterable. This error is likely caused by a bug in React. Please file an issue.");
						return l = a.call(c), l === c ? (e.tag !== 0 || Object.prototype.toString.call(e.type) !== "[object GeneratorFunction]" || Object.prototype.toString.call(l) !== "[object Generator]") && (ty || console.error("Using Iterators as children is unsupported and will likely yield unexpected results because enumerating a generator mutates it. You may convert it to an array with `Array.from()` or the `[...spread]` operator before rendering. You can also use an Iterable that can iterate multiple times over the same items."), ty = !0) : c.entries !== a || ey || (console.error("Using Maps as children is not supported. Use an array of keyed ReactElements instead."), ey = !0), v(e, r, l, s);
					}
					if (typeof a.then == "function") return c = ta(a._debugInfo), e = y(e, r, ia(a), s), J = c, e;
					if (a.$$typeof === Nm) return y(e, r, gi(e, a), s);
					sa(e, a);
				}
				return typeof a == "string" && a !== "" || typeof a == "number" || typeof a == "bigint" ? (c = "" + a, r !== null && r.tag === 6 ? (n(e, r.sibling), s = i(r, c), s.return = e, e = s) : (n(e, r), s = zr(c, e.mode, s), s.return = e, s._debugOwner = e, s._debugTask = e._debugTask, s._debugInfo = J, e = s), o(e)) : (typeof a == "function" && la(e, a), typeof a == "symbol" && da(e, a), n(e, r));
			}
			return function(e, t, n, r) {
				var i = J;
				J = null;
				try {
					$v = 0;
					var a = y(e, t, n, r);
					return Qv = null, a;
				} catch (t) {
					if (t === Uv || t === Gv) throw t;
					var o = g(29, t, null, e.mode);
					o.lanes = r, o.return = e;
					var s = o._debugInfo = J;
					if (o._debugOwner = e._debugOwner, o._debugTask = e._debugTask, s != null) {
						for (var c = s.length - 1; 0 <= c; c--) if (typeof s[c].stack == "string") {
							o._debugOwner = s[c], o._debugTask = s[c].debugTask;
							break;
						}
					}
					return o;
				} finally {
					J = i;
				}
			};
		}
		function pa(e, t) {
			var n = Km(e);
			return e = !n && typeof pe(e) == "function", n || e ? (n = n ? "array" : "iterable", console.error("A nested %s was passed to row #%s in <SuspenseList />. Wrap it in an additional SuspenseList to configure its revealOrder: <SuspenseList revealOrder=...> ... <SuspenseList revealOrder=...>{%s}</SuspenseList> ... </SuspenseList>", n, t, n), !1) : !0;
		}
		function ma(e) {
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
		function ha(e, t) {
			e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
				baseState: e.baseState,
				firstBaseUpdate: e.firstBaseUpdate,
				lastBaseUpdate: e.lastBaseUpdate,
				shared: e.shared,
				callbacks: null
			});
		}
		function ga(e) {
			return {
				lane: e,
				tag: sy,
				payload: null,
				callback: null,
				next: null
			};
		}
		function _a(e, t, n) {
			var r = e.updateQueue;
			if (r === null) return null;
			if (r = r.shared, py === r && !fy) {
				var i = E(e);
				console.error("An update (setState, replaceState, or forceUpdate) was scheduled from inside an update function. Update functions should be pure, with zero side-effects. Consider using componentDidUpdate or a callback.\n\nPlease update the following component: %s", i), fy = !0;
			}
			return (Z & i4) === r4 ? (Cr(e, r, t, n), Dr(e)) : (i = r.pending, i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = Dr(e), Er(e, null, n), t);
		}
		function va(e, t, n) {
			if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
				var r = t.lanes;
				r &= e.pendingLanes, n |= r, t.lanes = n, qe(e, n);
			}
		}
		function ya(e, t) {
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
		function ba() {
			if (my) {
				var e = dv;
				if (e !== null) throw e;
			}
		}
		function xa(e, t, n, r) {
			my = !1;
			var i = e.updateQueue;
			dy = !1, py = i.shared;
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
					if (p ? ($ & f) === f : (r & f) === f) {
						f !== 0 && f === uv && (my = !0), u !== null && (u = u.next = {
							lane: 0,
							tag: s.tag,
							payload: s.payload,
							callback: null,
							next: null
						});
						e: {
							f = e;
							var m = s, h = t, g = n;
							switch (m.tag) {
								case cy:
									if (m = m.payload, typeof m == "function") {
										m0 = !0;
										var _ = m.call(g, d, h);
										if (f.mode & H1) {
											Fe(!0);
											try {
												m.call(g, d, h);
											} finally {
												Fe(!1);
											}
										}
										m0 = !1, d = _;
										break e;
									}
									d = m;
									break e;
								case uy: f.flags = f.flags & -65537 | 128;
								case sy:
									if (_ = m.payload, typeof _ == "function") {
										if (m0 = !0, m = _.call(g, d, h), f.mode & H1) {
											Fe(!0);
											try {
												_.call(g, d, h);
											} finally {
												Fe(!1);
											}
										}
										m0 = !1;
									} else m = _;
									if (m == null) break e;
									d = z({}, d, m);
									break e;
								case ly: dy = !0;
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
				u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), j4 |= o, e.lanes = o, e.memoizedState = d;
			}
			py = null;
		}
		function Sa(e, t) {
			if (typeof e != "function") throw Error("Invalid argument passed as callback. Expected a function. Instead received: " + e);
			e.call(t);
		}
		function Ca(e, t) {
			var n = e.shared.hiddenCallbacks;
			if (n !== null) for (e.shared.hiddenCallbacks = null, e = 0; e < n.length; e++) Sa(n[e], t);
		}
		function wa(e, t) {
			var n = e.callbacks;
			if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) Sa(n[e], t);
		}
		function Ta(e, t) {
			var n = k4;
			O(gy, n, e), O(hy, t, e), k4 = n | t.baseLanes;
		}
		function Ea(e) {
			O(gy, k4, e), O(hy, hy.current, e);
		}
		function Da(e) {
			k4 = gy.current, D(hy, e), D(gy, e);
		}
		function Oa(e) {
			var t = e.alternate;
			O(xy, xy.current & yy, e), O(_y, e, e), vy === null && (t === null || hy.current !== null || t.memoizedState !== null) && (vy = e);
		}
		function ka(e) {
			O(xy, xy.current, e), O(_y, e, e), vy === null && (vy = e);
		}
		function Aa(e) {
			e.tag === 22 ? (O(xy, xy.current, e), O(_y, e, e), vy === null && (vy = e)) : ja(e);
		}
		function ja(e) {
			O(xy, xy.current, e), O(_y, _y.current, e);
		}
		function Ma(e) {
			D(_y, e), vy === e && (vy = null), D(xy, e);
		}
		function Na(e, t) {
			O(_y, _y.current, e), O(xy, t, e);
		}
		function Pa(e) {
			D(xy, e), D(_y, e), vy === e && (vy = null);
		}
		function Fa(e) {
			for (var t = e; t !== null;) {
				if (t.tag === 13) {
					var n = t.memoizedState;
					if (n !== null && (n = n.dehydrated, n === null || tp(n) || np(n))) return t;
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
		function I() {
			var e = X;
			Uy === null ? Uy = [e] : Uy.push(e);
		}
		function L() {
			var e = X;
			if (Uy !== null && (Wy++, Uy[Wy] !== e)) {
				var t = E(Y);
				if (!Oy.has(t) && (Oy.add(t), Uy !== null)) {
					for (var n = "", r = 0; r <= Wy; r++) {
						var i = Uy[r], a = r === Wy ? e : i;
						for (i = r + 1 + ". " + i; 30 > i.length;) i += " ";
						i += a + "\n", n += i;
					}
					console.error("React has detected a change in the order of Hooks called by %s. This will lead to bugs and errors if not fixed. For more information, read the Rules of Hooks: https://react.dev/link/rules-of-hooks\n\n   Previous render            Next render\n   ------------------------------------------------------\n%s   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n", t, n);
				}
			}
		}
		function Ia(e) {
			e == null || Km(e) || console.error("%s received a final argument that is not an array (instead, received `%s`). When specified, the final argument must be an array.", X, typeof e);
		}
		function La() {
			var e = E(Y);
			jy.has(e) || (jy.add(e), console.error("ReactDOM.useFormState has been renamed to React.useActionState. Please update %s to use React.useActionState.", e));
		}
		function Ra() {
			throw Error("Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem.");
		}
		function za(e, t) {
			if (Gy) return !1;
			if (t === null) return console.error("%s received a final argument during this render, but not during the previous render. Even though the final argument is optional, its type cannot change between renders.", X), !1;
			e.length !== t.length && console.error("The final argument passed to %s changed size between renders. The order and size of this array must remain constant.\n\nPrevious: %s\nIncoming: %s", X, "[" + t.join(", ") + "]", "[" + e.join(", ") + "]");
			for (var n = 0; n < t.length && n < e.length; n++) if (!K_(e[n], t[n])) return !1;
			return !0;
		}
		function Ba(e, t, n, r, i, a) {
			My = a, Y = t, Uy = e === null ? null : e._debugHookTypes, Wy = -1, Gy = e !== null && e.type !== t.type, (Object.prototype.toString.call(n) === "[object AsyncFunction]" || Object.prototype.toString.call(n) === "[object AsyncGeneratorFunction]") && (a = E(Y), Ay.has(a) || (Ay.add(a), console.error("%s is an async Client Component. Only Server Components can be async at the moment. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.", a === null ? "An unknown Component" : "<" + a + ">"))), t.memoizedState = null, t.updateQueue = null, t.lanes = 0, B.H = e !== null && e.memoizedState !== null ? Yy : Uy === null ? qy : Jy, Ly = a = (t.mode & H1) !== U;
			var o = Ev(n, r, i);
			if (Ly = !1, Iy && (o = Ha(t, n, r, i)), a) {
				Fe(!0);
				try {
					o = Ha(t, n, r, i);
				} finally {
					Fe(!1);
				}
			}
			return Va(e, t), o;
		}
		function Va(e, t) {
			t._debugHookTypes = Uy, t.dependencies === null ? By !== null && (t.dependencies = {
				lanes: 0,
				firstContext: null,
				_debugThenableState: By
			}) : t.dependencies._debugThenableState = By;
			var n = By;
			if (qv !== null && ea(qv, t) && (n !== null || Jv === null || Yv || (Yv = !0, console.error(Jv)), Jv = qv = null), B.H = Ky, n = Ny !== null && Ny.next !== null, My = 0, Uy = X = Py = Ny = Y = null, Wy = -1, e !== null && (e.flags & 0x47f00000) != (t.flags & 0x47f00000) && console.error("Internal React error: Expected static flag was missing. Please notify the React team."), Fy = !1, zy = 0, By = null, n) throw Error("Rendered fewer hooks than expected. This may be caused by an accidental early return statement.");
			e === null || h2 || (e = e.dependencies, e !== null && pi(e) && (h2 = !0)), Zv ? (Zv = !1, e = !0) : e = !1, e && (t = E(t) || "Unknown", ky.has(t) || Ay.has(t) || (ky.add(t), console.error("`use` was called from inside a try/catch block. This is not allowed and can lead to unexpected behavior. To handle errors triggered by `use`, wrap your component in a error boundary.")));
		}
		function Ha(e, t, n, r) {
			Y = e;
			var i = 0;
			do {
				if (Iy && (By = null), zy = 0, Iy = !1, i >= Hy) throw Error("Too many re-renders. React limits the number of renders to prevent an infinite loop.");
				if (i += 1, Gy = !1, Py = Ny = null, e.updateQueue != null) {
					var a = e.updateQueue;
					a.lastEffect = null, a.events = null, a.stores = null, a.memoCache != null && (a.memoCache.index = 0);
				}
				Wy = -1, B.H = Xy, a = Ev(t, n, r);
			} while (Iy);
			return a;
		}
		function Ua() {
			var e = B.H, t = e.useState()[0];
			return t = typeof t.then == "function" ? Xa(t) : t, e = e.useState()[0], (Ny === null ? null : Ny.memoizedState) !== e && (Y.flags |= 1024), t;
		}
		function Wa() {
			var e = Ry !== 0;
			return Ry = 0, e;
		}
		function Ga(e, t, n) {
			t.updateQueue = e.updateQueue, t.flags = (t.mode & U1) === U ? t.flags & -2053 : t.flags & -805308421, e.lanes &= ~n;
		}
		function Ka(e) {
			if (Fy) {
				for (e = e.memoizedState; e !== null;) {
					var t = e.queue;
					t !== null && (t.pending = null), e = e.next;
				}
				Fy = !1;
			}
			My = 0, Uy = Py = Ny = Y = null, Wy = -1, X = null, Iy = !1, zy = Ry = 0, By = null;
		}
		function qa() {
			var e = {
				memoizedState: null,
				baseState: null,
				baseQueue: null,
				queue: null,
				next: null
			};
			return Py === null ? Y.memoizedState = Py = e : Py = Py.next = e, Py;
		}
		function Ja() {
			if (Ny === null) {
				var e = Y.alternate;
				e = e === null ? null : e.memoizedState;
			} else e = Ny.next;
			var t = Py === null ? Y.memoizedState : Py.next;
			if (t !== null) Py = t, Ny = e;
			else {
				if (e === null) throw Y.alternate === null ? Error("Update hook called on initial render. This is likely a bug in React. Please file an issue.") : Error("Rendered more hooks than during the previous render.");
				Ny = e, e = {
					memoizedState: Ny.memoizedState,
					baseState: Ny.baseState,
					baseQueue: Ny.baseQueue,
					queue: Ny.queue,
					next: null
				}, Py === null ? Y.memoizedState = Py = e : Py = Py.next = e;
			}
			return Py;
		}
		function Ya() {
			return {
				lastEffect: null,
				events: null,
				stores: null,
				memoCache: null
			};
		}
		function Xa(e) {
			var t = zy;
			return zy += 1, By === null && (By = Ji()), e = Xi(By, e, t, Y), t = Y, (Py === null ? t.memoizedState : Py.next) === null && (t = t.alternate, B.H = t !== null && t.memoizedState !== null ? Yy : qy), e;
		}
		function Za(e) {
			if (typeof e == "object" && e) {
				if (typeof e.then == "function") return Xa(e);
				if (e.$$typeof === Um) return;
				if (e.$$typeof === Nm) return hi(e);
			}
			throw Error("An unsupported type was passed to use(): " + String(e));
		}
		function Qa(e) {
			var t = null, n = Y.updateQueue;
			if (n !== null && (t = n.memoCache), t == null) {
				var r = Y.alternate;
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
			}, n === null && (n = Ya(), Y.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0 || Gy) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = Vm;
			else n.length !== e && console.error("Expected a constant size argument for each invocation of useMemoCache. The previous cache was allocated with size %s but size %s was requested.", n.length, e);
			return t.index++, n;
		}
		function $a(e, t) {
			return typeof t == "function" ? t(e) : t;
		}
		function eo(e, t, n) {
			var r = qa();
			if (n !== void 0) {
				var i = n(t);
				if (Ly) {
					Fe(!0);
					try {
						n(t);
					} finally {
						Fe(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = ls.bind(null, Y, e), [r.memoizedState, e];
		}
		function to(e) {
			return no(Ja(), Ny, e);
		}
		function no(e, t, n) {
			var r = e.queue;
			if (r === null) throw Error("Should have a queue. You are likely calling Hooks conditionally, which is not allowed. (https://react.dev/link/invalid-hook-call)");
			r.lastRenderedReducer = n;
			var i = e.baseQueue, a = r.pending;
			if (a !== null) {
				if (i !== null) {
					var o = i.next;
					i.next = a.next, a.next = o;
				}
				t.baseQueue !== i && console.error("Internal error: Expected work-in-progress queue to be a clone. This is a bug in React."), t.baseQueue = i = a, r.pending = null;
			}
			if (a = e.baseState, i === null) e.memoizedState = a;
			else {
				t = i.next;
				var s = o = null, c = null, l = t, u = !1;
				do {
					var d = l.lane & -536870913;
					if (d === l.lane ? (My & d) === d : ($ & d) === d) {
						var f = l.revertLane;
						if (f === 0) c !== null && (c = c.next = {
							lane: 0,
							revertLane: 0,
							gesture: null,
							action: l.action,
							hasEagerState: l.hasEagerState,
							eagerState: l.eagerState,
							next: null
						}), d === uv && (u = !0);
						else if ((My & f) === f) {
							l = l.next, f === uv && (u = !0);
							continue;
						} else d = {
							lane: 0,
							revertLane: l.revertLane,
							gesture: null,
							action: l.action,
							hasEagerState: l.hasEagerState,
							eagerState: l.eagerState,
							next: null
						}, c === null ? (s = c = d, o = a) : c = c.next = d, Y.lanes |= f, j4 |= f;
						d = l.action, Ly && n(a, d), a = l.hasEagerState ? l.eagerState : n(a, d);
					} else f = {
						lane: d,
						revertLane: l.revertLane,
						gesture: l.gesture,
						action: l.action,
						hasEagerState: l.hasEagerState,
						eagerState: l.eagerState,
						next: null
					}, c === null ? (s = c = f, o = a) : c = c.next = f, Y.lanes |= d, j4 |= d;
					l = l.next;
				} while (l !== null && l !== t);
				if (c === null ? o = a : c.next = s, !K_(a, e.memoizedState) && (h2 = !0, u && (n = dv, n !== null))) throw n;
				e.memoizedState = a, e.baseState = o, e.baseQueue = c, r.lastRenderedState = a;
			}
			return i === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
		}
		function ro(e) {
			var t = Ja(), n = t.queue;
			if (n === null) throw Error("Should have a queue. You are likely calling Hooks conditionally, which is not allowed. (https://react.dev/link/invalid-hook-call)");
			n.lastRenderedReducer = e;
			var r = n.dispatch, i = n.pending, a = t.memoizedState;
			if (i !== null) {
				n.pending = null;
				var o = i = i.next;
				do
					a = e(a, o.action), o = o.next;
				while (o !== i);
				K_(a, t.memoizedState) || (h2 = !0), t.memoizedState = a, t.baseQueue === null && (t.baseState = a), n.lastRenderedState = a;
			}
			return [a, r];
		}
		function io(e, t, n) {
			var r = Y, i = qa();
			if (G) {
				if (n === void 0) throw Error("Missing getServerSnapshot, which is required for server-rendered content. Will revert to client rendering.");
				var a = n();
				Dy || a === n() || (console.error("The result of getServerSnapshot should be cached to avoid an infinite loop"), Dy = !0);
			} else {
				if (a = t(), Dy || (n = t(), K_(a, n) || (console.error("The result of getSnapshot should be cached to avoid an infinite loop"), Dy = !0)), p4 === null) throw Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");
				$ & 127 || oo(r, t, a);
			}
			return i.memoizedState = a, n = {
				value: a,
				getSnapshot: t
			}, i.queue = n, Po(co.bind(null, r, n, e), [e]), r.flags |= 2048, Ao(Cy | Ey, { destroy: void 0 }, so.bind(null, r, n, a, t), null), a;
		}
		function ao(e, t, n) {
			var r = Y, i = Ja(), a = G;
			if (a) {
				if (n === void 0) throw Error("Missing getServerSnapshot, which is required for server-rendered content. Will revert to client rendering.");
				n = n();
			} else if (n = t(), !Dy) {
				var o = t();
				K_(n, o) || (console.error("The result of getSnapshot should be cached to avoid an infinite loop"), Dy = !0);
			}
			if ((o = !K_((Ny || i).memoizedState, n)) && (i.memoizedState = n, h2 = !0), i = i.queue, No(2048, Ey, co.bind(null, r, i, e), [e]), e = i.getSnapshot !== t || o || Py !== null && (Py.memoizedState.tag & Cy) !== Sy, Ao(e ? Cy | Ey : Ey, { destroy: void 0 }, so.bind(null, r, i, n, t), null), e) {
				if (r.flags |= 2048, p4 === null) throw Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");
				a || My & 127 || oo(r, t, n);
			}
			return n;
		}
		function oo(e, t, n) {
			e.flags |= 16384, e = {
				getSnapshot: t,
				value: n
			}, t = Y.updateQueue, t === null ? (t = Ya(), Y.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
		}
		function so(e, t, n, r) {
			t.value = n, t.getSnapshot = r, lo(t) && uo(e);
		}
		function co(e, t, n) {
			return n(function() {
				lo(t) && (Ci(2, "updateSyncExternalStore()", e), uo(e));
			});
		}
		function lo(e) {
			var t = e.getSnapshot;
			e = e.value;
			try {
				var n = t();
				return !K_(e, n);
			} catch {
				return !0;
			}
		}
		function uo(e) {
			var t = Tr(e, 2);
			t !== null && tu(t, e, 2);
		}
		function fo(e) {
			var t = qa();
			if (typeof e == "function") {
				var n = e;
				if (e = n(), Ly) {
					Fe(!0);
					try {
						n();
					} finally {
						Fe(!1);
					}
				}
			}
			return t.memoizedState = t.baseState = e, t.queue = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: $a,
				lastRenderedState: e
			}, t;
		}
		function po(e) {
			e = fo(e);
			var t = e.queue, n = us.bind(null, Y, t);
			return t.dispatch = n, [e.memoizedState, n];
		}
		function mo(e) {
			var t = qa();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = fs.bind(null, Y, !0, n), n.dispatch = t, [e, t];
		}
		function ho(e, t) {
			return go(Ja(), Ny, e, t);
		}
		function go(e, t, n, r) {
			return e.baseState = n, no(e, Ny, typeof r == "function" ? r : $a);
		}
		function _o(e, t) {
			var n = Ja();
			return Ny === null ? (n.baseState = e, [e, n.queue.dispatch]) : go(n, Ny, e, t);
		}
		function vo(e, t, n, r, i) {
			if (ps(e)) throw Error("Cannot update action state while rendering.");
			if (e = t.action, e !== null) {
				var a = {
					payload: i,
					action: e,
					next: null,
					isTransition: !0,
					status: "pending",
					value: null,
					reason: null,
					listeners: [],
					then: function(e) {
						a.listeners.push(e);
					}
				};
				B.T === null ? a.isTransition = !1 : n(!0), r(a), n = t.pending, n === null ? (a.next = t.pending = a, yo(t, a)) : (a.next = n.next, t.pending = n.next = a);
			}
		}
		function yo(e, t) {
			var n = t.action, r = t.payload, i = e.state;
			if (t.isTransition) {
				var a = B.T, o = {};
				o.types = a === null ? null : a.types, o._updatedFibers = /* @__PURE__ */ new Set(), B.T = o;
				try {
					var s = n(i, r), c = B.S;
					c !== null && c(o, s), bo(e, t, s);
				} catch (n) {
					So(e, t, n);
				} finally {
					a !== null && o.types !== null && (a.types !== null && a.types !== o.types && console.error("We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React."), a.types = o.types), B.T = a, a === null && o._updatedFibers && (e = o._updatedFibers.size, o._updatedFibers.clear(), 10 < e && console.warn("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."));
				}
			} else try {
				o = n(i, r), bo(e, t, o);
			} catch (n) {
				So(e, t, n);
			}
		}
		function bo(e, t, n) {
			typeof n == "object" && n && typeof n.then == "function" ? (B.asyncTransitions++, n.then(Zo, Zo), n.then(function(n) {
				xo(e, t, n);
			}, function(n) {
				return So(e, t, n);
			}), t.isTransition || console.error("An async function with useActionState was called outside of a transition. This is likely not what you intended (for example, isPending will not update correctly). Either call the returned function inside startTransition, or pass it to an `action` or `formAction` prop.")) : xo(e, t, n);
		}
		function xo(e, t, n) {
			t.status = "fulfilled", t.value = n, Co(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, yo(e, n)));
		}
		function So(e, t, n) {
			var r = e.pending;
			if (e.pending = null, r !== null) {
				r = r.next;
				do
					t.status = "rejected", t.reason = n, Co(t), t = t.next;
				while (t !== r);
			}
			e.action = null;
		}
		function Co(e) {
			e = e.listeners;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
		function wo(e, t) {
			return t;
		}
		function To(e, t) {
			if (G) {
				var n = p4.formState;
				if (n !== null) {
					e: {
						var r = Y;
						if (G) {
							if (r0) {
								t: {
									for (var i = r0, a = s0; i.nodeType !== 8;) if (!a || (i = ip(i.nextSibling), i === null)) {
										i = null;
										break t;
									}
									a = i.data, i = a === p6 || a === m6 ? i : null;
								}
								if (i) {
									r0 = ip(i.nextSibling), r = i.data === p6;
									break e;
								}
							}
							$r(r);
						}
						r = !1;
					}
					r && (t = n[0]);
				}
			}
			return n = qa(), n.memoizedState = n.baseState = t, r = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: wo,
				lastRenderedState: t
			}, n.queue = r, n = us.bind(null, Y, r), r.dispatch = n, r = fo(!1), a = fs.bind(null, Y, !1, r.queue), r = qa(), i = {
				state: t,
				dispatch: null,
				action: e,
				pending: null
			}, r.queue = i, n = vo.bind(null, Y, i, a, n), i.dispatch = n, r.memoizedState = e, [
				t,
				n,
				!1
			];
		}
		function Eo(e) {
			return Do(Ja(), Ny, e);
		}
		function Do(e, t, n) {
			if (t = no(e, t, wo)[0], e = to($a)[0], typeof t == "object" && t && typeof t.then == "function") try {
				var r = Xa(t);
			} catch (e) {
				throw e === Uv ? Gv : e;
			}
			else r = t;
			t = Ja();
			var i = t.queue, a = i.dispatch;
			return n !== t.memoizedState && (Y.flags |= 2048, Ao(Cy | Ey, { destroy: void 0 }, Oo.bind(null, i, n), null)), [
				r,
				a,
				e
			];
		}
		function Oo(e, t) {
			e.action = t;
		}
		function ko(e) {
			var t = Ja(), n = Ny;
			if (n !== null) return Do(t, n, e);
			Ja(), t = t.memoizedState, n = Ja();
			var r = n.queue.dispatch;
			return n.memoizedState = e, [
				t,
				r,
				!1
			];
		}
		function Ao(e, t, n, r) {
			return e = {
				tag: e,
				create: n,
				deps: r,
				inst: t,
				next: null
			}, t = Y.updateQueue, t === null && (t = Ya(), Y.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
		}
		function jo(e) {
			var t = qa();
			return e = { current: e }, t.memoizedState = e;
		}
		function Mo(e, t, n, r) {
			var i = qa();
			Y.flags |= e, i.memoizedState = Ao(Cy | t, { destroy: void 0 }, n, r === void 0 ? null : r);
		}
		function No(e, t, n, r) {
			var i = Ja();
			r = r === void 0 ? null : r;
			var a = i.memoizedState.inst;
			Ny !== null && r !== null && za(r, Ny.memoizedState.deps) ? i.memoizedState = Ao(t, a, n, r) : (Y.flags |= e, i.memoizedState = Ao(Cy | t, a, n, r));
		}
		function Po(e, t) {
			(Y.mode & U1) === U ? Mo(8390656, Ey, e, t) : Mo(545261568, Ey, e, t);
		}
		function Fo(e) {
			Y.flags |= 4;
			var t = Y.updateQueue;
			if (t === null) t = Ya(), Y.updateQueue = t, t.events = [e];
			else {
				var n = t.events;
				n === null ? t.events = [e] : n.push(e);
			}
		}
		function Io(e) {
			var t = qa(), n = { impl: e };
			return t.memoizedState = n, function() {
				if ((Z & i4) !== r4) throw Error("A function wrapped in useEffectEvent can't be called during rendering.");
				return n.impl.apply(void 0, arguments);
			};
		}
		function Lo(e) {
			var t = Ja().memoizedState;
			return Fo({
				ref: t,
				nextImpl: e
			}), function() {
				if ((Z & i4) !== r4) throw Error("A function wrapped in useEffectEvent can't be called during rendering.");
				return t.impl.apply(void 0, arguments);
			};
		}
		function Ro(e, t) {
			var n = 4194308;
			return (Y.mode & U1) !== U && (n |= 268435456), Mo(n, Ty, e, t);
		}
		function zo(e, t) {
			if (typeof t == "function") {
				e = e();
				var n = t(e);
				return function() {
					typeof n == "function" ? n() : t(null);
				};
			}
			if (t != null) return t.hasOwnProperty("current") || console.error("Expected useImperativeHandle() first argument to either be a ref callback or React.createRef() object. Instead received: %s.", "an object with keys {" + Object.keys(t).join(", ") + "}"), e = e(), t.current = e, function() {
				t.current = null;
			};
		}
		function Bo(e, t, n) {
			typeof t != "function" && console.error("Expected useImperativeHandle() second argument to be a function that creates a handle. Instead received: %s.", t === null ? "null" : typeof t), n = n == null ? null : n.concat([e]);
			var r = 4194308;
			(Y.mode & U1) !== U && (r |= 268435456), Mo(r, Ty, zo.bind(null, t, e), n);
		}
		function Vo(e, t, n) {
			typeof t != "function" && console.error("Expected useImperativeHandle() second argument to be a function that creates a handle. Instead received: %s.", t === null ? "null" : typeof t), n = n == null ? null : n.concat([e]), No(4, Ty, zo.bind(null, t, e), n);
		}
		function Ho(e, t) {
			return qa().memoizedState = [e, t === void 0 ? null : t], e;
		}
		function Uo(e, t) {
			var n = Ja();
			t = t === void 0 ? null : t;
			var r = n.memoizedState;
			return t !== null && za(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
		}
		function Wo(e, t) {
			var n = qa();
			t = t === void 0 ? null : t;
			var r = e();
			if (Ly) {
				Fe(!0);
				try {
					e();
				} finally {
					Fe(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		}
		function Go(e, t) {
			var n = Ja();
			t = t === void 0 ? null : t;
			var r = n.memoizedState;
			if (t !== null && za(t, r[1])) return r[0];
			if (r = e(), Ly) {
				Fe(!0);
				try {
					e();
				} finally {
					Fe(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		}
		function Ko(e, t) {
			return Yo(qa(), e, t);
		}
		function qo(e, t) {
			return Xo(Ja(), Ny.memoizedState, e, t);
		}
		function Jo(e, t) {
			var n = Ja();
			return Ny === null ? Yo(n, e, t) : Xo(n, Ny.memoizedState, e, t);
		}
		function Yo(e, t, n) {
			return n === void 0 || My & 0x40000000 && !($ & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = $l(), Y.lanes |= e, j4 |= e, n);
		}
		function Xo(e, t, n, r) {
			return K_(n, t) ? n : hy.current === null ? !(My & 106) || My & 0x40000000 && !($ & 261930) ? (h2 = !0, e.memoizedState = n) : (e = $l(), Y.lanes |= e, j4 |= e, t) : (e = Yo(e, n, r), K_(e, t) || (h2 = !0), e);
		}
		function Zo() {
			B.asyncTransitions--;
		}
		function Qo(e, t, n, r, i) {
			var a = qm.p;
			qm.p = a !== 0 && a < Vh ? a : Vh;
			var o = B.T, s = {};
			s.types = o === null ? null : o.types, s._updatedFibers = /* @__PURE__ */ new Set(), B.T = s, fs(e, !1, t, n);
			try {
				var c = i(), l = B.S;
				if (l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function") {
					B.asyncTransitions++, c.then(Zo, Zo);
					var u = Wi(c, r);
					ds(e, t, u, Ql(e));
				} else ds(e, t, r, Ql(e));
			} catch (n) {
				ds(e, t, {
					then: function() {},
					status: "rejected",
					reason: n
				}, Ql(e));
			} finally {
				qm.p = a, o !== null && s.types !== null && (o.types !== null && o.types !== s.types && console.error("We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React."), o.types = s.types), B.T = o, o === null && s._updatedFibers && (e = s._updatedFibers.size, s._updatedFibers.clear(), 10 < e && console.warn("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."));
			}
		}
		function $o(e, t, n, r) {
			if (e.tag !== 5) throw Error("Expected the form instance to be a HostComponent. This is a bug in React.");
			var i = es(e).queue;
			wi(e), Qo(e, i, t, Q6, n === null ? p : function() {
				return ts(e), n(r);
			});
		}
		function es(e) {
			var t = e.memoizedState;
			if (t !== null) return t;
			t = {
				memoizedState: Q6,
				baseState: Q6,
				baseQueue: null,
				queue: {
					pending: null,
					lanes: 0,
					dispatch: null,
					lastRenderedReducer: $a,
					lastRenderedState: Q6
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
					lastRenderedReducer: $a,
					lastRenderedState: n
				},
				next: null
			}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
		}
		function ts(e) {
			B.T === null && console.error("requestFormReset was called outside a transition or action. To fix, move to an action, or wrap with startTransition.");
			var t = es(e);
			t.next === null && (t = e.alternate.memoizedState), ds(e, t.next.queue, {}, Ql(e));
		}
		function ns() {
			var e = fo(!1);
			return e = Qo.bind(null, Y, e.queue, !0, !1), qa().memoizedState = e, [!1, e];
		}
		function rs() {
			var e = to($a)[0], t = Ja().memoizedState;
			return [typeof e == "boolean" ? e : Xa(e), t];
		}
		function is() {
			var e = ro($a)[0], t = Ja().memoizedState;
			return [typeof e == "boolean" ? e : Xa(e), t];
		}
		function as() {
			return hi($6);
		}
		function os() {
			var e = qa(), t = p4.identifierPrefix;
			if (G) {
				var n = t0, r = e0;
				n = (r & ~(1 << 32 - Ph(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Ry++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = Vy++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		}
		function ss() {
			return qa().memoizedState = cs.bind(null, Y);
		}
		function cs(e, t) {
			for (var n = e.return; n !== null;) {
				switch (n.tag) {
					case 24:
					case 3:
						var r = Ql(n), i = ga(r), a = _a(n, i, r);
						a !== null && (Ci(r, "refresh()", e), tu(a, n, r), va(a, n, r)), e = vi(), t != null && a !== null && console.error("The seed argument is not enabled outside experimental channels."), i.payload = { cache: e };
						return;
				}
				n = n.return;
			}
		}
		function ls(e, t, n) {
			var r = arguments;
			typeof r[3] == "function" && console.error("State updates from the useState() and useReducer() Hooks don't support the second callback argument. To execute a side effect after rendering, declare it in the component body with useEffect()."), r = Ql(e);
			var i = {
				lane: r,
				revertLane: 0,
				gesture: null,
				action: n,
				hasEagerState: !1,
				eagerState: null,
				next: null
			};
			ps(e) ? ms(t, i) : (i = wr(e, t, i, r), i !== null && (Ci(r, "dispatch()", e), tu(i, e, r), hs(i, t, r)));
		}
		function us(e, t, n) {
			var r = arguments;
			typeof r[3] == "function" && console.error("State updates from the useState() and useReducer() Hooks don't support the second callback argument. To execute a side effect after rendering, declare it in the component body with useEffect()."), r = Ql(e), ds(e, t, n, r) && Ci(r, "setState()", e);
		}
		function ds(e, t, n, r) {
			var i = {
				lane: r,
				revertLane: 0,
				gesture: null,
				action: n,
				hasEagerState: !1,
				eagerState: null,
				next: null
			};
			if (ps(e)) ms(t, i);
			else {
				var a = e.alternate;
				if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) {
					var o = B.H;
					B.H = Qy;
					try {
						var s = t.lastRenderedState, c = a(s, n);
						if (i.hasEagerState = !0, i.eagerState = c, K_(c, s)) return Cr(e, t, i, 0), p4 === null && Sr(), !1;
					} catch {} finally {
						B.H = o;
					}
				}
				if (n = wr(e, t, i, r), n !== null) return tu(n, e, r), hs(n, t, r), !0;
			}
			return !1;
		}
		function fs(e, t, n, r) {
			if (B.T === null && uv === 0 && console.error("An optimistic state update occurred outside a transition or action. To fix, move the update to an action, or wrap with startTransition."), r = {
				lane: 2,
				revertLane: cd(),
				gesture: null,
				action: r,
				hasEagerState: !1,
				eagerState: null,
				next: null
			}, ps(e)) {
				if (t) throw Error("Cannot update optimistic state while rendering.");
				console.error("Cannot call startTransition while rendering.");
			} else t = wr(e, n, r, 2), t !== null && (Ci(2, "setOptimistic()", e), tu(t, e, 2));
		}
		function ps(e) {
			var t = e.alternate;
			return e === Y || t !== null && t === Y;
		}
		function ms(e, t) {
			Iy = Fy = !0;
			var n = e.pending;
			n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
		}
		function hs(e, t, n) {
			if (n & 4194048) {
				var r = t.lanes;
				r &= e.pendingLanes, n |= r, t.lanes = n, qe(e, n);
			}
		}
		function gs(e) {
			if (e !== null && typeof e != "function") {
				var t = String(e);
				u2.has(t) || (u2.add(t), console.error("Expected the last optional `callback` argument to be a function. Instead received: %s.", e));
			}
		}
		function _s(e, t, n, r) {
			var i = e.memoizedState, a = n(r, i);
			if (e.mode & H1) {
				Fe(!0);
				try {
					a = n(r, i);
				} finally {
					Fe(!1);
				}
			}
			a === void 0 && (t = me(t) || "Component", o2.has(t) || (o2.add(t), console.error("%s.getDerivedStateFromProps(): A valid state object (or null) must be returned. You have returned undefined.", t))), i = a == null ? i : z({}, i, a), e.memoizedState = i, e.lanes === 0 && (e.updateQueue.baseState = i);
		}
		function vs(e, t, n, r, i, a, o) {
			var s = e.stateNode;
			if (typeof s.shouldComponentUpdate == "function") {
				if (n = s.shouldComponentUpdate(r, a, o), e.mode & H1) {
					Fe(!0);
					try {
						n = s.shouldComponentUpdate(r, a, o);
					} finally {
						Fe(!1);
					}
				}
				return n === void 0 && console.error("%s.shouldComponentUpdate(): Returned undefined instead of a boolean value. Make sure to return true or false.", me(t) || "Component"), n;
			}
			return t.prototype && t.prototype.isPureReactComponent ? !Wn(n, r) || !Wn(i, a) : !0;
		}
		function ys(e, t, n, r) {
			var i = t.state;
			typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== i && (e = E(e) || "Component", t2.has(e) || (t2.add(e), console.error("%s.componentWillReceiveProps(): Assigning directly to this.state is deprecated (except inside a component's constructor). Use setState instead.", e)), d2.enqueueReplaceState(t, t.state, null));
		}
		function bs(e, t) {
			var n = t;
			if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
			if (e = e.defaultProps) for (var i in n === t && (n = z({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
			return n;
		}
		function xs(e) {
			h1(e), console.warn("%s\n\n%s\n", f2 ? "An error occurred in the <" + f2 + "> component." : "An error occurred in one of your React components.", "Consider adding an error boundary to your tree to customize error handling behavior.\nVisit https://react.dev/link/error-boundaries to learn more about error boundaries.");
		}
		function Ss(e) {
			var t = f2 ? "The above error occurred in the <" + f2 + "> component." : "The above error occurred in one of your React components.", n = "React will try to recreate this component tree from scratch using the error boundary you provided, " + ((p2 || "Anonymous") + ".");
			if (typeof e == "object" && e && typeof e.environmentName == "string") {
				var r = e.environmentName;
				e = [
					"%o\n\n%s\n\n%s\n",
					e,
					t,
					n
				].slice(0), typeof e[0] == "string" ? e.splice(0, 1, eb + " " + e[0], tb, rb + r + rb, nb) : e.splice(0, 0, eb, tb, rb + r + rb, nb), e.unshift(console), r = ib.apply(console.error, e), r();
			} else console.error("%o\n\n%s\n\n%s\n", e, t, n);
		}
		function Cs(e) {
			h1(e);
		}
		function ws(e, t) {
			try {
				f2 = t.source ? E(t.source) : null, p2 = null;
				var n = t.value;
				B.actQueue === null ? (0, e.onUncaughtError)(n, { componentStack: t.stack }) : B.thrownErrors.push(n);
			} catch (e) {
				setTimeout(function() {
					throw e;
				});
			}
		}
		function Ts(e, t, n) {
			try {
				f2 = n.source ? E(n.source) : null, p2 = E(t), (0, e.onCaughtError)(n.value, {
					componentStack: n.stack,
					errorBoundary: t.tag === 1 ? t.stateNode : null
				});
			} catch (e) {
				setTimeout(function() {
					throw e;
				});
			}
		}
		function Es(e, t, n) {
			return n = ga(n), n.tag = uy, n.payload = { element: null }, n.callback = function() {
				M(t.source, ws, e, t);
			}, n;
		}
		function Ds(e) {
			return e = ga(e), e.tag = uy, e;
		}
		function Os(e, t, n, r) {
			var i = n.type.getDerivedStateFromError;
			if (typeof i == "function") {
				var a = r.value;
				e.payload = function() {
					return i(a);
				}, e.callback = function() {
					Ar(n), M(r.source, Ts, t, n, r);
				};
			}
			var o = n.stateNode;
			o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
				Ar(n), M(r.source, Ts, t, n, r), typeof i != "function" && (K4 === null ? K4 = /* @__PURE__ */ new Set([this]) : K4.add(this)), Pv(this, r), typeof i == "function" || !(n.lanes & 2) && console.error("%s: Error boundaries should implement getDerivedStateFromError(). In that method, return a state update to display an error message or fallback UI.", E(n) || "Unknown");
			});
		}
		function ks(e, t, n, r, i) {
			if (n.flags |= 32768, Nh && Xu(e, i), typeof r == "object" && r && typeof r.then == "function") {
				if (t = n.alternate, t !== null && fi(t, n, i, !0), G && (i0 = !0), n = _y.current, n !== null) {
					switch (n.tag) {
						case 31:
						case 13:
						case 19: return vy === null ? hu() : n.alternate === null && A4 === o4 && (A4 = l4), n.flags &= -257, n.flags |= 65536, n.lanes = i, r === Kv ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), Vu(e, r, i)), !1;
						case 22: return n.flags |= 65536, r === Kv ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
							transitions: null,
							markerInstances: null,
							retryQueue: /* @__PURE__ */ new Set([r])
						}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r)), Vu(e, r, i)), !1;
					}
					throw Error("Unexpected Suspense handler tag (" + n.tag + "). This is a bug in React.");
				}
				return Vu(e, r, i), hu(), !1;
			}
			if (G) return i0 = !0, t = _y.current, t === null ? (r !== c0 && ai(Hr(Error("There was an error while hydrating but React was able to recover by instead client rendering the entire root.", { cause: r }), n)), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, r = Hr(r, n), i = Es(e.stateNode, r, i), ya(e, i), A4 !== u4 && (A4 = c4)) : (t.tag === 19 && console.error("SuspenseList should never catch while hydrating. This is a bug in React."), !(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = i, r !== c0 && ai(Hr(Error("There was an error while hydrating but React was able to recover by instead client rendering from the nearest Suspense boundary.", { cause: r }), n))), !1;
			var a = Hr(Error("There was an error during concurrent rendering but React was able to recover by instead synchronously rendering the entire root.", { cause: r }), n);
			if (I4 === null ? I4 = [a] : I4.push(a), A4 !== u4 && (A4 = c4), t === null) return !0;
			r = Hr(r, n), n = t;
			do {
				switch (n.tag) {
					case 3: return n.flags |= 65536, e = i & -i, n.lanes |= e, e = Es(n.stateNode, r, e), ya(n, e), !1;
					case 1:
						if (t = n.type, a = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || a !== null && typeof a.componentDidCatch == "function" && (K4 === null || !K4.has(a)))) return n.flags |= 65536, i &= -i, n.lanes |= i, i = Ds(i), Os(i, e, n, r), ya(n, i), !1;
						break;
					case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
				}
				n = n.return;
			} while (n !== null);
			return !1;
		}
		function As(e, t, n, r) {
			t.child = e === null ? oy(t, null, n, r) : ay(t, e.child, n, r);
		}
		function js(e, t, n, r, i) {
			n = n.render;
			var a = Or(n);
			if (a !== n && (n = a, e !== null && (h2 = !0)), a = t.ref, "ref" in r) {
				var o = {};
				for (var s in r) s !== "ref" && (o[s] = r[s]);
			} else o = r;
			return mi(t), r = Ba(e, t, n, o, a, i), s = Wa(), e !== null && !h2 ? (Ga(e, t, i), ac(e, t, i)) : (G && s && Gr(t), t.flags |= 1, As(e, t, r, i), t.child);
		}
		function Ms(e, t, n, r, i) {
			if (e === null) {
				var a = n.type;
				return typeof a == "function" && !Nr(a) && a.defaultProps === void 0 && n.compare === null ? (n = Or(a), t.tag = 15, t.type = n, Gs(t, a), Ns(e, t, n, r, i)) : (e = Ir(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
			}
			if (a = e.child, !oc(e, i)) {
				var o = a.memoizedProps;
				if (n = n.compare, n = n === null ? Wn : n, n(o, r) && e.ref === t.ref) return ac(e, t, i);
			}
			return t.flags |= 1, e = Pr(a, r), e.ref = t.ref, e.return = t, t.child = e;
		}
		function Ns(e, t, n, r, i) {
			if (e !== null) {
				var a = e.memoizedProps;
				if (Wn(a, r) && e.ref === t.ref && t.type === e.type) {
					if (h2 = !1, t.pendingProps = r = a, oc(e, i)) e.flags & 131072 && (h2 = !0);
					else return t.lanes = e.lanes, ac(e, t, i);
				}
			}
			return Vs(e, t, n, r, i);
		}
		function Ps(e, t, n, r) {
			var i = r.children, a = e === null ? null : e.memoizedState;
			if (e === null && t.stateNode === null && (t.stateNode = {
				_visibility: N1,
				_pendingMarkers: null,
				_retryCache: null,
				_transitions: null
			}), r.mode === "hidden") {
				if (t.flags & 128) {
					if (a = a === null ? n : a.baseLanes | n, e !== null) {
						for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
						r = i & ~a;
					} else r = 0, t.child = null;
					return Is(e, t, a, n, r);
				}
				if (n & 536870912) t.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, e !== null && Ki(t, a === null ? null : a.cachePool), a === null ? Ea(t) : Ta(t, a), Aa(t);
				else return r = t.lanes = 536870912, Is(e, t, a === null ? n : a.baseLanes | n, n, r);
			} else a === null ? (e !== null && Ki(t, null), Ea(t), ja(t)) : (Ki(t, a.cachePool), Ta(t, a), ja(t), t.memoizedState = null);
			return As(e, t, i, n), t.child;
		}
		function Fs(e, t) {
			return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
				_visibility: N1,
				_pendingMarkers: null,
				_retryCache: null,
				_transitions: null
			}), t.sibling;
		}
		function Is(e, t, n, r, i) {
			var a = Gi();
			return a = a === null ? null : {
				parent: v0._currentValue,
				pool: a
			}, t.memoizedState = {
				baseLanes: n,
				cachePool: a
			}, e !== null && Ki(t, null), Ea(t), Aa(t), e !== null && fi(e, t, r, !0), t.childLanes = i, null;
		}
		function Ls(e, t) {
			var n = t.hidden;
			return n !== void 0 && console.error("<Activity> doesn't accept a hidden prop. Use mode=\"hidden\" instead.\n- <Activity %s>\n+ <Activity %s>", !0 === n ? "hidden" : !1 === n ? "hidden={false}" : "hidden={...}", n ? "mode=\"hidden\"" : "mode=\"visible\""), t = Xs({
				mode: t.mode,
				children: t.children
			}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
		}
		function Rs(e, t, n) {
			return ay(t, e.child, null, n), e = Ls(t, t.pendingProps), e.flags |= 2, Ma(t), t.memoizedState = null, e;
		}
		function zs(e, t, n) {
			var r = t.pendingProps, i = !!(t.flags & 128);
			if (t.flags &= -129, e === null) {
				if (G) {
					if (r.mode === "hidden") return e = Ls(t, r), t.lanes = 536870912, e.memoizedState = {
						baseLanes: 0,
						cachePool: null
					}, Fs(null, e);
					if (ka(t), (e = r0) ? (n = ep(e, s0), n = n !== null && n.data === r6 ? n : null, n !== null && (r = {
						dehydrated: n,
						treeContext: qr(),
						retryLane: 536870912,
						hydrationErrors: null
					}, t.memoizedState = r, r = Br(n), r.return = t, t.child = r, n0 = t, r0 = null)) : n = null, n === null) throw Qr(t, e), $r(t);
					return t.lanes = 536870912, null;
				}
				return Ls(t, r);
			}
			var a = e.memoizedState;
			if (a !== null) {
				var o = a.dehydrated;
				if (ka(t), i) {
					if (t.flags & 256) t.flags &= -257, t = Rs(e, t, n);
					else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
					else throw Error("Client rendering an Activity suspended it again. This is a bug in React.");
				} else if (Zr(), n & 536870912 && mu(t), h2 || fi(e, t, n, !1), i = (n & e.childLanes) !== 0, h2 || i) {
					if (hy.current === null) {
						if (r = p4, r !== null && (o = Je(r, n), o !== 0 && o !== a.retryLane)) throw a.retryLane = o, Tr(e, o), tu(r, e, o), m2;
						hu();
					}
					t = Rs(e, t, n);
				} else e = a.treeContext, r0 = ip(o.nextSibling), n0 = t, G = !0, o0 = null, i0 = !1, a0 = null, s0 = !1, e !== null && Jr(t, e), t = Ls(t, r), t.flags |= 0x8001000;
				return t;
			}
			return a = e.child, r = {
				mode: r.mode,
				children: r.children
			}, n & 536870912 && (n & e.lanes) !== 0 && mu(t), e = Pr(a, r), e.ref = t.ref, t.child = e, e.return = t, e;
		}
		function Bs(e, t) {
			var n = t.ref;
			if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
			else {
				if (typeof n != "function" && typeof n != "object") throw Error("Expected ref to be a function, an object returned by React.createRef(), or undefined/null.");
				(e === null || e.ref !== n) && (t.flags |= 4194816);
			}
		}
		function Vs(e, t, n, r, i) {
			if (n.prototype && typeof n.prototype.render == "function") {
				var a = me(n) || "Unknown";
				g2[a] || (console.error("The <%s /> component appears to have a render method, but doesn't extend React.Component. This is likely to cause errors. Change %s to extend React.Component instead.", a, a), g2[a] = !0);
			}
			return t.mode & H1 && mv.recordLegacyContextWarning(t, null), e === null && (Gs(t, t.type), n.contextTypes && (a = me(n) || "Unknown", v2[a] || (v2[a] = !0, console.error("%s uses the legacy contextTypes API which was removed in React 19. Use React.createContext() with React.useContext() instead. (https://react.dev/link/legacy-context)", a)))), mi(t), n = Ba(e, t, n, r, void 0, i), r = Wa(), e !== null && !h2 ? (Ga(e, t, i), ac(e, t, i)) : (G && r && Gr(t), t.flags |= 1, As(e, t, n, i), t.child);
		}
		function Hs(e, t, n, r, i, a) {
			return mi(t), Wy = -1, Gy = e !== null && e.type !== t.type, t.updateQueue = null, n = Ha(t, r, n, i), Va(e, t), r = Wa(), e !== null && !h2 ? (Ga(e, t, a), ac(e, t, a)) : (G && r && Gr(t), t.flags |= 1, As(e, t, n, a), t.child);
		}
		function Us(e, t, n, r, i) {
			switch (u(t)) {
				case !1:
					var a = t.stateNode, o = new t.type(t.memoizedProps, a.context).state;
					a.updater.enqueueSetState(a, o, null);
					break;
				case !0:
					t.flags |= 128, t.flags |= 65536, a = Error("Simulated error coming from DevTools");
					var s = i & -i;
					if (t.lanes |= s, o = p4, o === null) throw Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");
					s = Ds(s), Os(s, o, t, Hr(a, t)), ya(t, s);
			}
			if (mi(t), t.stateNode === null) {
				if (o = R1, a = n.contextType, "contextType" in n && a !== null && (a === void 0 || a.$$typeof !== Nm) && !l2.has(n) && (l2.add(n), s = a === void 0 ? " However, it is set to undefined. This can be caused by a typo or by mixing up named and default imports. This can also happen due to a circular dependency, so try moving the createContext() call to a separate file." : typeof a == "object" ? a.$$typeof === Mm ? " Did you accidentally pass the Context.Consumer instead?" : " However, it is set to an object with keys {" + Object.keys(a).join(", ") + "}." : " However, it is set to a " + typeof a + ".", console.error("%s defines an invalid contextType. contextType should point to the Context object returned by React.createContext().%s", me(n) || "Component", s)), typeof a == "object" && a && (o = hi(a)), a = new n(r, o), t.mode & H1) {
					Fe(!0);
					try {
						a = new n(r, o);
					} finally {
						Fe(!1);
					}
				}
				if (o = t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = d2, t.stateNode = a, a._reactInternals = t, a._reactInternalInstance = e2, typeof n.getDerivedStateFromProps == "function" && o === null && (o = me(n) || "Component", n2.has(o) || (n2.add(o), console.error("`%s` uses `getDerivedStateFromProps` but its initial state is %s. This is not recommended. Instead, define the initial state by assigning an object to `this.state` in the constructor of `%s`. This ensures that `getDerivedStateFromProps` arguments have a consistent shape.", o, a.state === null ? "null" : "undefined", o))), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function") {
					var c = s = o = null;
					if (typeof a.componentWillMount == "function" && !0 !== a.componentWillMount.__suppressDeprecationWarning ? o = "componentWillMount" : typeof a.UNSAFE_componentWillMount == "function" && (o = "UNSAFE_componentWillMount"), typeof a.componentWillReceiveProps == "function" && !0 !== a.componentWillReceiveProps.__suppressDeprecationWarning ? s = "componentWillReceiveProps" : typeof a.UNSAFE_componentWillReceiveProps == "function" && (s = "UNSAFE_componentWillReceiveProps"), typeof a.componentWillUpdate == "function" && !0 !== a.componentWillUpdate.__suppressDeprecationWarning ? c = "componentWillUpdate" : typeof a.UNSAFE_componentWillUpdate == "function" && (c = "UNSAFE_componentWillUpdate"), o !== null || s !== null || c !== null) {
						a = me(n) || "Component";
						var l = typeof n.getDerivedStateFromProps == "function" ? "getDerivedStateFromProps()" : "getSnapshotBeforeUpdate()";
						i2.has(a) || (i2.add(a), console.error("Unsafe legacy lifecycles will not be called for components using new component APIs.\n\n%s uses %s but also contains the following legacy lifecycles:%s%s%s\n\nThe above lifecycles should be removed. Learn more about this warning here:\nhttps://react.dev/link/unsafe-component-lifecycles", a, l, o === null ? "" : "\n  " + o, s === null ? "" : "\n  " + s, c === null ? "" : "\n  " + c));
					}
				}
				a = t.stateNode, o = me(n) || "Component", a.render || (n.prototype && typeof n.prototype.render == "function" ? console.error("No `render` method found on the %s instance: did you accidentally return an object from the constructor?", o) : console.error("No `render` method found on the %s instance: you may have forgotten to define `render`.", o)), !a.getInitialState || a.getInitialState.isReactClassApproved || a.state || console.error("getInitialState was defined on %s, a plain JavaScript class. This is only supported for classes created using React.createClass. Did you mean to define a state property instead?", o), a.getDefaultProps && !a.getDefaultProps.isReactClassApproved && console.error("getDefaultProps was defined on %s, a plain JavaScript class. This is only supported for classes created using React.createClass. Use a static property to define defaultProps instead.", o), a.contextType && console.error("contextType was defined as an instance property on %s. Use a static property to define contextType instead.", o), n.childContextTypes && !c2.has(n) && (c2.add(n), console.error("%s uses the legacy childContextTypes API which was removed in React 19. Use React.createContext() instead. (https://react.dev/link/legacy-context)", o)), n.contextTypes && !s2.has(n) && (s2.add(n), console.error("%s uses the legacy contextTypes API which was removed in React 19. Use React.createContext() with static contextType instead. (https://react.dev/link/legacy-context)", o)), typeof a.componentShouldUpdate == "function" && console.error("%s has a method called componentShouldUpdate(). Did you mean shouldComponentUpdate()? The name is phrased as a question because the function is expected to return a value.", o), n.prototype && n.prototype.isPureReactComponent && a.shouldComponentUpdate !== void 0 && console.error("%s has a method called shouldComponentUpdate(). shouldComponentUpdate should not be used when extending React.PureComponent. Please extend React.Component if shouldComponentUpdate is used.", me(n) || "A pure component"), typeof a.componentDidUnmount == "function" && console.error("%s has a method called componentDidUnmount(). But there is no such lifecycle method. Did you mean componentWillUnmount()?", o), typeof a.componentDidReceiveProps == "function" && console.error("%s has a method called componentDidReceiveProps(). But there is no such lifecycle method. If you meant to update the state in response to changing props, use componentWillReceiveProps(). If you meant to fetch data or run side-effects or mutations after React has updated the UI, use componentDidUpdate().", o), typeof a.componentWillRecieveProps == "function" && console.error("%s has a method called componentWillRecieveProps(). Did you mean componentWillReceiveProps()?", o), typeof a.UNSAFE_componentWillRecieveProps == "function" && console.error("%s has a method called UNSAFE_componentWillRecieveProps(). Did you mean UNSAFE_componentWillReceiveProps()?", o), s = a.props !== r, a.props !== void 0 && s && console.error("When calling super() in `%s`, make sure to pass up the same props that your component's constructor was passed.", o), a.defaultProps && console.error("Setting defaultProps as an instance property on %s is not supported and will be ignored. Instead, define defaultProps as a static property on %s.", o, o), typeof a.getSnapshotBeforeUpdate != "function" || typeof a.componentDidUpdate == "function" || r2.has(n) || (r2.add(n), console.error("%s: getSnapshotBeforeUpdate() should be used with componentDidUpdate(). This component defines getSnapshotBeforeUpdate() only.", me(n))), typeof a.getDerivedStateFromProps == "function" && console.error("%s: getDerivedStateFromProps() is defined as an instance method and will be ignored. Instead, declare it as a static method.", o), typeof a.getDerivedStateFromError == "function" && console.error("%s: getDerivedStateFromError() is defined as an instance method and will be ignored. Instead, declare it as a static method.", o), typeof n.getSnapshotBeforeUpdate == "function" && console.error("%s: getSnapshotBeforeUpdate() is defined as a static method and will be ignored. Instead, declare it as an instance method.", o), (s = a.state) && (typeof s != "object" || Km(s)) && console.error("%s.state: must be set to an object or null", o), typeof a.getChildContext == "function" && typeof n.childContextTypes != "object" && console.error("%s.getChildContext(): childContextTypes must be defined in order to use getChildContext().", o), a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, ma(t), o = n.contextType, a.context = typeof o == "object" && o ? hi(o) : R1, a.state === r && (o = me(n) || "Component", a2.has(o) || (a2.add(o), console.error("%s: It is not recommended to assign props directly to state because updates to props won't be reflected in state. In most cases, it is better to use props directly.", o))), t.mode & H1 && mv.recordLegacyContextWarning(t, a), mv.recordUnsafeLifecycleWarnings(t, a), a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (_s(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && (console.error("%s.componentWillMount(): Assigning directly to this.state is deprecated (except inside a component's constructor). Use setState instead.", E(t) || "Component"), d2.enqueueReplaceState(a, a.state, null)), xa(t, r, a, i), ba(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), (t.mode & U1) !== U && (t.flags |= 268435456), a = !0;
			} else if (e === null) {
				a = t.stateNode;
				var d = t.memoizedProps;
				s = bs(n, d), a.props = s;
				var f = a.context;
				c = n.contextType, o = R1, typeof c == "object" && c && (o = hi(c)), l = n.getDerivedStateFromProps, c = typeof l == "function" || typeof a.getSnapshotBeforeUpdate == "function", d = t.pendingProps !== d, c || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (d || f !== o) && ys(t, a, r, o), dy = !1;
				var p = t.memoizedState;
				a.state = p, xa(t, r, a, i), ba(), f = t.memoizedState, d || p !== f || dy ? (typeof l == "function" && (_s(t, n, l, r), f = t.memoizedState), (s = dy || vs(t, n, s, r, p, f, o)) ? (c || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308), (t.mode & U1) !== U && (t.flags |= 268435456)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), (t.mode & U1) !== U && (t.flags |= 268435456), t.memoizedProps = r, t.memoizedState = f), a.props = r, a.state = f, a.context = o, a = s) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), (t.mode & U1) !== U && (t.flags |= 268435456), a = !1);
			} else {
				a = t.stateNode, ha(e, t), o = t.memoizedProps, c = bs(n, o), a.props = c, l = t.pendingProps, p = a.context, f = n.contextType, s = R1, typeof f == "object" && f && (s = hi(f)), d = n.getDerivedStateFromProps, (f = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== l || p !== s) && ys(t, a, r, s), dy = !1, p = t.memoizedState, a.state = p, xa(t, r, a, i), ba();
				var m = t.memoizedState;
				o !== l || p !== m || dy || e !== null && e.dependencies !== null && pi(e.dependencies) ? (typeof d == "function" && (_s(t, n, d, r), m = t.memoizedState), (c = dy || vs(t, n, c, r, p, m, s) || e !== null && e.dependencies !== null && pi(e.dependencies)) ? (f || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, m, s), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, m, s)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = m), a.props = r, a.state = m, a.context = s, a = c) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), a = !1);
			}
			if (s = a, Bs(e, t), o = !!(t.flags & 128), s || o) {
				if (s = t.stateNode, Ae(t), o && typeof n.getDerivedStateFromError != "function") n = null, O0 = -1;
				else if (n = Ov(s), t.mode & H1) {
					Fe(!0);
					try {
						Ov(s);
					} finally {
						Fe(!1);
					}
				}
				t.flags |= 1, e !== null && o ? (t.child = ay(t, e.child, null, i), t.child = ay(t, null, n, i)) : As(e, t, n, i), t.memoizedState = s.state, e = t.child;
			} else e = ac(e, t, i);
			return i = t.stateNode, a && i.props !== r && (b2 || console.error("It looks like %s is reassigning its own `this.props` while rendering. This is not supported and can lead to confusing bugs.", E(t) || "a component"), b2 = !0), e;
		}
		function Ws(e, t, n, r) {
			return ri(), t.flags |= 256, As(e, t, n, r), t.child;
		}
		function Gs(e, t) {
			t && t.childContextTypes && console.error("childContextTypes cannot be defined on a function component.\n  %s.childContextTypes = ...", t.displayName || t.name || "Component"), typeof t.getDerivedStateFromProps == "function" && (e = me(t) || "Unknown", y2[e] || (console.error("%s: Function components do not support getDerivedStateFromProps.", e), y2[e] = !0)), typeof t.contextType == "object" && t.contextType !== null && (t = me(t) || "Unknown", _2[t] || (console.error("%s: Function components do not support contextType.", t), _2[t] = !0));
		}
		function Ks(e) {
			return {
				baseLanes: e,
				cachePool: qi()
			};
		}
		function qs(e, t, n) {
			return e = e === null ? 0 : e.childLanes & ~n, t && (e |= P4), e;
		}
		function Js(e, t, n) {
			var r = t.pendingProps;
			c(t) && (t.flags |= 128);
			var i = !1, a = !!(t.flags & 128), o;
			if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : (xy.current & by) !== 0), o && (i = !0, t.flags &= -129), o = !!(t.flags & 32), t.flags &= -33, e === null) {
				if (G) {
					if (i ? Oa(t) : ja(t), (e = r0) ? (n = ep(e, s0), n = n !== null && n.data !== r6 ? n : null, n !== null && (o = {
						dehydrated: n,
						treeContext: qr(),
						retryLane: 536870912,
						hydrationErrors: null
					}, t.memoizedState = o, o = Br(n), o.return = t, t.child = o, n0 = t, r0 = null)) : n = null, n === null) throw Qr(t, e), $r(t);
					return t.lanes = np(n) ? 32 : 536870912, null;
				}
				return a = r.children, r = r.fallback, i ? (ja(t), i = t.mode, a = Xs({
					mode: "hidden",
					children: a
				}, i), r = Rr(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = Ks(n), r.childLanes = qs(e, o, n), t.memoizedState = w2, Fs(null, r)) : (Oa(t), Ys(t, a));
			}
			var s = e.memoizedState;
			if (s !== null) {
				var l = s.dehydrated;
				if (l !== null) return Qs(e, t, a, o, r, l, s, n);
			}
			return i ? (ja(t), i = r.fallback, a = t.mode, s = e.child, l = s.sibling, r = Pr(s, {
				mode: "hidden",
				children: r.children
			}), r.subtreeFlags = s.subtreeFlags & 0x47f00000, l === null ? (i = Rr(i, a, n, null), i.flags |= 2) : i = Pr(l, i), i.return = t, r.return = t, r.sibling = i, t.child = r, Fs(null, r), r = t.child, i = e.child.memoizedState, i === null ? i = Ks(n) : (a = i.cachePool, a === null ? a = qi() : (s = v0._currentValue, a = a.parent === s ? a : {
				parent: s,
				pool: s
			}), i = {
				baseLanes: i.baseLanes | n,
				cachePool: a
			}), r.memoizedState = i, r.childLanes = qs(e, o, n), t.memoizedState = w2, Fs(e.child, r)) : (s !== null && (n & 62914560) === n && (n & e.lanes) !== 0 && mu(t), Oa(t), n = e.child, e = n.sibling, n = Pr(n, {
				mode: "visible",
				children: r.children
			}), n.return = t, n.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
		}
		function Ys(e, t) {
			return t = Xs({
				mode: "visible",
				children: t
			}, e.mode), t.return = e, e.child = t;
		}
		function Xs(e, t) {
			return e = g(22, e, null, t), e.lanes = 0, e;
		}
		function Zs(e, t, n) {
			return ay(t, e.child, null, n), e = Ys(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
		}
		function Qs(e, t, n, r, i, a, o, s) {
			if (n) {
				if (t.flags & 256) return Oa(t), t.flags &= -257, Zs(e, t, s);
				if (t.memoizedState !== null) return ja(t), t.child = e.child, t.flags |= 128, null;
				ja(t);
				var c = i.fallback, l = t.mode, u = Xs({
					mode: "visible",
					children: i.children
				}, l);
				return c = Rr(c, l, s, null), c.flags |= 2, u.return = t, c.return = t, u.sibling = c, t.child = u, ay(t, e.child, null, s), c = t.child, c.memoizedState = Ks(s), c.childLanes = qs(e, r, s), t.memoizedState = w2, Fs(null, c);
			}
			if (Oa(t), Zr(), s & 536870912 && mu(t), np(a)) {
				if (r = a.nextSibling && a.nextSibling.dataset, r) {
					c = r.dgst;
					var d = r.msg;
					l = r.stck, u = r.cstck;
				}
				return a = d, o = c, i = l, r = u, c = o, l = a, u = i, i = r, c !== wv && (r = Error(l || "The server could not finish this Suspense boundary, likely due to an error during server rendering. Switched to client rendering."), r.stack = u || "", r.digest = c, c = i === void 0 ? null : i, l = {
					value: r,
					source: null,
					stack: c
				}, typeof c == "string" && K1.set(r, l), ai(l)), Zs(e, t, s);
			}
			if (h2 || fi(e, t, s, !1), r = (s & e.childLanes) !== 0, h2 || r) {
				if (hy.current !== null) return Zs(e, t, s);
				if (r = p4, r !== null && (c = Je(r, s), c !== 0 && c !== o.retryLane)) throw o.retryLane = c, Tr(e, c), tu(r, e, c), m2;
				return tp(a) || hu(), Zs(e, t, s);
			}
			return tp(a) ? (t.flags |= 192, t.child = e.child, null) : (e = o.treeContext, r0 = ip(a.nextSibling), n0 = t, G = !0, o0 = null, i0 = !1, a0 = null, s0 = !1, e !== null && Jr(t, e), t = Ys(t, i.children), t.flags |= 0x8001000, t);
		}
		function $s(e, t, n) {
			e.lanes |= t;
			var r = e.alternate;
			r !== null && (r.lanes |= t), ui(e.return, t, n);
		}
		function ec(e) {
			for (var t = null; e !== null;) {
				var n = e.alternate;
				n !== null && Fa(n) === null && (t = e), e = e.sibling;
			}
			return t;
		}
		function tc(e, t, n, r, i, a) {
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
		function nc(e) {
			var t = e.child;
			for (e.child = null; t !== null;) {
				var n = t.sibling;
				t.sibling = e.child, e.child = t, t = n;
			}
		}
		function rc(e, t, n) {
			var r = t.pendingProps, i = r.revealOrder, a = r.tail, o = r.children, s = xy.current;
			if (t.flags & 128) return Na(t, s), null;
			if ((r = (s & by) !== 0) ? (s = s & yy | by, t.flags |= 128) : s &= yy, Na(t, s), s = i ?? "null", i != null && i !== "forwards" && i !== "backwards" && i !== "unstable_legacy-backwards" && i !== "together" && i !== "independent" && !x2[s]) {
				if (x2[s] = !0, typeof i == "string") switch (i.toLowerCase()) {
					case "together":
					case "forwards":
					case "backwards":
					case "independent":
						console.error("\"%s\" is not a valid value for revealOrder on <SuspenseList />. Use lowercase \"%s\" instead.", i, i.toLowerCase());
						break;
					case "forward":
					case "backward":
						console.error("\"%s\" is not a valid value for revealOrder on <SuspenseList />. React uses the -s suffix in the spelling. Use \"%ss\" instead.", i, i.toLowerCase());
						break;
					default: console.error("\"%s\" is not a supported revealOrder on <SuspenseList />. Did you mean \"independent\", \"together\", \"forwards\" or \"backwards\"?", i);
				}
				else console.error("%s is not a supported value for revealOrder on <SuspenseList />. Did you mean \"independent\", \"together\", \"forwards\" or \"backwards\"?", i);
			}
			s = a ?? "null", S2[s] || a == null || (a !== "visible" && a !== "collapsed" && a !== "hidden" ? (S2[s] = !0, console.error("\"%s\" is not a supported value for tail on <SuspenseList />. Did you mean \"visible\", \"collapsed\" or \"hidden\"?", a)) : i != null && i !== "forwards" && i !== "backwards" && i !== "unstable_legacy-backwards" && (S2[s] = !0, console.error("<SuspenseList tail=\"%s\" /> is only valid if revealOrder is \"forwards\" (default) or \"backwards\". Did you mean to specify revealOrder=\"forwards\"?", a)));
			e: if ((i == null || i === "forwards" || i === "backwards" || i === "unstable_legacy-backwards") && o != null && !1 !== o) {
				if (Km(o)) {
					for (s = 0; s < o.length; s++) if (!pa(o[s], s)) break e;
				} else if (s = pe(o), typeof s == "function") {
					if (s = s.call(o)) for (var c = s.next(), l = 0; !c.done; c = s.next()) {
						if (!pa(c.value, l)) break e;
						l++;
					}
				} else console.error("A single row was passed to a <SuspenseList revealOrder=\"%s\" />. This is not useful since it needs multiple rows. Did you mean to pass multiple children or an array?", i);
			}
			if (i === "backwards" && e !== null ? (nc(e), As(e, t, o, n), nc(e)) : As(e, t, o, n), G ? (Yr(), o = X1) : o = 0, !r && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
				if (e.tag === 13) e.memoizedState !== null && $s(e, n, t);
				else if (e.tag === 19) $s(e, n, t);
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
					n = ec(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, nc(t)), tc(t, !0, i, null, a, o);
					break;
				case "unstable_legacy-backwards":
					for (n = null, i = t.child, t.child = null; i !== null;) {
						if (e = i.alternate, e !== null && Fa(e) === null) {
							t.child = i;
							break;
						}
						e = i.sibling, i.sibling = n, n = i, i = e;
					}
					tc(t, !0, n, null, a, o);
					break;
				case "together":
					tc(t, !1, null, null, void 0, o);
					break;
				case "independent":
					t.memoizedState = null;
					break;
				default: n = ec(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), tc(t, !1, i, n, a, o);
			}
			return t.child;
		}
		function ic(e, t, n) {
			var r = t.type, i = t.pendingProps, a = i.value;
			return "value" in i || T2 || (T2 = !0, console.error("The `value` prop is required for the `<Context.Provider>`. Did you misspell it or forget to pass it?")), ci(t, r, a), As(e, t, i.children, n), t.child;
		}
		function ac(e, t, n) {
			if (e !== null && (t.dependencies = e.dependencies), O0 = -1, j4 |= t.lanes, (n & t.childLanes) === 0) {
				if (e !== null) {
					if (fi(e, t, n, !1), (n & t.childLanes) === 0) return null;
				} else return null;
			}
			if (e !== null && t.child !== e.child) throw Error("Resuming work not yet implemented.");
			if (t.child !== null) {
				for (e = t.child, n = Pr(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Pr(e, e.pendingProps), n.return = t;
				n.sibling = null;
			}
			return t.child;
		}
		function oc(e, t) {
			return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && pi(e)));
		}
		function sc(e, t, n) {
			switch (t.tag) {
				case 3:
					_e(t, t.stateNode.containerInfo), ci(t, v0, e.memoizedState.cache), ri();
					break;
				case 27:
				case 5:
					ye(t);
					break;
				case 4:
					_e(t, t.stateNode.containerInfo);
					break;
				case 10:
					ci(t, t.type, t.memoizedProps.value);
					break;
				case 12:
					(n & t.childLanes) !== 0 && (t.flags |= 4), t.flags |= 2048;
					var r = t.stateNode;
					r.effectDuration = -0, r.passiveEffectDuration = -0;
					break;
				case 31:
					if (t.memoizedState !== null) return t.flags |= 128, ka(t), null;
					break;
				case 13:
					if (r = t.memoizedState, r !== null) {
						if (r.dehydrated !== null) return Oa(t), t.flags |= 128, null;
						r = fi(e, t, n, !1);
						var i = t.child.childLanes;
						return r || (n & i) !== 0 ? Js(e, t, n) : (Oa(t), e = ac(e, t, n), e === null ? null : e.sibling);
					}
					Oa(t);
					break;
				case 19:
					if (t.flags & 128) return rc(e, t, n);
					if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (fi(e, t, n, !1), (n & t.childLanes) !== 0), i) {
						if (r) return rc(e, t, n);
						t.flags |= 128;
					}
					if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Na(t, xy.current), r) break;
					return null;
				case 22: return t.lanes = 0, Ps(e, t, n, t.pendingProps);
				case 24: ci(t, v0, e.memoizedState.cache);
			}
			return ac(e, t, n);
		}
		function cc(e, t, n) {
			if (t._debugNeedsRemount && e !== null) {
				n = Ir(Or(t.elementType), t.key, t.pendingProps, t._debugOwner || null, t.mode, t.lanes), n._debugStack = t._debugStack, n._debugTask = t._debugTask;
				var r = t.return;
				if (r === null) throw Error("Cannot swap the root fiber.");
				if (e.alternate = null, t.alternate = null, n.index = t.index, n.sibling = t.sibling, n.return = t.return, n.ref = t.ref, n._debugInfo = t._debugInfo, t === r.child) r.child = n;
				else {
					var i = r.child;
					if (i === null) throw Error("Expected parent to have a child.");
					for (; i.sibling !== t;) if (i = i.sibling, i === null) throw Error("Expected to find the previous sibling.");
					i.sibling = n;
				}
				return t = r.deletions, t === null ? (r.deletions = [e], r.flags |= 16) : t.push(e), n.flags |= 0x8000002, n;
			}
			if (e !== null) {
				if (e.memoizedProps !== t.pendingProps || t.type !== e.type) h2 = !0;
				else {
					if (!oc(e, n) && !(t.flags & 128)) return h2 = !1, sc(e, t, n);
					h2 = !!(e.flags & 131072);
				}
			} else h2 = !1, (r = G) && (Yr(), r = !!(t.flags & 1048576)), r && (r = t.index, Yr(), Wr(t, X1, r));
			switch (t.lanes = 0, t.tag) {
				case 16:
					e: if (r = t.pendingProps, e = Zi(t.elementType), e = Or(e), t.type = e, typeof e == "function") Nr(e) ? (r = bs(e, r), t.tag = 1, t = Us(null, t, e, r, n)) : (t.tag = 0, Gs(t, e), t = Vs(null, t, e, r, n));
					else {
						if (e != null) {
							if (i = e.$$typeof, i === Pm) {
								t.tag = 11, t = js(null, t, e, r, n);
								break e;
							}
							if (i === Lm) {
								t.tag = 14, t = Ms(null, t, e, r, n);
								break e;
							}
							if (i === Nm) {
								t.tag = 10, t.type = e, t = ic(null, t, n);
								break e;
							}
						}
						throw t = "", typeof e == "object" && e && e.$$typeof === Rm && (t = " Did you wrap a component in React.lazy() more than once?"), n = me(e) || e, Error("Element type is invalid. Received a promise that resolves to: " + n + ". Lazy element type must resolve to a class or function." + t);
					}
					return t;
				case 0: return Vs(e, t, t.type, t.pendingProps, n);
				case 1: return r = t.type, i = bs(r, t.pendingProps), Us(e, t, r, i, n);
				case 3:
					e: {
						if (_e(t, t.stateNode.containerInfo), e === null) throw Error("Should have a current fiber. This is a bug in React.");
						r = t.pendingProps;
						var a = t.memoizedState;
						i = a.element, ha(e, t), xa(t, r, null, n);
						var o = t.memoizedState;
						if (r = o.cache, ci(t, v0, r), r !== a.cache && di(t, [v0], n, !0), ba(), r = o.element, a.isDehydrated) {
							if (a = {
								element: r,
								isDehydrated: !1,
								cache: o.cache
							}, t.updateQueue.baseState = a, t.memoizedState = a, t.flags & 256) {
								t = Ws(e, t, r, n);
								break e;
							}
							if (r !== i) {
								i = Hr(Error("This root received an early update, before anything was able hydrate. Switched the entire root to client rendering."), t), ai(i), t = Ws(e, t, r, n);
								break e;
							}
							for (e = t.stateNode.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, r0 = ip(e.firstChild), n0 = t, G = !0, o0 = null, i0 = !1, a0 = null, s0 = !0, n = oy(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 0x8001000, n = n.sibling;
						} else {
							if (ri(), r === i) {
								t = ac(e, t, n);
								break e;
							}
							As(e, t, r, n);
						}
						t = t.child;
					}
					return t;
				case 26: return Bs(e, t), e === null ? (n = bp(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : G || (t.stateNode = Yd(t.type, t.pendingProps, ge(eh.current), t)) : t.memoizedState = bp(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
				case 27: return ye(t), e === null && G && (r = ge(eh.current), i = k(), r = t.stateNode = mp(t.type, t.pendingProps, r, i, !1), i0 || (i = Hd(r, t.type, t.pendingProps, i), i !== null && (Xr(t, 0).serverProps = i)), n0 = t, s0 = !0, i = r0, lf(t.type) ? (F6 = i, r0 = ip(r.firstChild)) : r0 = i), As(e, t, t.pendingProps.children, n), Bs(e, t), e === null && (t.flags |= 4194304), t.child;
				case 5: return e === null && G && (a = k(), r = tn(t.type, a.ancestorInfo), i = r0, (o = !i) || (o = Qf(i, t.type, t.pendingProps, s0), o === null ? a = !1 : (t.stateNode = o, i0 || (a = Hd(o, t.type, t.pendingProps, a), a !== null && (Xr(t, 0).serverProps = a)), n0 = t, r0 = ip(o.firstChild), s0 = !1, a = !0), o = !a), o && (r && Qr(t, i), $r(t))), ye(t), i = t.type, a = t.pendingProps, o = e === null ? null : e.memoizedProps, r = a.children, Zd(i, a) ? r = null : o !== null && Zd(i, o) && (t.flags |= 32), t.memoizedState !== null && (i = Ba(e, t, Ua, null, null, n), $6._currentValue = i), Bs(e, t), As(e, t, r, n), t.child;
				case 6: return e === null && G && (n = t.pendingProps, e = k(), r = e.ancestorInfo.current, n = r == null || nn(n, r.tag, e.ancestorInfo.implicitRootScope), e = r0, (r = !e) || (r = $f(e, t.pendingProps, s0), r === null ? r = !1 : (t.stateNode = r, n0 = t, r0 = null, r = !0), r = !r), r && (n && Qr(t, e), $r(t))), null;
				case 13: return Js(e, t, n);
				case 4: return _e(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = ay(t, null, r, n) : As(e, t, r, n), t.child;
				case 11: return js(e, t, t.type, t.pendingProps, n);
				case 7: return r = t.pendingProps, Bs(e, t), As(e, t, r, n), t.child;
				case 8: return As(e, t, t.pendingProps.children, n), t.child;
				case 12: return t.flags |= 4, t.flags |= 2048, r = t.stateNode, r.effectDuration = -0, r.passiveEffectDuration = -0, As(e, t, t.pendingProps.children, n), t.child;
				case 10: return ic(e, t, n);
				case 9: return i = t.type._context, r = t.pendingProps.children, typeof r != "function" && console.error("A context consumer was rendered with multiple children, or a child that isn't a function. A context consumer expects a single child that is a function. If you did pass a function, make sure there is no trailing or leading whitespace around it."), mi(t), i = hi(i), r = Ev(r, i, void 0), t.flags |= 1, As(e, t, r, n), t.child;
				case 14: return Ms(e, t, t.type, t.pendingProps, n);
				case 15: return Ns(e, t, t.type, t.pendingProps, n);
				case 19: return rc(e, t, n);
				case 31: return zs(e, t, n);
				case 22: return Ps(e, t, n, t.pendingProps);
				case 24: return mi(t), r = hi(v0), e === null ? (i = Gi(), i === null && (i = p4, a = vi(), i.pooledCache = a, yi(a), a !== null && (i.pooledCacheLanes |= n), i = a), t.memoizedState = {
					parent: r,
					cache: i
				}, ma(t), ci(t, v0, i)) : ((e.lanes & n) !== 0 && (ha(e, t), xa(t, null, null, n), ba()), i = e.memoizedState, a = t.memoizedState, i.parent === r ? (r = a.cache, ci(t, v0, r), r !== i.cache && di(t, [v0], n, !0)) : (i = {
					parent: r,
					cache: r
				}, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), ci(t, v0, r))), As(e, t, t.pendingProps.children, n), t.child;
				case 30: return t.stateNode === null && (t.stateNode = {
					autoName: null,
					paired: null,
					clones: null,
					ref: null
				}), r = t.pendingProps, r.name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : G && Gr(t), r.className !== void 0 && (i = typeof r.className == "string" ? JSON.stringify(r.className) : "{...}", C2[i] || (C2[i] = !0, console.error("<ViewTransition> doesn't accept a \"className\" prop. It has been renamed to \"default\".\n-   <ViewTransition className=%s>\n+   <ViewTransition default=%s>", i, i))), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : Bs(e, t), As(e, t, r.children, n), t.child;
				case 29: throw t.pendingProps;
			}
			throw Error("Unknown unit of work tag (" + t.tag + "). This error is likely caused by a bug in React. Please file an issue.");
		}
		function lc(e) {
			e.flags |= 4;
		}
		function uc(e, t, n, r, i) {
			var a;
			if ((a = (e.mode & W1) !== U) && (a = n === null ? Fp(t, r) : Fp(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
				if (e.flags |= 16777216, (i & 335544128) === i) {
					if (e.stateNode.complete) e.flags |= 8192;
					else if (du()) e.flags |= 8192;
					else throw Xv = Kv, Wv;
				}
			} else e.flags &= -16777217;
		}
		function dc(e, t) {
			if (t.type !== "stylesheet" || (t.state.loading & B6) !== I6) e.flags &= -16777217;
			else if (e.flags |= 16777216, !Ip(t)) {
				if (du()) e.flags |= 8192;
				else throw Xv = Kv, Wv;
			}
		}
		function fc(e, t) {
			t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : He(), e.lanes |= t, F4 |= t);
		}
		function pc(e, t) {
			if (!G) switch (e.tailMode) {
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
		function mc(e) {
			var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
			if (t) {
				if ((e.mode & W) !== U) {
					for (var i = e.selfBaseDuration, a = e.child; a !== null;) n |= a.lanes | a.childLanes, r |= a.subtreeFlags & 0x47f00000, r |= a.flags & 0x47f00000, i += a.treeBaseDuration, a = a.sibling;
					e.treeBaseDuration = i;
				} else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 0x47f00000, r |= i.flags & 0x47f00000, i.return = e, i = i.sibling;
			} else if ((e.mode & W) !== U) {
				i = e.actualDuration, a = e.selfBaseDuration;
				for (var o = e.child; o !== null;) n |= o.lanes | o.childLanes, r |= o.subtreeFlags, r |= o.flags, i += o.actualDuration, a += o.treeBaseDuration, o = o.sibling;
				e.actualDuration = i, e.treeBaseDuration = a;
			} else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
			return e.subtreeFlags |= r, e.childLanes = n, t;
		}
		function hc(e, t, n) {
			var r = t.pendingProps;
			switch (Kr(t), t.tag) {
				case 16:
				case 15:
				case 0:
				case 11:
				case 7:
				case 8:
				case 12:
				case 9:
				case 14:
				case 1: return mc(t), null;
				case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), li(v0, t), ve(t), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (ni(t) ? (oi(), lc(t)) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, ii())), mc(t), null;
				case 26:
					var i = t.type, a = t.memoizedState;
					return e === null ? (lc(t), a === null ? (mc(t), uc(t, i, null, r, n)) : (mc(t), dc(t, a))) : a ? a === e.memoizedState ? (mc(t), t.flags &= -16777217) : (lc(t), mc(t), dc(t, a)) : (e = e.memoizedProps, e !== r && lc(t), mc(t), uc(t, i, e, r, n)), null;
				case 27:
					if (be(t), n = ge(eh.current), i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && lc(t);
					else {
						if (!r) {
							if (t.stateNode === null) throw Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
							return mc(t), t.subtreeFlags &= -33554433, null;
						}
						e = k(), ni(t) ? ei(t, e) : (e = mp(i, r, n, e, !0), t.stateNode = e, lc(t));
					}
					return mc(t), t.subtreeFlags &= -33554433, null;
				case 5:
					if (be(t), i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && lc(t);
					else {
						if (!r) {
							if (t.stateNode === null) throw Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
							return mc(t), t.subtreeFlags &= -33554433, null;
						}
						var o = k();
						if (ni(t)) ei(t, o);
						else {
							switch (a = ge(eh.current), tn(i, o.ancestorInfo), o = o.context, a = Kd(a), o) {
								case v6:
									a = a.createElementNS(Lg, i);
									break;
								case y6:
									a = a.createElementNS(Ig, i);
									break;
								default: switch (i) {
									case "svg":
										a = a.createElementNS(Lg, i);
										break;
									case "math":
										a = a.createElementNS(Ig, i);
										break;
									case "script":
										a = a.createElement("div"), S6 || Xd(r) || (console.error("Encountered a script tag while rendering React component. Scripts inside React components are never executed when rendering on the client. Consider using template tag instead (https://developer.mozilla.org/en-US/docs/Web/HTML/Element/template)."), S6 = !0), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild);
										break;
									case "select":
										a = typeof r.is == "string" ? a.createElement("select", { is: r.is }) : a.createElement("select"), r.multiple ? a.multiple = !0 : r.size && (a.size = r.size);
										break;
									default: a = typeof r.is == "string" ? a.createElement(i, { is: r.is }) : a.createElement(i), i.indexOf("-") === -1 && (i !== i.toLowerCase() && console.error("<%s /> is using incorrect casing. Use PascalCase for React components, or lowercase for HTML elements.", i), Object.prototype.toString.call(a) !== "[object HTMLUnknownElement]" || gh.call(C6, i) || (C6[i] = !0, console.error("The tag <%s> is unrecognized in this browser. If you meant to render a React component, start its name with an uppercase letter.", i)));
								}
							}
							a[Gh] = t, a[Kh] = r;
							e: for (o = t.child; o !== null;) {
								if (o.tag === 5 || o.tag === 6) a.appendChild(o.stateNode);
								else if (o.tag !== 4 && o.tag !== 27 && o.child !== null) {
									o.child.return = o, o = o.child;
									continue;
								}
								if (o === t) break;
								for (; o.sibling === null;) {
									if (o.return === null || o.return === t) break e;
									o = o.return;
								}
								o.sibling.return = o.return, o = o.sibling;
							}
							switch (t.stateNode = a, Md(a, i, r), i) {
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
							r && lc(t);
						}
					}
					return mc(t), t.subtreeFlags &= -33554433, uc(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
				case 6:
					if (e && t.stateNode != null) e.memoizedProps !== r && lc(t);
					else {
						if (typeof r != "string" && t.stateNode === null) throw Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
						if (e = ge(eh.current), n = k(), ni(t)) {
							if (e = t.stateNode, n = t.memoizedProps, i = !i0, r = null, a = n0, a !== null) switch (a.tag) {
								case 3:
									i && (i = op(e, n, r), i !== null && (Xr(t, 0).serverProps = i));
									break;
								case 27:
								case 5: r = a.memoizedProps, i && (i = op(e, n, r), i !== null && (Xr(t, 0).serverProps = i));
							}
							e[Gh] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || kd(e.nodeValue, n)), e || $r(t, !0);
						} else i = n.ancestorInfo.current, i != null && nn(r, i.tag, n.ancestorInfo.implicitRootScope), e = Kd(e).createTextNode(r), e[Gh] = t, t.stateNode = e;
					}
					return mc(t), null;
				case 31:
					if (n = t.memoizedState, e === null || e.memoizedState !== null) {
						if (r = ni(t), n !== null) {
							if (e === null) {
								if (!r) throw Error("A dehydrated suspense component was completed without a hydrated node. This is probably a bug in React.");
								if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error("Expected to have a hydrated activity instance. This error is likely caused by a bug in React. Please file an issue.");
								e[Gh] = t, mc(t), (t.mode & W) !== U && n !== null && (e = t.child, e !== null && (t.treeBaseDuration -= e.treeBaseDuration));
							} else oi(), ri(), !(t.flags & 128) && (n = t.memoizedState = null), t.flags |= 4, mc(t), (t.mode & W) !== U && n !== null && (e = t.child, e !== null && (t.treeBaseDuration -= e.treeBaseDuration));
							e = !1;
						} else n = ii(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
						if (!e) return t.flags & 256 ? (Ma(t), t) : (Ma(t), null);
						if (t.flags & 128) throw Error("Client rendering an Activity suspended it again. This is a bug in React.");
					}
					return mc(t), null;
				case 13:
					if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
						if (i = r, a = ni(t), i !== null && i.dehydrated !== null) {
							if (e === null) {
								if (!a) throw Error("A dehydrated suspense component was completed without a hydrated node. This is probably a bug in React.");
								if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error("Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.");
								a[Gh] = t, mc(t), (t.mode & W) !== U && i !== null && (i = t.child, i !== null && (t.treeBaseDuration -= i.treeBaseDuration));
							} else oi(), ri(), !(t.flags & 128) && (i = t.memoizedState = null), t.flags |= 4, mc(t), (t.mode & W) !== U && i !== null && (i = t.child, i !== null && (t.treeBaseDuration -= i.treeBaseDuration));
							i = !1;
						} else i = ii(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
						if (!i) return t.flags & 256 ? (Ma(t), t) : (Ma(t), null);
					}
					return Ma(t), t.flags & 128 ? (t.lanes = n, (t.mode & W) !== U && Vi(t), t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, i = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (i = r.alternate.memoizedState.cachePool.pool), a = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (a = r.memoizedState.cachePool.pool), a !== i && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), fc(t, t.updateQueue), mc(t), (t.mode & W) !== U && n && (e = t.child, e !== null && (t.treeBaseDuration -= e.treeBaseDuration)), null);
				case 4: return ve(t), e === null && md(t.stateNode.containerInfo), t.flags |= 67108864, mc(t), null;
				case 10: return li(t.type, t), mc(t), null;
				case 19:
					if (Pa(t), r = t.memoizedState, r === null) return mc(t), null;
					if (i = !!(t.flags & 128), a = r.rendering, a === null) {
						if (i) pc(r, !1);
						else {
							if (A4 !== o4 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
								if (a = Fa(e), a !== null) {
									for (t.flags |= 128, pc(r, !1), e = a.updateQueue, t.updateQueue = e, fc(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) Fr(n, e), n = n.sibling;
									return Na(t, xy.current & yy | by), G && Ur(t, r.treeForkCount), t.child;
								}
								e = e.sibling;
							}
							r.tail !== null && xh() > H4 && (t.flags |= 128, i = !0, pc(r, !1), t.lanes = 4194304);
						}
					} else {
						if (!i) {
							if (e = Fa(a), e !== null) {
								if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, fc(t, e), pc(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !a.alternate && !G) return mc(t), null;
							} else 2 * xh() - r.renderingStartTime > H4 && n !== 536870912 && (t.flags |= 128, i = !0, pc(r, !1), t.lanes = 4194304);
						}
						r.isBackwards ? (a.sibling = t.child, t.child = a) : (e = r.last, e === null ? t.child = a : e.sibling = a, r.last = a);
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
						return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = xh(), e.sibling = null, a = xy.current, a = i ? a & yy | by : a & yy, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || G ? Na(t, a) : (n = a, O(_y, t, t), O(xy, n, t), vy === null && (vy = t)), G && Ur(t, r.treeForkCount), e;
					}
					return mc(t), null;
				case 22:
				case 23: return Ma(t), Da(t), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (mc(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : mc(t), n = t.updateQueue, n !== null && fc(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && D(pv, t), null;
				case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), li(v0, t), mc(t), null;
				case 25: return null;
				case 30: return t.flags |= 33554432, mc(t), null;
			}
			throw Error("Unknown unit of work tag (" + t.tag + "). This error is likely caused by a bug in React. Please file an issue.");
		}
		function gc(e, t) {
			switch (Kr(t), t.tag) {
				case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, (t.mode & W) !== U && Vi(t), t) : null;
				case 3: return li(v0, t), ve(t), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
				case 26:
				case 27:
				case 5: return be(t), null;
				case 31:
					if (t.memoizedState !== null) {
						if (Ma(t), t.alternate === null) throw Error("Threw in newly mounted dehydrated component. This is likely a bug in React. Please file an issue.");
						ri();
					}
					return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, (t.mode & W) !== U && Vi(t), t) : null;
				case 13:
					if (Ma(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
						if (t.alternate === null) throw Error("Threw in newly mounted dehydrated component. This is likely a bug in React. Please file an issue.");
						ri();
					}
					return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, (t.mode & W) !== U && Vi(t), t) : null;
				case 19: return Pa(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
				case 4: return ve(t), null;
				case 10: return li(t.type, t), null;
				case 22:
				case 23: return Ma(t), Da(t), e !== null && D(pv, t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, (t.mode & W) !== U && Vi(t), t) : null;
				case 24: return li(v0, t), null;
				default: return null;
			}
		}
		function _c(e, t) {
			switch (Kr(t), t.tag) {
				case 3:
					li(v0, t), ve(t);
					break;
				case 26:
				case 27:
				case 5:
					be(t);
					break;
				case 4:
					ve(t);
					break;
				case 31:
					t.memoizedState !== null && Ma(t);
					break;
				case 13:
					Ma(t);
					break;
				case 19:
					Pa(t);
					break;
				case 10:
					li(t.type, t);
					break;
				case 22:
				case 23:
					Ma(t), Da(t), e !== null && D(pv, t);
					break;
				case 24: li(v0, t);
			}
		}
		function vc(e) {
			return (e.mode & W) !== U;
		}
		function yc(e, t) {
			vc(e) ? (Bi(), xc(t, e), Ri()) : xc(t, e);
		}
		function bc(e, t, n) {
			vc(e) ? (Bi(), Sc(n, e, t), Ri()) : Sc(n, e, t);
		}
		function xc(e, t) {
			try {
				var n = t.updateQueue, r = n === null ? null : n.lastEffect;
				if (r !== null) {
					var i = r.next;
					n = i;
					do {
						if ((n.tag & e) === e && (r = void 0, (e & wy) !== Sy && (T3 = !0), r = M(t, Rv, n), (e & wy) !== Sy && (T3 = !1), r !== void 0 && typeof r != "function")) {
							var a = void 0;
							a = (n.tag & Ty) === 0 ? (n.tag & wy) === 0 ? "useEffect" : "useInsertionEffect" : "useLayoutEffect";
							var o = void 0;
							o = r === null ? " You returned null. If your effect does not require clean up, return undefined (or nothing)." : typeof r.then == "function" ? "\n\nIt looks like you wrote " + a + "(async () => ...) or returned a Promise. Instead, write the async function inside your effect and call it immediately:\n\n" + a + "(() => {\n  async function fetchData() {\n    // You can await here\n    const response = await MyAPI.getData(someId);\n    // ...\n  }\n  fetchData();\n}, [someId]); // Or [] if effect doesn't need props or state\n\nLearn more about data fetching with Hooks: https://react.dev/link/hooks-data-fetching" : " You returned: " + r, M(t, function(e, t) {
								console.error("%s must not return anything besides a function, which is used for clean-up.%s", e, t);
							}, a, o);
						}
						n = n.next;
					} while (n !== i);
				}
			} catch (e) {
				Bu(t, t.return, e);
			}
		}
		function Sc(e, t, n) {
			try {
				var r = t.updateQueue, i = r === null ? null : r.lastEffect;
				if (i !== null) {
					var a = i.next;
					r = a;
					do {
						if ((r.tag & e) === e) {
							var o = r.inst, s = o.destroy;
							s !== void 0 && (o.destroy = void 0, (e & wy) !== Sy && (T3 = !0), i = t, M(i, Bv, i, n, s), (e & wy) !== Sy && (T3 = !1));
						}
						r = r.next;
					} while (r !== a);
				}
			} catch (e) {
				Bu(t, t.return, e);
			}
		}
		function Cc(e, t) {
			vc(e) ? (Bi(), xc(t, e), Ri()) : xc(t, e);
		}
		function wc(e, t, n) {
			vc(e) ? (Bi(), Sc(n, e, t), Ri()) : Sc(n, e, t);
		}
		function Tc(e) {
			var t = e.updateQueue;
			if (t !== null) {
				var n = e.stateNode;
				e.type.defaultProps || "ref" in e.memoizedProps || b2 || (n.props !== e.memoizedProps && console.error("Expected %s props to match memoized props before processing the update queue. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", E(e) || "instance"), n.state !== e.memoizedState && console.error("Expected %s state to match memoized state before processing the update queue. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", E(e) || "instance"));
				try {
					M(e, wa, t, n);
				} catch (t) {
					Bu(e, e.return, t);
				}
			}
		}
		function Ec(e, t, n) {
			return e.getSnapshotBeforeUpdate(t, n);
		}
		function Dc(e, t) {
			var n = t.memoizedProps, r = t.memoizedState;
			t = e.stateNode, e.type.defaultProps || "ref" in e.memoizedProps || b2 || (t.props !== e.memoizedProps && console.error("Expected %s props to match memoized props before getSnapshotBeforeUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", E(e) || "instance"), t.state !== e.memoizedState && console.error("Expected %s state to match memoized state before getSnapshotBeforeUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", E(e) || "instance"));
			try {
				var i = bs(e.type, n), a = M(e, Ec, t, i, r);
				n = E2, a !== void 0 || n.has(e.type) || (n.add(e.type), M(e, function() {
					console.error("%s.getSnapshotBeforeUpdate(): A snapshot value (or null) must be returned. You have returned undefined.", E(e));
				})), t.__reactInternalSnapshotBeforeUpdate = a;
			} catch (t) {
				Bu(e, e.return, t);
			}
		}
		function Oc(e, t, n) {
			n.props = bs(e.type, e.memoizedProps), n.state = e.memoizedState, vc(e) ? (Bi(), M(e, Iv, e, t, n), Ri()) : M(e, Iv, e, t, n);
		}
		function kc(e) {
			var t = e.ref;
			if (t !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var n = e.stateNode;
						break;
					case 30:
						n = e.stateNode;
						var r = tr(e.memoizedProps, n);
						(n.ref === null || n.ref.name !== r) && (n.ref = jf(r)), n = n.ref;
						break;
					case 7:
						e.stateNode === null && (n = new Mf(e), S(e, qf, n), e.stateNode = n), n = e.stateNode;
						break;
					default: n = e.stateNode;
				}
				if (typeof t == "function") {
					if (vc(e)) try {
						Bi(), e.refCleanup = t(n);
					} finally {
						Ri();
					}
					else e.refCleanup = t(n);
				} else typeof t == "string" ? console.error("String refs are no longer supported.") : t.hasOwnProperty("current") || console.error("Unexpected ref object provided for %s. Use either a ref-setter function or React.createRef().", E(e)), t.current = n;
			}
		}
		function Ac(e, t) {
			try {
				M(e, kc, e);
			} catch (n) {
				Bu(e, t, n);
			}
		}
		function jc(e, t) {
			var n = e.ref, r = e.refCleanup;
			if (n !== null) {
				if (typeof r == "function") try {
					if (vc(e)) try {
						Bi(), M(e, r);
					} finally {
						Ri(e);
					}
					else M(e, r);
				} catch (n) {
					Bu(e, t, n);
				} finally {
					e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
				}
				else if (typeof n == "function") try {
					if (vc(e)) try {
						Bi(), M(e, n, null);
					} finally {
						Ri(e);
					}
					else M(e, n, null);
				} catch (n) {
					Bu(e, t, n);
				}
				else n.current = null;
			}
		}
		function Mc(e, t, n, r) {
			var i = e.memoizedProps, a = i.id, o = i.onCommit;
			i = i.onRender, t = t === null ? "mount" : "update", ov && (t = "nested-update"), typeof i == "function" && i(a, t, e.actualDuration, e.treeBaseDuration, e.actualStartTime, n), typeof o == "function" && o(a, t, r, n);
		}
		function Nc(e, t, n, r) {
			var i = e.memoizedProps;
			e = i.id, i = i.onPostCommit, t = t === null ? "mount" : "update", ov && (t = "nested-update"), typeof i == "function" && i(e, t, r, n);
		}
		function Pc(e, t) {
			if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) Yf(e.stateNode, t[n]);
		}
		function Fc(e) {
			for (var t = e.return; t !== null && (Rc(t) && Yf(e.stateNode, t.stateNode), !Lc(t));) t = t.return;
		}
		function Ic(e) {
			for (var t = e.return; t !== null && (Rc(t) && Xf(e.stateNode, t.stateNode), !Lc(t));) t = t.return;
		}
		function Lc(e) {
			return e.tag === 5 || e.tag === 3 || e.tag === 27;
		}
		function Rc(e) {
			return e && e.tag === 7 && e.stateNode !== null;
		}
		function zc(e) {
			var t = e.type, n = e.memoizedProps, r = e.stateNode;
			try {
				M(e, nf, r, t, n, e);
			} catch (t) {
				Bu(e, e.return, t);
			}
		}
		function Bc(e, t, n) {
			try {
				M(e, af, e.stateNode, e.type, n, t, e);
			} catch (t) {
				Bu(e, e.return, t);
			}
		}
		function Vc(e) {
			return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && lf(e.type) || e.tag === 4;
		}
		function Hc(e) {
			e: for (;;) {
				for (; e.sibling === null;) {
					if (e.return === null || Vc(e.return)) return null;
					e = e.return;
				}
				for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
					if (e.tag === 27 && lf(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
					e.child.return = e, e = e.child;
				}
				if (!(e.flags & 2)) return e.stateNode;
			}
		}
		function Uc(e, t, n, r) {
			var i = e.tag;
			if (i === 5 || i === 6) i = e.stateNode, t ? (cf(n), (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t)) : (cf(n), t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(i), i = n._reactRootContainer, i != null || t.onclick !== null || (t.onclick = hn)), Pc(e, r), sg = !0;
			else if (i !== 4 && (i === 27 && (Pc(e, r), r = null, lf(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null)) for (Uc(e, t, n, r), e = e.sibling; e !== null;) Uc(e, t, n, r), e = e.sibling;
		}
		function Wc(e, t, n, r) {
			var i = e.tag;
			if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), Pc(e, r), sg = !0;
			else if (i !== 4 && (i === 27 && (Pc(e, r), r = null, lf(e.type) && (n = e.stateNode)), e = e.child, e !== null)) for (Wc(e, t, n, r), e = e.sibling; e !== null;) Wc(e, t, n, r), e = e.sibling;
		}
		function Gc(e) {
			for (var t, n = e.return; n !== null;) {
				if (Vc(n)) {
					t = n;
					break;
				}
				n = n.return;
			}
			n = null;
			for (var r = e.return; r !== null;) {
				if (Rc(r)) {
					var i = r.stateNode;
					n === null ? n = [i] : n.push(i);
				}
				if (Lc(r)) break;
				r = r.return;
			}
			if (t == null) throw Error("Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue.");
			switch (t.tag) {
				case 27:
					t = t.stateNode, r = Hc(e), Wc(e, r, t, n);
					break;
				case 5:
					r = t.stateNode, t.flags & 32 && (of(r), t.flags &= -33), t = Hc(e), Wc(e, t, r, n);
					break;
				case 3:
				case 4:
					t = t.stateNode.containerInfo, r = Hc(e), Uc(e, r, t, n);
					break;
				default: throw Error("Invalid host parent fiber. This error is likely caused by a bug in React. Please file an issue.");
			}
		}
		function Kc(e) {
			var t = e.stateNode, n = e.memoizedProps;
			try {
				M(e, hp, e.type, n, t, e);
			} catch (t) {
				Bu(e, e.return, t);
			}
		}
		function qc(e) {
			(e.tag === 30 || e.subtreeFlags & 33554432) && (D2 = !0);
		}
		function Jc() {
			var e = k2;
			return k2 = null, e;
		}
		function Yc(e, t, n, r, i) {
			return A2 = 0, (t = Xc(e.child, t, n, r, i)) && e._debugTask != null && rv === null && (rv = e._debugTask), t;
		}
		function Xc(e, t, n, r, i) {
			for (var a = !1; e !== null;) {
				if (e.tag === 5) {
					var o = e.stateNode;
					if (r !== null) {
						var s = wf(o);
						r.push(s), s.view && (a = !0);
					} else a || wf(o).view && (a = !0);
					D2 = !0, xf(o, A2 === 0 ? t : t + "_" + A2, n), A2++;
				} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || Xc(e.child, t, n, r, i) && (a = !0);
				e = e.sibling;
			}
			return a;
		}
		function Zc(e, t) {
			for (; e !== null;) e.tag === 5 ? Sf(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || Zc(e.child, t), e = e.sibling;
		}
		function Qc(e) {
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if ((e.tag !== 22 || e.memoizedState === null) && (Qc(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
					var t = e.memoizedProps;
					if (t.name == null || t.name === "auto") throw Error("Found a pair with an auto name. This is a bug in React.");
					var n = t.name;
					t = rr(t.default, t.share), t !== "none" && (Yc(e, n, t, null, !1) || Zc(e.child, !1));
				}
				e = e.sibling;
			}
		}
		function $c(e, t) {
			if (e.tag === 30) {
				var n = e.stateNode, r = e.memoizedProps, i = tr(r, n), a = rr(r.default, n.paired ? r.share : r.enter);
				a === "none" ? Qc(e) : Yc(e, i, a, null, !1) ? (Qc(e), n.paired || t || eu(e, r.onEnter)) : Zc(e.child, !1);
			} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) $c(e, t), e = e.sibling;
			else Qc(e);
		}
		function el(e) {
			if (O2 !== null && O2.size !== 0) {
				var t = O2;
				if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
					if (e.tag !== 22 || e.memoizedState === null) {
						if (e.tag === 30 && e.flags & 18874368) {
							var n = e.memoizedProps, r = n.name;
							if (r != null && r !== "auto") {
								var i = t.get(r);
								if (i !== void 0) {
									var a = rr(n.default, n.share);
									if (a !== "none" && (Yc(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, eu(e, n.onShare)) : Zc(e.child, !1)), t.delete(r), t.size === 0) break;
								}
							}
						}
						el(e);
					}
					e = e.sibling;
				}
			}
		}
		function tl(e) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = tr(t, e.stateNode), r = O2 === null ? void 0 : O2.get(n), i = rr(t.default, r === void 0 ? t.exit : t.share);
				i !== "none" && (Yc(e, n, i, null, !1) ? r === void 0 ? eu(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, O2.delete(n), eu(e, t.onShare)) : Zc(e.child, !1)), O2 !== null && el(e);
			} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) tl(e), e = e.sibling;
			else O2 !== null && el(e);
		}
		function nl(e) {
			for (e = e.child; e !== null;) {
				if (e.tag === 30) {
					var t = e.memoizedProps, n = tr(t, e.stateNode);
					t = rr(t.default, t.update), e.flags &= -5, t !== "none" && Yc(e, n, t, e.memoizedState = [], !1);
				} else e.subtreeFlags & 33554432 && nl(e);
				e = e.sibling;
			}
		}
		function rl(e) {
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var t = e.stateNode;
						t.paired !== null && (t.paired = null, Zc(e.child, !1));
					}
					rl(e);
				}
				e = e.sibling;
			}
		}
		function il(e) {
			if (e.tag === 30) e.stateNode.paired = null, Zc(e.child, !1), rl(e);
			else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) il(e), e = e.sibling;
			else rl(e);
		}
		function al(e) {
			for (e = e.child; e !== null;) e.tag === 30 ? Zc(e.child, !1) : e.subtreeFlags & 33554432 && al(e), e = e.sibling;
		}
		function ol(e, t, n, r, i, a, o) {
			for (var s = !1; t !== null;) {
				if (t.tag === 5) {
					var c = t.stateNode;
					if (a !== null && A2 < a.length) {
						var l = a[A2], u = wf(c);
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
					e.flags & 4 && xf(c, A2 === 0 ? n : n + "_" + A2, i), s && e.flags & 4 || (k2 === null && (k2 = []), k2.push(c, A2 === 0 ? r : r + "_" + A2, t.memoizedProps)), A2++;
				} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : ol(e, t.child, n, r, i, a, o) && (s = !0));
				t = t.sibling;
			}
			return s;
		}
		function sl(e, t) {
			for (e = e.child; e !== null;) {
				if (e.tag === 30) {
					var n = e.memoizedProps, r = e.stateNode, i = tr(n, r), a = rr(n.default, n.update);
					if (t) {
						r = r.clones;
						var o = r === null ? null : r.map(Tf);
					} else o = e.memoizedState, e.memoizedState = null;
					r = e;
					var s = e.child, c = i;
					A2 = 0, a = ol(r, s, c, i, a, o, !1), e.flags & 4 && a && (t || eu(e, n.onUpdate));
				} else e.subtreeFlags & 33554432 && sl(e, t);
				e = e.sibling;
			}
		}
		function cl(e) {
			var t = e.memoizedProps.name;
			if (t != null && t !== "auto") {
				var n = j2.get(t);
				if (n !== void 0) {
					if (n !== e && n !== e.alternate && !M2[t]) {
						M2[t] = !0;
						var r = JSON.stringify(t);
						M(e, function() {
							console.error("There are two <ViewTransition name=%s> components with the same name mounted at the same time. This is not supported and will cause View Transitions to error. Try to use a more unique name e.g. by using a namespace prefix and adding the id of an item to the name.", r);
						}), M(n, function() {
							console.error("The existing <ViewTransition name=%s> duplicate has this stack trace.", r);
						});
					}
				} else j2.set(t, e);
			}
		}
		function ll(e) {
			var t = e.memoizedProps.name;
			if (t != null && t !== "auto") {
				var n = j2.get(t);
				n === void 0 || n !== e && n !== e.alternate || j2.delete(t);
			}
		}
		function ul(e, t) {
			return t.tag === 31 ? (t = t.memoizedState, e.memoizedState !== null && t === null) : t.tag === 13 ? (e = e.memoizedState, t = t.memoizedState, e !== null && e.dehydrated !== null && (t === null || t.dehydrated === null)) : t.tag === 3 && e.memoizedState.isDehydrated && !(t.flags & 256);
		}
		function dl(e, t, n) {
			if (e = e.containerInfo, b6 = gb, e = Yn(e), Xn(e)) {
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
			for (x6 = {
				focusedElem: e,
				selectionRange: r
			}, gb = !1, n = (n & 335544064) === n, V2 = t, t = n ? 9270 : 1024; V2 !== null;) {
				if (e = V2, n && (r = e.deletions, r !== null)) for (a = 0; a < r.length; a++) n && tl(r[a]);
				if (e.alternate === null && e.flags & 2) n && qc(e), fl(n);
				else {
					if (e.tag === 22) {
						if (r = e.alternate, e.memoizedState !== null) {
							r !== null && r.memoizedState === null && n && tl(r), fl(n);
							continue;
						}
						if (r !== null && r.memoizedState !== null) {
							n && qc(e), fl(n);
							continue;
						}
					}
					r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, V2 = r) : (n && nl(e), fl(n));
				}
			}
			O2 = null;
		}
		function fl(e) {
			for (; V2 !== null;) {
				var t = V2, n = t, r = e, i = n.alternate, a = n.flags;
				switch (n.tag) {
					case 0:
					case 11:
					case 15: break;
					case 1:
						a & 1024 && i !== null && Dc(n, i);
						break;
					case 3:
						if (a & 1024) {
							if (r = n.stateNode.containerInfo, n = r.nodeType, n === 9) Zf(r);
							else if (n === 1) switch (r.nodeName) {
								case "HEAD":
								case "HTML":
								case "BODY":
									Zf(r);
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
						r && i !== null && (r = i, i = n, n = tr(r.memoizedProps, r.stateNode), i = i.memoizedProps, i = rr(i.default, i.update), i !== "none" && Yc(r, n, i, r.memoizedState = [], !0));
						break;
					default: if (a & 1024) throw Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
				}
				if (r = t.sibling, r !== null) {
					r.return = t.return, V2 = r;
					break;
				}
				V2 = t.return;
			}
		}
		function pl(e, t, n) {
			var r = ki(), i = ji(), a = Ni(), o = Pi(), s = n.flags;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Al(e, n), s & 4 && yc(n, Ty | Cy);
					break;
				case 1:
					if (Al(e, n), s & 4) {
						if (e = n.stateNode, t === null) n.type.defaultProps || "ref" in n.memoizedProps || b2 || (e.props !== n.memoizedProps && console.error("Expected %s props to match memoized props before componentDidMount. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", E(n) || "instance"), e.state !== n.memoizedState && console.error("Expected %s state to match memoized state before componentDidMount. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", E(n) || "instance")), vc(n) ? (Bi(), M(n, Av, n, e), Ri()) : M(n, Av, n, e);
						else {
							var c = bs(n.type, t.memoizedProps);
							t = t.memoizedState, n.type.defaultProps || "ref" in n.memoizedProps || b2 || (e.props !== n.memoizedProps && console.error("Expected %s props to match memoized props before componentDidUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", E(n) || "instance"), e.state !== n.memoizedState && console.error("Expected %s state to match memoized state before componentDidUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", E(n) || "instance")), vc(n) ? (Bi(), M(n, Mv, n, e, c, t, e.__reactInternalSnapshotBeforeUpdate), Ri()) : M(n, Mv, n, e, c, t, e.__reactInternalSnapshotBeforeUpdate);
						}
					}
					s & 64 && Tc(n), s & 512 && Ac(n, n.return);
					break;
				case 3:
					if (t = Ti(), Al(e, n), s & 64 && (s = n.updateQueue, s !== null)) {
						if (c = null, n.child !== null) switch (n.child.tag) {
							case 27:
							case 5:
							case 1: c = n.child.stateNode;
						}
						try {
							M(n, wa, s, c);
						} catch (e) {
							Bu(n, n.return, e);
						}
					}
					e.effectDuration += Ei(t);
					break;
				case 27: t === null && s & 4 && Kc(n);
				case 26:
				case 5:
					if (Al(e, n), t === null) {
						if (s & 4) zc(n);
						else if (s & 64) {
							e = n.type, t = n.memoizedProps, c = n.stateNode;
							try {
								M(n, rf, c, e, t, n);
							} catch (e) {
								Bu(n, n.return, e);
							}
						}
					}
					s & 512 && Ac(n, n.return);
					break;
				case 12:
					if (s & 4) {
						s = Ti(), Al(e, n), e = n.stateNode, e.effectDuration += Di(s);
						try {
							M(n, Mc, n, t, T0, e.effectDuration);
						} catch (e) {
							Bu(n, n.return, e);
						}
					} else Al(e, n);
					break;
				case 31:
					Al(e, n), s & 4 && bl(e, n);
					break;
				case 13:
					Al(e, n), s & 4 && xl(e, n), s & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (s = Wu.bind(null, n), rp(e, s))));
					break;
				case 22:
					if (s = n.memoizedState !== null || I2, !s) {
						var l = t !== null && t.memoizedState !== null || L2;
						t = I2, c = L2, I2 = s, (L2 = l) && !c ? (s = F2, n.subtreeFlags & 8772 && (s |= P2), Pl(e, n, s), (n.mode & W) !== U && 0 <= K && 0 <= q && .05 < q - K && dr(n, K, q)) : Al(e, n), I2 = t, L2 = c;
					}
					break;
				case 30:
					s & 18874368 && cl(n), Al(e, n), s & 512 && Ac(n, n.return);
					break;
				case 7: s & 512 && Ac(n, n.return);
				default: Al(e, n);
			}
			(n.mode & W) !== U && 0 <= K && 0 <= q && ((M0 || .05 < A0) && mr(n, K, q, A0, j0), n.alternate === null && n.return !== null && n.return.alternate !== null && .05 < q - K && (ul(n.return.alternate, n.return) || ur(n, K, q, "Mount"))), Ai(r), Mi(i), j0 = a, M0 = o;
		}
		function ml(e, t) {
			for (e = e.child; e !== null;) hl(e, t), e = e.sibling;
		}
		function hl(e, t) {
			switch (e.tag) {
				case 5:
				case 26:
					try {
						var n = e.stateNode;
						t ? M(e, hf, n) : M(e, vf, e.stateNode, e.memoizedProps);
					} catch (t) {
						Bu(e, e.return, t);
					}
					gl(e, t);
					break;
				case 6:
					try {
						var r = e.stateNode;
						t ? M(e, gf, r) : M(e, yf, r, e.memoizedProps), sg = !0;
					} catch (t) {
						Bu(e, e.return, t);
					}
					break;
				case 18:
					try {
						var i = e.stateNode;
						t ? M(e, mf, i) : M(e, _f, e.stateNode);
					} catch (t) {
						Bu(e, e.return, t);
					}
					break;
				case 22:
				case 23:
					e.memoizedState === null && ml(e, t);
					break;
				default: ml(e, t);
			}
		}
		function gl(e, t) {
			if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
				e: {
					var n = e, r = t;
					switch (n.tag) {
						case 4:
							hl(n, r);
							break e;
						case 22:
							n.memoizedState === null && gl(n, r);
							break e;
						default: gl(n, r);
					}
				}
				e = e.sibling;
			}
		}
		function _l(e) {
			var t = e.alternate;
			t !== null && (e.alternate = null, _l(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && tt(t)), e.stateNode = null, e._debugOwner = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
		}
		function vl(e, t, n) {
			for (n = n.child; n !== null;) yl(e, t, n), n = n.sibling;
		}
		function yl(e, t, n) {
			if (jh && typeof jh.onCommitFiberUnmount == "function") try {
				jh.onCommitFiberUnmount(Ah, n);
			} catch (e) {
				Mh || (Mh = !0, console.error("React instrumentation encountered an error: %o", e));
			}
			var r = ki(), i = ji(), a = Ni(), o = Pi();
			switch (n.tag) {
				case 26:
					L2 || jc(n, t), vl(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !L2 && (e = n.stateNode, e.parentNode.removeChild(e));
					break;
				case 27:
					L2 || jc(n, t), Ic(n);
					var s = J2, c = Y2;
					lf(n.type) && (J2 = n.stateNode, Y2 = !1), vl(e, t, n), M(n, gp, n.stateNode, n.type, n.memoizedProps), J2 = s, Y2 = c;
					break;
				case 5: L2 || jc(n, t), Ic(n);
				case 6:
					if (n.tag === 6 && Ic(n), s = J2, c = Y2, J2 = null, vl(e, t, n), J2 = s, Y2 = c, J2 !== null) {
						if (Y2) try {
							M(n, df, J2, n.stateNode), sg = !0;
						} catch (e) {
							Bu(n, t, e);
						}
						else try {
							M(n, uf, J2, n.stateNode), sg = !0;
						} catch (e) {
							Bu(n, t, e);
						}
					}
					break;
				case 18:
					J2 !== null && (Y2 ? (e = J2, ff(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), gm(e)) : ff(J2, n.stateNode));
					break;
				case 4:
					s = J2, c = Y2, J2 = n.stateNode.containerInfo, Y2 = !0, vl(e, t, n), J2 = s, Y2 = c;
					break;
				case 0:
				case 11:
				case 14:
				case 15:
					Sc(wy, n, t), L2 || bc(n, t, Ty), vl(e, t, n);
					break;
				case 1:
					L2 || (jc(n, t), s = n.stateNode, typeof s.componentWillUnmount == "function" && Oc(n, t, s)), vl(e, t, n);
					break;
				case 21:
					vl(e, t, n);
					break;
				case 22:
					L2 = (s = L2) || n.memoizedState !== null, vl(e, t, n), L2 = s;
					break;
				case 30:
					n.flags & 18874368 && ll(n), jc(n, t), vl(e, t, n);
					break;
				case 7:
					L2 || jc(n, t), vl(e, t, n);
					break;
				default: vl(e, t, n);
			}
			(n.mode & W) !== U && 0 <= K && 0 <= q && (M0 || .05 < A0) && mr(n, K, q, A0, j0), Ai(r), Mi(i), j0 = a, M0 = o;
		}
		function bl(e, t) {
			if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
				e = e.dehydrated;
				try {
					M(t, up, e);
				} catch (e) {
					Bu(t, t.return, e);
				}
			}
		}
		function xl(e, t) {
			if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
				M(t, dp, e);
			} catch (e) {
				Bu(t, t.return, e);
			}
		}
		function Sl(e) {
			switch (e.tag) {
				case 31:
				case 13:
				case 19:
					var t = e.stateNode;
					return t === null && (t = e.stateNode = new B2()), t;
				case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new B2()), t;
				default: throw Error("Unexpected Suspense handler tag (" + e.tag + "). This is a bug in React.");
			}
		}
		function Cl(e, t) {
			var n = Sl(e);
			t.forEach(function(t) {
				if (!n.has(t)) {
					if (n.add(t), Nh) {
						if (H2 !== null && U2 !== null) Xu(U2, H2);
						else throw Error("Expected finished root and lanes to be set. This is a bug in React.");
					}
					var r = Gu.bind(null, e, t);
					t.then(r, r);
				}
			});
		}
		function wl(e, t, n) {
			var r = t.deletions;
			if (r !== null) for (var i = 0; i < r.length; i++) {
				var a = e, o = t, s = r[i], c = ki(), l = o;
				e: for (; l !== null;) {
					switch (l.tag) {
						case 27:
							if (lf(l.type)) {
								J2 = l.stateNode, Y2 = !1;
								break e;
							}
							break;
						case 5:
							J2 = l.stateNode, Y2 = !1;
							break e;
						case 3:
						case 4:
							J2 = l.stateNode.containerInfo, Y2 = !0;
							break e;
					}
					l = l.return;
				}
				if (J2 === null) throw Error("Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue.");
				yl(a, o, s), J2 = null, Y2 = !1, (s.mode & W) !== U && 0 <= K && 0 <= q && .05 < q - K && ur(s, K, q, "Unmount"), Ai(c), a = s, o = a.alternate, o !== null && (o.return = null), a.return = null;
			}
			if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) Tl(t, e, n), t = t.sibling;
		}
		function Tl(e, t, n) {
			var r = ki(), i = ji(), a = Ni(), o = Pi(), s = e.alternate, c = e.flags;
			switch (e.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					if (c & 4 && (s = e.updateQueue, s = s === null ? null : s.events, s !== null)) for (var l = 0; l < s.length; l++) {
						var u = s[l];
						u.ref.impl = u.nextImpl;
					}
					wl(t, e, n), El(e), c & 4 && (Sc(wy | Cy, e, e.return), xc(wy | Cy, e), bc(e, e.return, Ty | Cy));
					break;
				case 1:
					wl(t, e, n), El(e), c & 512 && (L2 || s === null || jc(s, s.return)), c & 64 && I2 && (t = e.updateQueue, t !== null && (n = t.callbacks, n !== null && (c = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = c === null ? n : c.concat(n))));
					break;
				case 26:
					if (l = X2, wl(t, e, n), El(e), c & 512 && (L2 || s === null || jc(s, s.return)), c & 4) {
						if (c = s === null ? null : s.memoizedState, n = e.memoizedState, s === null) {
							if (n === null) {
								if (e.stateNode === null) {
									if (I2) e.stateNode = Yd(e.type, e.memoizedProps, t.containerInfo, e);
									else {
										e: {
											t = e.type, n = e.memoizedProps, c = l.ownerDocument || l;
											t: switch (t) {
												case "title":
													s = c.getElementsByTagName("title")[0], (!s || s[Qh] || s[Gh] || s.namespaceURI === Lg || s.hasAttribute("itemprop")) && (s = c.createElement(t), c.head.insertBefore(s, c.querySelector("head > title"))), Md(s, t, n), s[Gh] = e, ot(s), t = s;
													break e;
												case "link":
													if (l = Mp("link", "href", c).get(t + (n.href || ""))) {
														for (u = 0; u < l.length; u++) if (s = l[u], s.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && s.getAttribute("rel") === (n.rel == null ? null : n.rel) && s.getAttribute("title") === (n.title == null ? null : n.title) && s.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
															l.splice(u, 1);
															break t;
														}
													}
													s = c.createElement(t), Md(s, t, n), c.head.appendChild(s);
													break;
												case "meta":
													if (l = Mp("meta", "content", c).get(t + (n.content || ""))) {
														for (u = 0; u < l.length; u++) if (s = l[u], N(n.content, "content"), s.getAttribute("content") === (n.content == null ? null : "" + n.content) && s.getAttribute("name") === (n.name == null ? null : n.name) && s.getAttribute("property") === (n.property == null ? null : n.property) && s.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && s.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
															l.splice(u, 1);
															break t;
														}
													}
													s = c.createElement(t), Md(s, t, n), c.head.appendChild(s);
													break;
												default: throw Error("getNodesForType encountered a type it did not expect: \"" + t + "\". This is a bug in React.");
											}
											s[Gh] = e, ot(s), t = s;
										}
										e.stateNode = t;
									}
								} else I2 || Np(l, e.type, e.stateNode);
							} else e.stateNode = Op(l, n, e.memoizedProps);
						} else c === n ? n === null && e.stateNode !== null && Bc(e, e.memoizedProps, s.memoizedProps) : (c === null ? (t = s.stateNode, t === null || L2 || t.parentNode.removeChild(t)) : c.count--, n === null ? I2 || Np(l, e.type, e.stateNode) : Op(l, n, e.memoizedProps));
					}
					break;
				case 27:
					wl(t, e, n), El(e), c & 512 && (L2 || s === null || jc(s, s.return)), s !== null && c & 4 && Bc(e, e.memoizedProps, s.memoizedProps);
					break;
				case 5:
					if (l = R2, R2 = !1, wl(t, e, n), R2 = l, El(e), c & 512 && (L2 || s === null || jc(s, s.return)), e.flags & 32) {
						t = e.stateNode;
						try {
							M(e, of, t), sg = !0;
						} catch (t) {
							Bu(e, e.return, t);
						}
					}
					c & 4 && e.stateNode != null && (t = e.memoizedProps, Bc(e, t, s === null ? t : s.memoizedProps)), c & 1024 && (z2 = !0, e.type !== "form" && console.error("Unexpected host component type. Expected a form. This is a bug in React."));
					break;
				case 6:
					if (wl(t, e, n), El(e), c & 4) {
						if (e.stateNode === null) throw Error("This should have a text node initialized. This error is likely caused by a bug in React. Please file an issue.");
						t = e.memoizedProps, n = s === null ? t : s.memoizedProps, c = e.stateNode;
						try {
							M(e, sf, c, n, t), sg = !0;
						} catch (t) {
							Bu(e, e.return, t);
						}
					}
					break;
				case 3:
					if (l = Ti(), sg = !1, G6 = null, u = X2, X2 = vp(t.containerInfo), wl(t, e, n), X2 = u, El(e), c & 4 && s !== null && s.memoizedState.isDehydrated) try {
						M(e, lp, t.containerInfo);
					} catch (t) {
						Bu(e, e.return, t);
					}
					z2 && (z2 = !1, Dl(e)), t.effectDuration += Ei(l), sg = !1;
					break;
				case 4:
					c = R2, R2 = I2, s = ft(), l = X2, X2 = vp(e.stateNode.containerInfo), wl(t, e, n), El(e), X2 = l, sg && G2 && (K2 = !0), sg = s, R2 = c;
					break;
				case 12:
					c = Ti(), wl(t, e, n), El(e), e.stateNode.effectDuration += Di(c);
					break;
				case 31:
					wl(t, e, n), El(e), c & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Cl(e, t)));
					break;
				case 13:
					wl(t, e, n), El(e), e.child.flags & 8192 && e.memoizedState !== null != (s !== null && s.memoizedState !== null) && (z4 = xh()), c & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Cl(e, t)));
					break;
				case 22:
					l = e.memoizedState !== null, u = s !== null && s.memoizedState !== null;
					var d = I2, f = L2, p = R2;
					I2 = d || l, R2 = p || l, L2 = f || u, wl(t, e, n), L2 = f, R2 = p, I2 = d, u && !l && !d && !f && (e.mode & W) !== U && 0 <= K && 0 <= q && .05 < q - K && dr(e, K, q), El(e), c & 8192 && (t = e.stateNode, t._visibility = l ? t._visibility & ~N1 : t._visibility | N1, !l || s === null || u || I2 || L2 || (t = F2, n = u || L2, s = I2, u = L2, I2 = l || I2, L2 = n, Ml(e, t), (e.mode & W) !== U && 0 <= K && 0 <= q && .05 < q - K && ur(e, K, q, "Disconnect"), I2 = s, L2 = u), !l && R2 || ml(e, l)), c & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, Cl(e, n))));
					break;
				case 19:
					wl(t, e, n), El(e), c & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Cl(e, t)));
					break;
				case 30:
					c & 512 && (L2 || s === null || jc(s, s.return)), c = ft(), l = G2, u = (n & 335544064) === n, d = e.memoizedProps, G2 = u && rr(d.default, d.update) !== "none", wl(t, e, n), El(e), u && s !== null && sg && (e.flags |= 4), G2 = l, sg = c;
					break;
				case 21: break;
				case 7: c & 512 && (L2 || s === null || jc(s, s.return)), s && s.stateNode !== null && (s.stateNode._fragmentFiber = e);
				default: wl(t, e, n), El(e);
			}
			(e.mode & W) !== U && 0 <= K && 0 <= q && ((M0 || .05 < A0) && mr(e, K, q, A0, j0), e.alternate === null && e.return !== null && e.return.alternate !== null && .05 < q - K && (ul(e.return.alternate, e.return) || ur(e, K, q, "Mount"))), Ai(r), Mi(i), j0 = a, M0 = o;
		}
		function El(e) {
			var t = e.flags;
			if (t & 2) {
				try {
					M(e, Gc, e);
				} catch (t) {
					Bu(e, e.return, t);
				}
				e.flags &= -3;
			}
			t & 4096 && (e.flags &= -4097);
		}
		function Dl(e) {
			if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
				var t = e;
				Dl(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, gb = !0, t.reset(), gb = !1), e = e.sibling;
			}
		}
		function Ol(e, t) {
			if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) kl(t, e), t = t.sibling;
			else sl(t, !1);
		}
		function kl(e, t) {
			var n = e.alternate;
			if (n === null) $c(e, !1);
			else switch (e.tag) {
				case 3:
					if (q2 = W2 = !1, Jc(), Ol(t, e), !W2 && !K2) {
						if (e = k2, e !== null) for (var r = 0; r < e.length; r += 3) {
							n = e[r];
							var i = e[r + 1];
							Sf(n, e[r + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate({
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
						})), q2 = !0;
					}
					k2 = null;
					break;
				case 5:
					Ol(t, e);
					break;
				case 4:
					r = W2, W2 = !1, Ol(t, e), W2 && (K2 = !0), W2 = r;
					break;
				case 22:
					e.memoizedState === null && (n.memoizedState === null ? Ol(t, e) : $c(e, !1));
					break;
				case 30:
					r = W2, i = Jc(), W2 = !1, Ol(t, e), W2 && (e.flags |= 4);
					var a = e.memoizedProps, o = e.stateNode;
					t = tr(a, o), o = tr(n.memoizedProps, o);
					var s = rr(a.default, a.update);
					s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, A2 = 0, t = ol(e, n, t, o, s, a, !0), A2 !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (eu(e, e.memoizedProps.onUpdate), k2 = i) : i !== null && (i.push.apply(i, k2), k2 = i), W2 = e.flags & 32 ? !0 : r;
					break;
				default: Ol(t, e);
			}
		}
		function Al(e, t) {
			if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) pl(e, t.alternate, t), t = t.sibling;
		}
		function jl(e, t) {
			var n = ki(), r = ji(), i = Ni(), a = Pi();
			switch (e.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					bc(e, e.return, Ty), Ml(e, t);
					break;
				case 1:
					jc(e, e.return);
					var o = e.stateNode;
					typeof o.componentWillUnmount == "function" && Oc(e, e.return, o), Ml(e, t);
					break;
				case 27: (t & F2) !== N2 && M(e, gp, e.stateNode, e.type, e.memoizedProps);
				case 5:
					jc(e, e.return), e.tag !== 5 && e.tag !== 27 || Ic(e), Ml(e, t);
					break;
				case 6:
					Ic(e);
					break;
				case 26:
					jc(e, e.return), o = e.stateNode, e.memoizedState !== null || o === null || L2 || o.parentNode.removeChild(o), Ml(e, t);
					break;
				case 22:
					e.memoizedState === null && Ml(e, t);
					break;
				case 30:
					e.flags & 18874368 && ll(e), jc(e, e.return), Ml(e, t);
					break;
				case 7: jc(e, e.return);
				default: Ml(e, t);
			}
			(e.mode & W) !== U && 0 <= K && 0 <= q && (M0 || .05 < A0) && mr(e, K, q, A0, j0), Ai(n), Mi(r), j0 = i, M0 = a;
		}
		function Ml(e, t) {
			for (e = e.child; e !== null;) jl(e, t), e = e.sibling;
		}
		function Nl(e, t, n, r) {
			var i = ki(), a = ji(), o = Ni(), s = Pi(), c = n.flags, l = (r & P2) !== N2;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Pl(e, n, r), yc(n, Ty);
					break;
				case 1:
					if (Pl(e, n, r), t = n.stateNode, typeof t.componentDidMount == "function" && M(n, Av, n, t), t = n.updateQueue, t !== null) {
						e = n.stateNode;
						try {
							M(n, Ca, t, e);
						} catch (e) {
							Bu(n, n.return, e);
						}
					}
					l && c & 64 && Tc(n), Ac(n, n.return);
					break;
				case 27: (r & F2) !== N2 && Kc(n);
				case 5:
					n.tag !== 5 && n.tag !== 27 || Fc(n), Pl(e, n, r), l && t === null && c & 4 && zc(n), Ac(n, n.return);
					break;
				case 6:
					Fc(n);
					break;
				case 26:
					var u = n.stateNode;
					n.memoizedState !== null || u === null || I2 || Np(vp(u.ownerDocument), n.type, u), Pl(e, n, r), l && t === null && c & 4 && zc(n), Ac(n, n.return);
					break;
				case 12:
					if (l && c & 4) {
						c = Ti(), Pl(e, n, r), l = n.stateNode, l.effectDuration += Di(c);
						try {
							M(n, Mc, n, t, T0, l.effectDuration);
						} catch (e) {
							Bu(n, n.return, e);
						}
					} else Pl(e, n, r);
					break;
				case 31:
					Pl(e, n, r), l && c & 4 && bl(e, n);
					break;
				case 13:
					Pl(e, n, r), l && c & 4 && xl(e, n);
					break;
				case 22:
					n.memoizedState === null && Pl(e, n, r), Ac(n, n.return);
					break;
				case 30:
					Pl(e, n, r), c & 18874368 && cl(n), Ac(n, n.return);
					break;
				case 7: Ac(n, n.return);
				default: Pl(e, n, r);
			}
			(n.mode & W) !== U && 0 <= K && 0 <= q && (M0 || .05 < A0) && mr(n, K, q, A0, j0), Ai(i), Mi(a), j0 = o, M0 = s;
		}
		function Pl(e, t, n) {
			for (n = t.subtreeFlags & 8772 ? n : n & ~P2, t = t.child; t !== null;) Nl(e, t.alternate, t, n), t = t.sibling;
		}
		function Fl(e, t) {
			var n = null;
			e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && yi(e), n != null && bi(n));
		}
		function Il(e, t) {
			e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (yi(t), e != null && bi(e));
		}
		function Ll(e, t, n, r, i) {
			var a = (n & 335544064) === n;
			if (t.subtreeFlags & (a ? 10262 : 10256) || t.actualDuration !== 0 && (t.alternate === null || t.alternate.child !== t.child)) for (t = t.child; t !== null;) a = t.sibling, Rl(e, t, n, r, a === null ? i : a.actualStartTime), t = a;
			else a && al(t);
		}
		function Rl(e, t, n, r, i) {
			var a = ki(), o = ji(), s = Ni(), c = Pi(), l = D1, u = (n & 335544064) === n;
			u && t.alternate === null && t.return !== null && t.return.alternate !== null && il(t);
			var d = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15:
					(t.mode & W) !== U && 0 < t.actualStartTime && t.flags & 1 && fr(t, t.actualStartTime, i, Z2, n), Ll(e, t, n, r, i), d & 2048 && Cc(t, Ey | Cy);
					break;
				case 1:
					(t.mode & W) !== U && 0 < t.actualStartTime && (t.flags & 128 ? pr(t, t.actualStartTime, i, []) : t.flags & 1 && fr(t, t.actualStartTime, i, Z2, n)), Ll(e, t, n, r, i);
					break;
				case 3:
					var f = Ti(), p = Z2;
					Z2 = t.alternate !== null && t.alternate.memoizedState.isDehydrated && !(t.flags & 256), Ll(e, t, n, r, i), Z2 = p, u && q2 && (n = e.containerInfo, n = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, n.style.viewTransitionName === "root" && (n.style.viewTransitionName = ""), n = n.ownerDocument.documentElement, n !== null && n.style.viewTransitionName === "none" && (n.style.viewTransitionName = "")), d & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), r = t.memoizedState.cache, r !== n && (yi(r), n != null && bi(n))), e.passiveEffectDuration += Ei(f);
					break;
				case 12:
					if (d & 2048) {
						d = Ti(), Ll(e, t, n, r, i), e = t.stateNode, e.passiveEffectDuration += Di(d);
						try {
							M(t, Nc, t, t.alternate, T0, e.passiveEffectDuration);
						} catch (e) {
							Bu(t, t.return, e);
						}
					} else Ll(e, t, n, r, i);
					break;
				case 31:
					d = Z2, f = t.alternate === null ? null : t.alternate.memoizedState, u = t.memoizedState, f !== null && u === null ? (u = t.deletions, u !== null && 0 < u.length && u[0].tag === 18 ? (Z2 = !1, f = f.hydrationErrors, f !== null && pr(t, t.actualStartTime, i, f)) : Z2 = !0) : Z2 = !1, Ll(e, t, n, r, i), Z2 = d;
					break;
				case 13:
					d = Z2, f = t.alternate === null ? null : t.alternate.memoizedState, u = t.memoizedState, f === null || f.dehydrated === null || u !== null && u.dehydrated !== null ? Z2 = !1 : (u = t.deletions, u !== null && 0 < u.length && u[0].tag === 18 ? (Z2 = !1, f = f.hydrationErrors, f !== null && pr(t, t.actualStartTime, i, f)) : Z2 = !0), Ll(e, t, n, r, i), Z2 = d;
					break;
				case 23: break;
				case 22:
					p = t.stateNode, f = t.alternate, t.memoizedState === null ? (u && f !== null && f.memoizedState !== null && il(t), p._visibility & P1 ? Ll(e, t, n, r, i) : (p._visibility |= P1, zl(e, t, n, r, !!(t.subtreeFlags & 10256) || t.actualDuration !== 0 && (t.alternate === null || t.alternate.child !== t.child), i), (t.mode & W) === U || Z2 || (e = t.actualStartTime, 0 <= e && .05 < i - e && dr(t, e, i), 0 <= K && 0 <= q && .05 < q - K && dr(t, K, q)))) : (u && f !== null && f.memoizedState === null && il(f), p._visibility & P1 ? Ll(e, t, n, r, i) : Vl(e, t, n, r, i)), d & 2048 && Fl(f, t);
					break;
				case 24:
					Ll(e, t, n, r, i), d & 2048 && Il(t.alternate, t);
					break;
				case 30:
					u && (d = t.alternate, d !== null && (Zc(d.child, !0), Zc(t.child, !0))), Ll(e, t, n, r, i);
					break;
				default: Ll(e, t, n, r, i);
			}
			(t.mode & W) !== U && ((e = !Z2 && t.alternate === null && t.return !== null && t.return.alternate !== null) && (n = t.actualStartTime, 0 <= n && .05 < i - n && ur(t, n, i, "Mount")), 0 <= K && 0 <= q && ((M0 || .05 < A0) && mr(t, K, q, A0, j0), e && .05 < q - K && ur(t, K, q, "Mount"))), Ai(a), Mi(o), j0 = s, M0 = c, D1 = l;
		}
		function zl(e, t, n, r, i, a) {
			for (i &&= !!(t.subtreeFlags & 10256) || t.actualDuration !== 0 && (t.alternate === null || t.alternate.child !== t.child), t = t.child; t !== null;) {
				var o = t.sibling;
				Bl(e, t, n, r, i, o === null ? a : o.actualStartTime), t = o;
			}
		}
		function Bl(e, t, n, r, i, a) {
			var o = ki(), s = ji(), c = Ni(), l = Pi(), u = D1;
			i && (t.mode & W) !== U && 0 < t.actualStartTime && t.flags & 1 && fr(t, t.actualStartTime, a, Z2, n);
			var d = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15:
					zl(e, t, n, r, i, a), Cc(t, Ey);
					break;
				case 23: break;
				case 22:
					var f = t.stateNode;
					t.memoizedState === null ? (f._visibility |= P1, zl(e, t, n, r, i, a)) : f._visibility & P1 ? zl(e, t, n, r, i, a) : Vl(e, t, n, r, a), i && d & 2048 && Fl(t.alternate, t);
					break;
				case 24:
					zl(e, t, n, r, i, a), i && d & 2048 && Il(t.alternate, t);
					break;
				default: zl(e, t, n, r, i, a);
			}
			(t.mode & W) !== U && 0 <= K && 0 <= q && (M0 || .05 < A0) && mr(t, K, q, A0, j0), Ai(o), Mi(s), j0 = c, M0 = l, D1 = u;
		}
		function Vl(e, t, n, r, i) {
			if (t.subtreeFlags & 10256 || t.actualDuration !== 0 && (t.alternate === null || t.alternate.child !== t.child)) for (var a = t.child; a !== null;) {
				t = a.sibling;
				var o = e, s = n, c = r, l = t === null ? i : t.actualStartTime, u = D1;
				(a.mode & W) !== U && 0 < a.actualStartTime && a.flags & 1 && fr(a, a.actualStartTime, l, Z2, s);
				var d = a.flags;
				switch (a.tag) {
					case 22:
						Vl(o, a, s, c, l), d & 2048 && Fl(a.alternate, a);
						break;
					case 24:
						Vl(o, a, s, c, l), d & 2048 && Il(a.alternate, a);
						break;
					default: Vl(o, a, s, c, l);
				}
				D1 = u, a = t;
			}
		}
		function Hl(e, t, n) {
			if (e.subtreeFlags & Q2) for (e = e.child; e !== null;) Ul(e, t, n), e = e.sibling;
		}
		function Ul(e, t, n) {
			switch (e.tag) {
				case 26:
					Hl(e, t, n), e.flags & Q2 && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && Rp(n, e)) : zp(n, X2, e.memoizedState, e.memoizedProps));
					break;
				case 5:
					Hl(e, t, n), e.flags & Q2 && (e = e.stateNode, (t & 335544128) === t && Rp(n, e));
					break;
				case 3:
				case 4:
					var r = X2;
					X2 = vp(e.stateNode.containerInfo), Hl(e, t, n), X2 = r;
					break;
				case 22:
					e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Q2, Q2 = 16777216, Hl(e, t, n), Q2 = r) : Hl(e, t, n));
					break;
				case 30:
					if ((e.flags & Q2) !== 0 && (r = e.memoizedProps.name, r != null && r !== "auto")) {
						var i = e.stateNode;
						i.paired = null, O2 === null && (O2 = /* @__PURE__ */ new Map()), O2.set(r, i);
					}
					Hl(e, t, n);
					break;
				default: Hl(e, t, n);
			}
		}
		function Wl(e) {
			var t = e.alternate;
			if (t !== null && (e = t.child, e !== null)) {
				t.child = null;
				do
					t = e.sibling, e.sibling = null, e = t;
				while (e !== null);
			}
		}
		function Gl(e) {
			var t = e.deletions;
			if (e.flags & 16) {
				if (t !== null) for (var n = 0; n < t.length; n++) {
					var r = t[n], i = ki();
					V2 = r, Yl(r, e), (r.mode & W) !== U && 0 <= K && 0 <= q && .05 < q - K && ur(r, K, q, "Unmount"), Ai(i);
				}
				Wl(e);
			}
			if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Kl(e), e = e.sibling;
		}
		function Kl(e) {
			var t = ki(), n = ji(), r = Ni(), i = Pi();
			switch (e.tag) {
				case 0:
				case 11:
				case 15:
					Gl(e), e.flags & 2048 && wc(e, e.return, Ey | Cy);
					break;
				case 3:
					var a = Ti();
					Gl(e), e.stateNode.passiveEffectDuration += Ei(a);
					break;
				case 12:
					a = Ti(), Gl(e), e.stateNode.passiveEffectDuration += Di(a);
					break;
				case 22:
					a = e.stateNode, e.memoizedState !== null && a._visibility & P1 && (e.return === null || e.return.tag !== 13) ? (a._visibility &= ~P1, ql(e), (e.mode & W) !== U && 0 <= K && 0 <= q && .05 < q - K && ur(e, K, q, "Disconnect")) : Gl(e);
					break;
				default: Gl(e);
			}
			(e.mode & W) !== U && 0 <= K && 0 <= q && (M0 || .05 < A0) && mr(e, K, q, A0, j0), Ai(t), Mi(n), M0 = i, j0 = r;
		}
		function ql(e) {
			var t = e.deletions;
			if (e.flags & 16) {
				if (t !== null) for (var n = 0; n < t.length; n++) {
					var r = t[n], i = ki();
					V2 = r, Yl(r, e), (r.mode & W) !== U && 0 <= K && 0 <= q && .05 < q - K && ur(r, K, q, "Unmount"), Ai(i);
				}
				Wl(e);
			}
			for (e = e.child; e !== null;) Jl(e), e = e.sibling;
		}
		function Jl(e) {
			var t = ki(), n = ji(), r = Ni(), i = Pi();
			switch (e.tag) {
				case 0:
				case 11:
				case 15:
					wc(e, e.return, Ey), ql(e);
					break;
				case 22:
					var a = e.stateNode;
					a._visibility & P1 && (a._visibility &= ~P1, ql(e));
					break;
				default: ql(e);
			}
			(e.mode & W) !== U && 0 <= K && 0 <= q && (M0 || .05 < A0) && mr(e, K, q, A0, j0), Ai(t), Mi(n), M0 = i, j0 = r;
		}
		function Yl(e, t) {
			for (; V2 !== null;) {
				var n = V2, r = n, i = t, a = ki(), o = ji(), s = Ni(), c = Pi();
				switch (r.tag) {
					case 0:
					case 11:
					case 15:
						wc(r, i, Ey);
						break;
					case 23:
					case 22:
						r.memoizedState !== null && r.memoizedState.cachePool !== null && (i = r.memoizedState.cachePool.pool, i != null && yi(i));
						break;
					case 24: bi(r.memoizedState.cache);
				}
				if ((r.mode & W) !== U && 0 <= K && 0 <= q && (M0 || .05 < A0) && mr(r, K, q, A0, j0), Ai(a), Mi(o), M0 = c, j0 = s, r = n.child, r !== null) r.return = n, V2 = r;
				else for (n = e; V2 !== null;) {
					if (r = V2, a = r.sibling, o = r.return, _l(r), r === n) {
						V2 = null;
						break;
					}
					if (a !== null) {
						a.return = o, V2 = a;
						break;
					}
					V2 = o;
				}
			}
		}
		function Xl() {
			t4.forEach(function(e) {
				return e();
			});
		}
		function Zl() {
			var e = typeof IS_REACT_ACT_ENVIRONMENT < "u" ? IS_REACT_ACT_ENVIRONMENT : void 0;
			return e || B.actQueue === null || console.error("The current testing environment is not configured to support act(...)"), e;
		}
		function Ql(e) {
			if ((Z & i4) !== r4 && $ !== 0) return $ & -$;
			var t = B.T;
			return t === null ? (e = $e(), e === Bh && (qv = null), e) : (t._updatedFibers ||= /* @__PURE__ */ new Set(), t._updatedFibers.add(e), qv !== null && $e() === Bh && (qv = null), cd());
		}
		function $l() {
			if (P4 === 0) {
				if (!($ & 536870912) || G) {
					var e = Rh;
					Rh <<= 1, !(Rh & 3932160) && (Rh = 262144), P4 = e;
				} else P4 = 536870912;
			}
			return e = _y.current, e !== null && (e.flags |= 32), P4;
		}
		function eu(e, t) {
			if (t != null) {
				var n = e.stateNode, r = n.ref;
				r === null && (r = n.ref = jf(tr(e.memoizedProps, n))), f3 === null && (f3 = []), f3.push(t.bind(null, r));
			}
		}
		function tu(e, t, n) {
			if (T3 && console.error("useInsertionEffect must not schedule updates."), b3 && (x3 = !0), (e === p4 && (w4 === g4 || w4 === C4) || e.cancelPendingCommit !== null) && (lu(e, 0), au(e, $, P4, !1)), We(e, n), (Z & i4) !== r4 && e === p4) {
				if (hh) switch (t.tag) {
					case 0:
					case 11:
					case 15:
						e = Q && E(Q) || "Unknown", k3.has(e) || (k3.add(e), t = E(t) || "Unknown", console.error("Cannot update a component (`%s`) while rendering a different component (`%s`). To locate the bad setState() call inside `%s`, follow the stack trace as described in https://react.dev/link/setstate-in-render", t, e, e));
						break;
					case 1: O3 ||= (console.error("Cannot update during an existing state transition (such as within `render`). Render methods should be a pure function of props and state."), !0);
				}
			} else Nh && Xe(e, t, n), Qu(t), e === p4 && ((Z & i4) === r4 && (M4 |= n), A4 === u4 && au(e, $, P4, !1)), $u(e);
		}
		function nu(e, t, n) {
			if ((Z & (i4 | a4)) !== r4) throw Error("Should not already be working.");
			if ($ !== 0 && Q !== null) {
				var r = Q, i = xh();
				switch (iv) {
					case _4:
					case g4:
						var a = av;
						T1 && ((r = r._debugTask) ? r.run(console.timeStamp.bind(console, "Suspended", a, i, E1, void 0, "primary-light")) : console.timeStamp("Suspended", a, i, E1, void 0, "primary-light"));
						break;
					case C4:
						a = av, T1 && ((r = r._debugTask) ? r.run(console.timeStamp.bind(console, "Action", a, i, E1, void 0, "primary-light")) : console.timeStamp("Action", a, i, E1, void 0, "primary-light"));
						break;
					default: T1 && (r = i - av, 3 > r || console.timeStamp("Blocked", av, i, E1, void 0, 5 > r ? "primary-light" : 10 > r ? "primary" : 100 > r ? "primary-dark" : "error"));
				}
			}
			a = (n = !n && !(t & 127) && (t & e.expiredLanes) === 0 || ze(e, t)) ? vu(e, t) : gu(e, t, !0);
			var o = n;
			do {
				if (a === o4) {
					D4 && !n && au(e, t, 0, !1), t = w4, av = b0(), iv = t;
					break;
				}
				if (r = xh(), i = e.current.alternate, o && !iu(i)) lr(t), i = w0, a = r, !T1 || a <= i || (G4 ? G4.run(console.timeStamp.bind(console, "Teared Render", i, a, H, V, "error")) : console.timeStamp("Teared Render", i, a, H, V, "error")), cu(t, r), a = gu(e, t, !1), o = !1;
				else {
					if (a === c4) {
						if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
						else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
						if (s !== 0) {
							lr(t), _r(w0, r, t, G4), cu(t, r), t = s;
							e: {
								r = e, a = o, o = I4;
								var c = r.current.memoizedState.isDehydrated;
								if (c && (lu(r, s).flags |= 256), s = gu(r, s, !1), s !== c4 && s !== d4) {
									if (O4 && !c) {
										r.errorRecoveryDisabledLanes |= a, M4 |= a, a = u4;
										break e;
									}
									r = L4, L4 = o, r !== null && (L4 === null ? L4 = r : L4.push.apply(L4, r));
								}
								a = s;
							}
							if (o = !1, a !== c4) continue;
							r = xh();
						}
					}
					if (a === s4) {
						lr(t), _r(w0, r, t, G4), cu(t, r), lu(e, 0), au(e, t, 0, !0);
						break;
					}
					e: {
						switch (n = e, a) {
							case o4:
							case s4: throw Error("Root did not complete. This is a bug in React.");
							case u4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
							case d4:
								lr(t), hr(w0, r, t, G4), cu(t, r), i = t, i & 127 ? H0 = r : i & 4194048 && ($0 = r), au(n, t, P4, !E4);
								break e;
							case c4:
								L4 = null;
								break;
							case l4:
							case f4: break;
							default: throw Error("Unknown root exit status.");
						}
						if (B.actQueue !== null) Eu(n, i, t, L4, W4, R4, P4, M4, F4, E4, a, null, null, w0, r);
						else {
							if ((t & 62914560) === t && (o = z4 + V4 - xh(), 10 < o)) {
								if (au(n, t, P4, !E4), Re(n, 0, !0) !== 0) break e;
								o3 = t, n.timeoutHandle = E6(ru.bind(null, n, i, L4, W4, R4, t, P4, M4, F4, E4, a, "Throttled", w0, r), o);
								break e;
							}
							ru(n, i, L4, W4, R4, t, P4, M4, F4, E4, a, null, w0, r);
						}
					}
					break;
				}
			} while (1);
			$u(e);
		}
		function ru(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
			e.timeoutHandle = O6;
			var m = t.subtreeFlags, h = (a & 335544064) === a, g = null;
			(h || m & 8192 || (m & 16785408) == 16785408) && (g = {
				stylesheets: null,
				count: 0,
				imgCount: 0,
				imgBytes: 0,
				suspenseyImages: [],
				waitingForImages: !0,
				waitingForViewTransition: !1,
				unsuspend: hn
			}, O2 = null, Ul(t, a, g), h && (m = g, h = e.containerInfo, h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition, h != null && (m.count++, m.waitingForViewTransition = !0, m = Hp.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? z4 - xh() : (a & 4194048) === a ? B4 - xh() : 0, m = Bp(g, m), m !== null) ? (o3 = a, e.cancelPendingCommit = m(Eu.bind(null, e, t, a, n, r, i, o, s, c, l, u, g, g.waitingForViewTransition ? "Waiting for the previous Animation" : 0 < g.count ? 0 < g.imgCount ? "Suspended on CSS and Images" : "Suspended on CSS" : g.imgCount === 1 ? "Suspended on an Image" : 0 < g.imgCount ? "Suspended on Images" : null, f, p)), au(e, a, o, !l)) : Eu(e, t, a, n, r, i, o, s, c, l, u, g, d, f, p);
		}
		function iu(e) {
			for (var t = e;;) {
				var n = t.tag;
				if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
					var i = n[r], a = i.getSnapshot;
					i = i.value;
					try {
						if (!K_(a(), i)) return !1;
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
		function au(e, t, n, r) {
			t = Be(e, t), t &= ~N4, t &= ~M4, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
			for (var i = t; 0 < i;) {
				var a = 31 - Ph(i), o = 1 << a;
				r[a] = -1, i &= ~o;
			}
			n !== 0 && Ke(e, n, t);
		}
		function ou() {
			return (Z & (i4 | a4)) !== r4 || (ed(0, !1), !1);
		}
		function su() {
			if (Q !== null) {
				if (w4 === m4) var e = Q.return;
				else e = Q, si(), Ka(e), Qv = null, $v = 0, e = Q;
				for (; e !== null;) _c(e.alternate, e), e = e.return;
				Q = null;
			}
		}
		function cu(e, t) {
			e & 127 && (N0 = t), e & 4194048 && (U0 = t), e & 62914560 && (ev = t), e & 0x7c000000 && (tv = t);
		}
		function lu(e, t) {
			T1 && (console.timeStamp("Blocking Track", .003, .003, "Blocking", V, "primary-light"), console.timeStamp("Transition Track", .003, .003, "Transition", V, "primary-light"), console.timeStamp("Suspense Track", .003, .003, "Suspense", V, "primary-light"), console.timeStamp("Idle Track", .003, .003, "Idle", V, "primary-light"));
			var n = w0;
			if (w0 = b0(), $ !== 0 && 0 < n) {
				if (lr($), A4 === l4 || A4 === u4) hr(n, w0, t, G4);
				else {
					var r = w0, i = G4;
					if (T1 && !(r <= n)) {
						var a = (t & 738197653) === t ? "tertiary-dark" : "primary-dark", o = (t & 536870912) === t ? "Prewarm" : (t & 0xc000095) === t ? "Interrupted Hydration" : "Interrupted Render";
						i ? i.run(console.timeStamp.bind(console, o, n, r, H, V, a)) : console.timeStamp(o, n, r, H, V, a);
					}
				}
				cu($, w0);
			}
			if (n = G4, G4 = null, t & 127) {
				G4 = F0, i = 0 <= P0 && P0 < N0 ? N0 : P0, r = 0 <= z0 && z0 < N0 ? N0 : z0, a = 0 <= r ? r : 0 <= i ? i : w0, 0 <= H0 ? (lr(2), gr(H0, a, t, n)) : nv & 127 && (lr(2), xr(N0, a, rv)), n = i;
				var s = r, c = B0, l = 0 < V0, u = I0 === S0, d = I0 === C0;
				if (i = w0, r = F0, a = L0, o = R0, T1) {
					if (H = "Blocking", 0 < n ? n > i && (n = i) : n = i, 0 < s ? s > n && (s = n) : s = n, c !== null && n > s) {
						var f = l ? "secondary-light" : "warning";
						r ? r.run(console.timeStamp.bind(console, l ? "Consecutive" : "Event: " + c, s, n, H, V, f)) : console.timeStamp(l ? "Consecutive" : "Event: " + c, s, n, H, V, f);
					}
					i > n && (s = u ? "error" : (t & 738197653) === t ? "tertiary-light" : "primary-light", u = d ? "Promise Resolved" : u ? "Cascading Update" : 5 < i - n ? "Update Blocked" : "Update", d = [], o != null && d.push(["Component name", o]), a != null && d.push(["Method name", a]), n = {
						start: n,
						end: i,
						detail: { devtools: {
							properties: d,
							track: H,
							trackGroup: V,
							color: s
						} }
					}, r ? r.run(performance.measure.bind(performance, u, n)) : performance.measure(u, n), performance.clearMeasures(u));
				}
				P0 = -1.1, I0 = 0, R0 = L0 = null, H0 = -1.1, V0 = z0, z0 = -1.1, N0 = b0();
			}
			return t & 4194048 && (G4 = q0, i = 0 <= W0 && W0 < U0 ? U0 : W0, n = 0 <= G0 && G0 < U0 ? U0 : G0, r = 0 <= X0 && X0 < U0 ? U0 : X0, a = 0 <= r ? r : 0 <= n ? n : w0, 0 <= $0 ? (lr(256), gr($0, a, t, G4)) : nv & 4194048 && (lr(256), xr(U0, a, rv)), d = r, s = Z0, c = 0 < Q0, l = K0 === C0, a = w0, r = q0, o = J0, u = Y0, T1 && (H = "Transition", 0 < n ? n > a && (n = a) : n = a, 0 < i ? i > n && (i = n) : i = n, 0 < d ? d > i && (d = i) : d = i, i > d && s !== null && (f = c ? "secondary-light" : "warning", r ? r.run(console.timeStamp.bind(console, c ? "Consecutive" : "Event: " + s, d, i, H, V, f)) : console.timeStamp(c ? "Consecutive" : "Event: " + s, d, i, H, V, f)), n > i && (r ? r.run(console.timeStamp.bind(console, "Action", i, n, H, V, "primary-dark")) : console.timeStamp("Action", i, n, H, V, "primary-dark")), a > n && (i = l ? "Promise Resolved" : 5 < a - n ? "Update Blocked" : "Update", d = [], u != null && d.push(["Component name", u]), o != null && d.push(["Method name", o]), n = {
				start: n,
				end: a,
				detail: { devtools: {
					properties: d,
					track: H,
					trackGroup: V,
					color: "primary-light"
				} }
			}, r ? r.run(performance.measure.bind(performance, i, n)) : performance.measure(i, n), performance.clearMeasures(i))), G0 = W0 = -1.1, K0 = 0, $0 = -1.1, Q0 = X0, X0 = -1.1, U0 = b0()), t & 62914560 && nv & 62914560 && (lr(4194304), xr(ev, w0, rv)), t & 0x7c000000 && nv & 0x7c000000 && (lr(268435456), xr(tv, w0, rv)), n = e.timeoutHandle, n !== O6 && (e.timeoutHandle = O6, D6(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), o3 = 0, su(), p4 = e, Q = n = Pr(e.current, null), $ = t, w4 = m4, T4 = null, E4 = !1, D4 = ze(e, t), O4 = !1, A4 = o4, F4 = P4 = N4 = M4 = j4 = 0, L4 = I4 = null, R4 = !1, k4 = Be(e, t), Sr(), e = p1(), 1e3 < e - d1 && (B.recentlyCreatedOwnerStacks = 0, d1 = e), mv.discardPendingWarnings(), n;
		}
		function uu(e, t) {
			Y = null, B.H = Ky, B.getCurrentStack = null, hh = !1, mh = null, t === Uv || t === Gv ? (t = Qi(), w4 = _4) : t === Wv ? (t = Qi(), w4 = v4) : w4 = t === m2 ? S4 : typeof t == "object" && t && typeof t.then == "function" ? b4 : h4, T4 = t;
			var n = Q;
			n === null ? (A4 = s4, ws(e, Hr(t, e.current))) : n.mode & W && Ii(n);
		}
		function du() {
			var e = _y.current;
			return e === null ? !0 : ($ & 4194048) === $ ? vy === null : ($ & 62914560) === $ || $ & 536870912 ? e === vy : !1;
		}
		function fu() {
			var e = B.H;
			return B.H = Ky, e === null ? Ky : e;
		}
		function pu() {
			var e = B.A;
			return B.A = $2, e;
		}
		function mu(e) {
			G4 === null && (G4 = e._debugTask == null ? null : e._debugTask);
		}
		function hu() {
			A4 = u4, E4 || ($ & 4194048) !== $ && _y.current !== null || (D4 = !0), !(j4 & 0x7ffffff) && !(M4 & 0x7ffffff) || p4 === null || au(p4, $, P4, !1);
		}
		function gu(e, t, n) {
			var r = Z;
			Z |= i4;
			var i = fu(), a = pu();
			if (p4 !== e || $ !== t) {
				if (Nh) {
					var o = e.memoizedUpdaters;
					0 < o.size && (Xu(e, $), o.clear()), Ze(e, t);
				}
				W4 = null, lu(e, t);
			}
			t = !1, o = A4;
			e: do
				try {
					if (w4 !== m4 && Q !== null) {
						var s = Q, c = T4;
						switch (w4) {
							case S4:
								su(), o = d4;
								break e;
							case _4:
							case g4:
							case C4:
							case b4:
								_y.current === null && (t = !0);
								var l = w4;
								if (w4 = m4, T4 = null, Cu(e, s, c, l), n && D4) {
									o = o4;
									break e;
								}
								break;
							default: l = w4, w4 = m4, T4 = null, Cu(e, s, c, l);
						}
					}
					_u(), o = A4;
					break;
				} catch (t) {
					uu(e, t);
				}
			while (1);
			return t && e.shellSuspendCounter++, si(), Z = r, B.H = i, B.A = a, Q === null && (p4 = null, $ = 0, Sr()), o;
		}
		function _u() {
			for (; Q !== null;) bu(Q);
		}
		function vu(e, t) {
			var n = Z;
			Z |= i4;
			var r = fu(), i = pu();
			if (p4 !== e || $ !== t) {
				if (Nh) {
					var a = e.memoizedUpdaters;
					0 < a.size && (Xu(e, $), a.clear()), Ze(e, t);
				}
				W4 = null, H4 = xh() + U4, lu(e, t);
			} else D4 = ze(e, t);
			e: do
				try {
					if (w4 !== m4 && Q !== null) t: switch (t = Q, a = T4, w4) {
						case h4:
							w4 = m4, T4 = null, Cu(e, t, a, h4);
							break;
						case g4:
						case C4:
							if (Yi(a)) {
								w4 = m4, T4 = null, xu(t);
								break;
							}
							t = function() {
								w4 !== g4 && w4 !== C4 || p4 !== e || (w4 = x4), $u(e);
							}, a.then(t, t);
							break e;
						case _4:
							w4 = x4;
							break e;
						case v4:
							w4 = y4;
							break e;
						case x4:
							Yi(a) ? (w4 = m4, T4 = null, xu(t)) : (w4 = m4, T4 = null, Cu(e, t, a, x4));
							break;
						case y4:
							var o = null;
							switch (Q.tag) {
								case 26: o = Q.memoizedState;
								case 5:
								case 27:
									var s = Q;
									if (o ? Ip(o) : s.stateNode.complete) {
										w4 = m4, T4 = null;
										var c = s.sibling;
										if (c !== null) Q = c;
										else {
											var l = s.return;
											l === null ? Q = null : (Q = l, wu(l));
										}
										break t;
									}
									break;
								default: console.error("Unexpected type of fiber triggered a suspensey commit. This is a bug in React.");
							}
							w4 = m4, T4 = null, Cu(e, t, a, y4);
							break;
						case b4:
							w4 = m4, T4 = null, Cu(e, t, a, b4);
							break;
						case S4:
							su(), A4 = d4;
							break e;
						default: throw Error("Unexpected SuspendedReason. This is a bug in React.");
					}
					B.actQueue === null ? yu() : _u();
					break;
				} catch (t) {
					uu(e, t);
				}
			while (1);
			return si(), B.H = r, B.A = i, Z = n, Q === null ? (p4 = null, $ = 0, Sr(), A4) : o4;
		}
		function yu() {
			for (; Q !== null && !yh();) bu(Q);
		}
		function bu(e) {
			var t = e.alternate;
			(e.mode & W) === U ? t = M(e, cc, t, e, k4) : (Fi(e), t = M(e, cc, t, e, k4), Ii(e)), e.memoizedProps = e.pendingProps, t === null ? wu(e) : Q = t;
		}
		function xu(e) {
			var t = M(e, Su, e);
			e.memoizedProps = e.pendingProps, t === null ? wu(e) : Q = t;
		}
		function Su(e) {
			var t = e.alternate, n = (e.mode & W) !== U;
			switch (n && Fi(e), e.tag) {
				case 15:
				case 0:
					t = Hs(t, e, e.pendingProps, e.type, void 0, $);
					break;
				case 11:
					t = Hs(t, e, e.pendingProps, e.type.render, e.ref, $);
					break;
				case 5:
					Ka(e);
					var r = e;
					r === n0 && (G ? (ti(r), r.tag === 5 && r.stateNode != null && (r0 = r.stateNode)) : (ti(r), G = !0));
				default: _c(t, e), e = Q = Fr(e, k4), t = cc(t, e, k4);
			}
			return n && Ii(e), t;
		}
		function Cu(e, t, n, r) {
			si(), Ka(t), Qv = null, $v = 0;
			var i = t.return;
			try {
				if (ks(e, i, t, n, $)) {
					A4 = s4, ws(e, Hr(n, e.current)), Q = null;
					return;
				}
			} catch (t) {
				if (i !== null) throw Q = i, t;
				A4 = s4, ws(e, Hr(n, e.current)), Q = null;
				return;
			}
			t.flags & 32768 ? (G || r === h4 ? e = !0 : D4 || $ & 536870912 ? e = !1 : (E4 = e = !0, (r === g4 || r === C4 || r === _4 || r === b4) && (r = _y.current, r !== null && r.tag === 13 && (r.flags |= 16384))), Tu(t, e)) : wu(t);
		}
		function wu(e) {
			var t = e;
			do {
				if (t.flags & 32768) {
					Tu(t, E4);
					return;
				}
				var n = t.alternate;
				if (e = t.return, Fi(t), n = M(t, hc, n, t, k4), (t.mode & W) !== U && Li(t), n !== null) {
					Q = n;
					return;
				}
				if (t = t.sibling, t !== null) {
					Q = t;
					return;
				}
				Q = t = e;
			} while (t !== null);
			A4 === o4 && (A4 = f4);
		}
		function Tu(e, t) {
			do {
				var n = gc(e.alternate, e);
				if (n !== null) {
					n.flags &= 32767, Q = n;
					return;
				}
				if ((e.mode & W) !== U) {
					Li(e), n = e.actualDuration;
					for (var r = e.child; r !== null;) n += r.actualDuration, r = r.sibling;
					e.actualDuration = n;
				}
				if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
					Q = e;
					return;
				}
				Q = e = n;
			} while (e !== null);
			A4 = d4, Q = null;
		}
		function Eu(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m) {
			e.cancelPendingCommit = null;
			do
				Lu();
			while (r3 !== Z4);
			if (mv.flushLegacyContextWarning(), mv.flushPendingUnsafeLifecycleWarnings(), (Z & (i4 | a4)) !== r4) throw Error("Should not already be working.");
			if (lr(n), u === c4) _r(p, m, n, G4);
			else if (r !== null) {
				if (l = t !== null && t.alternate !== null && t.alternate.memoizedState.isDehydrated && !!(t.flags & 256), a = G4, T1 && !(m <= p)) {
					u = [];
					for (var h = 0; h < r.length; h++) {
						var g = r[h].value;
						u.push(["Recoverable Error", typeof g == "object" && g && typeof g.message == "string" ? String(g.message) : String(g)]);
					}
					p = {
						start: p,
						end: m,
						detail: { devtools: {
							color: "primary-dark",
							track: H,
							trackGroup: V,
							tooltipText: l ? "Hydration Failed" : "Recovered after Error",
							properties: u
						} }
					}, a ? a.run(performance.measure.bind(performance, "Recovered", p)) : performance.measure("Recovered", p), performance.clearMeasures("Recovered");
				}
			} else a = G4, !T1 || m <= p || (l = (n & 738197653) === n ? "tertiary-dark" : "primary-dark", u = (n & 536870912) === n ? "Prepared" : (n & 0xc000095) === n ? "Hydrated" : "Render", a ? a.run(console.timeStamp.bind(console, u, p, m, H, V, l)) : console.timeStamp(u, p, m, H, V, l));
			if (t !== null) {
				if (n === 0 && console.error("finishedLanes should not be empty during a commit. This is a bug in React."), t === e.current) throw Error("Cannot commit the same tree as before. This error is likely caused by a bug in React. Please file an issue.");
				e === p4 && (Q = p4 = null, $ = 0), a3 = t, i3 = e, o3 = n, l3 = i, u3 = r, c3 = m, m3 = f, h3 = q4, g3 = null, Du(e, t, n, o, s, c, d, f, m);
			}
		}
		function Du(e, t, n, r, i, a, o, s, c) {
			var l = t.lanes | t.childLanes;
			if (s3 = l, l |= L1, Ge(e, n, l, r, i, a), f3 = null, (n & 335544064) === n ? (p3 = Si(e), r = 10262) : (p3 = null, r = 10256), t.actualDuration !== 0 || (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Zu(Th, function() {
				return T6 = window.event, h3 === q4 && (h3 = Y4), Ru(), null;
			})) : (e.callbackNode = null, e.callbackPriority = 0), D0 = null, T0 = b0(), s !== null && vr(c, T0, s, G4), D2 = !1, s = !!(t.flags & 13878), t.subtreeFlags & 13878 || s) {
				s = B.T, B.T = null, c = qm.p, qm.p = Bh, r = Z, Z |= a4;
				try {
					dl(e, t, n);
				} finally {
					Z = r, qm.p = c, B.T = s;
				}
			}
			r3 = Q4, D2 ? (nv |= n, rv = null, d3 = kf(o, e.containerInfo, p3, Mu, Nu, ju, Pu, Ru, Ou, ku, Au.bind(null, n))) : (Mu(), Nu(), Pu());
		}
		function Ou(e) {
			r3 !== Z4 && (0, i3.onRecoverableError)(e, Fu(null));
		}
		function ku(e) {
			E0 = b0(), br(m3 === null ? c3 : T0, E0, D0, h3 === J4, G4), m3 = g3 = e;
		}
		function Au(e) {
			if ((nv & e) !== 0) {
				var t = rv;
				nv &= ~e, rv = null, e & 4194048 && !($ & 4194048) && !(o3 & 4194048) && (lr(256), xr(U0, xh(), t)), e & 62914560 && !($ & 62914560) && !(o3 & 62914560) && (lr(4194304), xr(ev, xh(), t)), e & 0x7c000000 && !($ & 0x7c000000) && !(o3 & 0x7c000000) && (lr(268435456), xr(tv, xh(), t));
			}
		}
		function ju() {
			r3 === e3 && (r3 = Z4, kl(a3, i3), r3 = t3);
		}
		function Mu() {
			if (r3 === Q4) {
				r3 = Z4;
				var e = i3, t = a3, n = o3, r = !!(t.flags & 13878);
				if (t.subtreeFlags & 13878 || r) {
					r = B.T, B.T = null;
					var i = qm.p;
					qm.p = Bh;
					var a = Z;
					Z |= a4;
					try {
						H2 = n, U2 = e, G2 = K2 = !1, Oi(), Tl(t, e, n), U2 = H2 = null, n = x6;
						var o = Yn(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
						if (o !== s && s && s.ownerDocument && Jn(s.ownerDocument.documentElement, s)) {
							if (c !== null && Xn(s)) {
								var l = c.start, u = c.end;
								if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
								else {
									var d = s.ownerDocument || document, f = d && d.defaultView || window;
									if (f.getSelection) {
										var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
										!p.extend && h > g && (o = g, g = h, h = o);
										var _ = qn(s, h), v = qn(s, g);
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
						gb = !!b6, x6 = b6 = null;
					} finally {
						Z = a, qm.p = i, B.T = r;
					}
				}
				e.current = t, r3 = $4;
			}
		}
		function Nu() {
			if (r3 === $4) {
				r3 = Z4;
				var e = g3;
				if (e !== null) {
					T0 = b0();
					var t = E0, n = T0;
					!T1 || n <= t || (rv ? rv.run(console.timeStamp.bind(console, e, t, n, H, V, "secondary-light")) : console.timeStamp(e, t, n, H, V, "secondary-light"));
				}
				e = i3, t = a3, n = o3;
				var r = !!(t.flags & 8772);
				if (t.subtreeFlags & 8772 || r) {
					r = B.T, B.T = null;
					var i = qm.p;
					qm.p = Bh;
					var a = Z;
					Z |= a4;
					try {
						H2 = n, U2 = e, Oi(), pl(e, t.alternate, t), U2 = H2 = null;
					} finally {
						Z = a, qm.p = i, B.T = r;
					}
				}
				e = c3, t = m3, E0 = b0(), br(t === null ? e : T0, E0, D0, h3 === J4, G4), r3 = e3;
			}
		}
		function Pu() {
			if (r3 === t3 || r3 === e3) {
				if (r3 === t3) {
					var e = E0;
					E0 = b0();
					var t = E0, n = h3 === J4;
					!T1 || t <= e || (rv ? rv.run(console.timeStamp.bind(console, n ? "Interrupted View Transition" : "Starting Animation", e, t, H, V, n ? "error" : "secondary-light")) : console.timeStamp(n ? "Interrupted View Transition" : "Starting Animation", e, t, H, V, n ? " error" : "secondary-light")), h3 !== J4 && (h3 = X4);
				}
				r3 = Z4, e = d3, d3 = null, bh(), t = i3;
				var r = a3;
				n = o3;
				var i = u3, a = (n & 335544064) === n ? 10262 : 10256;
				(a = r.actualDuration !== 0 || (r.subtreeFlags & a) !== 0 || (r.flags & a) !== 0) ? r3 = n3 : (r3 = Z4, a3 = i3 = null, Iu(t, t.pendingLanes), C3 = 0, w3 = null);
				var o = t.pendingLanes;
				if (o === 0 && (K4 = null), a || Ju(t), o = Qe(n), r = r.stateNode, jh && typeof jh.onCommitFiberRoot == "function") try {
					var s = (r.current.flags & 128) == 128;
					switch (o) {
						case Bh:
							var c = Ch;
							break;
						case Vh:
							c = wh;
							break;
						case Hh:
							c = Th;
							break;
						case Uh:
							c = Dh;
							break;
						default: c = Th;
					}
					jh.onCommitFiberRoot(Ah, r, c, s);
				} catch (e) {
					Mh || (Mh = !0, console.error("React instrumentation encountered an error: %o", e));
				}
				if (Nh && t.memoizedUpdaters.clear(), Xl(), i !== null) {
					s = B.T, c = qm.p, qm.p = Bh, B.T = null;
					try {
						var l = t.onRecoverableError;
						for (r = 0; r < i.length; r++) {
							var u = i[r], d = Fu(u.stack);
							M(u.source, l, u.value, d);
						}
					} finally {
						B.T = s, qm.p = c;
					}
				}
				if (l = f3, u = p3, p3 = null, l !== null && (f3 = null, u === null && (u = []), e !== null)) for (d = 0; d < l.length; d++) i = (0, l[d])(u), i !== void 0 && e.finished.finally(i);
				o3 & 3 && Lu(), $u(t), o = t.pendingLanes, n & 261930 && o & 42 ? (sv = !0, t === y3 ? v3++ : (v3 = 0, y3 = t)) : (v3 = 0, y3 = null), a || cu(n, E0), ed(0, !1);
			}
		}
		function Fu(e) {
			return e = { componentStack: e }, Object.defineProperty(e, "digest", { get: function() {
				console.error("You are accessing \"digest\" from the errorInfo object passed to onRecoverableError. This property is no longer provided as part of errorInfo but can be accessed as a property of the Error instance itself.");
			} }), e;
		}
		function Iu(e, t) {
			(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, bi(t)));
		}
		function Lu() {
			return d3 !== null && (d3.skipTransition(), E3 || (E3 = !0, console.warn("A flushSync update cancelled a View Transition because it was called while the View Transition was still preparing. To preserve the synchronous semantics, React had to skip the View Transition. If you can, try to avoid flushSync() in a scenario that's likely to interfere.")), d3 = null, h3 = J4), Mu(), Nu(), Pu(), Ru();
		}
		function Ru() {
			if (r3 !== n3) return !1;
			var e = i3, t = s3;
			s3 = 0;
			var n = Qe(o3), r = Hh === 0 || Hh > n ? Hh : n;
			n = B.T;
			var i = qm.p;
			try {
				qm.p = r, B.T = null;
				var a = l3;
				l3 = null, r = i3;
				var o = o3;
				if (r3 = Z4, a3 = i3 = null, o3 = 0, (Z & (i4 | a4)) !== r4) throw Error("Cannot flush passive effects while already rendering.");
				lr(o), b3 = !0, x3 = !1;
				var s = 0;
				if (D0 = null, s = xh(), h3 === X4) xr(E0, s, rv);
				else {
					var c = E0, l = s, u = h3 === Y4;
					!T1 || l <= c || (G4 ? G4.run(console.timeStamp.bind(console, u ? "Waiting for Paint" : "Waiting", c, l, H, V, "secondary-light")) : console.timeStamp(u ? "Waiting for Paint" : "Waiting", c, l, H, V, "secondary-light"));
				}
				c = Z, Z |= a4;
				var d = r.current;
				Oi(), Kl(d);
				var f = r.current;
				d = c3, Oi(), Rl(r, f, o, a, d), Ju(r), Z = c;
				var p = xh();
				if (f = s, d = G4, D0 === null ? !T1 || p <= f || (d ? d.run(console.timeStamp.bind(console, "Remaining Effects", f, p, H, V, "secondary-dark")) : console.timeStamp("Remaining Effects", f, p, H, V, "secondary-dark")) : yr(f, p, D0, !0, d), cu(o, p), ed(0, !1), x3 ? r === w3 ? C3++ : (C3 = 0, w3 = r) : C3 = 0, x3 = b3 = !1, jh && typeof jh.onPostCommitFiberRoot == "function") try {
					jh.onPostCommitFiberRoot(Ah, r);
				} catch (e) {
					Mh || (Mh = !0, console.error("React instrumentation encountered an error: %o", e));
				}
				var m = r.current.stateNode;
				return m.effectDuration = 0, m.passiveEffectDuration = 0, !0;
			} finally {
				qm.p = i, B.T = n, Iu(e, t);
			}
		}
		function zu(e, t, n) {
			t = Hr(n, t), zi(t), t = Es(e.stateNode, t, 2), e = _a(e, t, 2), e !== null && (We(e, 2), $u(e));
		}
		function Bu(e, t, n) {
			if (T3 = !1, e.tag === 3) zu(e, e, n);
			else {
				for (; t !== null;) {
					if (t.tag === 3) {
						zu(t, e, n);
						return;
					}
					if (t.tag === 1) {
						var r = t.stateNode;
						if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (K4 === null || !K4.has(r))) {
							e = Hr(n, e), zi(e), n = Ds(2), r = _a(t, n, 2), r !== null && (Os(n, r, t, e), We(r, 2), $u(r));
							return;
						}
					}
					t = t.return;
				}
				console.error("Internal React error: Attempted to capture a commit phase error inside a detached tree. This indicates a bug in React. Potential causes include deleting the same fiber more than once, committing an already-finished tree, or an inconsistent return pointer.\n\nError message:\n\n%s", n);
			}
		}
		function Vu(e, t, n) {
			var r = e.pingCache;
			if (r === null) {
				r = e.pingCache = new n4();
				var i = /* @__PURE__ */ new Set();
				r.set(t, i);
			} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
			i.has(n) || (O4 = !0, i.add(n), r = Hu.bind(null, e, t, n), Nh && Xu(e, n), t.then(r, r));
		}
		function Hu(e, t, n) {
			var r = e.pingCache;
			r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, n & 127 ? 0 > P0 && (N0 = P0 = b0(), F0 = x0("Promise Resolved"), I0 = C0) : n & 4194048 && 0 > G0 && (U0 = G0 = b0(), q0 = x0("Promise Resolved"), K0 = C0), Zl() && B.actQueue === null && console.error("A suspended resource finished loading inside a test, but the event was not wrapped in act(...).\n\nWhen testing, code that resolves suspended data should be wrapped into act(...):\n\nact(() => {\n  /* finish loading suspended data */\n});\n/* assert on the output */\n\nThis ensures that you're testing the behavior the user would see in the browser. Learn more at https://react.dev/link/wrap-tests-with-act"), p4 === e && ($ & n) === n && ((A4 === u4 || A4 === l4 && ($ & 62914560) === $ && xh() - z4 < V4) && (Z & i4) === r4 ? lu(e, 0) : N4 |= n, F4 === $ && (F4 = 0)), $u(e);
		}
		function Uu(e, t) {
			t === 0 && (t = He()), e = Tr(e, t), e !== null && (We(e, t), $u(e));
		}
		function Wu(e) {
			var t = e.memoizedState, n = 0;
			t !== null && (n = t.retryLane), Uu(e, n);
		}
		function Gu(e, t) {
			var n = 0;
			switch (e.tag) {
				case 31:
				case 13:
					var r = e.stateNode, i = e.memoizedState;
					i !== null && (n = i.retryLane);
					break;
				case 19:
					r = e.stateNode;
					break;
				case 22:
					r = e.stateNode._retryCache;
					break;
				default: throw Error("Pinged unknown suspense boundary type. This is probably a bug in React.");
			}
			r !== null && r.delete(t), Uu(e, n);
		}
		function Ku(e, t, n) {
			if (t.subtreeFlags & 0x8002000) for (t = t.child; t !== null;) {
				var r = e, i = t, a = i.type === Am;
				a = n || a, i.tag === 22 ? i.memoizedState === null && (a && i.flags & 0x8002000 ? M(i, qu, r, i) : i.subtreeFlags & 0x8000000 && M(i, Ku, r, i, a)) : i.flags & 0x8000000 ? a && M(i, qu, r, i) : Ku(r, i, a), t = t.sibling;
			}
		}
		function qu(e, t) {
			Fe(!0);
			try {
				jl(t, N2), Jl(t), Nl(e, t.alternate, t, N2), Bl(e, t, 0, null, !1, 0);
			} finally {
				Fe(!1);
			}
		}
		function Ju(e) {
			var t = !0;
			e.current.mode & (H1 | U1) || (t = !1), Ku(e, e.current, t);
		}
		function Yu(e) {
			if ((Z & i4) === r4) {
				var t = e.tag;
				if (t === 3 || t === 1 || t === 0 || t === 11 || t === 14 || t === 15) {
					if (t = E(e) || "ReactComponent", D3 !== null) {
						if (D3.has(t)) return;
						D3.add(t);
					} else D3 = /* @__PURE__ */ new Set([t]);
					M(e, function() {
						console.error("Can't perform a React state update on a component that hasn't mounted yet. This indicates that you have a side-effect in your render function that asynchronously tries to update the component. Move this work to useEffect instead.");
					});
				}
			}
		}
		function Xu(e, t) {
			Nh && e.memoizedUpdaters.forEach(function(n) {
				Xe(e, n, t);
			});
		}
		function Zu(e, t) {
			var n = B.actQueue;
			return n === null ? _h(e, t) : (n.push(t), A3);
		}
		function Qu(e) {
			Zl() && B.actQueue === null && M(e, function() {
				console.error("An update to %s inside a test was not wrapped in act(...).\n\nWhen testing, code that causes React state updates should be wrapped into act(...):\n\nact(() => {\n  /* fire events that update state */\n});\n/* assert on the output */\n\nThis ensures that you're testing the behavior the user would see in the browser. Learn more at https://react.dev/link/wrap-tests-with-act", E(e));
			});
		}
		function $u(e) {
			e !== M3 && e.next === null && (M3 === null ? j3 = M3 = e : M3 = M3.next = e), F3 = !0, B.actQueue === null ? N3 || (N3 = !0, sd()) : P3 || (P3 = !0, sd());
		}
		function ed(e, t) {
			if (!I3 && F3) {
				I3 = !0;
				do
					for (var n = !1, r = j3; r !== null;) {
						if (!t) {
							if (e !== 0) {
								var i = r.pendingLanes;
								if (i === 0) var a = 0;
								else {
									var o = r.suspendedLanes, s = r.pingedLanes;
									a = (1 << 31 - Ph(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
								}
								a !== 0 && (n = !0, ad(r, a));
							} else a = $, a = Re(r, r === p4 ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== O6), !(a & 3) || ze(r, a) || (n = !0, ad(r, a));
						}
						r = r.next;
					}
				while (n);
				I3 = !1;
			}
		}
		function td() {
			T6 = window.event, nd();
		}
		function nd() {
			F3 = P3 = N3 = !1;
			var e = 0;
			L3 !== 0 && Qd() && (e = L3);
			for (var t = xh(), n = null, r = j3; r !== null;) {
				var i = r.next, a = rd(r, t);
				a === 0 ? (r.next = null, n === null ? j3 = i : n.next = i, i === null && (M3 = n)) : (n = r, (e !== 0 || a & 3) && (F3 = !0)), r = i;
			}
			r3 !== Z4 && r3 !== n3 || ed(e, !1), L3 !== 0 && (L3 = 0);
		}
		function rd(e, t) {
			for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
				var o = 31 - Ph(a), s = 1 << o, c = i[o];
				c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = Ve(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
			}
			if (t = p4, n = $, n = Re(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== O6), r = e.callbackNode, n === 0 || e === t && (w4 === g4 || w4 === C4) || e.cancelPendingCommit !== null) return r !== null && od(r), e.callbackNode = null, e.callbackPriority = 0;
			if (!(n & 3) || ze(e, n)) {
				if (t = n & -n, t !== e.callbackPriority || B.actQueue !== null && r !== R3) od(r);
				else return t;
				switch (Qe(n)) {
					case Bh:
					case Vh:
						n = wh;
						break;
					case Hh:
						n = Th;
						break;
					case Uh:
						n = Dh;
						break;
					default: n = Th;
				}
				return r = id.bind(null, e), B.actQueue === null ? n = _h(n, r) : (B.actQueue.push(r), n = R3), e.callbackPriority = t, e.callbackNode = n, t;
			}
			return r !== null && od(r), e.callbackPriority = 2, e.callbackNode = null, 2;
		}
		function id(e, t) {
			if (sv = ov = !1, T6 = window.event, r3 !== Z4 && r3 !== n3) return e.callbackNode = null, e.callbackPriority = 0, null;
			var n = e.callbackNode;
			if (h3 === q4 && (h3 = Y4), Lu() && e.callbackNode !== n) return null;
			var r = $;
			return r = Re(e, e === p4 ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== O6), r === 0 ? null : (nu(e, r, t), rd(e, xh()), e.callbackNode != null && e.callbackNode === n ? id.bind(null, e) : null);
		}
		function ad(e, t) {
			if (Lu()) return null;
			ov = sv, sv = !1, nu(e, t, !0);
		}
		function od(e) {
			e !== R3 && e !== null && vh(e);
		}
		function sd() {
			B.actQueue !== null && B.actQueue.push(function() {
				return nd(), null;
			}), j6(function() {
				(Z & (i4 | a4)) === r4 ? nd() : _h(Ch, td);
			});
		}
		function cd() {
			if (L3 === 0) {
				var e = uv;
				e === 0 && (e = Lh, Lh <<= 1, !(Lh & 261888) && (Lh = 256)), L3 = e;
			}
			return L3;
		}
		function ld(e) {
			return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : (N(e, "action"), mn(e));
		}
		function ud(e, t, n, r, i) {
			if (t === "submit" && n && n.stateNode === i) {
				var a = ld((i[Kh] || null).action), o = r.submitter;
				o && (t = (t = o[Kh] || null) ? ld(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
				var s = new c_("action", "action", null, r, i);
				e.push({
					event: s,
					listeners: [{
						instance: null,
						listener: function() {
							if (r.defaultPrevented) {
								if (L3 !== 0) {
									var e = new FormData(i, o), t = {
										pending: !0,
										data: e,
										method: i.method,
										action: a
									};
									Object.freeze(t), $o(n, t, null, e);
								}
							} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), t = {
								pending: !0,
								data: e,
								method: i.method,
								action: a
							}, Object.freeze(t), $o(n, t, a, e));
						},
						currentTarget: i
					}]
				});
			}
		}
		function dd(e, t, n) {
			e.currentTarget = n;
			try {
				t(e);
			} catch (e) {
				h1(e);
			}
			e.currentTarget = null;
		}
		function fd(e, t) {
			t = !!(t & 4);
			for (var n = 0; n < e.length; n++) {
				var r = e[n];
				e: {
					var i = void 0, a = r.event;
					if (r = r.listeners, t) for (var o = r.length - 1; 0 <= o; o--) {
						var s = r[o], c = s.instance, l = s.currentTarget;
						if (s = s.listener, c !== i && a.isPropagationStopped()) break e;
						c === null ? dd(a, s, l) : M(c, dd, a, s, l), i = c;
					}
					else for (o = 0; o < r.length; o++) {
						if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== i && a.isPropagationStopped()) break e;
						c === null ? dd(a, s, l) : M(c, dd, a, s, l), i = c;
					}
				}
			}
		}
		function R(e, t) {
			B3.has(e) || console.error("Did not expect a listenToNonDelegatedEvent() call for \"%s\". This is a bug in React. Please file an issue.", e);
			var n = t[Jh];
			n === void 0 && (n = t[Jh] = /* @__PURE__ */ new Set());
			var r = e + "__bubble";
			n.has(r) || (hd(t, e, 2, !1), n.add(r));
		}
		function pd(e, t, n) {
			B3.has(e) && !t && console.error("Did not expect a listenToNativeEvent() call for \"%s\" in the bubble phase. This is a bug in React. Please file an issue.", e);
			var r = 0;
			t && (r |= 4), hd(n, e, r, t);
		}
		function md(e) {
			if (!e[V3]) {
				e[V3] = !0, eg.forEach(function(t) {
					t !== "selectionchange" && (B3.has(t) || pd(t, !1, e), pd(t, !0, e));
				});
				var t = e.nodeType === 9 ? e : e.ownerDocument;
				t === null || t[V3] || (t[V3] = !0, pd("selectionchange", !1, t));
			}
		}
		function hd(e, t, n, r) {
			switch (om(t)) {
				case Bh:
					var i = tm;
					break;
				case Vh:
					i = nm;
					break;
				default: i = rm;
			}
			n = i.bind(null, t, n, e), i = void 0, !n_ || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
				capture: !0,
				passive: i
			}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
		}
		function gd(e, t, n, r, i) {
			var a = r;
			if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
				if (r === null) return;
				var o = r.tag;
				if (o === 3 || o === 4) {
					var s = r.stateNode.containerInfo;
					if (s === i) break;
					if (o === 4) for (o = r.return; o !== null;) {
						var c = o.tag;
						if ((c === 3 || c === 4) && o.stateNode.containerInfo === i) return;
						o = o.return;
					}
					for (; s !== null;) {
						if (o = nt(s), o === null) return;
						if (c = o.tag, c === 5 || c === 6 || c === 26 || c === 27) {
							r = a = o;
							continue e;
						}
						s = s.parentNode;
					}
				}
				r = r.return;
			}
			vn(function() {
				var r = a, i = gn(n), o = [];
				e: {
					var s = c1.get(e);
					if (s !== void 0) {
						var c = c_, l = e;
						switch (e) {
							case "keypress": if (xn(n) === 0) break e;
							case "keydown":
							case "keyup":
								c = T_;
								break;
							case "focusin":
								l = "focus", c = __;
								break;
							case "focusout":
								l = "blur", c = __;
								break;
							case "beforeblur":
							case "afterblur":
								c = __;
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
								c = h_;
								break;
							case "drag":
							case "dragend":
							case "dragenter":
							case "dragexit":
							case "dragleave":
							case "dragover":
							case "dragstart":
							case "drop":
								c = g_;
								break;
							case "touchcancel":
							case "touchend":
							case "touchmove":
							case "touchstart":
								c = O_;
								break;
							case t1:
							case n1:
							case r1:
								c = v_;
								break;
							case s1:
								c = k_;
								break;
							case "scroll":
							case "scrollend":
								c = u_;
								break;
							case "wheel":
								c = A_;
								break;
							case "copy":
							case "cut":
							case "paste":
								c = y_;
								break;
							case "gotpointercapture":
							case "lostpointercapture":
							case "pointercancel":
							case "pointerdown":
							case "pointermove":
							case "pointerout":
							case "pointerover":
							case "pointerup":
								c = E_;
								break;
							case "submit":
								c = D_;
								break;
							case "toggle":
							case "beforetoggle": c = j_;
						}
						var u = !!(t & 4), d = !u && (e === "scroll" || e === "scrollend"), f = u ? s === null ? null : s + "Capture" : s;
						u = [];
						for (var p = r, m; p !== null;) {
							var h = p;
							if (m = h.stateNode, h = h.tag, h !== 5 && h !== 26 && h !== 27 || m === null || f === null || (h = yn(p, f), h != null && u.push(_d(p, h, m))), d) break;
							p = p.return;
						}
						0 < u.length && (s = new c(s, l, null, n, i), o.push({
							event: s,
							listeners: u
						}));
					}
				}
				if (!(t & 7)) {
					e: {
						if (c = e === "mouseover" || e === "pointerover", s = e === "mouseout" || e === "pointerout", c && n !== Zg && (l = n.relatedTarget || n.fromElement) && (nt(l) || l[qh])) break e;
						(s || c) && (l = i.window === i ? i : (c = i.ownerDocument) ? c.defaultView || c.parentWindow : window, s ? (c = n.relatedTarget || n.toElement, s = r, c = c ? nt(c) : null, c !== null && (d = x(c), u = c.tag, c !== d || u !== 5 && u !== 27 && u !== 6) && (c = null)) : (s = null, c = r), s !== c && (u = h_, h = "onMouseLeave", f = "onMouseEnter", p = "mouse", (e === "pointerout" || e === "pointerover") && (u = E_, h = "onPointerLeave", f = "onPointerEnter", p = "pointer"), d = s == null ? l : it(s), m = c == null ? l : it(c), l = new u(h, p + "leave", s, n, i), l.target = d, l.relatedTarget = m, h = null, nt(i) === r && (u = new u(f, p + "enter", c, n, i), u.target = m, u.relatedTarget = d, h = u), d = h, u = s && c ? fe(s, c, yd) : null, s !== null && bd(o, l, s, u, !1), c !== null && d !== null && bd(o, d, c, u, !0)));
					}
					e: {
						if (s = r ? it(r) : window, c = s.nodeName && s.nodeName.toLowerCase(), c === "select" || c === "input" && s.type === "file") var g = In;
						else if (jn(s)) {
							if (G_) g = Hn;
							else {
								g = Bn;
								var _ = zn;
							}
						} else c = s.nodeName, !c || c.toLowerCase() !== "input" || s.type !== "checkbox" && s.type !== "radio" ? r && cn(r.elementType) && (g = In) : g = Vn;
						if (g &&= g(e, r)) {
							Nn(o, g, n, i);
							break e;
						}
						_ && _(e, s, r);
					}
					switch (_ = r ? it(r) : window, e) {
						case "focusin":
							(jn(_) || _.contentEditable === "true") && (J_ = _, Y_ = r, X_ = null);
							break;
						case "focusout":
							X_ = Y_ = J_ = null;
							break;
						case "mousedown":
							Z_ = !0;
							break;
						case "contextmenu":
						case "mouseup":
						case "dragend":
							Z_ = !1, Zn(o, n, i);
							break;
						case "selectionchange": if (q_) break;
						case "keydown":
						case "keyup": Zn(o, n, i);
					}
					var v;
					if (P_) e: {
						switch (e) {
							case "compositionstart":
								var y = "onCompositionStart";
								break e;
							case "compositionend":
								y = "onCompositionEnd";
								break e;
							case "compositionupdate":
								y = "onCompositionUpdate";
								break e;
						}
						y = void 0;
					}
					else V_ ? Dn(e, n) && (y = "onCompositionEnd") : e === "keydown" && n.keyCode === N_ && (y = "onCompositionStart");
					y && (L_ && n.locale !== "ko" && (V_ || y !== "onCompositionStart" ? y === "onCompositionEnd" && V_ && (v = bn()) : (i_ = i, a_ = "value" in i_ ? i_.value : i_.textContent, V_ = !0)), _ = vd(r, y), 0 < _.length && (y = new b_(y, e, null, n, i), o.push({
						event: y,
						listeners: _
					}), v ? y.data = v : (v = On(n), v !== null && (y.data = v)))), (v = I_ ? kn(e, n) : An(e, n)) && (y = vd(r, "onBeforeInput"), 0 < y.length && (_ = new x_("onBeforeInput", "beforeinput", null, n, i), o.push({
						event: _,
						listeners: y
					}), _.data = v)), ud(o, e, r, n, i);
				}
				fd(o, t);
			});
		}
		function _d(e, t, n) {
			return {
				instance: e,
				listener: t,
				currentTarget: n
			};
		}
		function vd(e, t) {
			for (var n = t + "Capture", r = []; e !== null;) {
				var i = e, a = i.stateNode;
				if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = yn(e, n), i != null && r.unshift(_d(e, i, a)), i = yn(e, t), i != null && r.push(_d(e, i, a))), e.tag === 3) return r;
				e = e.return;
			}
			return [];
		}
		function yd(e) {
			if (e === null) return null;
			do
				e = e.return;
			while (e && e.tag !== 5 && e.tag !== 27);
			return e || null;
		}
		function bd(e, t, n, r, i) {
			for (var a = t._reactName, o = []; n !== null && n !== r;) {
				var s = n, c = s.alternate, l = s.stateNode;
				if (s = s.tag, c !== null && c === r) break;
				s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = yn(n, a), l != null && o.unshift(_d(n, l, c))) : i || (l = yn(n, a), l != null && o.push(_d(n, l, c)))), n = n.return;
			}
			o.length !== 0 && e.push({
				event: t,
				listeners: o
			});
		}
		function xd(e, t) {
			dn(e, t), e !== "input" && e !== "textarea" && e !== "select" || t == null || t.value !== null || Wg || (Wg = !0, e === "select" && t.multiple ? console.error("`value` prop on `%s` should not be null. Consider using an empty array when `multiple` is set to `true` to clear the component or `undefined` for uncontrolled components.", e) : console.error("`value` prop on `%s` should not be null. Consider using an empty string to clear the component or `undefined` for uncontrolled components.", e));
			var n = {
				registrationNameDependencies: tg,
				possibleRegistrationNames: ng
			};
			cn(e) || typeof t.is == "string" || pn(e, t, n), t.contentEditable && !t.suppressContentEditableWarning && t.children != null && console.error("A component is `contentEditable` and contains `children` managed by React. It is now your responsibility to guarantee that none of those nodes are unexpectedly modified or duplicated. This is probably not intentional.");
		}
		function Sd(e, t, n, r) {
			t !== n && (n = Od(n), Od(t) !== n && (r[e] = t));
		}
		function Cd(e) {
			return !!(e.getAttribute("vt-share") || e.getAttribute("vt-exit") || e.getAttribute("vt-enter") || e.getAttribute("vt-update"));
		}
		function wd(e) {
			if (!Cd(e)) return !1;
			var t = e.getAttribute("vt-name");
			return e = e.style["view-transition-name"], t ? t === e : e.startsWith("_T_");
		}
		function Td(e, t, n) {
			t.forEach(function(t) {
				t === "style" ? e.getAttribute(t) !== "" && (t = e.style, (t.length === 1 && t[0] === "view-transition-name" || t.length === 2 && t[0] === "view-transition-class" && t[1] === "view-transition-name") && wd(e) || (n.style = Fd(e))) : n[Pd(t)] = e.getAttribute(t);
			});
		}
		function Ed(e, t) {
			!1 === t ? console.error("Expected `%s` listener to be a function, instead got `false`.\n\nIf you used to conditionally omit it with %s={condition && value}, pass %s={condition ? value : undefined} instead.", e, e, e) : console.error("Expected `%s` listener to be a function, instead got a value of `%s` type.", e, typeof t);
		}
		function Dd(e, t) {
			return e = e.namespaceURI === Ig || e.namespaceURI === Lg ? e.ownerDocument.createElementNS(e.namespaceURI, e.tagName) : e.ownerDocument.createElement(e.tagName), e.innerHTML = t, e.innerHTML;
		}
		function Od(e) {
			return Me(e) && (console.error("The provided HTML markup uses a value of unsupported type %s. This value must be coerced to a string before using it here.", je(e)), Ne(e)), (typeof e == "string" ? e : "" + e).replace(X3, "\n").replace(Z3, "");
		}
		function kd(e, t) {
			return t = Od(t), Od(e) === t;
		}
		function Ad(e, t, n, r, i, a) {
			switch (n) {
				case "children":
					if (typeof r == "string") nn(r, t, !1), t === "body" || t === "textarea" && r === "" || rn(e, r);
					else if (typeof r == "number" || typeof r == "bigint") nn("" + r, t, !1), t !== "body" && rn(e, "" + r);
					else return;
					break;
				case "className":
					ht(e, "class", r);
					break;
				case "tabIndex":
					ht(e, "tabindex", r);
					break;
				case "dir":
				case "role":
				case "viewBox":
				case "width":
				case "height":
					ht(e, n, r);
					break;
				case "style":
					sn(e, r, a);
					return;
				case "data": if (t !== "object") {
					ht(e, "data", r);
					break;
				}
				case "src":
				case "href":
					if (r === "" && (t !== "a" || n !== "href")) {
						console.error(n === "src" ? "An empty string (\"\") was passed to the %s attribute. This may cause the browser to download the whole page again over the network. To fix this, either do not render the element at all or pass null to %s instead of an empty string." : "An empty string (\"\") was passed to the %s attribute. To fix this, either do not render the element at all or pass null to %s instead of an empty string.", n, n), e.removeAttribute(n);
						break;
					}
					if (r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
						e.removeAttribute(n);
						break;
					}
					N(r, n), r = mn(r), e.setAttribute(n, r);
					break;
				case "action":
				case "formAction":
					if (r != null && (t === "form" ? n === "formAction" ? console.error("You can only pass the formAction prop to <input> or <button>. Use the action prop on <form>.") : typeof r == "function" && (i.encType == null && i.method == null || q3 || (q3 = !0, console.error("Cannot specify a encType or method for a form that specifies a function as the action. React provides those automatically. They will get overridden.")), i.target == null || K3 || (K3 = !0, console.error("Cannot specify a target for a form that specifies a function as the action. The function will always be executed in the same window."))) : t === "input" || t === "button" ? n === "action" ? console.error("You can only pass the action prop to <form>. Use the formAction prop on <input> or <button>.") : t !== "input" || i.type === "submit" || i.type === "image" || W3 ? t !== "button" || i.type == null || i.type === "submit" || W3 ? typeof r == "function" && (i.name == null || G3 || (G3 = !0, console.error("Cannot specify a \"name\" prop for a button that specifies a function as a formAction. React needs it to encode which action should be invoked. It will get overridden.")), i.formEncType == null && i.formMethod == null || q3 || (q3 = !0, console.error("Cannot specify a formEncType or formMethod for a button that specifies a function as a formAction. React provides those automatically. They will get overridden.")), i.formTarget == null || K3 || (K3 = !0, console.error("Cannot specify a formTarget for a button that specifies a function as a formAction. The function will always be executed in the same window."))) : (W3 = !0, console.error("A button can only specify a formAction along with type=\"submit\" or no type.")) : (W3 = !0, console.error("An input can only specify a formAction along with type=\"submit\" or type=\"image\".")) : console.error(n === "action" ? "You can only pass the action prop to <form>." : "You can only pass the formAction prop to <input> or <button>.")), typeof r == "function") {
						e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
						break;
					}
					if (typeof a == "function" && (n === "formAction" ? (t !== "input" && Ad(e, t, "name", i.name, i, null), Ad(e, t, "formEncType", i.formEncType, i, null), Ad(e, t, "formMethod", i.formMethod, i, null), Ad(e, t, "formTarget", i.formTarget, i, null)) : (Ad(e, t, "encType", i.encType, i, null), Ad(e, t, "method", i.method, i, null), Ad(e, t, "target", i.target, i, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
						e.removeAttribute(n);
						break;
					}
					N(r, n), r = mn(r), e.setAttribute(n, r);
					break;
				case "onClick":
					r != null && (typeof r != "function" && Ed(n, r), e.onclick = hn);
					return;
				case "onScroll":
					r != null && (typeof r != "function" && Ed(n, r), R("scroll", e));
					return;
				case "onScrollEnd":
					r != null && (typeof r != "function" && Ed(n, r), R("scrollend", e));
					return;
				case "dangerouslySetInnerHTML":
					if (r != null) {
						if (typeof r != "object" || !("__html" in r)) throw Error("`props.dangerouslySetInnerHTML` must be in the form `{__html: ...}`. Please visit https://react.dev/link/dangerously-set-inner-html for more information.");
						if (n = r.__html, n != null) {
							if (i.children != null) throw Error("Can only set one of `children` or `props.dangerouslySetInnerHTML`.");
							a?.__html !== n && (e.innerHTML = n);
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
					N(r, n), n = mn(r), e.setAttributeNS(Q3, "xlink:href", n);
					break;
				case "contentEditable":
				case "spellCheck":
				case "draggable":
				case "value":
				case "autoReverse":
				case "externalResourcesRequired":
				case "focusable":
				case "preserveAlpha":
					r != null && typeof r != "function" && typeof r != "symbol" ? (N(r, n), e.setAttribute(n, r)) : e.removeAttribute(n);
					break;
				case "inert": r !== "" || Y3[n] || (Y3[n] = !0, console.error("Received an empty string for a boolean attribute `%s`. This will treat the attribute as if it were false. Either pass `false` to silence this warning, or pass `true` if you used an empty string in earlier versions of React to indicate this attribute is true.", n));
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
					!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? (N(r, n), e.setAttribute(n, r)) : e.removeAttribute(n);
					break;
				case "cols":
				case "rows":
				case "size":
				case "span":
					r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? (N(r, n), e.setAttribute(n, r)) : e.removeAttribute(n);
					break;
				case "rowSpan":
				case "start":
					r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : (N(r, n), e.setAttribute(n, r));
					break;
				case "popover":
					R("beforetoggle", e), R("toggle", e), mt(e, "popover", r);
					break;
				case "xlinkActuate":
					gt(e, Q3, "xlink:actuate", r);
					break;
				case "xlinkArcrole":
					gt(e, Q3, "xlink:arcrole", r);
					break;
				case "xlinkRole":
					gt(e, Q3, "xlink:role", r);
					break;
				case "xlinkShow":
					gt(e, Q3, "xlink:show", r);
					break;
				case "xlinkTitle":
					gt(e, Q3, "xlink:title", r);
					break;
				case "xlinkType":
					gt(e, Q3, "xlink:type", r);
					break;
				case "xmlBase":
					gt(e, $3, "xml:base", r);
					break;
				case "xmlLang":
					gt(e, $3, "xml:lang", r);
					break;
				case "xmlSpace":
					gt(e, $3, "xml:space", r);
					break;
				case "is":
					a != null && console.error("Cannot update the \"is\" prop after it has been initialized."), mt(e, "is", r);
					break;
				case "innerText":
				case "textContent": return;
				case "popoverTarget": J3 || typeof r != "object" || !r || (J3 = !0, console.error("The `popoverTarget` prop expects the ID of an Element as a string. Received %s instead.", r));
				default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = ln(n), mt(e, n, r);
				else {
					tg.hasOwnProperty(n) && r != null && typeof r != "function" && Ed(n, r);
					return;
				}
			}
			sg = !0;
		}
		function jd(e, t, n, r, i, a) {
			switch (n) {
				case "style":
					sn(e, r, a);
					return;
				case "dangerouslySetInnerHTML":
					if (r != null) {
						if (typeof r != "object" || !("__html" in r)) throw Error("`props.dangerouslySetInnerHTML` must be in the form `{__html: ...}`. Please visit https://react.dev/link/dangerously-set-inner-html for more information.");
						if (n = r.__html, n != null) {
							if (i.children != null) throw Error("Can only set one of `children` or `props.dangerouslySetInnerHTML`.");
							a?.__html !== n && (e.innerHTML = n);
						}
					}
					break;
				case "children":
					if (typeof r == "string") rn(e, r);
					else if (typeof r == "number" || typeof r == "bigint") rn(e, "" + r);
					else return;
					break;
				case "onScroll":
					r != null && (typeof r != "function" && Ed(n, r), R("scroll", e));
					return;
				case "onScrollEnd":
					r != null && (typeof r != "function" && Ed(n, r), R("scrollend", e));
					return;
				case "onClick":
					r != null && (typeof r != "function" && Ed(n, r), e.onclick = hn);
					return;
				case "suppressContentEditableWarning":
				case "suppressHydrationWarning":
				case "innerHTML":
				case "ref":
				case "innerText":
				case "textContent": return;
				default:
					if (tg.hasOwnProperty(n)) r != null && typeof r != "function" && Ed(n, r);
					else e: {
						if (n[0] === "o" && n[1] === "n" && (i = n.endsWith("Capture"), a = n.slice(2, i ? n.length - 7 : void 0), t = e[Kh] || null, t = t == null ? null : t[n], typeof t == "function" && e.removeEventListener(a, t, i), typeof r == "function")) {
							typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(a, r, i);
							break e;
						}
						sg = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : mt(e, n, r);
					}
					return;
			}
			sg = !0;
		}
		function Md(e, t, n) {
			switch (xd(t, n), t) {
				case "div":
				case "span":
				case "svg":
				case "path":
				case "a":
				case "g":
				case "p":
				case "li": break;
				case "img":
					R("error", e), R("load", e);
					var r = !1, i = !1, a;
					for (a in n) if (n.hasOwnProperty(a)) {
						var o = n[a];
						if (o != null) switch (a) {
							case "src":
								r = !0;
								break;
							case "srcSet":
								i = !0;
								break;
							case "children":
							case "dangerouslySetInnerHTML": throw Error(t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
							default: Ad(e, t, a, o, n, null);
						}
					}
					i && Ad(e, t, "srcSet", n.srcSet, n, null), r && Ad(e, t, "src", n.src, n, null);
					return;
				case "input":
					ut("input", n), R("invalid", e);
					var s = a = o = i = null, c = null, l = null;
					for (r in n) if (n.hasOwnProperty(r)) {
						var u = n[r];
						if (u != null) switch (r) {
							case "name":
								i = u;
								break;
							case "type":
								o = u;
								break;
							case "checked":
								c = u;
								break;
							case "defaultChecked":
								l = u;
								break;
							case "value":
								a = u;
								break;
							case "defaultValue":
								s = u;
								break;
							case "children":
							case "dangerouslySetInnerHTML":
								if (u != null) throw Error(t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
								break;
							default: Ad(e, t, r, u, n, null);
						}
					}
					Ct(e, n), Tt(e, a, s, c, l, o, i, !1);
					return;
				case "select":
					for (i in ut("select", n), R("invalid", e), r = o = a = null, n) if (n.hasOwnProperty(i) && (s = n[i], s != null)) switch (i) {
						case "value":
							a = s;
							break;
						case "defaultValue":
							o = s;
							break;
						case "multiple": r = s;
						default: Ad(e, t, i, s, n, null);
					}
					At(e, n), t = a, n = o, e.multiple = !!r, t == null ? n != null && kt(e, !!r, n, !0) : kt(e, !!r, t, !1);
					return;
				case "textarea":
					for (o in ut("textarea", n), R("invalid", e), a = i = r = null, n) if (n.hasOwnProperty(o) && (s = n[o], s != null)) switch (o) {
						case "value":
							r = s;
							break;
						case "defaultValue":
							i = s;
							break;
						case "children":
							a = s;
							break;
						case "dangerouslySetInnerHTML":
							if (s != null) throw Error("`dangerouslySetInnerHTML` does not make sense on <textarea>.");
							break;
						default: Ad(e, t, o, s, n, null);
					}
					jt(e, n), Nt(e, r, i, a);
					return;
				case "option":
					for (c in Dt(e, n), n) n.hasOwnProperty(c) && (r = n[c], r != null) && (c === "selected" ? e.selected = r && typeof r != "function" && typeof r != "symbol" : Ad(e, t, c, r, n, null));
					return;
				case "dialog":
					R("beforetoggle", e), R("toggle", e), R("cancel", e), R("close", e);
					break;
				case "iframe":
				case "object":
					R("load", e);
					break;
				case "video":
				case "audio":
					for (r = 0; r < z3.length; r++) R(z3[r], e);
					break;
				case "image":
					R("error", e), R("load", e);
					break;
				case "details":
					R("toggle", e);
					break;
				case "embed":
				case "source":
				case "link": R("error", e), R("load", e);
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
					for (l in n) if (n.hasOwnProperty(l) && (r = n[l], r != null)) switch (l) {
						case "children":
						case "dangerouslySetInnerHTML": throw Error(t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
						default: Ad(e, t, l, r, n, null);
					}
					return;
				default: if (cn(t)) {
					for (u in n) n.hasOwnProperty(u) && (r = n[u], r !== void 0 && jd(e, t, u, r, n, void 0));
					return;
				}
			}
			for (s in n) n.hasOwnProperty(s) && (r = n[s], r != null && Ad(e, t, s, r, n, null));
		}
		function Nd(e, t, n, r) {
			switch (xd(t, r), t) {
				case "div":
				case "span":
				case "svg":
				case "path":
				case "a":
				case "g":
				case "p":
				case "li": break;
				case "input":
					var i = null, a = null, o = null, s = null, c = null, l = null, u = null;
					for (p in n) {
						var d = n[p];
						if (n.hasOwnProperty(p) && d != null) switch (p) {
							case "checked":
							case "value": break;
							case "defaultValue": c = d;
							default: r.hasOwnProperty(p) || Ad(e, t, p, null, r, d);
						}
					}
					for (var f in r) {
						var p = r[f];
						if (d = n[f], r.hasOwnProperty(f) && (p != null || d != null)) switch (f) {
							case "type":
								p !== d && (sg = !0), a = p;
								break;
							case "name":
								p !== d && (sg = !0), i = p;
								break;
							case "checked":
								p !== d && (sg = !0), l = p;
								break;
							case "defaultChecked":
								p !== d && (sg = !0), u = p;
								break;
							case "value":
								p !== d && (sg = !0), o = p;
								break;
							case "defaultValue":
								p !== d && (sg = !0), s = p;
								break;
							case "children":
							case "dangerouslySetInnerHTML":
								if (p != null) throw Error(t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
								break;
							default: p !== d && Ad(e, t, f, p, r, d);
						}
					}
					t = n.type === "checkbox" || n.type === "radio" ? n.checked != null : n.value != null, r = r.type === "checkbox" || r.type === "radio" ? r.checked != null : r.value != null, t || !r || U3 || (console.error("A component is changing an uncontrolled input to be controlled. This is likely caused by the value changing from undefined to a defined value, which should not happen. Decide between using a controlled or uncontrolled input element for the lifetime of the component. More info: https://react.dev/link/controlled-components"), U3 = !0), !t || r || H3 || (console.error("A component is changing a controlled input to be uncontrolled. This is likely caused by the value changing from a defined to undefined, which should not happen. Decide between using a controlled or uncontrolled input element for the lifetime of the component. More info: https://react.dev/link/controlled-components"), H3 = !0), wt(e, o, s, c, l, u, a, i);
					return;
				case "select":
					for (a in p = o = s = f = null, n) if (c = n[a], n.hasOwnProperty(a) && c != null) switch (a) {
						case "value": break;
						case "multiple": p = c;
						default: r.hasOwnProperty(a) || Ad(e, t, a, null, r, c);
					}
					for (i in r) if (a = r[i], c = n[i], r.hasOwnProperty(i) && (a != null || c != null)) switch (i) {
						case "value":
							a !== c && (sg = !0), f = a;
							break;
						case "defaultValue":
							a !== c && (sg = !0), s = a;
							break;
						case "multiple": a !== c && (sg = !0), o = a;
						default: a !== c && Ad(e, t, i, a, r, c);
					}
					r = s, t = o, n = p, f == null ? !!n != !!t && (r == null ? kt(e, !!t, t ? [] : "", !1) : kt(e, !!t, r, !0)) : kt(e, !!t, f, !1);
					return;
				case "textarea":
					for (s in p = f = null, n) if (i = n[s], n.hasOwnProperty(s) && i != null && !r.hasOwnProperty(s)) switch (s) {
						case "value":
						case "children": break;
						default: Ad(e, t, s, null, r, i);
					}
					for (o in r) if (i = r[o], a = n[o], r.hasOwnProperty(o) && (i != null || a != null)) switch (o) {
						case "value":
							i !== a && (sg = !0), f = i;
							break;
						case "defaultValue":
							i !== a && (sg = !0), p = i;
							break;
						case "children": break;
						case "dangerouslySetInnerHTML":
							if (i != null) throw Error("`dangerouslySetInnerHTML` does not make sense on <textarea>.");
							break;
						default: i !== a && Ad(e, t, o, i, r, a);
					}
					Mt(e, f, p);
					return;
				case "option":
					for (var m in n) f = n[m], n.hasOwnProperty(m) && f != null && !r.hasOwnProperty(m) && (m === "selected" ? e.selected = !1 : Ad(e, t, m, null, r, f));
					for (c in r) f = r[c], p = n[c], r.hasOwnProperty(c) && f !== p && (f != null || p != null) && (c === "selected" ? (f !== p && (sg = !0), e.selected = f && typeof f != "function" && typeof f != "symbol") : Ad(e, t, c, f, r, p));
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
					for (var h in n) f = n[h], n.hasOwnProperty(h) && f != null && !r.hasOwnProperty(h) && Ad(e, t, h, null, r, f);
					for (l in r) if (f = r[l], p = n[l], r.hasOwnProperty(l) && f !== p && (f != null || p != null)) switch (l) {
						case "children":
						case "dangerouslySetInnerHTML":
							if (f != null) throw Error(t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
							break;
						default: Ad(e, t, l, f, r, p);
					}
					return;
				default: if (cn(t)) {
					for (var g in n) f = n[g], n.hasOwnProperty(g) && f !== void 0 && !r.hasOwnProperty(g) && jd(e, t, g, void 0, r, f);
					for (u in r) f = r[u], p = n[u], !r.hasOwnProperty(u) || f === p || f === void 0 && p === void 0 || jd(e, t, u, f, r, p);
					return;
				}
			}
			for (var _ in n) f = n[_], n.hasOwnProperty(_) && f != null && !r.hasOwnProperty(_) && Ad(e, t, _, null, r, f);
			for (d in r) f = r[d], p = n[d], !r.hasOwnProperty(d) || f === p || f == null && p == null || Ad(e, t, d, f, r, p);
		}
		function Pd(e) {
			switch (e) {
				case "class": return "className";
				case "for": return "htmlFor";
				default: return e;
			}
		}
		function Fd(e) {
			for (var t = {}, n = e.style, r = 0; r < n.length; r++) {
				var i = n[r];
				i === "view-transition-name" && wd(e) || (t[i] = n.getPropertyValue(i));
			}
			return t;
		}
		function Id(e, t, n) {
			if (t != null && typeof t != "object") console.error("The `style` prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX.");
			else {
				var r, i = r = "", a;
				for (a in t) if (t.hasOwnProperty(a)) {
					var o = t[a];
					o != null && typeof o != "boolean" && o !== "" && (a.indexOf("--") === 0 ? (Pe(o, a), r += i + a + ":" + ("" + o).trim()) : typeof o != "number" || o === 0 || Fg.has(a) ? (Pe(o, a), r += i + a.replace(Tg, "-$1").toLowerCase().replace(Eg, "-ms-") + ":" + ("" + o).trim()) : r += i + a.replace(Tg, "-$1").toLowerCase().replace(Eg, "-ms-") + ":" + o + "px", i = ";");
				}
				r ||= null, t = e.getAttribute("style"), t !== r && (r = Od(r), t = Od(t), t === r || t[t.length - 1] === ";" && Cd(e) || (n.style = Fd(e)));
			}
		}
		function Ld(e, t, n, r, i, a) {
			if (i.delete(n), e = e.getAttribute(n), e === null) switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean": return;
			}
			else if (r != null) switch (typeof r) {
				case "function":
				case "symbol":
				case "boolean": break;
				default: if (N(r, t), e === "" + r) return;
			}
			Sd(t, e, r, a);
		}
		function Rd(e, t, n, r, i, a) {
			if (i.delete(n), e = e.getAttribute(n), e === null) {
				switch (typeof r) {
					case "function":
					case "symbol": return;
				}
				if (!r) return;
			} else switch (typeof r) {
				case "function":
				case "symbol": break;
				default: if (r) return;
			}
			Sd(t, e, r, a);
		}
		function zd(e, t, n, r, i, a) {
			if (i.delete(n), e = e.getAttribute(n), e === null) switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol": return;
			}
			else if (r != null) switch (typeof r) {
				case "function":
				case "symbol": break;
				default: if (N(r, n), e === "" + r) return;
			}
			Sd(t, e, r, a);
		}
		function Bd(e, t, n, r, i, a) {
			if (i.delete(n), e = e.getAttribute(n), e === null) switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean": return;
				default: if (isNaN(r)) return;
			}
			else if (r != null) switch (typeof r) {
				case "function":
				case "symbol":
				case "boolean": break;
				default: if (!isNaN(r) && (N(r, t), e === "" + r)) return;
			}
			Sd(t, e, r, a);
		}
		function Vd(e, t, n, r, i, a) {
			if (i.delete(n), e = e.getAttribute(n), e === null) switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean": return;
			}
			else if (r != null) switch (typeof r) {
				case "function":
				case "symbol":
				case "boolean": break;
				default: if (N(r, t), n = mn("" + r), e === n) return;
			}
			Sd(t, e, r, a);
		}
		function Hd(e, t, n, r) {
			for (var i = {}, a = /* @__PURE__ */ new Set(), o = e.attributes, s = 0; s < o.length; s++) switch (o[s].name.toLowerCase()) {
				case "value":
				case "checked":
				case "selected":
				case "vt-name":
				case "vt-update":
				case "vt-enter":
				case "vt-exit":
				case "vt-share":
				case "vt-parent-enter":
				case "vt-parent-exit": break;
				default: a.add(o[s].name);
			}
			if (cn(t)) {
				for (var c in n) if (n.hasOwnProperty(c)) {
					var l = n[c];
					if (l != null) {
						if (tg.hasOwnProperty(c)) typeof l != "function" && Ed(c, l);
						else if (!0 !== n.suppressHydrationWarning) switch (c) {
							case "children":
								typeof l != "string" && typeof l != "number" || Sd("children", e.textContent, l, i);
								continue;
							case "suppressContentEditableWarning":
							case "suppressHydrationWarning":
							case "defaultValue":
							case "defaultChecked":
							case "innerHTML":
							case "ref": continue;
							case "dangerouslySetInnerHTML":
								o = e.innerHTML, l = l ? l.__html : void 0, l != null && (l = Dd(e, l), Sd(c, o, l, i));
								continue;
							case "style":
								a.delete(c), Id(e, l, i);
								continue;
							case "offsetParent":
							case "offsetTop":
							case "offsetLeft":
							case "offsetWidth":
							case "offsetHeight":
							case "isContentEditable":
							case "outerText":
							case "outerHTML":
								a.delete(c.toLowerCase()), console.error("Assignment to read-only property will result in a no-op: `%s`", c);
								continue;
							case "className":
								a.delete("class"), o = pt(e, "class", l), Sd("className", o, l, i);
								continue;
							default: r.context === _6 && t !== "svg" && t !== "math" ? a.delete(c.toLowerCase()) : a.delete(c), o = pt(e, c, l), Sd(c, o, l, i);
						}
					}
				}
			} else for (l in n) if (n.hasOwnProperty(l) && (c = n[l], c != null)) {
				if (tg.hasOwnProperty(l)) typeof c != "function" && Ed(l, c);
				else if (!0 !== n.suppressHydrationWarning) switch (l) {
					case "children":
						typeof c != "string" && typeof c != "number" || Sd("children", e.textContent, c, i);
						continue;
					case "suppressContentEditableWarning":
					case "suppressHydrationWarning":
					case "value":
					case "checked":
					case "selected":
					case "defaultValue":
					case "defaultChecked":
					case "innerHTML":
					case "ref": continue;
					case "dangerouslySetInnerHTML":
						o = e.innerHTML, c = c ? c.__html : void 0, c != null && (c = Dd(e, c), o !== c && (i[l] = { __html: o }));
						continue;
					case "className":
						Ld(e, l, "class", c, a, i);
						continue;
					case "tabIndex":
						Ld(e, l, "tabindex", c, a, i);
						continue;
					case "style":
						a.delete(l), Id(e, c, i);
						continue;
					case "multiple":
						a.delete(l), Sd(l, e.multiple, c, i);
						continue;
					case "muted":
						a.delete(l), Sd(l, e.muted, c, i);
						continue;
					case "autoFocus":
						a.delete("autofocus"), Sd(l, e.autofocus, c, i);
						continue;
					case "data": if (t !== "object") {
						a.delete(l), o = e.getAttribute("data"), Sd(l, o, c, i);
						continue;
					}
					case "src":
					case "href":
						if (!(c !== "" || t === "a" && l === "href" || t === "object" && l === "data")) {
							console.error(l === "src" ? "An empty string (\"\") was passed to the %s attribute. This may cause the browser to download the whole page again over the network. To fix this, either do not render the element at all or pass null to %s instead of an empty string." : "An empty string (\"\") was passed to the %s attribute. To fix this, either do not render the element at all or pass null to %s instead of an empty string.", l, l);
							continue;
						}
						Vd(e, l, l, c, a, i);
						continue;
					case "action":
					case "formAction":
						if (o = e.getAttribute(l), typeof c == "function") {
							a.delete(l.toLowerCase()), l === "formAction" ? (a.delete("name"), a.delete("formenctype"), a.delete("formmethod"), a.delete("formtarget")) : (a.delete("enctype"), a.delete("method"), a.delete("target"));
							continue;
						}
						if (o === t6) {
							a.delete(l.toLowerCase()), Sd(l, "function", c, i);
							continue;
						}
						Vd(e, l, l.toLowerCase(), c, a, i);
						continue;
					case "xlinkHref":
						Vd(e, l, "xlink:href", c, a, i);
						continue;
					case "contentEditable":
						zd(e, l, "contenteditable", c, a, i);
						continue;
					case "spellCheck":
						zd(e, l, "spellcheck", c, a, i);
						continue;
					case "draggable":
					case "autoReverse":
					case "externalResourcesRequired":
					case "focusable":
					case "preserveAlpha":
						zd(e, l, l, c, a, i);
						continue;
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
						Rd(e, l, l.toLowerCase(), c, a, i);
						continue;
					case "capture":
					case "download":
						e: {
							s = e;
							var u = o = l, d = i;
							if (a.delete(u), s = s.getAttribute(u), s === null) switch (typeof c) {
								case "undefined":
								case "function":
								case "symbol": break e;
								default: if (!1 === c) break e;
							}
							else if (c != null) switch (typeof c) {
								case "function":
								case "symbol": break;
								case "boolean":
									if (!0 === c && s === "") break e;
									break;
								default: if (N(c, o), s === "" + c) break e;
							}
							Sd(o, s, c, d);
						}
						continue;
					case "cols":
					case "rows":
					case "size":
					case "span":
						e: {
							if (s = e, u = o = l, d = i, a.delete(u), s = s.getAttribute(u), s === null) switch (typeof c) {
								case "undefined":
								case "function":
								case "symbol":
								case "boolean": break e;
								default: if (isNaN(c) || 1 > c) break e;
							}
							else if (c != null) switch (typeof c) {
								case "function":
								case "symbol":
								case "boolean": break;
								default: if (!(isNaN(c) || 1 > c) && (N(c, o), s === "" + c)) break e;
							}
							Sd(o, s, c, d);
						}
						continue;
					case "rowSpan":
						Bd(e, l, "rowspan", c, a, i);
						continue;
					case "start":
						Bd(e, l, l, c, a, i);
						continue;
					case "xHeight":
						Ld(e, l, "x-height", c, a, i);
						continue;
					case "xlinkActuate":
						Ld(e, l, "xlink:actuate", c, a, i);
						continue;
					case "xlinkArcrole":
						Ld(e, l, "xlink:arcrole", c, a, i);
						continue;
					case "xlinkRole":
						Ld(e, l, "xlink:role", c, a, i);
						continue;
					case "xlinkShow":
						Ld(e, l, "xlink:show", c, a, i);
						continue;
					case "xlinkTitle":
						Ld(e, l, "xlink:title", c, a, i);
						continue;
					case "xlinkType":
						Ld(e, l, "xlink:type", c, a, i);
						continue;
					case "xmlBase":
						Ld(e, l, "xml:base", c, a, i);
						continue;
					case "xmlLang":
						Ld(e, l, "xml:lang", c, a, i);
						continue;
					case "xmlSpace":
						Ld(e, l, "xml:space", c, a, i);
						continue;
					case "inert":
						c !== "" || Y3[l] || (Y3[l] = !0, console.error("Received an empty string for a boolean attribute `%s`. This will treat the attribute as if it were false. Either pass `false` to silence this warning, or pass `true` if you used an empty string in earlier versions of React to indicate this attribute is true.", l)), Rd(e, l, l, c, a, i);
						continue;
					default: if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N") {
						s = ln(l), o = !1, r.context === _6 && t !== "svg" && t !== "math" ? a.delete(s.toLowerCase()) : (u = l.toLowerCase(), u = zg.hasOwnProperty(u) && zg[u] || null, u !== null && u !== l && (o = !0, a.delete(u)), a.delete(s));
						e: if (u = e, d = s, s = c, dt(d)) {
							if (u.hasAttribute(d)) u = d.toLowerCase() === "nonce" ? u.nonce : u.getAttribute(d), N(s, d), s = u === "" + s ? s : u;
							else {
								switch (typeof s) {
									case "function":
									case "symbol": break e;
									case "boolean": if (u = d.toLowerCase().slice(0, 5), u !== "data-" && u !== "aria-") break e;
								}
								s = s === void 0 ? void 0 : null;
							}
						} else s = void 0;
						o || Sd(l, s, c, i);
					}
				}
			}
			return 0 < a.size && !0 !== n.suppressHydrationWarning && Td(e, a, i), Object.keys(i).length === 0 ? null : i;
		}
		function Ud(e, t) {
			switch (e.length) {
				case 0: return "";
				case 1: return e[0];
				case 2: return e[0] + " " + t + " " + e[1];
				default: return e.slice(0, -1).join(", ") + ", " + t + " " + e[e.length - 1];
			}
		}
		function Wd(e) {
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
		function Gd() {
			if (typeof performance.getEntriesByType == "function") {
				for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
					var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
					if (a && s && Wd(o)) {
						for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
							var c = n[r], l = c.startTime;
							if (l > s) break;
							var u = c.transferSize, d = c.initiatorType;
							u && Wd(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
						}
						if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
					}
				}
				if (0 < e) return t / e / 1e6;
			}
			return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
		}
		function Kd(e) {
			return e.nodeType === 9 ? e : e.ownerDocument;
		}
		function qd(e) {
			switch (e) {
				case Lg: return v6;
				case Ig: return y6;
				default: return _6;
			}
		}
		function Jd(e, t) {
			if (e === _6) switch (t) {
				case "svg": return v6;
				case "math": return y6;
				default: return _6;
			}
			return e === v6 && t === "foreignObject" ? _6 : e;
		}
		function Yd(e, t, n, r) {
			return n = Kd(n).createElement(e), n[Gh] = r, n[Kh] = t, Md(n, e, t), ot(n), n;
		}
		function Xd(e) {
			if (e = e.type, typeof e != "string" || e === "" || (e = e.toLowerCase(), e === "module" || e === "importmap" || e === "speculationrules")) return !1;
			switch (e) {
				case "application/ecmascript":
				case "application/javascript":
				case "application/x-ecmascript":
				case "application/x-javascript":
				case "text/ecmascript":
				case "text/javascript":
				case "text/javascript1.0":
				case "text/javascript1.1":
				case "text/javascript1.2":
				case "text/javascript1.3":
				case "text/javascript1.4":
				case "text/javascript1.5":
				case "text/jscript":
				case "text/livescript":
				case "text/x-ecmascript":
				case "text/x-javascript": return !1;
			}
			return !0;
		}
		function Zd(e, t) {
			return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
		}
		function Qd() {
			var e = window.event;
			return e && e.type === "popstate" ? e !== w6 && (w6 = e, !0) : (w6 = null, !1);
		}
		function $d() {
			var e = window.event;
			return e && e !== T6 ? e.type : null;
		}
		function ef() {
			var e = window.event;
			return e && e !== T6 ? e.timeStamp : -1.1;
		}
		function tf(e) {
			setTimeout(function() {
				throw e;
			});
		}
		function nf(e, t, n) {
			switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && e.focus();
					break;
				case "img": n.src ? e.src = n.src : n.srcSet && (e.srcset = n.srcSet);
			}
		}
		function rf() {}
		function af(e, t, n, r) {
			Nd(e, t, n, r), e[Kh] = r;
		}
		function of(e) {
			rn(e, "");
		}
		function sf(e, t, n) {
			e.nodeValue = n;
		}
		function cf(e) {
			if (!e.__reactWarnedAboutChildrenConflict) {
				var t = e[Kh] || null;
				if (t !== null) {
					var n = rt(e);
					n !== null && (typeof t.children == "string" || typeof t.children == "number" ? (e.__reactWarnedAboutChildrenConflict = !0, M(n, function() {
						console.error("Cannot use a ref on a React element as a container to `createRoot` or `createPortal` if that element also sets \"children\" text content using React. It should be a leaf with no children. Otherwise it's ambiguous which children should be used.");
					})) : t.dangerouslySetInnerHTML != null && (e.__reactWarnedAboutChildrenConflict = !0, M(n, function() {
						console.error("Cannot use a ref on a React element as a container to `createRoot` or `createPortal` if that element also sets \"dangerouslySetInnerHTML\" using React. It should be a leaf with no children. Otherwise it's ambiguous which children should be used.");
					})));
				}
			}
		}
		function lf(e) {
			return e === "head";
		}
		function uf(e, t) {
			e.removeChild(t);
		}
		function df(e, t) {
			(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).removeChild(t);
		}
		function ff(e, t) {
			var n = t, r = 0;
			do {
				var i = n.nextSibling;
				if (e.removeChild(n), i && i.nodeType === 8) {
					if (n = i.data, n === o6 || n === i6) {
						if (r === 0) {
							e.removeChild(i), gm(t);
							return;
						}
						r--;
					} else if (n === a6 || n === s6 || n === c6 || n === l6 || n === r6) r++;
					else if (n === u6) _p(e.ownerDocument.documentElement);
					else if (n === f6) {
						n = e.ownerDocument.head, _p(n);
						for (var a = n.firstChild; a;) {
							var o = a.nextSibling, s = a.nodeName;
							a[Qh] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
						}
					} else n === d6 && _p(e.ownerDocument.body);
				}
				n = i;
			} while (n);
			gm(t);
		}
		function pf(e, t) {
			var n = e;
			e = 0;
			do {
				var r = n.nextSibling;
				if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) {
					if (n = r.data, n === o6) {
						if (e === 0) break;
						e--;
					} else n !== a6 && n !== s6 && n !== c6 && n !== l6 || e++;
				}
				n = r;
			} while (n);
		}
		function mf(e) {
			pf(e, !0);
		}
		function hf(e) {
			e = e.style, typeof e.setProperty == "function" ? e.setProperty("display", "none", "important") : e.display = "none";
		}
		function gf(e) {
			e.nodeValue = "";
		}
		function _f(e) {
			pf(e, !1);
		}
		function vf(e, t) {
			t = t[g6], t = t != null && t.hasOwnProperty("display") ? t.display : null, e.style.display = t == null || typeof t == "boolean" ? "" : ("" + t).trim();
		}
		function yf(e, t) {
			e.nodeValue = t;
		}
		function bf(e) {
			for (var t = e.firstChild; t != null;) {
				if (t.nodeType === 1 && getComputedStyle(t).display === "block") {
					M(rt(t) || rt(e), function(e, t) {
						console.error("You're about to start a <ViewTransition> around a display: inline element <%s>, which itself has a display: block element <%s> inside it. This might trigger a bug in Safari which causes the View Transition to be skipped with a duplicate name error.\nhttps://bugs.webkit.org/show_bug.cgi?id=290923", e.toLocaleLowerCase(), t.toLocaleLowerCase());
					}, e.tagName, t.tagName);
					break;
				}
				if (t.firstChild != null) t = t.firstChild;
				else {
					if (t === e) break;
					for (; t.nextSibling == null && t.parentNode != null && t.parentNode !== e;) t = t.parentNode;
					t = t.nextSibling;
				}
			}
		}
		function xf(e, t, n) {
			if (t = CSS.escape(t) === t ? t : "r-" + btoa(t).replace(/=/g, ""), e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
				if (t = e.getClientRects(), t.length === 1) var r = 1;
				else for (var i = r = 0; i < t.length; i++) {
					var a = t[i];
					0 < a.width && 0 < a.height && r++;
				}
				r === 1 ? (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom) : bf(e);
			}
		}
		function Sf(e, t) {
			e = e.style, t = t[g6];
			var n = t == null ? null : t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null;
			e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t == null ? null : t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n == null ? (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t) : e.margin = n));
		}
		function Cf(e, t, n) {
			return n = n.ownerDocument.defaultView, {
				rect: e,
				abs: t.position === "absolute" || t.position === "fixed",
				clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
				view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
			};
		}
		function wf(e) {
			return Cf(e.getBoundingClientRect(), getComputedStyle(e), e);
		}
		function Tf(e) {
			var t = e.getBoundingClientRect();
			t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
			var n = getComputedStyle(e);
			return Cf(t, n, e);
		}
		function Ef(e, t) {
			if (typeof e == "object" && e) switch (e.name) {
				case "TimeoutError": return Error("A ViewTransition timed out because a Navigation stalled. This can happen if a Navigation is blocked on React itself. Such as if it's resolved inside useEffect. This can be solved by moving the resolution to useLayoutEffect.", { cause: e });
				case "AbortError": return t ? null : Error("A ViewTransition was aborted early. This might be because you have other View Transition libraries on the page and only one can run at a time. To avoid this, use only React's built-in <ViewTransition> to coordinate.", { cause: e });
				case "InvalidStateError": if (e.message === "View transition was skipped because document visibility state is hidden." || e.message === "Skipping view transition because document visibility state has become hidden." || e.message === "Skipping view transition because viewport size changed." || e.message === "Transition was aborted because of invalid state") return null;
			}
			return e;
		}
		function Df(e) {
			return e.documentElement.clientHeight;
		}
		function Of(e) {
			this.addEventListener("load", e), this.addEventListener("error", e);
		}
		function kf(e, t, n, r, i, a, o, s, c, l, u) {
			var d = t.nodeType === 9 ? t : t.ownerDocument;
			try {
				var f = d.startViewTransition({
					update: function() {
						var t = d.defaultView, n = t.navigation && t.navigation.transition, o = d.fonts.status;
						r();
						var s = [];
						if (o === "loaded" && (Df(d), d.fonts.status === "loading" && s.push(d.fonts.ready)), o = s.length, e !== null) for (var c = e.suspenseyImages, u = 0, f = 0; f < c.length; f++) {
							var p = c[f];
							if (!p.complete) {
								var m = p.getBoundingClientRect();
								if (0 < m.bottom && 0 < m.right && m.top < t.innerHeight && m.left < t.innerWidth) {
									if (u += Lp(p), u > Y6) {
										s.length = o;
										break;
									}
									p = new Promise(Of.bind(p)), s.push(p);
								}
							}
						}
						if (0 < s.length) return l(0 < o ? s.length > o ? "Waiting on Fonts and Images" : "Waiting on Fonts" : "Waiting on Images"), t = Promise.race([Promise.all(s), new Promise(function(e) {
							return setTimeout(e, M6);
						})]).then(i, i), (n ? Promise.allSettled([n.finished, t]) : t).then(a, a);
						if (i(), n) return n.finished.then(a, a);
						a();
					},
					types: n
				});
				d.__reactViewTransition = f;
				var p = [];
				return f.ready.then(function() {
					for (var e = d.documentElement.getAnimations({ subtree: !0 }), t = 0; t < e.length; t++) {
						var n = e[t], r = n.effect, i = r.pseudoElement;
						if (i != null && i.startsWith("::view-transition")) {
							p.push(n), n = r.getKeyframes();
							for (var a = i = void 0, s = !0, c = 0; c < n.length; c++) {
								var l = n[c], u = l.width;
								if (i === void 0) i = u;
								else if (i !== u) {
									s = !1;
									break;
								}
								if (u = l.height, a === void 0) a = u;
								else if (a !== u) {
									s = !1;
									break;
								}
								delete l.width, delete l.height, l.transform === "none" && delete l.transform;
							}
							s && i !== void 0 && a !== void 0 && (r.setKeyframes(n), s = getComputedStyle(r.target, r.pseudoElement), s.width !== i || s.height !== a) && (s = n[0], s.width = i, s.height = a, s = n[n.length - 1], s.width = i, s.height = a, r.setKeyframes(n));
						}
					}
					o();
				}, function(e) {
					d.__reactViewTransition === f && (d.__reactViewTransition = null);
					try {
						e = Ef(e, !1), e !== null && c(e);
					} finally {
						r(), i(), o(), u();
					}
				}), f.finished.finally(function() {
					for (var e = 0; e < p.length; e++) p[e].cancel();
					d.__reactViewTransition === f && (d.__reactViewTransition = null), u(), s();
				}), f;
			} catch {
				return r(), i(), u(), o(), null;
			}
		}
		function Af(e, t) {
			this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
		}
		function jf(e) {
			return {
				name: e,
				group: new Af("group", e),
				imagePair: new Af("image-pair", e),
				old: new Af("old", e),
				new: new Af("new", e)
			};
		}
		function Mf(e) {
			this._fragmentFiber = e, this._observers = this._eventListeners = null;
		}
		function Nf(e, t, n, r) {
			return w(e).addEventListener(t, n, r), !1;
		}
		function Pf(e, t, n, r) {
			return w(e).removeEventListener(t, n, r), !1;
		}
		function Ff(e) {
			return e != null && typeof e != "boolean" && (!0 === e.once || e.signal instanceof AbortSignal) ? {
				capture: e.capture,
				passive: e.passive
			} : e;
		}
		function If(e) {
			return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
		}
		function Lf(e, t, n, r) {
			if (e.length === 0) return -1;
			r = If(r);
			for (var i = 0; i < e.length; i++) {
				var a = e[i];
				if (a.type === t && a.listener === n && If(a.optionsOrUseCapture) === r) return i;
			}
			return -1;
		}
		function Rf(e, t) {
			return e.tag !== 6 && (e = w(e), fp(e, t));
		}
		function zf(e, t) {
			return t.push(e), !1;
		}
		function Bf(e, t) {
			return e.tag !== 6 && (e = w(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
		}
		function Vf(e, t) {
			return e.tag === 6 || (e = w(e), t.observe(e)), !1;
		}
		function Hf(e, t) {
			return e.tag === 6 || (e = w(e), t.unobserve(e)), !1;
		}
		function Uf(e, t, n) {
			N6.push({
				fragmentInstance: e,
				observer: t,
				instance: n
			}), P6 || (P6 = !0, pp(function() {
				P6 = !1;
				var e = N6;
				N6 = [];
				for (var t = 0; t < e.length; t++) {
					var n = e[t];
					n.observer.unobserve(n.instance);
				}
			}));
		}
		function Wf(e, t) {
			if (e.tag === 6) {
				e = e.stateNode;
				var n = e.ownerDocument.createRange();
				n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
			} else e = w(e), t.push.apply(t, e.getClientRects());
			return !1;
		}
		function Gf(e, t, n, r, i) {
			var a = nt(i);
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
					for (a = t, t = ae(t); a !== null;) {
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
			return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === n) && (t = fe(n, a, de), t === null ? t = !1 : (C(t, !0, le, a, n), a = wm, wm = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === r) && (t = fe(r, a, de), t === null ? t = !1 : (C(t, !0, ue, a, r), a = wm, Tm = wm = null, t = a !== null)), t) : !1;
		}
		function Kf(e, t) {
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
		}
		function qf(e, t) {
			return e = w(e), Jf(e, t), !1;
		}
		function Jf(e, t) {
			e.reactFragments ??= /* @__PURE__ */ new Set(), e.reactFragments.add(t);
		}
		function Yf(e, t) {
			var n = t._eventListeners;
			if (n !== null) for (var r = 0; r < n.length; r++) {
				var i = n[r];
				e.addEventListener(i.type, i.attachedListener, Ff(i.optionsOrUseCapture));
			}
			e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
				for (var r = 0, i = 0; i < N6.length; i++) {
					var a = N6[i];
					(a.fragmentInstance !== t || a.observer !== n || a.instance !== e) && (N6[r++] = a);
				}
				N6.length = r, n.observe(e);
			}), Jf(e, t));
		}
		function Xf(e, t) {
			var n = t._eventListeners;
			if (n !== null) for (var r = 0; r < n.length; r++) {
				var i = n[r];
				e.removeEventListener(i.type, i.attachedListener, Ff(i.optionsOrUseCapture));
			}
			e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
				typeof n.rootMargin == "string" ? Uf(t, n, e) : n.unobserve(e);
			}), e.reactFragments != null && e.reactFragments.delete(t));
		}
		function Zf(e) {
			var t = e.firstChild;
			for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
				var n = t;
				switch (t = t.nextSibling, n.nodeName) {
					case "HTML":
					case "HEAD":
					case "BODY":
						Zf(n), tt(n);
						continue;
					case "SCRIPT":
					case "STYLE": continue;
					case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
				}
				e.removeChild(n);
			}
		}
		function Qf(e, t, n, r) {
			for (; e.nodeType === 1;) {
				var i = n;
				if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
					if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
				} else if (!r) {
					if (t === "input" && e.type === "hidden") {
						N(i.name, "name");
						var a = i.name == null ? null : "" + i.name;
						if (i.type === "hidden" && e.getAttribute("name") === a) return e;
					} else return e;
				} else if (!e[Qh]) switch (t) {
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
				if (e = ip(e.nextSibling), e === null) break;
			}
			return null;
		}
		function $f(e, t, n) {
			if (t === "") return null;
			for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = ip(e.nextSibling), e === null)) return null;
			return e;
		}
		function ep(e, t) {
			for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = ip(e.nextSibling), e === null)) return null;
			return e;
		}
		function tp(e) {
			return e.data === s6 || e.data === c6;
		}
		function np(e) {
			return e.data === l6 || e.data === s6 && e.ownerDocument.readyState !== h6;
		}
		function rp(e, t) {
			var n = e.ownerDocument;
			if (e.data === c6) e._reactRetry = t;
			else if (e.data !== s6 || n.readyState !== h6) t();
			else {
				var r = function() {
					t(), n.removeEventListener("DOMContentLoaded", r);
				};
				n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
			}
		}
		function ip(e) {
			for (; e != null; e = e.nextSibling) {
				var t = e.nodeType;
				if (t === 1 || t === 3) break;
				if (t === 8) {
					if (t = e.data, t === a6 || t === l6 || t === s6 || t === c6 || t === r6 || t === p6 || t === m6) break;
					if (t === o6 || t === i6) return null;
				}
			}
			return e;
		}
		function ap(e) {
			if (e.nodeType === 1) {
				for (var t = e.nodeName.toLowerCase(), n = {}, r = e.attributes, i = 0; i < r.length; i++) {
					var a = r[i];
					n[Pd(a.name)] = a.name.toLowerCase() === "style" ? Fd(e) : a.value;
				}
				return {
					type: t,
					props: n
				};
			}
			return e.nodeType === 8 ? e.data === r6 ? {
				type: "Activity",
				props: {}
			} : {
				type: "Suspense",
				props: {}
			} : e.nodeValue;
		}
		function op(e, t, n) {
			return n === null || !0 !== n[n6] ? (e.nodeValue === t ? e = null : (t = Od(t), e = Od(e.nodeValue) === t ? null : e.nodeValue), e) : null;
		}
		function sp(e) {
			e = e.nextSibling;
			for (var t = 0; e;) {
				if (e.nodeType === 8) {
					var n = e.data;
					if (n === o6 || n === i6) {
						if (t === 0) return ip(e.nextSibling);
						t--;
					} else n !== a6 && n !== l6 && n !== s6 && n !== c6 && n !== r6 || t++;
				}
				e = e.nextSibling;
			}
			return null;
		}
		function cp(e) {
			e = e.previousSibling;
			for (var t = 0; e;) {
				if (e.nodeType === 8) {
					var n = e.data;
					if (n === a6 || n === l6 || n === s6 || n === c6 || n === r6) {
						if (t === 0) return e;
						t--;
					} else n !== o6 && n !== i6 || t++;
				}
				e = e.previousSibling;
			}
			return null;
		}
		function lp(e) {
			gm(e);
		}
		function up(e) {
			gm(e);
		}
		function dp(e) {
			gm(e);
		}
		function fp(e, t) {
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
		function pp(e) {
			A6(function() {
				A6(function(t) {
					return e(t);
				});
			});
		}
		function mp(e, t, n, r, i) {
			switch (i && tn(e, r.ancestorInfo), t = Kd(n), e) {
				case "html":
					if (e = t.documentElement, !e) throw Error("React expected an <html> element (document.documentElement) to exist in the Document but one was not found. React never removes the documentElement for any Document it renders into so the cause is likely in some other script running on this page.");
					return e;
				case "head":
					if (e = t.head, !e) throw Error("React expected a <head> element (document.head) to exist in the Document but one was not found. React never removes the head for any Document it renders into so the cause is likely in some other script running on this page.");
					return e;
				case "body":
					if (e = t.body, !e) throw Error("React expected a <body> element (document.body) to exist in the Document but one was not found. React never removes the body for any Document it renders into so the cause is likely in some other script running on this page.");
					return e;
				default: throw Error("resolveSingletonInstance was called with an element type that is not supported. This is a bug in React.");
			}
		}
		function hp(e, t, n, r) {
			if (!n[qh] && rt(n)) {
				var i = n.tagName.toLowerCase();
				console.error("You are mounting a new %s component when a previous one has not first unmounted. It is an error to render more than one %s component at a time and attributes and children of these components will likely fail in unpredictable ways. Please only render a single instance of <%s> and if you need to mount a new one, ensure any previous ones have unmounted first.", i, i, i);
			}
			switch (e) {
				case "html":
				case "head":
				case "body": break;
				default: console.error("acquireSingletonInstance was called with an element type that is not supported. This is a bug in React.");
			}
			for (i = n.attributes; i.length;) n.removeAttributeNode(i[0]);
			Md(n, e, t), n[Gh] = r, n[Kh] = t;
		}
		function gp(e, t, n) {
			for (var r in n) {
				var i = n[r];
				n.hasOwnProperty(r) && i != null && Ad(e, t, r, null, e6, i);
			}
			n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === hn && (e.onclick = null), tt(e);
		}
		function _p(e) {
			for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
			tt(e);
		}
		function vp(e) {
			if (typeof e.getRootNode == "function") {
				var t = e.getRootNode();
				if (t.nodeType === 9 || t.nodeType === 11) return t;
			}
			return e.nodeType === 9 ? e : e.ownerDocument;
		}
		function yp(e, t, n) {
			var r = W6;
			if (r && typeof t == "string" && t) {
				var i = St(t);
				i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), H6.has(i) || (H6.add(i), e = {
					rel: e,
					crossOrigin: n,
					href: t
				}, r.querySelector(i) === null && (t = r.createElement("link"), Md(t, "link", e), ot(t), r.head.appendChild(t)));
			}
		}
		function bp(e, t, n, r) {
			var i = (i = eh.current) ? vp(i) : null;
			if (!i) throw Error("\"resourceRoot\" was expected to exist. This is a bug in React.");
			switch (e) {
				case "meta":
				case "title": return null;
				case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Sp(n.href), t = at(i).hoistableStyles, r = t.get(n), r || (r = {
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
						e = Sp(n.href);
						var a = at(i).hoistableStyles, o = a.get(e);
						if (o || (i = i.ownerDocument || i, o = {
							type: "stylesheet",
							instance: null,
							count: 0,
							state: {
								loading: I6,
								preload: null
							}
						}, a.set(e, o), (a = i.querySelector(Cp(e))) ? a._p || (o.instance = a, o.state.loading = L6 | B6) : (a = V6.get(e), a || (a = {
							rel: "preload",
							as: "style",
							href: n.href,
							crossOrigin: n.crossOrigin,
							integrity: n.integrity,
							media: n.media,
							hrefLang: n.hrefLang,
							referrerPolicy: n.referrerPolicy
						}, V6.set(e, a)), Tp(i, e, a, o.state))), t && r === null) throw n = "\n\n  - " + xp(t) + "\n  + " + xp(n), Error("Expected <link> not to update to be updated to a stylesheet with precedence. Check the `rel`, `href`, and `precedence` props of this component. Alternatively, check whether two different <link> components render in the same slot or share the same key." + n);
						return o;
					}
					if (t && r !== null) throw n = "\n\n  - " + xp(t) + "\n  + " + xp(n), Error("Expected stylesheet with precedence to not be updated to a different kind of <link>. Check the `rel`, `href`, and `precedence` props of this component. Alternatively, check whether two different <link> components render in the same slot or share the same key." + n);
					return null;
				case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = Ep(n), t = at(i).hoistableScripts, r = t.get(n), r || (r = {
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
				default: throw Error("getResource encountered a type it did not expect: \"" + e + "\". this is a bug in React.");
			}
		}
		function xp(e) {
			var t = 0, n = "<link";
			return typeof e.rel == "string" ? (t++, n += " rel=\"" + e.rel + "\"") : gh.call(e, "rel") && (t++, n += " rel=\"" + (e.rel === null ? "null" : "invalid type " + typeof e.rel) + "\""), typeof e.href == "string" ? (t++, n += " href=\"" + e.href + "\"") : gh.call(e, "href") && (t++, n += " href=\"" + (e.href === null ? "null" : "invalid type " + typeof e.href) + "\""), typeof e.precedence == "string" ? (t++, n += " precedence=\"" + e.precedence + "\"") : gh.call(e, "precedence") && (t++, n += " precedence={" + (e.precedence === null ? "null" : "invalid type " + typeof e.precedence) + "}"), Object.getOwnPropertyNames(e).length > t && (n += " ..."), n + " />";
		}
		function Sp(e) {
			return "href=\"" + St(e) + "\"";
		}
		function Cp(e) {
			return "link[rel=\"stylesheet\"][" + e + "]";
		}
		function wp(e) {
			return z({}, e, {
				"data-precedence": e.precedence,
				precedence: null
			});
		}
		function Tp(e, t, n, r) {
			if (t = e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]")) {
				if (!0 !== t[$h]) {
					r.loading = L6;
					return;
				}
			} else t = e.createElement("link"), t[$h] = !0, t.onload = t.onerror = st.bind(null, t), Md(t, "link", n), ot(t), e.head.appendChild(t);
			r.preload = t, t.addEventListener("load", function() {
				return r.loading |= L6;
			}), t.addEventListener("error", function() {
				return r.loading |= R6;
			});
		}
		function Ep(e) {
			return "[src=\"" + St(e) + "\"]";
		}
		function Dp(e) {
			return "script[async]" + e;
		}
		function Op(e, t, n) {
			if (t.count++, t.instance === null) switch (t.type) {
				case "style":
					var r = e.querySelector("style[data-href~=\"" + St(n.href) + "\"]");
					if (r) return t.instance = r, ot(r), r;
					var i = z({}, n, {
						"data-href": n.href,
						"data-precedence": n.precedence,
						href: null,
						precedence: null
					});
					return r = (e.ownerDocument || e).createElement("style"), ot(r), Md(r, "style", i), kp(r, n.precedence, e), t.instance = r;
				case "stylesheet":
					i = Sp(n.href);
					var a = e.querySelector(Cp(i));
					if (a) return t.state.loading |= B6, t.instance = a, ot(a), a;
					r = wp(n), (i = V6.get(i)) && Ap(r, i), a = (e.ownerDocument || e).createElement("link"), ot(a);
					var o = a;
					return o._p = new Promise(function(e, t) {
						o.onload = e, o.onerror = t;
					}), Md(a, "link", r), t.state.loading |= B6, kp(a, n.precedence, e), t.instance = a;
				case "script": return a = Ep(n.src), (i = e.querySelector(Dp(a))) ? (t.instance = i, ot(i), i) : (r = n, (i = V6.get(a)) && (r = z({}, n), jp(r, i)), e = e.ownerDocument || e, i = e.createElement("script"), ot(i), Md(i, "link", r), e.head.appendChild(i), t.instance = i);
				case "void": return null;
				default: throw Error("acquireResource encountered a resource type it did not expect: \"" + t.type + "\". this is a bug in React.");
			}
			else t.type === "stylesheet" && (t.state.loading & B6) === I6 && (r = t.instance, t.state.loading |= B6, kp(r, n.precedence, e));
			return t.instance;
		}
		function kp(e, t, n) {
			for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
				var s = r[o];
				if (s.dataset.precedence === t) a = s;
				else if (a !== i) break;
			}
			a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
		}
		function Ap(e, t) {
			e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
		}
		function jp(e, t) {
			e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
		}
		function Mp(e, t, n) {
			if (G6 === null) {
				var r = /* @__PURE__ */ new Map(), i = G6 = /* @__PURE__ */ new Map();
				i.set(n, r);
			} else i = G6, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
			if (r.has(e)) return r;
			for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
				var a = n[i];
				if (!(a[Qh] || a[Gh] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== Lg) {
					var o = a.getAttribute(t) || "";
					o = e + o;
					var s = r.get(o);
					s ? s.push(a) : r.set(o, [a]);
				}
			}
			return r;
		}
		function Np(e, t, n) {
			e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
		}
		function Pp(e, t, n) {
			var r = !n.ancestorInfo.containerTagInScope;
			if (n.context === v6 || t.itemProp != null) return !r || t.itemProp == null || e !== "meta" && e !== "title" && e !== "style" && e !== "link" && e !== "script" || console.error("Cannot render a <%s> outside the main document if it has an `itemProp` prop. `itemProp` suggests the tag belongs to an `itemScope` which can appear anywhere in the DOM. If you were intending for React to hoist this <%s> remove the `itemProp` prop. Otherwise, try moving this tag into the <head> or <body> of the Document.", e, e), !1;
			switch (e) {
				case "meta":
				case "title": return !0;
				case "style":
					if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") {
						r && console.error("Cannot render a <style> outside the main document without knowing its precedence and a unique href key. React can hoist and deduplicate <style> tags if you provide a `precedence` prop along with an `href` prop that does not conflict with the `href` values used in any other hoisted <style> or <link rel=\"stylesheet\" ...> tags.  Note that hoisting <style> tags is considered an advanced feature that most will not use directly. Consider moving the <style> tag to the <head> or consider adding a `precedence=\"default\"` and `href=\"some unique resource identifier\"`.");
						break;
					}
					return !0;
				case "link":
					if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) {
						if (t.rel === "stylesheet" && typeof t.precedence == "string") {
							e = t.href;
							var i = t.onError, a = t.disabled;
							n = [], t.onLoad && n.push("`onLoad`"), i && n.push("`onError`"), a != null && n.push("`disabled`"), i = Ud(n, "and"), i += n.length === 1 ? " prop" : " props", a = n.length === 1 ? "an " + i : "the " + i, n.length && console.error("React encountered a <link rel=\"stylesheet\" href=\"%s\" ... /> with a `precedence` prop that also included %s. The presence of loading and error handlers indicates an intent to manage the stylesheet loading state from your from your Component code and React will not hoist or deduplicate this stylesheet. If your intent was to have React hoist and deduplciate this stylesheet using the `precedence` prop remove the %s, otherwise remove the `precedence` prop.", e, a, i);
						}
						r && (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" ? console.error("Cannot render a <link> outside the main document without a `rel` and `href` prop. Try adding a `rel` and/or `href` prop to this <link> or moving the link into the <head> tag") : (t.onError || t.onLoad) && console.error("Cannot render a <link> with onLoad or onError listeners outside the main document. Try removing onLoad={...} and onError={...} or moving it into the root <head> tag or somewhere in the <body>."));
						break;
					}
					return t.rel !== "stylesheet" || (e = t.precedence, t = t.disabled, typeof e != "string" && r && console.error("Cannot render a <link rel=\"stylesheet\" /> outside the main document without knowing its precedence. Consider adding precedence=\"default\" or moving it into the root <head> tag."), typeof e == "string" && t == null);
				case "script":
					if (e = t.async && typeof t.async != "function" && typeof t.async != "symbol", !e || t.onLoad || t.onError || !t.src || typeof t.src != "string") {
						r && (e ? t.onLoad || t.onError ? console.error("Cannot render a <script> with onLoad or onError listeners outside the main document. Try removing onLoad={...} and onError={...} or moving it into the root <head> tag or somewhere in the <body>.") : console.error("Cannot render a <script> outside the main document without `async={true}` and a non-empty `src` prop. Ensure there is a valid `src` and either make the script async or move it into the root <head> tag or somewhere in the <body>.") : console.error("Cannot render a sync or defer <script> outside the main document without knowing its order. Try adding async=\"\" or moving it into the root <head> tag."));
						break;
					}
					return !0;
				case "noscript":
				case "template": r && console.error("Cannot render <%s> outside the main document. Try moving it into the root <head> tag.", e);
			}
			return !1;
		}
		function Fp(e, t) {
			return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
		}
		function Ip(e) {
			return e.type !== "stylesheet" || (e.state.loading & z6) !== I6;
		}
		function Lp(e) {
			return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25;
		}
		function Rp(e, t) {
			typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Lp(t), e.suspenseyImages.push(t)), e = Up.bind(e), t.decode().then(e, e));
		}
		function zp(e, t, n, r) {
			if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && (n.state.loading & B6) === I6) {
				if (n.instance === null) {
					var i = Sp(r.href), a = t.querySelector(Cp(i));
					if (a) {
						t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = Hp.bind(e), t.then(e, e)), n.state.loading |= B6, n.instance = a, ot(a);
						return;
					}
					a = t.ownerDocument || t, r = wp(r), (i = V6.get(i)) && Ap(r, i), a = a.createElement("link"), ot(a);
					var o = a;
					o._p = new Promise(function(e, t) {
						o.onload = e, o.onerror = t;
					}), Md(a, "link", r), n.instance = a;
				}
				e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & z6) === I6 && (e.count++, n = Hp.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
			}
		}
		function Bp(e, t) {
			return e.stylesheets && e.count === 0 && Wp(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
				var r = setTimeout(function() {
					if (e.stylesheets && Wp(e, e.stylesheets), e.unsuspend) {
						var t = e.unsuspend;
						e.unsuspend = null, t();
					}
				}, K6 + t);
				0 < e.imgBytes && Y6 === 0 && (Y6 = 125 * Gd() * J6);
				var i = setTimeout(function() {
					if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Wp(e, e.stylesheets), e.unsuspend)) {
						var t = e.unsuspend;
						e.unsuspend = null, t();
					}
				}, (e.imgBytes > Y6 ? 50 : q6) + t);
				return e.unsuspend = n, function() {
					e.unsuspend = null, clearTimeout(r), clearTimeout(i);
				};
			} : null;
		}
		function Vp(e) {
			if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
				if (e.stylesheets) Wp(e, e.stylesheets);
				else if (e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}
		}
		function Hp() {
			this.count--, Vp(this);
		}
		function Up() {
			this.imgCount--, Vp(this);
		}
		function Wp(e, t) {
			e.stylesheets = null, e.unsuspend !== null && (e.count++, Z6 = /* @__PURE__ */ new Map(), t.forEach(Gp, e), Z6 = null, Hp.call(e));
		}
		function Gp(e, t) {
			if (!(t.state.loading & B6)) {
				var n = Z6.get(e);
				if (n) var r = n.get(X6);
				else {
					n = /* @__PURE__ */ new Map(), Z6.set(e, n);
					for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
						var o = i[a];
						(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
					}
					r && n.set(X6, r);
				}
				i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(X6, i), n.set(o, i), this.count++, r = Hp.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= B6;
			}
		}
		function Kp(e, t, n, r, i, a, o, s, c) {
			for (this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = O6, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ue(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ue(0), this.hiddenUpdates = Ue(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map(), this.passiveEffectDuration = this.effectDuration = -0, this.memoizedUpdaters = /* @__PURE__ */ new Set(), e = this.pendingUpdatersLaneMap = [], t = 0; 31 > t; t++) e.push(/* @__PURE__ */ new Set());
			this._debugRootType = n ? "hydrateRoot()" : "createRoot()";
		}
		function qp(e, t, n, r, i, a, o, s, c, l, u, d) {
			return e = new Kp(e, t, n, o, c, l, u, d, s), t = V1, !0 === a && (t |= H1 | U1), t |= W, a = g(3, null, null, t), e.current = a, a.stateNode = e, t = vi(), yi(t), e.pooledCache = t, yi(t), a.memoizedState = {
				element: r,
				isDehydrated: n,
				cache: t
			}, ma(a), e;
		}
		function Jp(e) {
			return e ? (e = R1, e) : R1;
		}
		function Yp(e, t, n, r, i, a) {
			if (jh && typeof jh.onScheduleFiberRoot == "function") try {
				jh.onScheduleFiberRoot(Ah, r, n);
			} catch (e) {
				Mh || (Mh = !0, console.error("React instrumentation encountered an error: %o", e));
			}
			i = Jp(i), r.context === null ? r.context = i : r.pendingContext = i, hh && mh !== null && !ab && (ab = !0, console.error("Render methods should be a pure function of props and state; triggering nested component updates from render is not allowed. If necessary, trigger nested updates in componentDidUpdate.\n\nCheck the render method of %s.", E(mh) || "Unknown")), r = ga(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (typeof a != "function" && console.error("Expected the last optional `callback` argument to be a function. Instead received: %s.", a), r.callback = a), n = _a(e, r, t), n !== null && (Ci(t, "root.render()", null), tu(n, e, t), va(n, e, t));
		}
		function Xp(e, t) {
			if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
				var n = e.retryLane;
				e.retryLane = n !== 0 && n < t ? n : t;
			}
		}
		function Zp(e, t) {
			Xp(e, t), (e = e.alternate) && Xp(e, t);
		}
		function Qp(e) {
			if (e.tag === 13 || e.tag === 31) {
				var t = Tr(e, 67108864);
				t !== null && tu(t, e, 67108864), Zp(e, 67108864);
			}
		}
		function $p(e) {
			if (e.tag === 13 || e.tag === 31) {
				var t = Ql(e);
				t = Ye(t);
				var n = Tr(e, t);
				n !== null && tu(n, e, t), Zp(e, t);
			}
		}
		function em() {
			return mh;
		}
		function tm(e, t, n, r) {
			var i = B.T;
			B.T = null;
			var a = qm.p;
			try {
				qm.p = Bh, rm(e, t, n, r);
			} finally {
				qm.p = a, B.T = i;
			}
		}
		function nm(e, t, n, r) {
			var i = B.T;
			B.T = null;
			var a = qm.p;
			try {
				qm.p = Vh, rm(e, t, n, r);
			} finally {
				qm.p = a, B.T = i;
			}
		}
		function rm(e, t, n, r) {
			if (gb) {
				var i = im(r);
				if (i === null) gd(e, t, r, _b, n), sm(e, r);
				else if (lm(i, e, t, n, r)) r.stopPropagation();
				else if (sm(e, r), t & 4 && -1 < Tb.indexOf(e)) {
					for (; i !== null;) {
						var a = rt(i);
						if (a !== null) switch (a.tag) {
							case 3:
								if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
									var o = Le(a.pendingLanes);
									if (o !== 0) {
										var s = a;
										for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
											var c = 1 << 31 - Ph(o);
											s.entanglements[1] |= c, o &= ~c;
										}
										$u(a), (Z & (i4 | a4)) === r4 && (H4 = xh() + U4, ed(0, !1));
									}
								}
								break;
							case 31:
							case 13: s = Tr(a, 2), s !== null && tu(s, a, 2), ou(), Zp(a, 2);
						}
						if (a = im(r), a === null && gd(e, t, r, _b, n), a === i) break;
						i = a;
					}
					i !== null && r.stopPropagation();
				} else gd(e, t, r, null, n);
			}
		}
		function im(e) {
			return e = gn(e), am(e);
		}
		function am(e) {
			if (_b = null, e = nt(e), e !== null) {
				var t = x(e);
				if (t === null) e = null;
				else {
					var n = t.tag;
					if (n === 13) {
						if (e = ee(t), e !== null) return e;
						e = null;
					} else if (n === 31) {
						if (e = te(t), e !== null) return e;
						e = null;
					} else if (n === 3) {
						if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
						e = null;
					} else t !== e && (e = null);
				}
			}
			return _b = e, null;
		}
		function om(e) {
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
				case "selectstart": return Bh;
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
				case "pointerleave": return Vh;
				case "message": switch (Sh()) {
					case Ch: return Bh;
					case wh: return Vh;
					case Th:
					case Eh: return Hh;
					case Dh: return Uh;
					default: return Hh;
				}
				default: return Hh;
			}
		}
		function sm(e, t) {
			switch (e) {
				case "focusin":
				case "focusout":
					yb = null;
					break;
				case "dragenter":
				case "dragleave":
					bb = null;
					break;
				case "mouseover":
				case "mouseout":
					xb = null;
					break;
				case "pointerover":
				case "pointerout":
					Sb.delete(t.pointerId);
					break;
				case "gotpointercapture":
				case "lostpointercapture": Cb.delete(t.pointerId);
			}
		}
		function cm(e, t, n, r, i, a) {
			return e === null || e.nativeEvent !== a ? (e = {
				blockedOn: t,
				domEventName: n,
				eventSystemFlags: r,
				nativeEvent: a,
				targetContainers: [i]
			}, t !== null && (t = rt(t), t !== null && Qp(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
		}
		function lm(e, t, n, r, i) {
			switch (t) {
				case "focusin": return yb = cm(yb, e, t, n, r, i), !0;
				case "dragenter": return bb = cm(bb, e, t, n, r, i), !0;
				case "mouseover": return xb = cm(xb, e, t, n, r, i), !0;
				case "pointerover":
					var a = i.pointerId;
					return Sb.set(a, cm(Sb.get(a) || null, e, t, n, r, i)), !0;
				case "gotpointercapture": return a = i.pointerId, Cb.set(a, cm(Cb.get(a) || null, e, t, n, r, i)), !0;
			}
			return !1;
		}
		function um(e) {
			var t = nt(e.target);
			if (t !== null) {
				var n = x(t);
				if (n !== null) {
					if (t = n.tag, t === 13) {
						if (t = ee(n), t !== null) {
							e.blockedOn = t, et(e.priority, function() {
								$p(n);
							});
							return;
						}
					} else if (t === 31) {
						if (t = te(n), t !== null) {
							e.blockedOn = t, et(e.priority, function() {
								$p(n);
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
		function dm(e) {
			if (e.blockedOn !== null) return !1;
			for (var t = e.targetContainers; 0 < t.length;) {
				var n = im(e.nativeEvent);
				if (n === null) {
					n = e.nativeEvent;
					var r = new n.constructor(n.type, n), i = r;
					Zg !== null && console.error("Expected currently replaying event to be null. This error is likely caused by a bug in React. Please file an issue."), Zg = i, n.target.dispatchEvent(r), Zg === null && console.error("Expected currently replaying event to not be null. This error is likely caused by a bug in React. Please file an issue."), Zg = null;
				} else return t = rt(n), t !== null && Qp(t), e.blockedOn = n, !1;
				t.shift();
			}
			return !0;
		}
		function fm(e, t, n) {
			dm(e) && n.delete(t);
		}
		function pm() {
			vb = !1, yb !== null && dm(yb) && (yb = null), bb !== null && dm(bb) && (bb = null), xb !== null && dm(xb) && (xb = null), Sb.forEach(fm), Cb.forEach(fm);
		}
		function mm(e, t) {
			e.blockedOn === t && (e.blockedOn = null, vb || (vb = !0, xm.unstable_scheduleCallback(xm.unstable_NormalPriority, pm)));
		}
		function hm(e) {
			Eb !== e && (Eb = e, xm.unstable_scheduleCallback(xm.unstable_NormalPriority, function() {
				Eb === e && (Eb = null);
				for (var t = 0; t < e.length; t += 3) {
					var n = e[t], r = e[t + 1], i = e[t + 2];
					if (typeof r != "function") {
						if (am(r || n) === null) continue;
						break;
					}
					var a = rt(n);
					a !== null && (e.splice(t, 3), t -= 3, n = {
						pending: !0,
						data: i,
						method: n.method,
						action: r
					}, Object.freeze(n), $o(a, n, r, i));
				}
			}));
		}
		function gm(e) {
			function t(t) {
				return mm(t, e);
			}
			yb !== null && mm(yb, e), bb !== null && mm(bb, e), xb !== null && mm(xb, e), Sb.forEach(t), Cb.forEach(t);
			for (var n = 0; n < wb.length; n++) {
				var r = wb[n];
				r.blockedOn === e && (r.blockedOn = null);
			}
			for (; 0 < wb.length && (n = wb[0], n.blockedOn === null);) um(n), n.blockedOn === null && wb.shift();
			if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
				var i = n[r], a = n[r + 1], o = i[Kh] || null;
				if (typeof a == "function") o || hm(n);
				else if (o) {
					var s = null;
					if (a && a.hasAttribute("formAction")) {
						if (i = a, o = a[Kh] || null) s = o.formAction;
						else if (am(i) !== null) continue;
					} else s = o.action;
					typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), hm(n);
				}
			}
		}
		function _m() {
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
		function vm(e) {
			this._internalRoot = e;
		}
		function ym(e) {
			this._internalRoot = e;
		}
		function bm(e) {
			e[qh] && (e._reactRootContainer ? console.error("You are calling ReactDOMClient.createRoot() on a container that was previously passed to ReactDOM.render(). This is not supported.") : console.error("You are calling ReactDOMClient.createRoot() on a container that has already been passed to createRoot() before. Instead, call root.render() on the existing root instead if you want to update it."));
		}
		typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
		var xm = s(), Sm = a(), Cm = l(), wm = null, Tm = null, z = Object.assign, Em = Symbol.for("react.element"), Dm = Symbol.for("react.transitional.element"), Om = Symbol.for("react.portal"), km = Symbol.for("react.fragment"), Am = Symbol.for("react.strict_mode"), jm = Symbol.for("react.profiler"), Mm = Symbol.for("react.consumer"), Nm = Symbol.for("react.context"), Pm = Symbol.for("react.forward_ref"), Fm = Symbol.for("react.suspense"), Im = Symbol.for("react.suspense_list"), Lm = Symbol.for("react.memo"), Rm = Symbol.for("react.lazy"), zm = Symbol.for("react.activity"), Bm = Symbol.for("react.legacy_hidden"), Vm = Symbol.for("react.memo_cache_sentinel"), Hm = Symbol.for("react.view_transition"), Um = Symbol.for("react.recoverable"), Wm = Symbol.iterator, Gm = Symbol.for("react.client.reference"), Km = Array.isArray, B = Sm.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, qm = Cm.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Jm = Object.freeze({
			pending: !1,
			data: null,
			method: null,
			action: null
		}), Ym = [], Xm = [], Zm = -1, Qm = he(null), $m = he(null), eh = he(null), th = he(null), nh = 0, rh, ih, ah, oh, sh, ch, lh;
		xe.__reactDisabledLog = !0;
		var uh, dh, fh = !1, ph = new (typeof WeakMap == "function" ? WeakMap : Map)(), mh = null, hh = !1, gh = Object.prototype.hasOwnProperty, _h = xm.unstable_scheduleCallback, vh = xm.unstable_cancelCallback, yh = xm.unstable_shouldYield, bh = xm.unstable_requestPaint, xh = xm.unstable_now, Sh = xm.unstable_getCurrentPriorityLevel, Ch = xm.unstable_ImmediatePriority, wh = xm.unstable_UserBlockingPriority, Th = xm.unstable_NormalPriority, Eh = xm.unstable_LowPriority, Dh = xm.unstable_IdlePriority, Oh = xm.log, kh = xm.unstable_setDisableYieldValue, Ah = null, jh = null, Mh = !1, Nh = typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u", Ph = Math.clz32 ? Math.clz32 : Ie, Fh = Math.log, Ih = Math.LN2, Lh = 256, Rh = 262144, zh = 4194304, Bh = 2, Vh = 8, Hh = 32, Uh = 268435456, Wh = Math.random().toString(36).slice(2), Gh = "__reactFiber$" + Wh, Kh = "__reactProps$" + Wh, qh = "__reactContainer$" + Wh, Jh = "__reactEvents$" + Wh, Yh = "__reactListeners$" + Wh, Xh = "__reactHandles$" + Wh, Zh = "__reactResources$" + Wh, Qh = "__reactMarker$" + Wh, $h = "__reactLoad$" + Wh, eg = /* @__PURE__ */ new Set(), tg = {}, ng = {}, rg = {
			button: !0,
			checkbox: !0,
			image: !0,
			hidden: !0,
			radio: !0,
			reset: !0,
			submit: !0
		}, ig = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), ag = {}, og = {}, sg = !1, cg = /[\n"\\]/g, lg = !1, ug = !1, dg = !1, fg = !1, pg = !1, mg = !1, hg = ["value", "defaultValue"], gg = !1, _g = /["'&<>\n\t]|^\s|\s$/, vg = "address applet area article aside base basefont bgsound blockquote body br button caption center col colgroup dd details dir div dl dt embed fieldset figcaption figure footer form frame frameset h1 h2 h3 h4 h5 h6 head header hgroup hr html iframe img input isindex li link listing main marquee menu menuitem meta nav noembed noframes noscript object ol p param plaintext pre script section select source style summary table tbody td template textarea tfoot th thead title tr track ul wbr xmp".split(" "), yg = "applet caption html table td th marquee object select template foreignObject desc title".split(" "), bg = yg.concat(["button"]), xg = "dd dt li option optgroup p rp rt".split(" "), Sg = {
			current: null,
			formTag: null,
			aTagInScope: null,
			buttonTagInScope: null,
			nobrTagInScope: null,
			pTagInButtonScope: null,
			listItemTagAutoclosing: null,
			dlItemTagAutoclosing: null,
			containerTagInScope: null,
			implicitRootScope: !1
		}, Cg = {}, wg = {
			animation: "animationDelay animationDirection animationDuration animationFillMode animationIterationCount animationName animationPlayState animationTimingFunction".split(" "),
			background: "backgroundAttachment backgroundClip backgroundColor backgroundImage backgroundOrigin backgroundPositionX backgroundPositionY backgroundRepeat backgroundSize".split(" "),
			backgroundPosition: ["backgroundPositionX", "backgroundPositionY"],
			border: "borderBottomColor borderBottomStyle borderBottomWidth borderImageOutset borderImageRepeat borderImageSlice borderImageSource borderImageWidth borderLeftColor borderLeftStyle borderLeftWidth borderRightColor borderRightStyle borderRightWidth borderTopColor borderTopStyle borderTopWidth".split(" "),
			borderBlock: "borderBlockEndColor borderBlockEndStyle borderBlockEndWidth borderBlockStartColor borderBlockStartStyle borderBlockStartWidth".split(" "),
			borderBlockColor: ["borderBlockEndColor", "borderBlockStartColor"],
			borderBlockEnd: [
				"borderBlockEndColor",
				"borderBlockEndStyle",
				"borderBlockEndWidth"
			],
			borderBlockStart: [
				"borderBlockStartColor",
				"borderBlockStartStyle",
				"borderBlockStartWidth"
			],
			borderBlockStyle: ["borderBlockEndStyle", "borderBlockStartStyle"],
			borderBlockWidth: ["borderBlockEndWidth", "borderBlockStartWidth"],
			borderBottom: [
				"borderBottomColor",
				"borderBottomStyle",
				"borderBottomWidth"
			],
			borderColor: [
				"borderBottomColor",
				"borderLeftColor",
				"borderRightColor",
				"borderTopColor"
			],
			borderImage: [
				"borderImageOutset",
				"borderImageRepeat",
				"borderImageSlice",
				"borderImageSource",
				"borderImageWidth"
			],
			borderInline: "borderInlineEndColor borderInlineEndStyle borderInlineEndWidth borderInlineStartColor borderInlineStartStyle borderInlineStartWidth".split(" "),
			borderInlineColor: ["borderInlineEndColor", "borderInlineStartColor"],
			borderInlineEnd: [
				"borderInlineEndColor",
				"borderInlineEndStyle",
				"borderInlineEndWidth"
			],
			borderInlineStart: [
				"borderInlineStartColor",
				"borderInlineStartStyle",
				"borderInlineStartWidth"
			],
			borderInlineStyle: ["borderInlineEndStyle", "borderInlineStartStyle"],
			borderInlineWidth: ["borderInlineEndWidth", "borderInlineStartWidth"],
			borderLeft: [
				"borderLeftColor",
				"borderLeftStyle",
				"borderLeftWidth"
			],
			borderRadius: [
				"borderBottomLeftRadius",
				"borderBottomRightRadius",
				"borderTopLeftRadius",
				"borderTopRightRadius"
			],
			borderRight: [
				"borderRightColor",
				"borderRightStyle",
				"borderRightWidth"
			],
			borderStyle: [
				"borderBottomStyle",
				"borderLeftStyle",
				"borderRightStyle",
				"borderTopStyle"
			],
			borderTop: [
				"borderTopColor",
				"borderTopStyle",
				"borderTopWidth"
			],
			borderWidth: [
				"borderBottomWidth",
				"borderLeftWidth",
				"borderRightWidth",
				"borderTopWidth"
			],
			colorAdjust: ["printColorAdjust"],
			columnRule: [
				"columnRuleColor",
				"columnRuleStyle",
				"columnRuleWidth"
			],
			columns: ["columnCount", "columnWidth"],
			containIntrinsicSize: ["containIntrinsicHeight", "containIntrinsicWidth"],
			container: ["containerName", "containerType"],
			flex: [
				"flexBasis",
				"flexGrow",
				"flexShrink"
			],
			flexFlow: ["flexDirection", "flexWrap"],
			font: "fontFamily fontFeatureSettings fontKerning fontLanguageOverride fontSize fontSizeAdjust fontStretch fontStyle fontVariant fontVariantAlternates fontVariantCaps fontVariantEastAsian fontVariantLigatures fontVariantNumeric fontVariantPosition fontWeight lineHeight".split(" "),
			fontSynthesis: [
				"fontSynthesisPosition",
				"fontSynthesisSmallCaps",
				"fontSynthesisStyle",
				"fontSynthesisWeight"
			],
			fontVariant: "fontVariantAlternates fontVariantCaps fontVariantEastAsian fontVariantLigatures fontVariantNumeric fontVariantPosition".split(" "),
			gap: ["columnGap", "rowGap"],
			grid: "gridAutoColumns gridAutoFlow gridAutoRows gridTemplateAreas gridTemplateColumns gridTemplateRows".split(" "),
			gridArea: [
				"gridColumnEnd",
				"gridColumnStart",
				"gridRowEnd",
				"gridRowStart"
			],
			gridColumn: ["gridColumnEnd", "gridColumnStart"],
			gridColumnGap: ["columnGap"],
			gridGap: ["columnGap", "rowGap"],
			gridRow: ["gridRowEnd", "gridRowStart"],
			gridRowGap: ["rowGap"],
			gridTemplate: [
				"gridTemplateAreas",
				"gridTemplateColumns",
				"gridTemplateRows"
			],
			inset: [
				"bottom",
				"left",
				"right",
				"top"
			],
			insetBlock: ["insetBlockEnd", "insetBlockStart"],
			insetInline: ["insetInlineEnd", "insetInlineStart"],
			listStyle: [
				"listStyleImage",
				"listStylePosition",
				"listStyleType"
			],
			margin: [
				"marginBottom",
				"marginLeft",
				"marginRight",
				"marginTop"
			],
			marginBlock: ["marginBlockEnd", "marginBlockStart"],
			marginInline: ["marginInlineEnd", "marginInlineStart"],
			marker: [
				"markerEnd",
				"markerMid",
				"markerStart"
			],
			mask: "maskClip maskComposite maskImage maskMode maskOrigin maskPositionX maskPositionY maskRepeat maskSize".split(" "),
			maskPosition: ["maskPositionX", "maskPositionY"],
			offset: [
				"offsetAnchor",
				"offsetDistance",
				"offsetPath",
				"offsetPosition",
				"offsetRotate"
			],
			outline: [
				"outlineColor",
				"outlineStyle",
				"outlineWidth"
			],
			overflow: ["overflowX", "overflowY"],
			overscrollBehavior: ["overscrollBehaviorX", "overscrollBehaviorY"],
			padding: [
				"paddingBottom",
				"paddingLeft",
				"paddingRight",
				"paddingTop"
			],
			paddingBlock: ["paddingBlockEnd", "paddingBlockStart"],
			paddingInline: ["paddingInlineEnd", "paddingInlineStart"],
			pageBreakAfter: ["breakAfter"],
			pageBreakBefore: ["breakBefore"],
			pageBreakInside: ["breakInside"],
			placeContent: ["alignContent", "justifyContent"],
			placeItems: ["alignItems", "justifyItems"],
			placeSelf: ["alignSelf", "justifySelf"],
			scrollMargin: [
				"scrollMarginBottom",
				"scrollMarginLeft",
				"scrollMarginRight",
				"scrollMarginTop"
			],
			scrollMarginBlock: ["scrollMarginBlockEnd", "scrollMarginBlockStart"],
			scrollMarginInline: ["scrollMarginInlineEnd", "scrollMarginInlineStart"],
			scrollPadding: [
				"scrollPaddingBottom",
				"scrollPaddingLeft",
				"scrollPaddingRight",
				"scrollPaddingTop"
			],
			scrollPaddingBlock: ["scrollPaddingBlockEnd", "scrollPaddingBlockStart"],
			scrollPaddingInline: ["scrollPaddingInlineEnd", "scrollPaddingInlineStart"],
			textDecoration: [
				"textDecorationColor",
				"textDecorationLine",
				"textDecorationStyle",
				"textDecorationThickness"
			],
			textEmphasis: ["textEmphasisColor", "textEmphasisStyle"],
			textWrap: ["textWrapMode", "textWrapStyle"],
			transition: [
				"transitionBehavior",
				"transitionDelay",
				"transitionDuration",
				"transitionProperty",
				"transitionTimingFunction"
			],
			verticalAlign: [
				"alignmentBaseline",
				"baselineShift",
				"baselineSource"
			],
			whiteSpace: ["textWrapMode", "whiteSpaceCollapse"],
			wordWrap: ["overflowWrap"]
		}, Tg = /([A-Z])/g, Eg = /^ms-/, Dg = /^(?:webkit|moz|o)[A-Z]/, Og = /^-ms-/, kg = /-(.)/g, Ag = /;\s*$/, jg = {}, Mg = {}, Ng = !1, Pg = !1, Fg = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" ")), Ig = "http://www.w3.org/1998/Math/MathML", Lg = "http://www.w3.org/2000/svg", Rg = /* @__PURE__ */ new Map([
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
		]), zg = {
			accept: "accept",
			acceptcharset: "acceptCharset",
			"accept-charset": "acceptCharset",
			accesskey: "accessKey",
			action: "action",
			allowfullscreen: "allowFullScreen",
			alt: "alt",
			as: "as",
			async: "async",
			autocapitalize: "autoCapitalize",
			autocomplete: "autoComplete",
			autocorrect: "autoCorrect",
			autofocus: "autoFocus",
			autoplay: "autoPlay",
			autosave: "autoSave",
			capture: "capture",
			cellpadding: "cellPadding",
			cellspacing: "cellSpacing",
			challenge: "challenge",
			charset: "charSet",
			checked: "checked",
			children: "children",
			cite: "cite",
			class: "className",
			classid: "classID",
			classname: "className",
			cols: "cols",
			colspan: "colSpan",
			content: "content",
			contenteditable: "contentEditable",
			contextmenu: "contextMenu",
			controls: "controls",
			controlslist: "controlsList",
			coords: "coords",
			credentialless: "credentialless",
			crossorigin: "crossOrigin",
			dangerouslysetinnerhtml: "dangerouslySetInnerHTML",
			data: "data",
			datetime: "dateTime",
			default: "default",
			defaultchecked: "defaultChecked",
			defaultvalue: "defaultValue",
			defer: "defer",
			dir: "dir",
			disabled: "disabled",
			disablepictureinpicture: "disablePictureInPicture",
			disableremoteplayback: "disableRemotePlayback",
			download: "download",
			draggable: "draggable",
			enctype: "encType",
			enterkeyhint: "enterKeyHint",
			fetchpriority: "fetchPriority",
			for: "htmlFor",
			form: "form",
			formmethod: "formMethod",
			formaction: "formAction",
			formenctype: "formEncType",
			formnovalidate: "formNoValidate",
			formtarget: "formTarget",
			frameborder: "frameBorder",
			headers: "headers",
			height: "height",
			hidden: "hidden",
			high: "high",
			href: "href",
			hreflang: "hrefLang",
			htmlfor: "htmlFor",
			httpequiv: "httpEquiv",
			"http-equiv": "httpEquiv",
			icon: "icon",
			id: "id",
			imagesizes: "imageSizes",
			imagesrcset: "imageSrcSet",
			inert: "inert",
			innerhtml: "innerHTML",
			inputmode: "inputMode",
			integrity: "integrity",
			is: "is",
			itemid: "itemID",
			itemprop: "itemProp",
			itemref: "itemRef",
			itemscope: "itemScope",
			itemtype: "itemType",
			keyparams: "keyParams",
			keytype: "keyType",
			kind: "kind",
			label: "label",
			lang: "lang",
			list: "list",
			loop: "loop",
			low: "low",
			manifest: "manifest",
			marginwidth: "marginWidth",
			marginheight: "marginHeight",
			max: "max",
			maxlength: "maxLength",
			media: "media",
			mediagroup: "mediaGroup",
			method: "method",
			min: "min",
			minlength: "minLength",
			multiple: "multiple",
			muted: "muted",
			name: "name",
			nomodule: "noModule",
			nonce: "nonce",
			novalidate: "noValidate",
			open: "open",
			optimum: "optimum",
			pattern: "pattern",
			placeholder: "placeholder",
			playsinline: "playsInline",
			poster: "poster",
			preload: "preload",
			profile: "profile",
			radiogroup: "radioGroup",
			readonly: "readOnly",
			referrerpolicy: "referrerPolicy",
			rel: "rel",
			required: "required",
			reversed: "reversed",
			role: "role",
			rows: "rows",
			rowspan: "rowSpan",
			sandbox: "sandbox",
			scope: "scope",
			scoped: "scoped",
			scrolling: "scrolling",
			seamless: "seamless",
			selected: "selected",
			shape: "shape",
			size: "size",
			sizes: "sizes",
			span: "span",
			spellcheck: "spellCheck",
			src: "src",
			srcdoc: "srcDoc",
			srclang: "srcLang",
			srcset: "srcSet",
			start: "start",
			step: "step",
			style: "style",
			summary: "summary",
			tabindex: "tabIndex",
			target: "target",
			title: "title",
			type: "type",
			usemap: "useMap",
			value: "value",
			width: "width",
			wmode: "wmode",
			wrap: "wrap",
			about: "about",
			accentheight: "accentHeight",
			"accent-height": "accentHeight",
			accumulate: "accumulate",
			additive: "additive",
			alignmentbaseline: "alignmentBaseline",
			"alignment-baseline": "alignmentBaseline",
			allowreorder: "allowReorder",
			alphabetic: "alphabetic",
			amplitude: "amplitude",
			arabicform: "arabicForm",
			"arabic-form": "arabicForm",
			ascent: "ascent",
			attributename: "attributeName",
			attributetype: "attributeType",
			autoreverse: "autoReverse",
			azimuth: "azimuth",
			basefrequency: "baseFrequency",
			baselineshift: "baselineShift",
			"baseline-shift": "baselineShift",
			baseprofile: "baseProfile",
			bbox: "bbox",
			begin: "begin",
			bias: "bias",
			by: "by",
			calcmode: "calcMode",
			capheight: "capHeight",
			"cap-height": "capHeight",
			clip: "clip",
			clippath: "clipPath",
			"clip-path": "clipPath",
			clippathunits: "clipPathUnits",
			cliprule: "clipRule",
			"clip-rule": "clipRule",
			color: "color",
			colorinterpolation: "colorInterpolation",
			"color-interpolation": "colorInterpolation",
			colorinterpolationfilters: "colorInterpolationFilters",
			"color-interpolation-filters": "colorInterpolationFilters",
			colorprofile: "colorProfile",
			"color-profile": "colorProfile",
			colorrendering: "colorRendering",
			"color-rendering": "colorRendering",
			contentscripttype: "contentScriptType",
			contentstyletype: "contentStyleType",
			cursor: "cursor",
			cx: "cx",
			cy: "cy",
			d: "d",
			datatype: "datatype",
			decelerate: "decelerate",
			descent: "descent",
			diffuseconstant: "diffuseConstant",
			direction: "direction",
			display: "display",
			divisor: "divisor",
			dominantbaseline: "dominantBaseline",
			"dominant-baseline": "dominantBaseline",
			dur: "dur",
			dx: "dx",
			dy: "dy",
			edgemode: "edgeMode",
			elevation: "elevation",
			enablebackground: "enableBackground",
			"enable-background": "enableBackground",
			end: "end",
			exponent: "exponent",
			externalresourcesrequired: "externalResourcesRequired",
			fill: "fill",
			fillopacity: "fillOpacity",
			"fill-opacity": "fillOpacity",
			fillrule: "fillRule",
			"fill-rule": "fillRule",
			filter: "filter",
			filterres: "filterRes",
			filterunits: "filterUnits",
			floodopacity: "floodOpacity",
			"flood-opacity": "floodOpacity",
			floodcolor: "floodColor",
			"flood-color": "floodColor",
			focusable: "focusable",
			fontfamily: "fontFamily",
			"font-family": "fontFamily",
			fontsize: "fontSize",
			"font-size": "fontSize",
			fontsizeadjust: "fontSizeAdjust",
			"font-size-adjust": "fontSizeAdjust",
			fontstretch: "fontStretch",
			"font-stretch": "fontStretch",
			fontstyle: "fontStyle",
			"font-style": "fontStyle",
			fontvariant: "fontVariant",
			"font-variant": "fontVariant",
			fontweight: "fontWeight",
			"font-weight": "fontWeight",
			format: "format",
			from: "from",
			fx: "fx",
			fy: "fy",
			g1: "g1",
			g2: "g2",
			glyphname: "glyphName",
			"glyph-name": "glyphName",
			glyphorientationhorizontal: "glyphOrientationHorizontal",
			"glyph-orientation-horizontal": "glyphOrientationHorizontal",
			glyphorientationvertical: "glyphOrientationVertical",
			"glyph-orientation-vertical": "glyphOrientationVertical",
			glyphref: "glyphRef",
			gradienttransform: "gradientTransform",
			gradientunits: "gradientUnits",
			hanging: "hanging",
			horizadvx: "horizAdvX",
			"horiz-adv-x": "horizAdvX",
			horizoriginx: "horizOriginX",
			"horiz-origin-x": "horizOriginX",
			ideographic: "ideographic",
			imagerendering: "imageRendering",
			"image-rendering": "imageRendering",
			in2: "in2",
			in: "in",
			inlist: "inlist",
			intercept: "intercept",
			k1: "k1",
			k2: "k2",
			k3: "k3",
			k4: "k4",
			k: "k",
			kernelmatrix: "kernelMatrix",
			kernelunitlength: "kernelUnitLength",
			kerning: "kerning",
			keypoints: "keyPoints",
			keysplines: "keySplines",
			keytimes: "keyTimes",
			lengthadjust: "lengthAdjust",
			letterspacing: "letterSpacing",
			"letter-spacing": "letterSpacing",
			lightingcolor: "lightingColor",
			"lighting-color": "lightingColor",
			limitingconeangle: "limitingConeAngle",
			local: "local",
			markerend: "markerEnd",
			"marker-end": "markerEnd",
			markerheight: "markerHeight",
			markermid: "markerMid",
			"marker-mid": "markerMid",
			markerstart: "markerStart",
			"marker-start": "markerStart",
			markerunits: "markerUnits",
			markerwidth: "markerWidth",
			mask: "mask",
			maskcontentunits: "maskContentUnits",
			masktype: "maskType",
			maskunits: "maskUnits",
			mathematical: "mathematical",
			mode: "mode",
			numoctaves: "numOctaves",
			offset: "offset",
			opacity: "opacity",
			operator: "operator",
			order: "order",
			orient: "orient",
			orientation: "orientation",
			origin: "origin",
			overflow: "overflow",
			overlineposition: "overlinePosition",
			"overline-position": "overlinePosition",
			overlinethickness: "overlineThickness",
			"overline-thickness": "overlineThickness",
			paintorder: "paintOrder",
			"paint-order": "paintOrder",
			panose1: "panose1",
			"panose-1": "panose1",
			pathlength: "pathLength",
			patterncontentunits: "patternContentUnits",
			patterntransform: "patternTransform",
			patternunits: "patternUnits",
			pointerevents: "pointerEvents",
			"pointer-events": "pointerEvents",
			points: "points",
			pointsatx: "pointsAtX",
			pointsaty: "pointsAtY",
			pointsatz: "pointsAtZ",
			popover: "popover",
			popovertarget: "popoverTarget",
			popovertargetaction: "popoverTargetAction",
			prefix: "prefix",
			preservealpha: "preserveAlpha",
			preserveaspectratio: "preserveAspectRatio",
			primitiveunits: "primitiveUnits",
			property: "property",
			r: "r",
			radius: "radius",
			refx: "refX",
			refy: "refY",
			renderingintent: "renderingIntent",
			"rendering-intent": "renderingIntent",
			repeatcount: "repeatCount",
			repeatdur: "repeatDur",
			requiredextensions: "requiredExtensions",
			requiredfeatures: "requiredFeatures",
			resource: "resource",
			restart: "restart",
			result: "result",
			results: "results",
			rotate: "rotate",
			rx: "rx",
			ry: "ry",
			scale: "scale",
			security: "security",
			seed: "seed",
			shaperendering: "shapeRendering",
			"shape-rendering": "shapeRendering",
			slope: "slope",
			spacing: "spacing",
			specularconstant: "specularConstant",
			specularexponent: "specularExponent",
			speed: "speed",
			spreadmethod: "spreadMethod",
			startoffset: "startOffset",
			stddeviation: "stdDeviation",
			stemh: "stemh",
			stemv: "stemv",
			stitchtiles: "stitchTiles",
			stopcolor: "stopColor",
			"stop-color": "stopColor",
			stopopacity: "stopOpacity",
			"stop-opacity": "stopOpacity",
			strikethroughposition: "strikethroughPosition",
			"strikethrough-position": "strikethroughPosition",
			strikethroughthickness: "strikethroughThickness",
			"strikethrough-thickness": "strikethroughThickness",
			string: "string",
			stroke: "stroke",
			strokedasharray: "strokeDasharray",
			"stroke-dasharray": "strokeDasharray",
			strokedashoffset: "strokeDashoffset",
			"stroke-dashoffset": "strokeDashoffset",
			strokelinecap: "strokeLinecap",
			"stroke-linecap": "strokeLinecap",
			strokelinejoin: "strokeLinejoin",
			"stroke-linejoin": "strokeLinejoin",
			strokemiterlimit: "strokeMiterlimit",
			"stroke-miterlimit": "strokeMiterlimit",
			strokewidth: "strokeWidth",
			"stroke-width": "strokeWidth",
			strokeopacity: "strokeOpacity",
			"stroke-opacity": "strokeOpacity",
			suppresscontenteditablewarning: "suppressContentEditableWarning",
			suppresshydrationwarning: "suppressHydrationWarning",
			surfacescale: "surfaceScale",
			systemlanguage: "systemLanguage",
			tablevalues: "tableValues",
			targetx: "targetX",
			targety: "targetY",
			textanchor: "textAnchor",
			"text-anchor": "textAnchor",
			textdecoration: "textDecoration",
			"text-decoration": "textDecoration",
			textlength: "textLength",
			textrendering: "textRendering",
			"text-rendering": "textRendering",
			to: "to",
			transform: "transform",
			transformorigin: "transformOrigin",
			"transform-origin": "transformOrigin",
			typeof: "typeof",
			u1: "u1",
			u2: "u2",
			underlineposition: "underlinePosition",
			"underline-position": "underlinePosition",
			underlinethickness: "underlineThickness",
			"underline-thickness": "underlineThickness",
			unicode: "unicode",
			unicodebidi: "unicodeBidi",
			"unicode-bidi": "unicodeBidi",
			unicoderange: "unicodeRange",
			"unicode-range": "unicodeRange",
			unitsperem: "unitsPerEm",
			"units-per-em": "unitsPerEm",
			unselectable: "unselectable",
			valphabetic: "vAlphabetic",
			"v-alphabetic": "vAlphabetic",
			values: "values",
			vectoreffect: "vectorEffect",
			"vector-effect": "vectorEffect",
			version: "version",
			vertadvy: "vertAdvY",
			"vert-adv-y": "vertAdvY",
			vertoriginx: "vertOriginX",
			"vert-origin-x": "vertOriginX",
			vertoriginy: "vertOriginY",
			"vert-origin-y": "vertOriginY",
			vhanging: "vHanging",
			"v-hanging": "vHanging",
			videographic: "vIdeographic",
			"v-ideographic": "vIdeographic",
			viewbox: "viewBox",
			viewtarget: "viewTarget",
			visibility: "visibility",
			vmathematical: "vMathematical",
			"v-mathematical": "vMathematical",
			vocab: "vocab",
			widths: "widths",
			wordspacing: "wordSpacing",
			"word-spacing": "wordSpacing",
			writingmode: "writingMode",
			"writing-mode": "writingMode",
			x1: "x1",
			x2: "x2",
			x: "x",
			xchannelselector: "xChannelSelector",
			xheight: "xHeight",
			"x-height": "xHeight",
			xlinkactuate: "xlinkActuate",
			"xlink:actuate": "xlinkActuate",
			xlinkarcrole: "xlinkArcrole",
			"xlink:arcrole": "xlinkArcrole",
			xlinkhref: "xlinkHref",
			"xlink:href": "xlinkHref",
			xlinkrole: "xlinkRole",
			"xlink:role": "xlinkRole",
			xlinkshow: "xlinkShow",
			"xlink:show": "xlinkShow",
			xlinktitle: "xlinkTitle",
			"xlink:title": "xlinkTitle",
			xlinktype: "xlinkType",
			"xlink:type": "xlinkType",
			xmlbase: "xmlBase",
			"xml:base": "xmlBase",
			xmllang: "xmlLang",
			"xml:lang": "xmlLang",
			xmlns: "xmlns",
			"xml:space": "xmlSpace",
			xmlnsxlink: "xmlnsXlink",
			"xmlns:xlink": "xmlnsXlink",
			xmlspace: "xmlSpace",
			y1: "y1",
			y2: "y2",
			y: "y",
			ychannelselector: "yChannelSelector",
			z: "z",
			zoomandpan: "zoomAndPan"
		}, Bg = {
			"aria-current": 0,
			"aria-description": 0,
			"aria-details": 0,
			"aria-disabled": 0,
			"aria-hidden": 0,
			"aria-invalid": 0,
			"aria-keyshortcuts": 0,
			"aria-label": 0,
			"aria-roledescription": 0,
			"aria-autocomplete": 0,
			"aria-checked": 0,
			"aria-expanded": 0,
			"aria-haspopup": 0,
			"aria-level": 0,
			"aria-modal": 0,
			"aria-multiline": 0,
			"aria-multiselectable": 0,
			"aria-orientation": 0,
			"aria-placeholder": 0,
			"aria-pressed": 0,
			"aria-readonly": 0,
			"aria-required": 0,
			"aria-selected": 0,
			"aria-sort": 0,
			"aria-valuemax": 0,
			"aria-valuemin": 0,
			"aria-valuenow": 0,
			"aria-valuetext": 0,
			"aria-atomic": 0,
			"aria-busy": 0,
			"aria-live": 0,
			"aria-relevant": 0,
			"aria-dropeffect": 0,
			"aria-grabbed": 0,
			"aria-activedescendant": 0,
			"aria-colcount": 0,
			"aria-colindex": 0,
			"aria-colspan": 0,
			"aria-controls": 0,
			"aria-describedby": 0,
			"aria-errormessage": 0,
			"aria-flowto": 0,
			"aria-labelledby": 0,
			"aria-owns": 0,
			"aria-posinset": 0,
			"aria-rowcount": 0,
			"aria-rowindex": 0,
			"aria-rowspan": 0,
			"aria-setsize": 0,
			"aria-braillelabel": 0,
			"aria-brailleroledescription": 0,
			"aria-colindextext": 0,
			"aria-rowindextext": 0
		}, Vg = {}, Hg = RegExp("^(aria)-[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Ug = RegExp("^(aria)[A-Z][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Wg = !1, Gg = {}, Kg = /^on./, qg = /^on[^A-Z]/, Jg = RegExp("^(aria)-[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Yg = RegExp("^(aria)[A-Z][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Xg = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i, Zg = null, Qg = null, $g = null, e_ = !1, t_ = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, n_ = !1;
		if (t_) try {
			var r_ = {};
			Object.defineProperty(r_, "passive", { get: function() {
				n_ = !0;
			} }), window.addEventListener("test", r_, r_), window.removeEventListener("test", r_, r_);
		} catch {
			n_ = !1;
		}
		var i_ = null, a_ = null, o_ = null, s_ = {
			eventPhase: 0,
			bubbles: 0,
			cancelable: 0,
			timeStamp: function(e) {
				return e.timeStamp || Date.now();
			},
			defaultPrevented: 0,
			isTrusted: 0
		}, c_ = wn(s_), l_ = z({}, s_, {
			view: 0,
			detail: 0
		}), u_ = wn(l_), d_, f_, p_, m_ = z({}, l_, {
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
			getModifierState: En,
			button: 0,
			buttons: 0,
			relatedTarget: function(e) {
				return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
			},
			movementX: function(e) {
				return "movementX" in e ? e.movementX : (e !== p_ && (p_ && e.type === "mousemove" ? (d_ = e.screenX - p_.screenX, f_ = e.screenY - p_.screenY) : f_ = d_ = 0, p_ = e), d_);
			},
			movementY: function(e) {
				return "movementY" in e ? e.movementY : f_;
			}
		}), h_ = wn(m_), g_ = wn(z({}, m_, { dataTransfer: 0 })), __ = wn(z({}, l_, { relatedTarget: 0 })), v_ = wn(z({}, s_, {
			animationName: 0,
			elapsedTime: 0,
			pseudoElement: 0
		})), y_ = wn(z({}, s_, { clipboardData: function(e) {
			return "clipboardData" in e ? e.clipboardData : window.clipboardData;
		} })), b_ = wn(z({}, s_, { data: 0 })), x_ = b_, S_ = {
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
		}, C_ = {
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
		}, w_ = {
			Alt: "altKey",
			Control: "ctrlKey",
			Meta: "metaKey",
			Shift: "shiftKey"
		}, T_ = wn(z({}, l_, {
			key: function(e) {
				if (e.key) {
					var t = S_[e.key] || e.key;
					if (t !== "Unidentified") return t;
				}
				return e.type === "keypress" ? (e = xn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? C_[e.keyCode] || "Unidentified" : "";
			},
			code: 0,
			location: 0,
			ctrlKey: 0,
			shiftKey: 0,
			altKey: 0,
			metaKey: 0,
			repeat: 0,
			locale: 0,
			getModifierState: En,
			charCode: function(e) {
				return e.type === "keypress" ? xn(e) : 0;
			},
			keyCode: function(e) {
				return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
			},
			which: function(e) {
				return e.type === "keypress" ? xn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
			}
		})), E_ = wn(z({}, m_, {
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
		})), D_ = wn(z({}, s_, { submitter: 0 })), O_ = wn(z({}, l_, {
			touches: 0,
			targetTouches: 0,
			changedTouches: 0,
			altKey: 0,
			metaKey: 0,
			ctrlKey: 0,
			shiftKey: 0,
			getModifierState: En
		})), k_ = wn(z({}, s_, {
			propertyName: 0,
			elapsedTime: 0,
			pseudoElement: 0
		})), A_ = wn(z({}, m_, {
			deltaX: function(e) {
				return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
			},
			deltaY: function(e) {
				return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
			},
			deltaZ: 0,
			deltaMode: 0
		})), j_ = wn(z({}, s_, {
			newState: 0,
			oldState: 0,
			source: 0
		})), M_ = [
			9,
			13,
			27,
			32
		], N_ = 229, P_ = t_ && "CompositionEvent" in window, F_ = null;
		t_ && "documentMode" in document && (F_ = document.documentMode);
		var I_ = t_ && "TextEvent" in window && !F_, L_ = t_ && (!P_ || F_ && 8 < F_ && 11 >= F_), R_ = 32, z_ = String.fromCharCode(R_), B_ = !1, V_ = !1, H_ = {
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
		}, U_ = null, W_ = null, G_ = !1;
		t_ && (G_ = Mn("input") && (!document.documentMode || 9 < document.documentMode));
		var K_ = typeof Object.is == "function" ? Object.is : Un, q_ = t_ && "documentMode" in document && 11 >= document.documentMode, J_ = null, Y_ = null, X_ = null, Z_ = !1, Q_ = {
			animationend: Qn("Animation", "AnimationEnd"),
			animationiteration: Qn("Animation", "AnimationIteration"),
			animationstart: Qn("Animation", "AnimationStart"),
			transitionrun: Qn("Transition", "TransitionRun"),
			transitionstart: Qn("Transition", "TransitionStart"),
			transitioncancel: Qn("Transition", "TransitionCancel"),
			transitionend: Qn("Transition", "TransitionEnd")
		}, $_ = {}, e1 = {};
		t_ && (e1 = document.createElement("div").style, "AnimationEvent" in window || (delete Q_.animationend.animation, delete Q_.animationiteration.animation, delete Q_.animationstart.animation), "TransitionEvent" in window || delete Q_.transitionend.transition);
		var t1 = $n("animationend"), n1 = $n("animationiteration"), r1 = $n("animationstart"), i1 = $n("transitionrun"), a1 = $n("transitionstart"), o1 = $n("transitioncancel"), s1 = $n("transitionend"), c1 = /* @__PURE__ */ new Map(), l1 = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
		l1.push("scrollEnd");
		var u1 = 0, d1 = 0;
		if (typeof performance == "object" && typeof performance.now == "function") var f1 = performance, p1 = function() {
			return f1.now();
		};
		else {
			var m1 = Date;
			p1 = function() {
				return m1.now();
			};
		}
		var h1 = typeof reportError == "function" ? reportError : function(e) {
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
		}, g1 = "This object has been omitted by React in the console log to avoid sending too much data from the server. Try logging smaller or more specific objects.", _1 = 0, v1 = 1, y1 = 2, b1 = 3, x1 = 100, S1 = "-\xA0", C1 = "+\xA0", w1 = " \xA0", T1 = typeof console < "u" && typeof console.timeStamp == "function" && typeof performance < "u" && typeof performance.measure == "function", E1 = "Components ⚛", V = "Scheduler ⚛", H = "Blocking", D1 = !1, O1 = {
			color: "primary",
			properties: null,
			tooltipText: "",
			track: E1
		}, k1 = {
			start: -0,
			end: -0,
			detail: { devtools: O1 }
		}, A1 = ["Changed Props", ""], j1 = "This component received deeply equal props. It might benefit from useMemo or the React Compiler in its owner.", M1 = ["Changed Props", j1], N1 = 1, P1 = 2, F1 = [], I1 = 0, L1 = 0, R1 = {};
		Object.freeze(R1);
		var z1 = null, B1 = null, U = 0, V1 = 1, W = 2, H1 = 8, U1 = 16, W1 = 32, G1 = !1;
		try {
			Object.preventExtensions({});
		} catch {
			G1 = !0;
		}
		var K1 = /* @__PURE__ */ new WeakMap(), q1 = [], J1 = 0, Y1 = null, X1 = 0, Z1 = [], Q1 = 0, $1 = null, e0 = 1, t0 = "", n0 = null, r0 = null, G = !1, i0 = !1, a0 = null, o0 = null, s0 = !1, c0 = Error("Hydration Mismatch Exception: This is not a real error, and should not leak into userspace. If you're seeing this, it's likely a bug in React."), l0 = he(null), u0 = he(null), d0 = {}, f0 = null, p0 = null, m0 = !1, h0 = typeof AbortController < "u" ? AbortController : function() {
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
		}, g0 = xm.unstable_scheduleCallback, _0 = xm.unstable_NormalPriority, v0 = {
			$$typeof: Nm,
			Consumer: null,
			Provider: null,
			_currentValue: null,
			_currentValue2: null,
			_threadCount: 0,
			_currentRenderer: null,
			_currentRenderer2: null
		}, y0 = null, b0 = xm.unstable_now, x0 = console.createTask ? console.createTask : function() {
			return null;
		}, S0 = 1, C0 = 2, w0 = -0, T0 = -0, E0 = -0, D0 = null, O0 = -1.1, k0 = -0, A0 = -0, K = -1.1, q = -1.1, j0 = null, M0 = !1, N0 = -0, P0 = -1.1, F0 = null, I0 = 0, L0 = null, R0 = null, z0 = -1.1, B0 = null, V0 = -1.1, H0 = -1.1, U0 = -0, W0 = -1.1, G0 = -1.1, K0 = 0, q0 = null, J0 = null, Y0 = null, X0 = -1.1, Z0 = null, Q0 = -1.1, $0 = -1.1, ev = -0, tv = -0, nv = 0, rv = null, iv = 0, av = -1.1, ov = !1, sv = !1, cv = null, lv = 0, uv = 0, dv = null, fv = B.S;
		B.S = function(e, t) {
			if (B4 = xh(), typeof t == "object" && t && typeof t.then == "function") {
				if (0 > W0 && 0 > G0) {
					W0 = b0();
					var n = ef(), r = $d();
					(n !== Q0 || r !== Z0) && (Q0 = -1.1), X0 = n, Z0 = r;
				}
				Hi(e, t);
			}
			if (y0 !== null) for (n = j3; n !== null;) xi(n, y0), n = n.next;
			if (n = e.types, n !== null) {
				for (r = j3; r !== null;) xi(r, n), r = r.next;
				if (uv !== 0) {
					r = y0, r === null && (r = y0 = []);
					for (var i = 0; i < n.length; i++) {
						var a = n[i];
						r.indexOf(a) === -1 && r.push(a);
					}
				}
			}
			fv !== null && fv(e, t);
		};
		var pv = he(null), mv = {
			recordUnsafeLifecycleWarnings: function() {},
			flushPendingUnsafeLifecycleWarnings: function() {},
			recordLegacyContextWarning: function() {},
			flushLegacyContextWarning: function() {},
			discardPendingWarnings: function() {}
		}, hv = [], gv = [], _v = [], vv = [], yv = [], bv = [], xv = /* @__PURE__ */ new Set();
		mv.recordUnsafeLifecycleWarnings = function(e, t) {
			xv.has(e.type) || (typeof t.componentWillMount == "function" && !0 !== t.componentWillMount.__suppressDeprecationWarning && hv.push(e), e.mode & H1 && typeof t.UNSAFE_componentWillMount == "function" && gv.push(e), typeof t.componentWillReceiveProps == "function" && !0 !== t.componentWillReceiveProps.__suppressDeprecationWarning && _v.push(e), e.mode & H1 && typeof t.UNSAFE_componentWillReceiveProps == "function" && vv.push(e), typeof t.componentWillUpdate == "function" && !0 !== t.componentWillUpdate.__suppressDeprecationWarning && yv.push(e), e.mode & H1 && typeof t.UNSAFE_componentWillUpdate == "function" && bv.push(e));
		}, mv.flushPendingUnsafeLifecycleWarnings = function() {
			var e = /* @__PURE__ */ new Set();
			0 < hv.length && (hv.forEach(function(t) {
				e.add(E(t) || "Component"), xv.add(t.type);
			}), hv = []);
			var t = /* @__PURE__ */ new Set();
			0 < gv.length && (gv.forEach(function(e) {
				t.add(E(e) || "Component"), xv.add(e.type);
			}), gv = []);
			var n = /* @__PURE__ */ new Set();
			0 < _v.length && (_v.forEach(function(e) {
				n.add(E(e) || "Component"), xv.add(e.type);
			}), _v = []);
			var r = /* @__PURE__ */ new Set();
			0 < vv.length && (vv.forEach(function(e) {
				r.add(E(e) || "Component"), xv.add(e.type);
			}), vv = []);
			var i = /* @__PURE__ */ new Set();
			0 < yv.length && (yv.forEach(function(e) {
				i.add(E(e) || "Component"), xv.add(e.type);
			}), yv = []);
			var a = /* @__PURE__ */ new Set();
			if (0 < bv.length && (bv.forEach(function(e) {
				a.add(E(e) || "Component"), xv.add(e.type);
			}), bv = []), 0 < t.size) {
				var o = h(t);
				console.error("Using UNSAFE_componentWillMount in strict mode is not recommended and may indicate bugs in your code. See https://react.dev/link/unsafe-component-lifecycles for details.\n\n* Move code with side effects to componentDidMount, and set initial state in the constructor.\n\nPlease update the following components: %s", o);
			}
			0 < r.size && (o = h(r), console.error("Using UNSAFE_componentWillReceiveProps in strict mode is not recommended and may indicate bugs in your code. See https://react.dev/link/unsafe-component-lifecycles for details.\n\n* Move data fetching code or side effects to componentDidUpdate.\n* If you're updating state whenever props change, refactor your code to use memoization techniques or move it to static getDerivedStateFromProps. Learn more at: https://react.dev/link/derived-state\n\nPlease update the following components: %s", o)), 0 < a.size && (o = h(a), console.error("Using UNSAFE_componentWillUpdate in strict mode is not recommended and may indicate bugs in your code. See https://react.dev/link/unsafe-component-lifecycles for details.\n\n* Move data fetching code or side effects to componentDidUpdate.\n\nPlease update the following components: %s", o)), 0 < e.size && (o = h(e), console.warn("componentWillMount has been renamed, and is not recommended for use. See https://react.dev/link/unsafe-component-lifecycles for details.\n\n* Move code with side effects to componentDidMount, and set initial state in the constructor.\n* Rename componentWillMount to UNSAFE_componentWillMount to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run `npx react-codemod rename-unsafe-lifecycles` in your project source folder.\n\nPlease update the following components: %s", o)), 0 < n.size && (o = h(n), console.warn("componentWillReceiveProps has been renamed, and is not recommended for use. See https://react.dev/link/unsafe-component-lifecycles for details.\n\n* Move data fetching code or side effects to componentDidUpdate.\n* If you're updating state whenever props change, refactor your code to use memoization techniques or move it to static getDerivedStateFromProps. Learn more at: https://react.dev/link/derived-state\n* Rename componentWillReceiveProps to UNSAFE_componentWillReceiveProps to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run `npx react-codemod rename-unsafe-lifecycles` in your project source folder.\n\nPlease update the following components: %s", o)), 0 < i.size && (o = h(i), console.warn("componentWillUpdate has been renamed, and is not recommended for use. See https://react.dev/link/unsafe-component-lifecycles for details.\n\n* Move data fetching code or side effects to componentDidUpdate.\n* Rename componentWillUpdate to UNSAFE_componentWillUpdate to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run `npx react-codemod rename-unsafe-lifecycles` in your project source folder.\n\nPlease update the following components: %s", o));
		};
		var Sv = /* @__PURE__ */ new Map(), Cv = /* @__PURE__ */ new Set();
		mv.recordLegacyContextWarning = function(e, t) {
			for (var n = null, r = e; r !== null;) r.mode & H1 && (n = r), r = r.return;
			n === null ? console.error("Expected to find a StrictMode component in a strict mode tree. This error is likely caused by a bug in React. Please file an issue.") : !Cv.has(e.type) && (r = Sv.get(n), e.type.contextTypes != null || e.type.childContextTypes != null || t !== null && typeof t.getChildContext == "function") && (r === void 0 && (r = [], Sv.set(n, r)), r.push(e));
		}, mv.flushLegacyContextWarning = function() {
			Sv.forEach(function(e) {
				if (e.length !== 0) {
					var t = e[0], n = /* @__PURE__ */ new Set();
					e.forEach(function(e) {
						n.add(E(e) || "Component"), Cv.add(e.type);
					});
					var r = h(n);
					M(t, function() {
						console.error("Legacy context API has been detected within a strict-mode tree.\n\nThe old API will be supported in all 16.x releases, but applications using it should migrate to the new version.\n\nPlease update the following components: %s\n\nLearn more about this warning here: https://react.dev/link/legacy-context", r);
					});
				}
			});
		}, mv.discardPendingWarnings = function() {
			hv = [], gv = [], _v = [], vv = [], yv = [], bv = [], Sv = /* @__PURE__ */ new Map();
		};
		var wv = "", Tv = { react_stack_bottom_frame: function(e, t, n) {
			var r = hh;
			hh = !0;
			try {
				return e(t, n);
			} finally {
				hh = r;
			}
		} }, Ev = Tv.react_stack_bottom_frame.bind(Tv), Dv = { react_stack_bottom_frame: function(e) {
			var t = hh;
			hh = !0;
			try {
				return e.render();
			} finally {
				hh = t;
			}
		} }, Ov = Dv.react_stack_bottom_frame.bind(Dv), kv = { react_stack_bottom_frame: function(e, t) {
			try {
				t.componentDidMount();
			} catch (t) {
				Bu(e, e.return, t);
			}
		} }, Av = kv.react_stack_bottom_frame.bind(kv), jv = { react_stack_bottom_frame: function(e, t, n, r, i) {
			try {
				t.componentDidUpdate(n, r, i);
			} catch (t) {
				Bu(e, e.return, t);
			}
		} }, Mv = jv.react_stack_bottom_frame.bind(jv), Nv = { react_stack_bottom_frame: function(e, t) {
			var n = t.stack;
			e.componentDidCatch(t.value, { componentStack: n === null ? "" : n });
		} }, Pv = Nv.react_stack_bottom_frame.bind(Nv), Fv = { react_stack_bottom_frame: function(e, t, n) {
			try {
				n.componentWillUnmount();
			} catch (n) {
				Bu(e, t, n);
			}
		} }, Iv = Fv.react_stack_bottom_frame.bind(Fv), Lv = { react_stack_bottom_frame: function(e) {
			var t = e.create;
			return e = e.inst, t = t(), e.destroy = t;
		} }, Rv = Lv.react_stack_bottom_frame.bind(Lv), zv = { react_stack_bottom_frame: function(e, t, n) {
			try {
				n();
			} catch (n) {
				Bu(e, t, n);
			}
		} }, Bv = zv.react_stack_bottom_frame.bind(zv), Vv = { react_stack_bottom_frame: function(e) {
			return (0, e._init)(e._payload);
		} }, Hv = Vv.react_stack_bottom_frame.bind(Vv), Uv = Error("Suspense Exception: This is not a real error! It's an implementation detail of `use` to interrupt the current render. You must either rethrow it immediately, or move the `use` call outside of the `try/catch` block. Capturing without rethrowing will lead to unexpected behavior.\n\nTo handle async errors, wrap your component in an error boundary, or call the promise's `.catch` method and pass the result to `use`."), Wv = Error("Suspense Exception: This is not a real error, and should not leak into userspace. If you're seeing this, it's likely a bug in React."), Gv = Error("Suspense Exception: This is not a real error! It's an implementation detail of `useActionState` to interrupt the current render. You must either rethrow it immediately, or move the `useActionState` call outside of the `try/catch` block. Capturing without rethrowing will lead to unexpected behavior.\n\nTo handle async errors, wrap your component in an error boundary."), Kv = { then: function() {
			console.error("Internal React error: A listener was unexpectedly attached to a \"noop\" thenable. This is a bug in React. Please file an issue.");
		} }, qv = null, Jv = null, Yv = !1, Xv = null, Zv = !1, Qv = null, $v = 0, J = null, ey, ty = ey = !1, ny = {}, ry = {}, iy = {};
		m = function(e, t, n) {
			if (typeof n == "object" && n && n._store && (!n._store.validated && n.key == null || n._store.validated === 2)) {
				if (typeof n._store != "object") throw Error("React Component in warnForMissingKey should have a _store. This error is likely caused by a bug in React. Please file an issue.");
				n._store.validated = 1;
				var r = E(e), i = r || "null";
				if (!ny[i]) {
					ny[i] = !0, n = n._owner, e = e._debugOwner;
					var a = "";
					e && typeof e.tag == "number" && (i = E(e)) && (a = "\n\nCheck the render method of `" + i + "`."), a || r && (a = "\n\nCheck the top-level render call using <" + r + ">.");
					var o = "";
					n != null && e !== n && (r = null, typeof n.tag == "number" ? r = E(n) : typeof n.name == "string" && (r = n.name), r && (o = " It was passed a child from " + r + ".")), M(t, function() {
						console.error("Each child in a list should have a unique \"key\" prop.%s%s See https://react.dev/link/warning-keys for more information.", a, o);
					});
				}
			}
		};
		var ay = fa(!0), oy = fa(!1), sy = 0, cy = 1, ly = 2, uy = 3, dy = !1, fy = !1, py = null, my = !1, hy = he(null), gy = he(0), _y = he(null), vy = null, yy = 1, by = 2, xy = he(0), Sy = 0, Cy = 1, wy = 2, Ty = 4, Ey = 8, Dy, Oy = /* @__PURE__ */ new Set(), ky = /* @__PURE__ */ new Set(), Ay = /* @__PURE__ */ new Set(), jy = /* @__PURE__ */ new Set(), My = 0, Y = null, Ny = null, Py = null, Fy = !1, Iy = !1, Ly = !1, Ry = 0, zy = 0, By = null, Vy = 0, Hy = 25, X = null, Uy = null, Wy = -1, Gy = !1, Ky = {
			readContext: hi,
			use: Za,
			useCallback: Ra,
			useContext: Ra,
			useEffect: Ra,
			useImperativeHandle: Ra,
			useLayoutEffect: Ra,
			useInsertionEffect: Ra,
			useMemo: Ra,
			useReducer: Ra,
			useRef: Ra,
			useState: Ra,
			useDebugValue: Ra,
			useDeferredValue: Ra,
			useTransition: Ra,
			useSyncExternalStore: Ra,
			useId: Ra,
			useHostTransitionStatus: Ra,
			useFormState: Ra,
			useActionState: Ra,
			useOptimistic: Ra,
			useMemoCache: Ra,
			useCacheRefresh: Ra,
			useEffectEvent: Ra
		}, qy = null, Jy = null, Yy = null, Xy = null, Zy = null, Qy = null, $y = null;
		qy = {
			readContext: function(e) {
				return hi(e);
			},
			use: Za,
			useCallback: function(e, t) {
				return X = "useCallback", I(), Ia(t), Ho(e, t);
			},
			useContext: function(e) {
				return X = "useContext", I(), hi(e);
			},
			useEffect: function(e, t) {
				return X = "useEffect", I(), Ia(t), Po(e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return X = "useImperativeHandle", I(), Ia(n), Bo(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				X = "useInsertionEffect", I(), Ia(t), Mo(4, wy, e, t);
			},
			useLayoutEffect: function(e, t) {
				return X = "useLayoutEffect", I(), Ia(t), Ro(e, t);
			},
			useMemo: function(e, t) {
				X = "useMemo", I(), Ia(t);
				var n = B.H;
				B.H = Zy;
				try {
					return Wo(e, t);
				} finally {
					B.H = n;
				}
			},
			useReducer: function(e, t, n) {
				X = "useReducer", I();
				var r = B.H;
				B.H = Zy;
				try {
					return eo(e, t, n);
				} finally {
					B.H = r;
				}
			},
			useRef: function(e) {
				return X = "useRef", I(), jo(e);
			},
			useState: function(e) {
				X = "useState", I();
				var t = B.H;
				B.H = Zy;
				try {
					return po(e);
				} finally {
					B.H = t;
				}
			},
			useDebugValue: function() {
				X = "useDebugValue", I();
			},
			useDeferredValue: function(e, t) {
				return X = "useDeferredValue", I(), Ko(e, t);
			},
			useTransition: function() {
				return X = "useTransition", I(), ns();
			},
			useSyncExternalStore: function(e, t, n) {
				return X = "useSyncExternalStore", I(), io(e, t, n);
			},
			useId: function() {
				return X = "useId", I(), os();
			},
			useFormState: function(e, t) {
				return X = "useFormState", I(), La(), To(e, t);
			},
			useActionState: function(e, t) {
				return X = "useActionState", I(), To(e, t);
			},
			useOptimistic: function(e) {
				return X = "useOptimistic", I(), mo(e);
			},
			useHostTransitionStatus: as,
			useMemoCache: Qa,
			useCacheRefresh: function() {
				return X = "useCacheRefresh", I(), ss();
			},
			useEffectEvent: function(e) {
				return X = "useEffectEvent", I(), Io(e);
			}
		}, Jy = {
			readContext: function(e) {
				return hi(e);
			},
			use: Za,
			useCallback: function(e, t) {
				return X = "useCallback", L(), Ho(e, t);
			},
			useContext: function(e) {
				return X = "useContext", L(), hi(e);
			},
			useEffect: function(e, t) {
				return X = "useEffect", L(), Po(e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return X = "useImperativeHandle", L(), Bo(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				X = "useInsertionEffect", L(), Mo(4, wy, e, t);
			},
			useLayoutEffect: function(e, t) {
				return X = "useLayoutEffect", L(), Ro(e, t);
			},
			useMemo: function(e, t) {
				X = "useMemo", L();
				var n = B.H;
				B.H = Zy;
				try {
					return Wo(e, t);
				} finally {
					B.H = n;
				}
			},
			useReducer: function(e, t, n) {
				X = "useReducer", L();
				var r = B.H;
				B.H = Zy;
				try {
					return eo(e, t, n);
				} finally {
					B.H = r;
				}
			},
			useRef: function(e) {
				return X = "useRef", L(), jo(e);
			},
			useState: function(e) {
				X = "useState", L();
				var t = B.H;
				B.H = Zy;
				try {
					return po(e);
				} finally {
					B.H = t;
				}
			},
			useDebugValue: function() {
				X = "useDebugValue", L();
			},
			useDeferredValue: function(e, t) {
				return X = "useDeferredValue", L(), Ko(e, t);
			},
			useTransition: function() {
				return X = "useTransition", L(), ns();
			},
			useSyncExternalStore: function(e, t, n) {
				return X = "useSyncExternalStore", L(), io(e, t, n);
			},
			useId: function() {
				return X = "useId", L(), os();
			},
			useActionState: function(e, t) {
				return X = "useActionState", L(), To(e, t);
			},
			useFormState: function(e, t) {
				return X = "useFormState", L(), La(), To(e, t);
			},
			useOptimistic: function(e) {
				return X = "useOptimistic", L(), mo(e);
			},
			useHostTransitionStatus: as,
			useMemoCache: Qa,
			useCacheRefresh: function() {
				return X = "useCacheRefresh", L(), ss();
			},
			useEffectEvent: function(e) {
				return X = "useEffectEvent", L(), Io(e);
			}
		}, Yy = {
			readContext: function(e) {
				return hi(e);
			},
			use: Za,
			useCallback: function(e, t) {
				return X = "useCallback", L(), Uo(e, t);
			},
			useContext: function(e) {
				return X = "useContext", L(), hi(e);
			},
			useEffect: function(e, t) {
				X = "useEffect", L(), No(2048, Ey, e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return X = "useImperativeHandle", L(), Vo(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				return X = "useInsertionEffect", L(), No(4, wy, e, t);
			},
			useLayoutEffect: function(e, t) {
				return X = "useLayoutEffect", L(), No(4, Ty, e, t);
			},
			useMemo: function(e, t) {
				X = "useMemo", L();
				var n = B.H;
				B.H = Qy;
				try {
					return Go(e, t);
				} finally {
					B.H = n;
				}
			},
			useReducer: function(e, t, n) {
				X = "useReducer", L();
				var r = B.H;
				B.H = Qy;
				try {
					return to(e, t, n);
				} finally {
					B.H = r;
				}
			},
			useRef: function() {
				return X = "useRef", L(), Ja().memoizedState;
			},
			useState: function() {
				X = "useState", L();
				var e = B.H;
				B.H = Qy;
				try {
					return to($a);
				} finally {
					B.H = e;
				}
			},
			useDebugValue: function() {
				X = "useDebugValue", L();
			},
			useDeferredValue: function(e, t) {
				return X = "useDeferredValue", L(), qo(e, t);
			},
			useTransition: function() {
				return X = "useTransition", L(), rs();
			},
			useSyncExternalStore: function(e, t, n) {
				return X = "useSyncExternalStore", L(), ao(e, t, n);
			},
			useId: function() {
				return X = "useId", L(), Ja().memoizedState;
			},
			useFormState: function(e) {
				return X = "useFormState", L(), La(), Eo(e);
			},
			useActionState: function(e) {
				return X = "useActionState", L(), Eo(e);
			},
			useOptimistic: function(e, t) {
				return X = "useOptimistic", L(), ho(e, t);
			},
			useHostTransitionStatus: as,
			useMemoCache: Qa,
			useCacheRefresh: function() {
				return X = "useCacheRefresh", L(), Ja().memoizedState;
			},
			useEffectEvent: function(e) {
				return X = "useEffectEvent", L(), Lo(e);
			}
		}, Xy = {
			readContext: function(e) {
				return hi(e);
			},
			use: Za,
			useCallback: function(e, t) {
				return X = "useCallback", L(), Uo(e, t);
			},
			useContext: function(e) {
				return X = "useContext", L(), hi(e);
			},
			useEffect: function(e, t) {
				X = "useEffect", L(), No(2048, Ey, e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return X = "useImperativeHandle", L(), Vo(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				return X = "useInsertionEffect", L(), No(4, wy, e, t);
			},
			useLayoutEffect: function(e, t) {
				return X = "useLayoutEffect", L(), No(4, Ty, e, t);
			},
			useMemo: function(e, t) {
				X = "useMemo", L();
				var n = B.H;
				B.H = $y;
				try {
					return Go(e, t);
				} finally {
					B.H = n;
				}
			},
			useReducer: function(e, t, n) {
				X = "useReducer", L();
				var r = B.H;
				B.H = $y;
				try {
					return ro(e, t, n);
				} finally {
					B.H = r;
				}
			},
			useRef: function() {
				return X = "useRef", L(), Ja().memoizedState;
			},
			useState: function() {
				X = "useState", L();
				var e = B.H;
				B.H = $y;
				try {
					return ro($a);
				} finally {
					B.H = e;
				}
			},
			useDebugValue: function() {
				X = "useDebugValue", L();
			},
			useDeferredValue: function(e, t) {
				return X = "useDeferredValue", L(), Jo(e, t);
			},
			useTransition: function() {
				return X = "useTransition", L(), is();
			},
			useSyncExternalStore: function(e, t, n) {
				return X = "useSyncExternalStore", L(), ao(e, t, n);
			},
			useId: function() {
				return X = "useId", L(), Ja().memoizedState;
			},
			useFormState: function(e) {
				return X = "useFormState", L(), La(), ko(e);
			},
			useActionState: function(e) {
				return X = "useActionState", L(), ko(e);
			},
			useOptimistic: function(e, t) {
				return X = "useOptimistic", L(), _o(e, t);
			},
			useHostTransitionStatus: as,
			useMemoCache: Qa,
			useCacheRefresh: function() {
				return X = "useCacheRefresh", L(), Ja().memoizedState;
			},
			useEffectEvent: function(e) {
				return X = "useEffectEvent", L(), Lo(e);
			}
		}, Zy = {
			readContext: function(e) {
				return f(), hi(e);
			},
			use: function(e) {
				return d(), Za(e);
			},
			useCallback: function(e, t) {
				return X = "useCallback", d(), I(), Ho(e, t);
			},
			useContext: function(e) {
				return X = "useContext", d(), I(), hi(e);
			},
			useEffect: function(e, t) {
				return X = "useEffect", d(), I(), Po(e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return X = "useImperativeHandle", d(), I(), Bo(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				X = "useInsertionEffect", d(), I(), Mo(4, wy, e, t);
			},
			useLayoutEffect: function(e, t) {
				return X = "useLayoutEffect", d(), I(), Ro(e, t);
			},
			useMemo: function(e, t) {
				X = "useMemo", d(), I();
				var n = B.H;
				B.H = Zy;
				try {
					return Wo(e, t);
				} finally {
					B.H = n;
				}
			},
			useReducer: function(e, t, n) {
				X = "useReducer", d(), I();
				var r = B.H;
				B.H = Zy;
				try {
					return eo(e, t, n);
				} finally {
					B.H = r;
				}
			},
			useRef: function(e) {
				return X = "useRef", d(), I(), jo(e);
			},
			useState: function(e) {
				X = "useState", d(), I();
				var t = B.H;
				B.H = Zy;
				try {
					return po(e);
				} finally {
					B.H = t;
				}
			},
			useDebugValue: function() {
				X = "useDebugValue", d(), I();
			},
			useDeferredValue: function(e, t) {
				return X = "useDeferredValue", d(), I(), Ko(e, t);
			},
			useTransition: function() {
				return X = "useTransition", d(), I(), ns();
			},
			useSyncExternalStore: function(e, t, n) {
				return X = "useSyncExternalStore", d(), I(), io(e, t, n);
			},
			useId: function() {
				return X = "useId", d(), I(), os();
			},
			useFormState: function(e, t) {
				return X = "useFormState", d(), I(), To(e, t);
			},
			useActionState: function(e, t) {
				return X = "useActionState", d(), I(), To(e, t);
			},
			useOptimistic: function(e) {
				return X = "useOptimistic", d(), I(), mo(e);
			},
			useMemoCache: function(e) {
				return d(), Qa(e);
			},
			useHostTransitionStatus: as,
			useCacheRefresh: function() {
				return X = "useCacheRefresh", I(), ss();
			},
			useEffectEvent: function(e) {
				return X = "useEffectEvent", d(), I(), Io(e);
			}
		}, Qy = {
			readContext: function(e) {
				return f(), hi(e);
			},
			use: function(e) {
				return d(), Za(e);
			},
			useCallback: function(e, t) {
				return X = "useCallback", d(), L(), Uo(e, t);
			},
			useContext: function(e) {
				return X = "useContext", d(), L(), hi(e);
			},
			useEffect: function(e, t) {
				X = "useEffect", d(), L(), No(2048, Ey, e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return X = "useImperativeHandle", d(), L(), Vo(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				return X = "useInsertionEffect", d(), L(), No(4, wy, e, t);
			},
			useLayoutEffect: function(e, t) {
				return X = "useLayoutEffect", d(), L(), No(4, Ty, e, t);
			},
			useMemo: function(e, t) {
				X = "useMemo", d(), L();
				var n = B.H;
				B.H = Qy;
				try {
					return Go(e, t);
				} finally {
					B.H = n;
				}
			},
			useReducer: function(e, t, n) {
				X = "useReducer", d(), L();
				var r = B.H;
				B.H = Qy;
				try {
					return to(e, t, n);
				} finally {
					B.H = r;
				}
			},
			useRef: function() {
				return X = "useRef", d(), L(), Ja().memoizedState;
			},
			useState: function() {
				X = "useState", d(), L();
				var e = B.H;
				B.H = Qy;
				try {
					return to($a);
				} finally {
					B.H = e;
				}
			},
			useDebugValue: function() {
				X = "useDebugValue", d(), L();
			},
			useDeferredValue: function(e, t) {
				return X = "useDeferredValue", d(), L(), qo(e, t);
			},
			useTransition: function() {
				return X = "useTransition", d(), L(), rs();
			},
			useSyncExternalStore: function(e, t, n) {
				return X = "useSyncExternalStore", d(), L(), ao(e, t, n);
			},
			useId: function() {
				return X = "useId", d(), L(), Ja().memoizedState;
			},
			useFormState: function(e) {
				return X = "useFormState", d(), L(), Eo(e);
			},
			useActionState: function(e) {
				return X = "useActionState", d(), L(), Eo(e);
			},
			useOptimistic: function(e, t) {
				return X = "useOptimistic", d(), L(), ho(e, t);
			},
			useMemoCache: function(e) {
				return d(), Qa(e);
			},
			useHostTransitionStatus: as,
			useCacheRefresh: function() {
				return X = "useCacheRefresh", L(), Ja().memoizedState;
			},
			useEffectEvent: function(e) {
				return X = "useEffectEvent", d(), L(), Lo(e);
			}
		}, $y = {
			readContext: function(e) {
				return f(), hi(e);
			},
			use: function(e) {
				return d(), Za(e);
			},
			useCallback: function(e, t) {
				return X = "useCallback", d(), L(), Uo(e, t);
			},
			useContext: function(e) {
				return X = "useContext", d(), L(), hi(e);
			},
			useEffect: function(e, t) {
				X = "useEffect", d(), L(), No(2048, Ey, e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return X = "useImperativeHandle", d(), L(), Vo(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				return X = "useInsertionEffect", d(), L(), No(4, wy, e, t);
			},
			useLayoutEffect: function(e, t) {
				return X = "useLayoutEffect", d(), L(), No(4, Ty, e, t);
			},
			useMemo: function(e, t) {
				X = "useMemo", d(), L();
				var n = B.H;
				B.H = Qy;
				try {
					return Go(e, t);
				} finally {
					B.H = n;
				}
			},
			useReducer: function(e, t, n) {
				X = "useReducer", d(), L();
				var r = B.H;
				B.H = Qy;
				try {
					return ro(e, t, n);
				} finally {
					B.H = r;
				}
			},
			useRef: function() {
				return X = "useRef", d(), L(), Ja().memoizedState;
			},
			useState: function() {
				X = "useState", d(), L();
				var e = B.H;
				B.H = Qy;
				try {
					return ro($a);
				} finally {
					B.H = e;
				}
			},
			useDebugValue: function() {
				X = "useDebugValue", d(), L();
			},
			useDeferredValue: function(e, t) {
				return X = "useDeferredValue", d(), L(), Jo(e, t);
			},
			useTransition: function() {
				return X = "useTransition", d(), L(), is();
			},
			useSyncExternalStore: function(e, t, n) {
				return X = "useSyncExternalStore", d(), L(), ao(e, t, n);
			},
			useId: function() {
				return X = "useId", d(), L(), Ja().memoizedState;
			},
			useFormState: function(e) {
				return X = "useFormState", d(), L(), ko(e);
			},
			useActionState: function(e) {
				return X = "useActionState", d(), L(), ko(e);
			},
			useOptimistic: function(e, t) {
				return X = "useOptimistic", d(), L(), _o(e, t);
			},
			useMemoCache: function(e) {
				return d(), Qa(e);
			},
			useHostTransitionStatus: as,
			useCacheRefresh: function() {
				return X = "useCacheRefresh", L(), Ja().memoizedState;
			},
			useEffectEvent: function(e) {
				return X = "useEffectEvent", d(), L(), Lo(e);
			}
		};
		var e2 = {}, t2 = /* @__PURE__ */ new Set(), n2 = /* @__PURE__ */ new Set(), r2 = /* @__PURE__ */ new Set(), i2 = /* @__PURE__ */ new Set(), a2 = /* @__PURE__ */ new Set(), o2 = /* @__PURE__ */ new Set(), s2 = /* @__PURE__ */ new Set(), c2 = /* @__PURE__ */ new Set(), l2 = /* @__PURE__ */ new Set(), u2 = /* @__PURE__ */ new Set();
		Object.freeze(e2);
		var d2 = {
			enqueueSetState: function(e, t, n) {
				e = e._reactInternals;
				var r = Ql(e), i = ga(r);
				i.payload = t, n != null && (gs(n), i.callback = n), t = _a(e, i, r), t !== null && (Ci(r, "this.setState()", e), tu(t, e, r), va(t, e, r));
			},
			enqueueReplaceState: function(e, t, n) {
				e = e._reactInternals;
				var r = Ql(e), i = ga(r);
				i.tag = cy, i.payload = t, n != null && (gs(n), i.callback = n), t = _a(e, i, r), t !== null && (Ci(r, "this.replaceState()", e), tu(t, e, r), va(t, e, r));
			},
			enqueueForceUpdate: function(e, t) {
				e = e._reactInternals;
				var n = Ql(e), r = ga(n);
				r.tag = ly, t != null && (gs(t), r.callback = t), t = _a(e, r, n), t !== null && (Ci(n, "this.forceUpdate()", e), tu(t, e, n), va(t, e, n));
			}
		}, f2 = null, p2 = null, m2 = Error("This is not a real error. It's an implementation detail of React's selective hydration feature. If this leaks into userspace, it's a bug in React. Please file an issue."), h2 = !1, g2 = {}, _2 = {}, v2 = {}, y2 = {}, b2 = !1, x2 = {}, S2 = {}, C2 = {}, w2 = {
			dehydrated: null,
			treeContext: null,
			retryLane: 0,
			hydrationErrors: null
		}, T2 = !1, E2 = null;
		E2 = /* @__PURE__ */ new Set();
		var D2 = !1, O2 = null, k2 = null, A2 = 0, j2 = /* @__PURE__ */ new Map(), M2 = {}, N2 = 0, P2 = 1, F2 = 2, I2 = !1, L2 = !1, R2 = !1, z2 = !1, B2 = typeof WeakSet == "function" ? WeakSet : Set, V2 = null, H2 = null, U2 = null, W2 = !1, G2 = !1, K2 = !1, q2 = !1, J2 = null, Y2 = !1, X2 = null, Z2 = !1, Q2 = 8192, $2 = {
			getCacheForType: function(e) {
				var t = hi(v0), n = t.data.get(e);
				return n === void 0 && (n = e(), t.data.set(e, n)), n;
			},
			cacheSignal: function() {
				return hi(v0).controller.signal;
			},
			getOwner: function() {
				return mh;
			}
		};
		if (typeof Symbol == "function" && Symbol.for) {
			var e4 = Symbol.for;
			e4("selector.component"), e4("selector.has_pseudo_class"), e4("selector.role"), e4("selector.test_id"), e4("selector.text");
		}
		var t4 = [], n4 = typeof WeakMap == "function" ? WeakMap : Map, r4 = 0, i4 = 2, a4 = 4, o4 = 0, s4 = 1, c4 = 2, l4 = 3, u4 = 4, d4 = 6, f4 = 5, Z = r4, p4 = null, Q = null, $ = 0, m4 = 0, h4 = 1, g4 = 2, _4 = 3, v4 = 4, y4 = 5, b4 = 6, x4 = 7, S4 = 8, C4 = 9, w4 = m4, T4 = null, E4 = !1, D4 = !1, O4 = !1, k4 = 0, A4 = o4, j4 = 0, M4 = 0, N4 = 0, P4 = 0, F4 = 0, I4 = null, L4 = null, R4 = !1, z4 = 0, B4 = 0, V4 = 300, H4 = 1e400, U4 = 500, W4 = null, G4 = null, K4 = null, q4 = 0, J4 = 1, Y4 = 2, X4 = 3, Z4 = 0, Q4 = 1, $4 = 2, e3 = 3, t3 = 4, n3 = 5, r3 = 0, i3 = null, a3 = null, o3 = 0, s3 = 0, c3 = -0, l3 = null, u3 = null, d3 = null, f3 = null, p3 = null, m3 = null, h3 = q4, g3 = null, _3 = 50, v3 = 0, y3 = null, b3 = !1, x3 = !1, S3 = 50, C3 = 0, w3 = null, T3 = !1, E3 = !1, D3 = null, O3 = !1, k3 = /* @__PURE__ */ new Set(), A3 = {}, j3 = null, M3 = null, N3 = !1, P3 = !1, F3 = !1, I3 = !1, L3 = 0, R3 = {};
		(function() {
			for (var e = 0; e < l1.length; e++) {
				var t = l1[e], n = t.toLowerCase();
				t = t[0].toUpperCase() + t.slice(1), er(n, "on" + t);
			}
			er(t1, "onAnimationEnd"), er(n1, "onAnimationIteration"), er(r1, "onAnimationStart"), er("dblclick", "onDoubleClick"), er("focusin", "onFocus"), er("focusout", "onBlur"), er(i1, "onTransitionRun"), er(a1, "onTransitionStart"), er(o1, "onTransitionCancel"), er(s1, "onTransitionEnd");
		})(), lt("onMouseEnter", ["mouseout", "mouseover"]), lt("onMouseLeave", ["mouseout", "mouseover"]), lt("onPointerEnter", ["pointerout", "pointerover"]), lt("onPointerLeave", ["pointerout", "pointerover"]), ct("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), ct("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), ct("onBeforeInput", [
			"compositionend",
			"keypress",
			"textInput",
			"paste"
		]), ct("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), ct("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), ct("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
		var z3 = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), B3 = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(z3)), V3 = "_reactListening" + Math.random().toString(36).slice(2), H3 = !1, U3 = !1, W3 = !1, G3 = !1, K3 = !1, q3 = !1, J3 = !1, Y3 = {}, X3 = /\r\n?/g, Z3 = /\u0000|\uFFFD/g, Q3 = "http://www.w3.org/1999/xlink", $3 = "http://www.w3.org/XML/1998/namespace", e6 = {}, t6 = "javascript:throw new Error('React form unexpectedly submitted.')", n6 = "suppressHydrationWarning", r6 = "&", i6 = "/&", a6 = "$", o6 = "/$", s6 = "$?", c6 = "$~", l6 = "$!", u6 = "html", d6 = "body", f6 = "head", p6 = "F!", m6 = "F", h6 = "loading", g6 = "style", _6 = 0, v6 = 1, y6 = 2, b6 = null, x6 = null, S6 = !1, C6 = {
			dialog: !0,
			webview: !0
		}, w6 = null, T6 = void 0, E6 = typeof setTimeout == "function" ? setTimeout : void 0, D6 = typeof clearTimeout == "function" ? clearTimeout : void 0, O6 = -1, k6 = typeof Promise == "function" ? Promise : void 0, A6 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : E6, j6 = typeof queueMicrotask == "function" ? queueMicrotask : k6 === void 0 ? E6 : function(e) {
			return k6.resolve(null).then(e).catch(tf);
		}, M6 = 500;
		Af.prototype.animate = function(e, t) {
			return t = typeof t == "number" ? { duration: t } : z({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
		}, Af.prototype.getAnimations = function() {
			for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), r = [], i = 0; i < n.length; i++) {
				var a = n[i].effect;
				a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
			}
			return r;
		}, Af.prototype.getComputedStyle = function() {
			return getComputedStyle(this._scope, this._selector);
		}, Mf.prototype.addEventListener = function(e, t, n) {
			var r = null, i = null;
			if (!(n != null && typeof n != "boolean" && (r = n.signal || null, r !== null && r.aborted))) {
				this._eventListeners === null && (this._eventListeners = []);
				var a = this._eventListeners;
				if (Lf(a, e, t, n) === -1) {
					var o = this, s = t;
					n != null && typeof n != "boolean" && !0 === n.once && (s = function(r) {
						o.removeEventListener(e, t, n), typeof t == "function" ? t.call(this, r) : t.handleEvent(r);
					}), r !== null && (i = o.removeEventListener.bind(o, e, t, n), r.addEventListener("abort", i, { once: !0 }), i = r.removeEventListener.bind(r, "abort", i)), r = Ff(n), a.push({
						type: e,
						listener: t,
						optionsOrUseCapture: n,
						attachedListener: s,
						cleanup: i
					}), S(this._fragmentFiber, Nf, e, s, r);
				}
				this._eventListeners = a;
			}
		}, Mf.prototype.removeEventListener = function(e, t, n) {
			var r = this._eventListeners;
			if (r !== null && (t = Lf(r, e, t, n), t !== -1)) {
				var i = r[t];
				n = i.attachedListener;
				var a = i.cleanup;
				i = Ff(i.optionsOrUseCapture), S(this._fragmentFiber, Pf, e, n, i), r.splice(t, 1), a !== null && a();
			}
		}, Mf.prototype.dispatchEvent = function(e) {
			var t = ae(this._fragmentFiber);
			if (t === null) return !0;
			t = w(t);
			var n = this._eventListeners;
			if (n !== null && 0 < n.length || !e.bubbles) {
				var r = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
				if (n) for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.addEventListener(a.type, a.attachedListener, Ff(a.optionsOrUseCapture));
				}
				if (t.appendChild(r), e = r.dispatchEvent(e), n) for (i = 0; i < n.length; i++) a = n[i], r.removeEventListener(a.type, a.attachedListener, Ff(a.optionsOrUseCapture));
				return t.removeChild(r), e;
			}
			return t.dispatchEvent(e);
		}, Mf.prototype.focus = function(e) {
			C(this._fragmentFiber.child, !0, Rf, e, void 0, void 0);
		}, Mf.prototype.focusLast = function(e) {
			var t = [];
			C(this._fragmentFiber.child, !0, zf, t, void 0, void 0);
			for (var n = t.length - 1; 0 <= n && !Rf(t[n], e); n--);
		}, Mf.prototype.blur = function() {
			var e = ae(this._fragmentFiber);
			e !== null && (e = w(e), e = Kd(e).activeElement, e !== null && S(this._fragmentFiber, Bf, e));
		}, Mf.prototype.observeUsing = function(e) {
			var t = !1, n = !1;
			S(this._fragmentFiber, function(e) {
				if (e.tag === 6) t = !0;
				else return n = !0;
				return !1;
			}), t && !n && console.error("observeUsing() was called on a FragmentInstance with only text children. Observers do not work on text nodes."), this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), S(this._fragmentFiber, Vf, e);
		}, Mf.prototype.unobserveUsing = function(e) {
			var t = this._observers;
			if (t !== null && t.has(e)) {
				t.delete(e), S(this._fragmentFiber, Hf, e);
				for (var n = t = 0; n < N6.length; n++) {
					var r = N6[n];
					r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : N6[t++] = r;
				}
				N6.length = t;
			} else console.error("You are calling unobserveUsing() with an observer that is not being observed with this fragment instance. First attach the observer with observeUsing()");
		};
		var N6 = [], P6 = !1;
		Mf.prototype.getClientRects = function() {
			var e = [];
			return S(this._fragmentFiber, Wf, e), e;
		}, Mf.prototype.getRootNode = function(e) {
			var t = ae(this._fragmentFiber);
			return t === null ? this : w(t).getRootNode(e);
		}, Mf.prototype.compareDocumentPosition = function(e) {
			var t = ae(this._fragmentFiber);
			if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
			var n = [];
			S(this._fragmentFiber, zf, n);
			var r = w(t);
			if (n.length === 0) {
				if (t = r, oe(this._fragmentFiber)) {
					e: {
						for (n = this._fragmentFiber.return; n !== null;) {
							if (n.tag === 4) {
								n = n.stateNode.containerInfo;
								break e;
							}
							if (n.tag === 3 || n.tag === 5 || n.tag === 27) break;
							n = n.return;
						}
						n = null;
					}
					n != null && (t = n);
				}
				n = this._fragmentFiber;
				var i = r = t.compareDocumentPosition(e);
				return t === e ? i = Node.DOCUMENT_POSITION_CONTAINS : r & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = se(n)[1], n === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = w(n).compareDocumentPosition(e), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
			}
			t = w(n[0]), i = w(n[n.length - 1]);
			var a = oe(this._fragmentFiber) ? t.parentElement : r;
			if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
			r = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, a = a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
			var o = t.compareDocumentPosition(e), s = i.compareDocumentPosition(e), c = o & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
			return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Gf(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}, Mf.prototype.scrollIntoView = function(e) {
			if (typeof e == "object") throw Error("FragmentInstance.scrollIntoView() does not support scrollIntoViewOptions. Use the alignToTop boolean instead.");
			var t = [];
			S(this._fragmentFiber, zf, t);
			var n = !1 !== e;
			if (t.length === 0) {
				var r = se(this._fragmentFiber);
				if (r = n ? r[1] || r[0] || ae(this._fragmentFiber) : r[0] || r[1], r === null) return;
				if (r.tag === 6) {
					e = w(r), Kf(e, n);
					return;
				}
				if (r = w(r), r.nodeType !== 9) {
					if (r.nodeType === 11) {
						n = "host" in r ? r.host : null, n === null ? console.warn("You are attempting to scroll a FragmentInstance that is only mounted inside a detached DocumentFragment. No scroll was performed.") : n.scrollIntoView(e);
						return;
					}
					r.scrollIntoView(e);
				}
			}
			for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
				var i = t[r];
				i.tag === 6 ? (i = w(i), Kf(i, n)) : w(i).scrollIntoView(e), r += n ? -1 : 1;
			}
		};
		var F6 = null, I6 = 0, L6 = 1, R6 = 2, z6 = 3, B6 = 4, V6 = /* @__PURE__ */ new Map(), H6 = /* @__PURE__ */ new Set(), U6 = qm.d;
		qm.d = {
			f: function() {
				var e = U6.f(), t = ou();
				return e || t;
			},
			r: function(e) {
				var t = rt(e);
				t !== null && t.tag === 5 && t.type === "form" ? ts(t) : U6.r(e);
			},
			D: function(e) {
				U6.D(e), yp("dns-prefetch", e, null);
			},
			C: function(e, t) {
				U6.C(e, t), yp("preconnect", e, t);
			},
			L: function(e, t, n) {
				U6.L(e, t, n);
				var r = W6;
				if (r && e && t) {
					var i = "link[rel=\"preload\"][as=\"" + St(t) + "\"]";
					t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + St(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + St(n.imageSizes) + "\"]")) : i += "[href=\"" + St(e) + "\"]";
					var a = i;
					switch (t) {
						case "style":
							a = Sp(e);
							break;
						case "script": a = Ep(e);
					}
					if (!(V6.has(a) || (e = z({
						rel: "preload",
						href: t === "image" && n && n.imageSrcSet ? void 0 : e,
						as: t
					}, n), V6.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(Cp(a)) || t === "script" && r.querySelector(Dp(a))))) {
						var o = r.createElement("link");
						Md(o, "link", e), t === "style" && (o[$h] = !0, o.onload = o.onerror = function() {
							st(o);
						}), ot(o), r.head.appendChild(o);
					}
				}
			},
			m: function(e, t) {
				U6.m(e, t);
				var n = W6;
				if (n && e) {
					var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + St(r) + "\"][href=\"" + St(e) + "\"]", a = i;
					switch (r) {
						case "audioworklet":
						case "paintworklet":
						case "serviceworker":
						case "sharedworker":
						case "worker":
						case "script": a = Ep(e);
					}
					if (!V6.has(a) && (e = z({
						rel: "modulepreload",
						href: e
					}, t), V6.set(a, e), n.querySelector(i) === null)) {
						switch (r) {
							case "audioworklet":
							case "paintworklet":
							case "serviceworker":
							case "sharedworker":
							case "worker":
							case "script": if (n.querySelector(Dp(a))) return;
						}
						r = n.createElement("link"), Md(r, "link", e), ot(r), n.head.appendChild(r);
					}
				}
			},
			X: function(e, t) {
				U6.X(e, t);
				var n = W6;
				if (n && e) {
					var r = at(n).hoistableScripts, i = Ep(e), a = r.get(i);
					a || (a = n.querySelector(Dp(i)), a || (e = z({
						src: e,
						async: !0
					}, t), (t = V6.get(i)) && jp(e, t), a = n.createElement("script"), ot(a), Md(a, "link", e), n.head.appendChild(a)), a = {
						type: "script",
						instance: a,
						count: 1,
						state: null
					}, r.set(i, a));
				}
			},
			S: function(e, t, n) {
				U6.S(e, t, n);
				var r = W6;
				if (r && e) {
					var i = at(r).hoistableStyles, a = Sp(e);
					t ||= "default";
					var o = i.get(a);
					if (!o) {
						var s = {
							loading: I6,
							preload: null
						};
						if (o = r.querySelector(Cp(a))) s.loading = L6 | B6;
						else {
							e = z({
								rel: "stylesheet",
								href: e,
								"data-precedence": t
							}, n), (n = V6.get(a)) && Ap(e, n);
							var c = o = r.createElement("link");
							ot(c), Md(c, "link", e), c._p = new Promise(function(e, t) {
								c.onload = e, c.onerror = t;
							}), c.addEventListener("load", function() {
								s.loading |= L6;
							}), c.addEventListener("error", function() {
								s.loading |= R6;
							}), s.loading |= B6, kp(o, t, r);
						}
						o = {
							type: "stylesheet",
							instance: o,
							count: 1,
							state: s
						}, i.set(a, o);
					}
				}
			},
			M: function(e, t) {
				U6.M(e, t);
				var n = W6;
				if (n && e) {
					var r = at(n).hoistableScripts, i = Ep(e), a = r.get(i);
					a || (a = n.querySelector(Dp(i)), a || (e = z({
						src: e,
						async: !0,
						type: "module"
					}, t), (t = V6.get(i)) && jp(e, t), a = n.createElement("script"), ot(a), Md(a, "link", e), n.head.appendChild(a)), a = {
						type: "script",
						instance: a,
						count: 1,
						state: null
					}, r.set(i, a));
				}
			}
		};
		var W6 = typeof document > "u" ? null : document, G6 = null, K6 = 6e4, q6 = 800, J6 = 500, Y6 = 0, X6 = null, Z6 = null, Q6 = Jm, $6 = {
			$$typeof: Nm,
			Provider: null,
			Consumer: null,
			_currentValue: Q6,
			_currentValue2: Q6,
			_threadCount: 0
		}, eb = "%c%s%c", tb = "background: #e6e6e6;background: light-dark(rgba(0,0,0,0.1), rgba(255,255,255,0.25));color: #000000;color: light-dark(#000000, #ffffff);border-radius: 2px", nb = "", rb = " ", ib = Function.prototype.bind, ab = !1, ob = null, sb = null, cb = null, lb = null, ub = null, db = null, fb = null, pb = null, mb = null, hb = null;
		ob = function(e, r, i, a) {
			r = t(e, r), r !== null && (i = n(r.memoizedState, i, 0, a), r.memoizedState = i, r.baseState = i, e.memoizedProps = z({}, e.memoizedProps), i = Tr(e, 2), i !== null && tu(i, e, 2));
		}, sb = function(e, n, r) {
			n = t(e, n), n !== null && (r = o(n.memoizedState, r, 0), n.memoizedState = r, n.baseState = r, e.memoizedProps = z({}, e.memoizedProps), r = Tr(e, 2), r !== null && tu(r, e, 2));
		}, cb = function(e, n, i, a) {
			n = t(e, n), n !== null && (i = r(n.memoizedState, i, a), n.memoizedState = i, n.baseState = i, e.memoizedProps = z({}, e.memoizedProps), i = Tr(e, 2), i !== null && tu(i, e, 2));
		}, lb = function(e, t, r) {
			e.pendingProps = n(e.memoizedProps, t, 0, r), e.alternate && (e.alternate.pendingProps = e.pendingProps), t = Tr(e, 2), t !== null && tu(t, e, 2);
		}, ub = function(e, t) {
			e.pendingProps = o(e.memoizedProps, t, 0), e.alternate && (e.alternate.pendingProps = e.pendingProps), t = Tr(e, 2), t !== null && tu(t, e, 2);
		}, db = function(e, t, n) {
			e.pendingProps = r(e.memoizedProps, t, n), e.alternate && (e.alternate.pendingProps = e.pendingProps), t = Tr(e, 2), t !== null && tu(t, e, 2);
		}, fb = function(e) {
			var t = Tr(e, 2);
			t !== null && tu(t, e, 2);
		}, pb = function(e) {
			var t = He(), n = Tr(e, t);
			n !== null && tu(n, e, t);
		}, mb = function(e) {
			u = e;
		}, hb = function(e) {
			c = e;
		};
		var gb = !0, _b = null, vb = !1, yb = null, bb = null, xb = null, Sb = /* @__PURE__ */ new Map(), Cb = /* @__PURE__ */ new Map(), wb = [], Tb = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" "), Eb = null;
		if (ym.prototype.render = vm.prototype.render = function(e) {
			var t = this._internalRoot;
			if (t === null) throw Error("Cannot update an unmounted root.");
			var n = arguments;
			typeof n[1] == "function" ? console.error("does not support the second callback argument. To execute a side effect after rendering, declare it in a component body with useEffect().") : b(n[1]) ? console.error("You passed a container to the second argument of root.render(...). You don't need to pass it again since you already passed it to create the root.") : n[1] !== void 0 && console.error("You passed a second argument to root.render(...) but it only accepts one argument."), n = e;
			var r = t.current;
			Yp(r, Ql(r), n, t, null, null);
		}, ym.prototype.unmount = vm.prototype.unmount = function() {
			var e = arguments;
			if (typeof e[0] == "function" && console.error("does not support a callback argument. To execute a side effect after rendering, declare it in a component body with useEffect()."), e = this._internalRoot, e !== null) {
				this._internalRoot = null;
				var t = e.containerInfo;
				(Z & (i4 | a4)) !== r4 && console.error("Attempted to synchronously unmount a root while React was already rendering. React cannot finish unmounting the root until the current render has completed, which may lead to a race condition."), Yp(e.current, 2, null, e, null, null), ou(), t[qh] = null;
			}
		}, ym.prototype.unstable_scheduleHydration = function(e) {
			if (e) {
				var t = $e();
				e = {
					blockedOn: null,
					target: e,
					priority: t
				};
				for (var n = 0; n < wb.length && t !== 0 && t < wb[n].priority; n++);
				wb.splice(n, 0, e), n === 0 && um(e);
			}
		}, (function() {
			var e = Sm.version;
			if (e !== "19.3.1") throw Error("Incompatible React versions: The \"react\" and \"react-dom\" packages must have the exact same version. Instead got:\n  - react:      " + (e + "\n  - react-dom:  19.3.1\nLearn more: https://react.dev/warnings/version-mismatch"));
		})(), typeof Map == "function" && Map.prototype != null && typeof Map.prototype.forEach == "function" && typeof Set == "function" && Set.prototype != null && typeof Set.prototype.clear == "function" && typeof Set.prototype.forEach == "function" || console.error("React depends on Map and Set built-in types. Make sure that you load a polyfill in older browsers. https://react.dev/link/react-polyfills"), qm.findDOMNode = function(e) {
			var t = e._reactInternals;
			if (t === void 0) throw typeof e.render == "function" ? Error("Unable to find node on an unmounted component.") : (e = Object.keys(e).join(","), Error("Argument appears to not be a ReactComponent. Keys: " + e));
			return e = re(t), e = e === null ? null : ie(e), e = e === null ? null : e.stateNode, e;
		}, !(function() {
			var e = {
				bundleType: 1,
				version: "19.3.1",
				rendererPackageName: "react-dom",
				currentDispatcherRef: B,
				reconcilerVersion: "19.3.1"
			};
			return e.overrideHookState = ob, e.overrideHookStateDeletePath = sb, e.overrideHookStateRenamePath = cb, e.overrideProps = lb, e.overridePropsDeletePath = ub, e.overridePropsRenamePath = db, e.scheduleUpdate = fb, e.scheduleRetry = pb, e.setErrorHandler = mb, e.setSuspenseHandler = hb, e.scheduleRefresh = v, e.scheduleRoot = _, e.setRefreshHandler = y, e.getCurrentFiber = em, F(e);
		})() && t_ && window.top === window.self && (-1 < navigator.userAgent.indexOf("Chrome") && navigator.userAgent.indexOf("Edge") === -1 || -1 < navigator.userAgent.indexOf("Firefox"))) {
			var Db = window.location.protocol;
			/^(https?|file):$/.test(Db) && console.info("%cDownload the React DevTools for a better development experience: https://react.dev/link/react-devtools" + (Db === "file:" ? "\nYou might need to use a local HTTP server (instead of file://): https://react.dev/link/react-devtools-faq" : ""), "font-weight:bold");
		}
		e.createRoot = function(e, t) {
			if (!b(e)) throw Error("Target container is not a DOM element.");
			bm(e);
			var n = !1, r = "", i = xs, a = Ss, o = Cs;
			return t != null && (t.hydrate ? console.warn("hydrate through createRoot is deprecated. Use ReactDOMClient.hydrateRoot(container, <App />) instead.") : typeof t == "object" && t && t.$$typeof === Dm && console.error("You passed a JSX element to createRoot. You probably meant to call root.render instead. Example usage:\n\n  let root = createRoot(domContainer);\n  root.render(<App />);"), !0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (a = t.onCaughtError), t.onRecoverableError !== void 0 && (o = t.onRecoverableError)), t = qp(e, 1, !1, null, null, n, r, null, i, a, o, _m), e[qh] = t.current, md(e), new vm(t);
		}, e.hydrateRoot = function(e, t, n) {
			if (!b(e)) throw Error("Target container is not a DOM element.");
			bm(e), t === void 0 && console.error("Must provide initial children as second argument to hydrateRoot. Example usage: hydrateRoot(domContainer, <App />)");
			var r = !1, i = "", a = xs, o = Ss, s = Cs, c = null;
			return n != null && (!0 === n.unstable_strictMode && (r = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onUncaughtError !== void 0 && (a = n.onUncaughtError), n.onCaughtError !== void 0 && (o = n.onCaughtError), n.onRecoverableError !== void 0 && (s = n.onRecoverableError), n.formState !== void 0 && (c = n.formState)), t = qp(e, 1, !0, t, n ?? null, r, i, c, a, o, s, _m), t.context = Jp(null), n = t.current, r = Ql(n), r = Ye(r), i = ga(r), i.callback = null, _a(n, i, r), Ci(r, "hydrateRoot()", null), n = r, t.current.lanes = n, We(t, n), $u(t), e[qh] = t.current, md(e), new ym(t);
		}, e.version = "19.3.1", typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
	})();
})), d = /* @__PURE__ */ n(((e, t) => {
	t.exports = u();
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
}, g = (/* @__PURE__ */ new Date()).toISOString(), _ = class {
	mode = "mock";
	revision = 0;
	note = "";
	configuration = {
		schemaVersion: 3,
		diagnosticNote: "",
		activeProfileId: "default",
		profiles: { default: v() }
	};
	listeners = /* @__PURE__ */ new Set();
	states = {
		"light.phase_zero_test": {
			entity_id: "light.phase_zero_test",
			state: "off",
			attributes: {
				friendly_name: "Mock Phase Zero Light",
				supported_color_modes: ["onoff"]
			},
			last_changed: g,
			last_updated: g
		},
		"light.unavailable_fixture": {
			entity_id: "light.unavailable_fixture",
			state: "unavailable",
			attributes: {
				friendly_name: "Unavailable fixture",
				supported_color_modes: ["brightness"]
			},
			last_changed: g,
			last_updated: g
		},
		"light.advanced_fixture": {
			entity_id: "light.advanced_fixture",
			state: "on",
			attributes: {
				friendly_name: "Advanced colour light",
				supported_color_modes: ["color_temp", "rgb"],
				brightness: 128,
				min_color_temp_kelvin: 2e3,
				max_color_temp_kelvin: 6500,
				color_temp_kelvin: 3e3,
				rgb_color: [
					255,
					128,
					64
				],
				effect: "None",
				effect_list: ["None", "Pulse"]
			},
			last_changed: g,
			last_updated: g
		},
		"sensor.mock_temperature": {
			entity_id: "sensor.mock_temperature",
			state: "22.4",
			attributes: {
				friendly_name: "Mock Temperature",
				unit_of_measurement: "°C"
			},
			last_changed: g,
			last_updated: g
		},
		"sensor.entry_battery": {
			entity_id: "sensor.entry_battery",
			state: "68",
			attributes: {
				friendly_name: "Entry sensor battery",
				device_class: "battery",
				unit_of_measurement: "%"
			},
			last_changed: g,
			last_updated: g
		},
		"climate.living_room": {
			entity_id: "climate.living_room",
			state: "heat",
			attributes: {
				friendly_name: "Living room",
				current_temperature: 21.5,
				temperature: 22,
				min_temp: 7,
				max_temp: 35,
				target_temp_step: .5,
				temperature_unit: "°C"
			},
			last_changed: g,
			last_updated: g
		},
		"scene.evening": {
			entity_id: "scene.evening",
			state: "scening",
			attributes: { friendly_name: "Evening" },
			last_changed: g,
			last_updated: g
		},
		"switch.garden_pump": {
			entity_id: "switch.garden_pump",
			state: "off",
			attributes: { friendly_name: "Garden pump" },
			last_changed: g,
			last_updated: g
		},
		"camera.front_door": {
			entity_id: "camera.front_door",
			state: "unavailable",
			attributes: {
				friendly_name: "Front door",
				entity_picture: null
			},
			last_changed: g,
			last_updated: g
		}
	};
	getStates() {
		return Object.values(this.states);
	}
	getEntity(e) {
		return this.states[e];
	}
	async refreshEntity(e) {
		return this.states[e];
	}
	async getRegistries() {
		return {
			entities: Object.keys(this.states).map((e) => ({ entity_id: e })),
			devices: [{ id: "mock-device" }],
			areas: [{ area_id: "mock-room" }],
			floors: [{ floor_id: "mock-floor" }],
			labels: [{ label_id: "mock-label" }],
			errors: {}
		};
	}
	async getInfo() {
		return {
			version: "0.4.19-mock",
			authenticated: !1,
			userId: "mock-user",
			isAdmin: !0,
			phase: 4
		};
	}
	async getConfiguration() {
		return {
			schemaVersion: 3,
			revision: this.revision,
			configuration: structuredClone(this.configuration)
		};
	}
	async saveDiagnosticNote(e, t) {
		if (e !== this.revision) throw Error("Mock revision conflict");
		return this.revision += 1, this.note = t, this.configuration = {
			...this.configuration,
			diagnosticNote: t
		}, this.getConfiguration();
	}
	async saveConfiguration(e, t) {
		if (e !== this.revision) throw Error("Mock revision conflict");
		return this.revision += 1, this.note = t.diagnosticNote, this.configuration = structuredClone(t), this.getConfiguration();
	}
	async callService(e) {
		let t = e.target?.entity_id, n = Array.isArray(t) ? t[0] : t, r = n ? this.states[n] : void 0;
		if (!n || !r) return {
			success: !1,
			error: "Mock target is unavailable"
		};
		if (e.domain === "light" && n.startsWith("light.") && ["turn_on", "turn_off"].includes(e.service)) r.state = e.service === "turn_on" ? "on" : "off", typeof e.data?.brightness_pct == "number" && (r.attributes.brightness = Math.round(e.data.brightness_pct * 2.55)), typeof e.data?.color_temp_kelvin == "number" && (r.attributes.color_temp_kelvin = e.data.color_temp_kelvin), Array.isArray(e.data?.rgb_color) && (r.attributes.rgb_color = e.data.rgb_color), typeof e.data?.effect == "string" && (r.attributes.effect = e.data.effect);
		else if (e.domain === "climate" && n.startsWith("climate.") && e.service === "set_temperature" && typeof e.data?.temperature == "number") r.attributes.temperature = e.data.temperature;
		else if (e.domain === "scene" && n.startsWith("scene.") && e.service === "turn_on") r.state = (/* @__PURE__ */ new Date()).toISOString();
		else return {
			success: !1,
			error: "Unsupported mock service"
		};
		return r.last_updated = (/* @__PURE__ */ new Date()).toISOString(), this.listeners.forEach((e) => e()), { success: !0 };
	}
	subscribe(e) {
		return this.listeners.add(e), () => this.listeners.delete(e);
	}
};
function v() {
	return {
		id: "default",
		name: "Home",
		newDevicePolicy: "ask",
		discoveryInitialized: !1,
		knownEntities: [],
		entityOverrides: {},
		entityReferences: {},
		groups: [],
		apps: {},
		appearance: {
			wallpaper: "default-blue",
			iconSize: "medium",
			showLabels: !0,
			badgesEnabled: !0,
			badgeApps: {}
		},
		homeScreen: {
			pages: [{
				id: "main",
				name: "Home",
				items: []
			}],
			dock: []
		},
		controlCentre: { items: [] }
	};
}
// node_modules/react/cjs/react-jsx-runtime.development.js
var y = /* @__PURE__ */ n(((e) => {
	(function() {
		function t(e) {
			if (e == null) return null;
			if (typeof e == "function") return e.$$typeof === oe ? null : e.displayName || e.name || null;
			if (typeof e == "string") return e;
			switch (e) {
				case v: return "Fragment";
				case b: return "Profiler";
				case y: return "StrictMode";
				case ne: return "Suspense";
				case re: return "SuspenseList";
				case C: return "Activity";
				case ae: return "ViewTransition";
			}
			if (typeof e == "object") switch (typeof e.tag == "number" && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), e.$$typeof) {
				case _: return "Portal";
				case ee: return e.displayName || "Context";
				case x: return (e._context.displayName || "Context") + ".Consumer";
				case te:
					var n = e.render;
					return e = e.displayName, e ||= (e = n.displayName || n.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
				case ie: return n = e.displayName || null, n === null ? t(e.type) || "Memo" : n;
				case S:
					n = e._payload, e = e._init;
					try {
						return t(e(n));
					} catch {}
			}
			return null;
		}
		function n(e) {
			return "" + e;
		}
		function r(e) {
			try {
				n(e);
				var t = !1;
			} catch {
				t = !0;
			}
			if (t) {
				t = console;
				var r = t.error, i = typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
				return r.call(t, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", i), n(e);
			}
		}
		function i(e) {
			if (e === v) return "<>";
			if (typeof e == "object" && e && e.$$typeof === S) return "<...>";
			try {
				var n = t(e);
				return n ? "<" + n + ">" : "<...>";
			} catch {
				return "<...>";
			}
		}
		function o() {
			var e = se.A;
			return e === null ? null : e.getOwner();
		}
		function s() {
			return Error("react-stack-top-frame");
		}
		function c(e) {
			if (ce.call(e, "key")) {
				var t = Object.getOwnPropertyDescriptor(e, "key").get;
				if (t && t.isReactWarning) return !1;
			}
			return e.key !== void 0;
		}
		function l(e, t) {
			function n() {
				ue || (ue = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", t));
			}
			n.isReactWarning = !0, Object.defineProperty(e, "key", {
				get: n,
				configurable: !0
			});
		}
		function u() {
			var e = t(this.type);
			return de[e] || (de[e] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release.")), e = this.props.ref, e === void 0 ? null : e;
		}
		function d(e, t, n, r, i, a) {
			var o = n.ref;
			return e = {
				$$typeof: g,
				type: e,
				key: t,
				props: n,
				_owner: r
			}, (o === void 0 ? null : o) === null ? Object.defineProperty(e, "ref", {
				enumerable: !1,
				value: null
			}) : Object.defineProperty(e, "ref", {
				enumerable: !1,
				get: u
			}), e._store = {}, Object.defineProperty(e._store, "validated", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: 0
			}), Object.defineProperty(e, "_debugInfo", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: null
			}), Object.defineProperty(e, "_debugStack", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: i
			}), Object.defineProperty(e, "_debugTask", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: a
			}), Object.freeze && (Object.freeze(e.props), Object.freeze(e)), e;
		}
		function f(e, n, i, a, s, u) {
			var f = n.children;
			if (f !== void 0) {
				if (a) {
					if (w(f)) {
						for (a = 0; a < f.length; a++) p(f[a]);
						Object.freeze && Object.freeze(f);
					} else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
				} else p(f);
			}
			if (ce.call(n, "key")) {
				f = t(e);
				var m = Object.keys(n).filter(function(e) {
					return e !== "key";
				});
				a = 0 < m.length ? "{key: someKey, " + m.join(": ..., ") + ": ...}" : "{key: someKey}", me[f + a] || (m = 0 < m.length ? "{" + m.join(": ..., ") + ": ...}" : "{}", console.error("A props object containing a \"key\" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />", a, f, m, f), me[f + a] = !0);
			}
			if (f = null, i !== void 0 && (r(i), f = "" + i), c(n) && (r(n.key), f = "" + n.key), "key" in n) for (var h in i = {}, n) h !== "key" && (i[h] = n[h]);
			else i = n;
			return f && l(i, typeof e == "function" ? e.displayName || e.name || "Unknown" : e), d(e, f, i, o(), s, u);
		}
		function p(e) {
			m(e) ? e._store && (e._store.validated = 1) : typeof e == "object" && e && e.$$typeof === S && (e._payload.status === "fulfilled" ? m(e._payload.value) && e._payload.value._store && (e._payload.value._store.validated = 1) : e._store && (e._store.validated = 1));
		}
		function m(e) {
			return typeof e == "object" && !!e && e.$$typeof === g;
		}
		var h = a(), g = Symbol.for("react.transitional.element"), _ = Symbol.for("react.portal"), v = Symbol.for("react.fragment"), y = Symbol.for("react.strict_mode"), b = Symbol.for("react.profiler"), x = Symbol.for("react.consumer"), ee = Symbol.for("react.context"), te = Symbol.for("react.forward_ref"), ne = Symbol.for("react.suspense"), re = Symbol.for("react.suspense_list"), ie = Symbol.for("react.memo"), S = Symbol.for("react.lazy"), C = Symbol.for("react.activity"), ae = Symbol.for("react.view_transition"), oe = Symbol.for("react.client.reference"), se = h.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ce = Object.prototype.hasOwnProperty, w = Array.isArray, le = console.createTask ? console.createTask : function() {
			return null;
		};
		h = { react_stack_bottom_frame: function(e) {
			return e();
		} };
		var ue, de = {}, fe = h.react_stack_bottom_frame.bind(h, s)(), pe = le(i(s)), me = {};
		e.Fragment = v, e.jsx = function(e, t, n) {
			var r = 1e4 > se.recentlyCreatedOwnerStacks++;
			if (r) {
				var a = Error.stackTraceLimit;
				Error.stackTraceLimit = 10;
				var o = Error("react-stack-top-frame");
				Error.stackTraceLimit = a;
			} else o = fe;
			return f(e, t, n, !1, o, r ? le(i(e)) : pe);
		}, e.jsxs = function(e, t, n) {
			var r = 1e4 > se.recentlyCreatedOwnerStacks++;
			if (r) {
				var a = Error.stackTraceLimit;
				Error.stackTraceLimit = 10;
				var o = Error("react-stack-top-frame");
				Error.stackTraceLimit = a;
			} else o = fe;
			return f(e, t, n, !0, o, r ? le(i(e)) : pe);
		};
	})();
})), b = /* @__PURE__ */ n(((e, t) => {
	t.exports = y();
})), x = b(), ee = class extends f.Component {
	state = { failed: !1 };
	static getDerivedStateFromError() {
		return { failed: !0 };
	}
	componentDidCatch(e, t) {
		console.error("HomeOS surface failed", e, t.componentStack);
	}
	render() {
		return this.state.failed ? /* @__PURE__ */ (0, x.jsxs)("main", {
			className: "fatal-error",
			role: "alert",
			children: [
				/* @__PURE__ */ (0, x.jsx)("p", {
					className: "eyebrow",
					children: "HomeOS"
				}),
				/* @__PURE__ */ (0, x.jsx)("h1", { children: "This surface could not open" }),
				/* @__PURE__ */ (0, x.jsx)("p", { children: "Your Home Assistant devices and dashboards are unaffected. Reload to try again." }),
				/* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					onClick: () => window.location.reload(),
					children: "Reload HomeOS"
				})
			]
		}) : this.props.children;
	}
};
// src/apps/framework/types.ts
function te(e) {
	if (!/^[a-z][a-z0-9-]*$/.test(e.id)) throw Error(`Invalid HomeOS app id: ${e.id}`);
	if (!e.name.trim() || !e.description.trim()) throw Error(`HomeOS app ${e.id} requires a name and description`);
	if (e.kind === "app" && !e.load) throw Error(`HomeOS app ${e.id} requires a module loader`);
	if (e.kind === "app" && !e.iconTheme) throw Error(`HomeOS app ${e.id} requires an icon colour scheme`);
	return Object.freeze({
		...e,
		domains: Object.freeze([...new Set(e.domains)])
	});
}
// src/components/AppFrame.tsx
function ne({ title: e, subtitle: t, onBack: n, actions: r, children: i }) {
	return /* @__PURE__ */ (0, S.jsxs)("main", {
		className: "core-app",
		children: [/* @__PURE__ */ (0, S.jsxs)("header", {
			className: "core-app-header",
			children: [
				/* @__PURE__ */ (0, S.jsx)("button", {
					type: "button",
					className: "back-button",
					onClick: n,
					children: "← Home"
				}),
				/* @__PURE__ */ (0, S.jsxs)("div", { children: [
					/* @__PURE__ */ (0, S.jsx)("p", {
						className: "eyebrow",
						children: "HomeOS app"
					}),
					/* @__PURE__ */ (0, S.jsx)("h1", { children: e }),
					/* @__PURE__ */ (0, S.jsx)("p", { children: t })
				] }),
				r && /* @__PURE__ */ (0, S.jsx)("div", {
					className: "core-app-actions",
					children: r
				})
			]
		}), i]
	});
}
function re({ title: e, children: t }) {
	return /* @__PURE__ */ (0, S.jsxs)("section", {
		className: "app-state",
		role: "status",
		children: [/* @__PURE__ */ (0, S.jsx)("h2", { children: e }), /* @__PURE__ */ (0, S.jsx)("p", { children: t })]
	});
}
function ie({ children: e }) {
	return /* @__PURE__ */ (0, S.jsxs)("section", {
		className: "app-state error-state",
		role: "alert",
		children: [/* @__PURE__ */ (0, S.jsx)("h2", { children: "Could not load this app" }), /* @__PURE__ */ (0, S.jsx)("p", { children: e })]
	});
}
var S, C = t((() => {
	S = b();
}));
// src/components/BottomSheet.tsx
function ae({ title: e, onClose: t, children: n }) {
	return (0, oe.useEffect)(() => {
		let e = (e) => {
			e.key === "Escape" && t();
		};
		return document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e);
	}, [t]), /* @__PURE__ */ (0, se.jsx)("div", {
		className: "bottom-sheet-backdrop",
		role: "presentation",
		onMouseDown: (e) => {
			e.target === e.currentTarget && t();
		},
		children: /* @__PURE__ */ (0, se.jsxs)("section", {
			className: "bottom-sheet",
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": "light-detail-title",
			children: [/* @__PURE__ */ (0, se.jsxs)("header", { children: [/* @__PURE__ */ (0, se.jsx)("h2", {
				id: "light-detail-title",
				children: e
			}), /* @__PURE__ */ (0, se.jsx)("button", {
				type: "button",
				onClick: t,
				"aria-label": `Close ${e} details`,
				children: "×"
			})] }), n]
		})
	});
}
var oe, se, ce = t((() => {
	oe = a(), se = b();
}));
// src/core/capabilities/resolver.ts
function w(e) {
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
		let e = le(n.supported_color_modes);
		e.some((e) => e !== "onoff" && e !== "unknown") && r.add("brightness"), e.includes("color_temp") && r.add("colour_temperature"), e.some((e) => fe.has(e)) && r.add("colour"), le(n.effect_list).length > 0 && r.add("effects");
	}
	t === "climate" && ((ue(n, "temperature") || ue(n, "min_temp")) && r.add("target_temperature"), (ue(n, "target_temp_low") || ue(n, "target_temp_high")) && r.add("temperature_range"), le(n.fan_modes).length > 0 && r.add("fan_speed"), le(n.preset_modes).length > 0 && r.add("presets")), t === "fan" && ((ue(n, "percentage") || ue(n, "percentage_step")) && r.add("fan_speed"), le(n.preset_modes).length > 0 && r.add("presets")), t === "cover" && (r.add("open_close"), ue(n, "current_position") && r.add("position"), ue(n, "current_tilt_position") && r.add("tilt")), t === "lock" && r.add("secure"), t === "alarm_control_panel" && r.add("alarm_modes"), t === "media_player" && (r.add("playback"), ue(n, "volume_level") && r.add("volume"), le(n.source_list).length > 0 && r.add("source"));
	let i = typeof n.device_class == "string" ? n.device_class : "";
	return i === "battery" && r.add("battery"), i === "power" && r.add("power"), i === "energy" && r.add("energy"), [...r].sort();
}
function le(e) {
	return typeof e == "string" ? [e] : Array.isArray(e) ? e.filter((e) => typeof e == "string") : [];
}
function ue(e, t) {
	return typeof e[t] == "number";
}
var de, fe, pe = t((() => {
	de = {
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
	}, fe = /* @__PURE__ */ new Set([
		"hs",
		"rgb",
		"rgbw",
		"rgbww",
		"xy"
	]);
}));
// src/core/discovery/policy.ts
function me(e, t) {
	return t.excludedEntities.includes(e.entityId) ? !1 : t.explicitEntities.includes(e.entityId) ? !0 : e.compatible ? t.inclusionMode === "automatic" || t.inclusionMode !== "manual" && t.rules.some((t) => E(t.areaIds, e.areaId) && E(t.floorIds, e.floorId) && he(t.labelIds, e.labelIds) && E(t.domains, e.domain) && E(t.deviceClasses, e.deviceClass) && T(t.capabilities, e.capabilities)) : !1;
}
function T(e, t) {
	return e.every((e) => t.includes(e));
}
function E(e, t) {
	return e.length === 0 || t !== void 0 && e.includes(t);
}
function he(e, t) {
	return e.length === 0 || t.some((t) => e.includes(t));
}
// src/core/discovery/references.ts
function D(e) {
	return {
		entityId: e.entity_id,
		...e.platform ? { platform: e.platform } : {},
		...e.unique_id ? { uniqueId: e.unique_id } : {}
	};
}
function O(e, t, n) {
	if (n.some((t) => t.entity_id === e)) return e;
	let r = t[e];
	if (r?.platform && r.uniqueId) return n.find((e) => e.platform === r.platform && e.unique_id === r.uniqueId)?.entity_id;
}
function ge(e, t) {
	return t[e.entity_id] || !e.platform || !e.unique_id ? e.entity_id : Object.entries(t).find(([, t]) => t.platform === e.platform && t.uniqueId === e.unique_id)?.[0] ?? e.entity_id;
}
function _e(e, t, n) {
	return [...new Set(e.flatMap((e) => {
		let r = O(e, t, n);
		return r ? [r] : [];
	}))];
}
function ve(e, t) {
	return Object.keys(e).filter((n) => !O(n, e, t));
}
function k(e, t) {
	let n = /* @__PURE__ */ new Set([
		...Object.keys(e.entityOverrides),
		...e.groups.flatMap((e) => e.entityIds),
		...Object.values(e.apps).flatMap((e) => [...e.explicitEntities, ...e.excludedEntities])
	]), r = { ...e.entityReferences };
	return n.forEach((e) => {
		let n = t.find((t) => t.entity_id === e);
		n && (r[e] = D(n));
	}), r;
}
// src/apps/shared/resolve-app-entities.ts
function ye(e, t, n, r, i) {
	let a = r.apps[e] ?? {
		inclusionMode: "automatic",
		explicitEntities: [],
		excludedEntities: [],
		rules: []
	};
	return n.entities.flatMap((e) => {
		let o = e.entity_id.split(".")[0] ?? "", s = n.devices.find((t) => t.id === e.device_id), c = e.area_id ?? s?.area_id ?? void 0, l = n.areas.find((e) => e.area_id === c), u = i.getEntity(e.entity_id);
		if (!me({
			entityId: e.entity_id,
			domain: o,
			labelIds: [.../* @__PURE__ */ new Set([...e.labels ?? [], ...s?.labels ?? []])],
			capabilities: w(u),
			compatible: t.includes(o),
			...c ? { areaId: c } : {},
			...l?.floor_id ? { floorId: l.floor_id } : {},
			...typeof u?.attributes.device_class == "string" ? { deviceClass: u.attributes.device_class } : {}
		}, a)) return [];
		let d = r.entityOverrides[ge(e, r.entityReferences)];
		return d?.included === !1 ? [] : [{
			registry: e,
			...c ? { areaId: c } : {},
			areaName: l?.name ?? "Other",
			displayName: d?.displayName || e.name || e.original_name || (typeof u?.attributes.friendly_name == "string" ? u.attributes.friendly_name : e.entity_id)
		}];
	}).sort((e, t) => e.areaName.localeCompare(t.areaName) || e.displayName.localeCompare(t.displayName));
}
var be = t((() => {
	pe();
})), xe, Se = t((() => {
	xe = ".core-app{min-height:100vh;color:var(--text-primary)}.core-app-header{grid-template-columns:auto 1fr auto;align-items:start;gap:18px;margin-bottom:28px;display:grid}.core-app-header h1{letter-spacing:-.05em;margin:0;font-size:clamp(2.4rem,7vw,4.8rem)}.core-app-header p:last-child{color:var(--text-secondary);margin:7px 0 0}.core-app-actions button{border:1px solid var(--edge);background:var(--surface);color:var(--text-primary);border-radius:14px;padding:8px 14px}.app-loading,.app-state{border:1px solid var(--edge);background:var(--surface);border-radius:24px;padding:28px}.room-sections{gap:28px;display:grid}.room-section>header{justify-content:space-between;align-items:end;margin-bottom:12px;display:flex}.room-section h2{margin:0;font-size:1.45rem}.room-section>header span{color:var(--text-muted)}.device-grid{grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;display:grid}.device-card{border:1px solid var(--edge);background:var(--surface);min-width:0;-webkit-backdrop-filter:blur(var(--blur));backdrop-filter:blur(var(--blur));border-radius:22px;padding:10px}.device-card.on{background:color-mix(in srgb,#ffd166 26%,var(--surface))}.device-toggle{width:100%;color:var(--text-primary);text-align:left;background:0 0;border:0;grid-template-columns:auto 1fr;align-items:center;gap:3px 10px;display:grid}.device-toggle>span{background:var(--surface-strong);border-radius:14px;grid-row:1/3;place-items:center;width:44px;height:44px;font-size:1.35rem;display:grid}.device-toggle strong{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.device-toggle small{color:var(--text-muted)}.capability-summary{flex-wrap:wrap;gap:4px;padding:7px 4px 0;display:flex}.capability-summary span{background:var(--surface-strong);color:var(--text-muted);text-transform:capitalize;border-radius:999px;padding:3px 6px;font-size:.62rem}.details-button{background:var(--surface-strong);width:100%;min-height:34px;color:var(--text-primary);border:0;border-radius:10px;margin-top:7px}.device-card>p{color:var(--text-muted);margin:6px 4px 0;font-size:.7rem}.bottom-sheet-backdrop{z-index:30;background:#03101e88;place-items:end center;padding:20px;display:grid;position:fixed;inset:0}.bottom-sheet{border:1px solid var(--edge);background:var(--surface-strong);width:min(680px,100%);max-height:min(760px,100vh - 40px);color:var(--text-primary);-webkit-backdrop-filter:blur(var(--blur));backdrop-filter:blur(var(--blur));border-radius:28px;padding:20px;overflow:auto;box-shadow:0 28px 90px #0009}.bottom-sheet>header{justify-content:space-between;align-items:center;gap:16px;display:flex}.bottom-sheet h2{margin:0}.bottom-sheet>header button{background:var(--surface);width:44px;color:var(--text-primary);border:0;border-radius:50%;font-size:1.5rem}.light-detail-controls{gap:14px;margin-top:20px;display:grid}.light-detail-controls label{background:var(--surface);border-radius:17px;grid-template-columns:minmax(130px,auto) minmax(100px,1fr) auto;align-items:center;gap:10px;padding:14px;font-weight:750;display:grid}.light-detail-controls input[type=range]{min-width:0;accent-color:var(--accent)}.light-detail-controls input[type=color]{background:0 0;border:0;width:100%;min-height:44px}.light-detail-controls select,.light-detail-controls button{border:1px solid var(--edge);background:var(--surface-strong);min-height:42px;color:var(--text-primary);border-radius:12px;padding:7px 10px}.light-detail-controls label>button{grid-column:2/4}@media (width<=599px){.core-app-header{grid-template-columns:1fr auto}.core-app-header>.back-button{grid-column:1/-1;width:max-content}.device-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.device-card{padding:7px}.core-app-actions button{padding-inline:10px}.bottom-sheet-backdrop{padding:8px}.light-detail-controls label{grid-template-columns:1fr auto}.light-detail-controls input[type=range],.light-detail-controls select,.light-detail-controls label>button{grid-column:1/3}}.light-pill{color:#fff;min-width:0;-webkit-backdrop-filter:blur(var(--blur));backdrop-filter:blur(var(--blur));transition:background var(--transition),color var(--transition),transform var(--transition);background:#141a2294;border:0;border-radius:22px;overflow:hidden;box-shadow:inset 0 1px #ffffff1f}.light-pill.on{color:#111820;background:#ffffffed}.light-pill-button{border-radius:inherit;width:100%;min-height:92px;color:inherit;text-align:left;background:0 0;border:0;grid-template-columns:56px minmax(0,1fr) auto;align-items:center;gap:12px;padding:13px 15px;display:grid}.light-state-icon{--feedback-pending:#43d4e2;--feedback-error:#ff625d;isolation:isolate;z-index:1;color:#ffd000;background:#0000002e;border-radius:50%;place-items:center;width:56px;height:56px;font-size:1.75rem;transition:color .16s;display:grid;position:relative;overflow:visible}.light-state-icon:before,.light-state-icon:after{content:\"\";z-index:-1;border:1.5px solid var(--feedback-pending);opacity:0;pointer-events:none;border-radius:50%;position:absolute;inset:0}.light-state-icon.feedback-pending:before{animation:2.25s cubic-bezier(.2,.64,.35,1) infinite light-echo-out}.light-state-icon.feedback-pending:after{animation:2.25s cubic-bezier(.2,.64,.35,1) .88s infinite light-echo-out}.light-state-icon.feedback-error:before{border-color:var(--feedback-error);animation:.9s cubic-bezier(.18,.7,.3,1) light-error-out}.light-pill .light-state-icon.feedback-error{color:var(--feedback-error)}.light-state-icon ha-icon{--mdc-icon-size:30px}.light-pill.on .light-state-icon{color:#fff;background:#ffc400}.light-copy{gap:3px;min-width:0;display:grid}.light-copy strong,.light-copy small{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.light-copy strong{font-size:1rem}.light-copy small{color:color-mix(in srgb,currentColor 60%,transparent);font-size:.9rem}.unavailable-mark{color:#333;background:#fff;border-radius:50%;place-items:center;width:22px;height:22px;font-weight:900;display:grid}.light-feedback-a11y{clip-path:inset(50%);white-space:nowrap;width:1px;height:1px;position:absolute;overflow:hidden}.light-pill-button:active{transform:scale(.985)}@keyframes light-echo-out{0%{opacity:0;transform:scale(1)}18%{opacity:.46}76%{opacity:.1}to{opacity:0;transform:scale(1.4)}}@keyframes light-error-out{0%{opacity:0;transform:scale(1)}26%{opacity:.72}to{opacity:0;transform:scale(1.4)}}@media (prefers-reduced-motion:reduce){.light-state-icon.feedback-pending:before{opacity:.7;animation:none;transform:scale(1.22)}.light-state-icon.feedback-pending:after{display:none}.light-state-icon.feedback-error:before{opacity:.9;animation:none;transform:scale(1.22)}}@media (width<=599px){.light-pill-button{grid-template-columns:46px minmax(0,1fr);min-height:78px;padding:10px}.light-state-icon{width:46px;height:46px}.unavailable-mark{margin-top:32px;position:absolute;left:45px}.light-copy strong{font-size:.86rem}.light-copy small{font-size:.78rem}}";
})), Ce, we = t((() => {
	Ce = ".bottom-sheet-backdrop{-webkit-backdrop-filter:blur(13px)saturate(125%);backdrop-filter:blur(13px)saturate(125%);background:#020a1657}.bottom-sheet{background:linear-gradient(145deg,color-mix(in srgb,var(--surface-strong) 76%,white 8%),color-mix(in srgb,var(--surface-strong) 88%,transparent));-webkit-backdrop-filter:blur(32px)saturate(155%);backdrop-filter:blur(32px)saturate(155%);border-color:#ffffff24;box-shadow:inset 0 1px #ffffff3d,inset 1px 0 #ffffff12,0 34px 100px #00071494}.bottom-sheet>header button{-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);border:1px solid #ffffff21;box-shadow:inset 0 1px #ffffff2e,0 8px 20px #00000024}.light-detail-controls{gap:14px;margin-top:20px;display:grid}.light-control-row{grid-template-columns:52px minmax(0,1fr) auto;align-items:center;gap:8px 14px;padding:14px 6px;display:grid;position:relative;overflow:visible}.light-detail-controls .light-control-row label,.control-label{background:0 0;border-radius:0;grid-template-columns:none;padding:0;font-weight:800;display:block}.light-control-row output{color:var(--text-secondary);font-variant-numeric:tabular-nums}.light-control-row input[type=range]{width:100%;min-width:0;accent-color:var(--accent);grid-column:2/4}.select-wrap{grid-column:2/4;display:block;position:relative}.select-wrap:after{content:\"\";pointer-events:none;border-bottom:2px solid;border-right:2px solid;width:8px;height:8px;position:absolute;top:50%;right:24px;transform:translateY(-70%)rotate(45deg)}.light-control-row select{appearance:none;border:1px solid var(--edge);background:var(--surface-strong);width:100%;min-height:44px;color:var(--text-primary);border-radius:14px;padding:8px 52px 8px 12px}.detail-glyph{--feedback-pending:#43d4e2;--feedback-error:#ff625d;isolation:isolate;z-index:1;width:46px;height:46px;color:var(--accent);background:#0000002e;border-radius:50%;grid-row:1/3;place-items:center;transition:color .16s;display:grid;position:relative;overflow:visible}.detail-glyph:before,.detail-glyph:after{content:\"\";z-index:-1;border:1.5px solid var(--feedback-pending);opacity:0;pointer-events:none;border-radius:50%;position:absolute;inset:0}.detail-glyph.feedback-pending:before{animation:2.25s cubic-bezier(.2,.64,.35,1) infinite detail-echo-out}.detail-glyph.feedback-pending:after{animation:2.25s cubic-bezier(.2,.64,.35,1) .88s infinite detail-echo-out}.detail-glyph.feedback-error:before{border-color:var(--feedback-error);animation:.9s cubic-bezier(.18,.7,.3,1) detail-error-out}.detail-glyph.feedback-error{color:var(--feedback-error)}.detail-glyph ha-icon{--mdc-icon-size:25px}.power-control .detail-glyph{grid-row:1}.power-toggle{width:52px;height:30px;min-height:30px;transition:background var(--transition);background:#0000003d;border:1px solid #ffffff21;border-radius:999px;padding:3px;position:relative}.power-toggle span{width:22px;height:22px;transition:transform var(--transition),background var(--transition);background:#d9e1ea;border-radius:50%;display:block;box-shadow:0 2px 7px #00000047}.power-toggle[aria-checked=true]{background:var(--accent)}.power-toggle[aria-checked=true] span{background:#fff;transform:translate(20px)}.colour-control .detail-glyph{grid-row:1/2}.colour-choices{flex-wrap:wrap;grid-column:1/4;justify-content:center;align-items:center;gap:14px;padding-top:8px;display:flex}.colour-swatch,.custom-colour{border-radius:50%;width:48px;height:48px;box-shadow:inset 0 0 0 2px #ffffff38,0 4px 14px #0003}.light-detail-controls .colour-swatch{background-color:var(--swatch);cursor:pointer;border:2px solid #0000;min-height:0;padding:0}.colour-swatch[aria-pressed=true]{outline:3px solid var(--focus);outline-offset:3px}.custom-colour{cursor:pointer;background:conic-gradient(#ff3b30,#fc0,#34c759,#00c7be,#0a84ff,#5e5ce6,#bf5af2,#ff2d55,#ff3b30);place-items:center;padding:4px;display:grid;position:relative}.light-detail-controls .light-control-row .custom-colour{background:conic-gradient(#ff3b30,#fc0,#34c759,#00c7be,#0a84ff,#5e5ce6,#bf5af2,#ff2d55,#ff3b30);border-radius:50%;grid-template-columns:1fr;place-items:center;padding:4px;display:grid}.light-detail-controls .custom-colour input[type=color]{opacity:0;width:1px;height:1px;min-height:0;padding:0;position:absolute}.custom-colour span{border:3px solid var(--surface-strong);border-radius:50%;width:38px;height:38px;display:block}@keyframes detail-echo-out{0%{opacity:0;transform:scale(1)}18%{opacity:.46}76%{opacity:.1}to{opacity:0;transform:scale(1.4)}}@keyframes detail-error-out{0%{opacity:0;transform:scale(1)}26%{opacity:.72}to{opacity:0;transform:scale(1.4)}}@media (prefers-reduced-motion:reduce){.detail-glyph.feedback-pending:before{opacity:.7;animation:none;transform:scale(1.22)}.detail-glyph.feedback-pending:after{display:none}.detail-glyph.feedback-error:before{opacity:.9;animation:none;transform:scale(1.22)}}@media (width<=599px){.light-control-row{grid-template-columns:46px minmax(0,1fr) auto;padding:12px 2px}.detail-glyph{width:42px;height:42px}.colour-choices{gap:10px}.colour-swatch,.custom-colour{width:44px;height:44px}.custom-colour span{width:34px;height:34px}}";
})), A, Te = t((() => {
	A = ".light-pill.off{-webkit-backdrop-filter:blur(16px)saturate(125%);backdrop-filter:blur(16px)saturate(125%);background:linear-gradient(145deg,#ffffff1a,#07112052);border:1px solid #ffffff17;box-shadow:inset 0 1px #ffffff21,0 10px 28px #0008181a}.light-pill .light-state-icon{border:1px solid #ffffff17;box-shadow:inset 0 1px #ffffff12}.light-pill.on .light-state-icon{border-color:#ffffff47}.light-pill.unavailable{color:#d6dee8c2}.light-pill.initialising{color:#dce6f2d1}.light-pill.initialising .light-state-icon{color:#a9bdd2;background:#0812203d;border-color:#ffffff12}.light-state-icon.feedback-connecting:before{border-color:#76a9d7;animation:2.8s cubic-bezier(.2,.64,.35,1) infinite light-echo-out}.light-state-icon.feedback-connecting:after{border-color:#76a9d7;animation:2.8s cubic-bezier(.2,.64,.35,1) 1.15s infinite light-echo-out}.light-pill.unavailable .light-state-icon{color:#9aa8b8;background:#0812203d;border-color:#ffffff12}[data-homeos-theme=light] .light-pill .light-state-icon{border-color:#0a182b14;box-shadow:inset 0 1px #fff3}[data-homeos-glass=opaque] .light-pill.off{-webkit-backdrop-filter:none;backdrop-filter:none;background:#172438}@media (prefers-color-scheme:light){[data-homeos-theme=system] .light-pill .light-state-icon{border-color:#0a182b14}}@media (prefers-reduced-motion:reduce){.light-state-icon.feedback-connecting:before{opacity:.55;animation:none;transform:scale(1.16)}.light-state-icon.feedback-connecting:after{display:none}}";
})), Ee = /* @__PURE__ */ r({ LightsApp: () => De });
function De({ adapter: e, onBack: t, onManage: n }) {
	let [, r] = (0, P.useState)(0), [i, a] = (0, P.useState)(), [o, s] = (0, P.useState)(), [c, l] = (0, P.useState)(""), [u, d] = (0, P.useState)({}), f = (0, P.useRef)(/* @__PURE__ */ new Map()), [p, m] = (0, P.useState)();
	(0, P.useEffect)(() => e.subscribe(() => {
		r((e) => e + 1), d((t) => {
			let n = !1, r = { ...t };
			for (let [i, a] of Object.entries(t)) if (a.phase === "pending" && e.getEntity(i)?.state === a.targetState) {
				let e = f.current.get(i);
				e && window.clearTimeout(e), f.current.delete(i), delete r[i], n = !0;
			}
			return n ? r : t;
		});
	}), [e]), (0, P.useEffect)(() => () => {
		for (let e of f.current.values()) window.clearTimeout(e);
	}, []), (0, P.useEffect)(() => {
		Promise.all([e.getRegistries(), e.getConfiguration()]).then(([e, t]) => {
			a(e), s(t);
		}).catch((e) => l(e instanceof Error ? e.message : String(e)));
	}, [e]);
	let h = o?.configuration.profiles[o.configuration.activeProfileId], g = (0, P.useMemo)(() => i && h ? ye("lights", ["light"], i, h, e) : [], [
		e,
		h,
		i
	]), _ = (0, P.useMemo)(() => M(g), [g]), v = g.filter(({ registry: t }) => {
		let n = e.getEntity(t.entity_id)?.state;
		return !n || n === "unavailable" || n === "unknown";
	}).length, y = g.length > 0 && v / g.length >= .6, b = g.filter(({ registry: t }) => e.getEntity(t.entity_id)?.state === "on").length, x = (e) => {
		let t = f.current.get(e);
		t && window.clearTimeout(t), f.current.delete(e), d((t) => {
			let n = { ...t };
			return delete n[e], n;
		});
	}, ee = (e, t, n) => {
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
	}, te = async (t, n) => {
		try {
			if ((await e.refreshEntity(t))?.state === n) {
				x(t);
				return;
			}
			ee(t, n, "Home Assistant did not confirm the new state");
		} catch {
			ee(t, n, "Could not verify the new state with Home Assistant");
		}
	}, S = async (t, n) => {
		let r = n ? "on" : "off", i = f.current.get(t);
		i && window.clearTimeout(i), d((e) => ({
			...e,
			[t]: {
				phase: "pending",
				targetState: r
			}
		})), f.current.set(t, window.setTimeout(() => void te(t, r), 1e4));
		let a = await e.callService({
			domain: "light",
			service: n ? "turn_on" : "turn_off",
			target: { entity_id: t }
		});
		a.success || ee(t, r, a.error ?? "Action failed");
	}, C = g.find(({ registry: e }) => e.entity_id === p);
	return /* @__PURE__ */ (0, F.jsxs)(ne, {
		title: "Lights",
		subtitle: `${b} of ${g.length} on`,
		onBack: t,
		actions: /* @__PURE__ */ (0, F.jsx)("button", {
			type: "button",
			onClick: n,
			children: "Manage devices"
		}),
		children: [
			/* @__PURE__ */ (0, F.jsx)("style", { children: Fe }),
			c ? /* @__PURE__ */ (0, F.jsx)(ie, { children: c }) : !i || !o ? /* @__PURE__ */ (0, F.jsx)("p", {
				className: "app-loading",
				role: "status",
				children: "Loading lights…"
			}) : g.length === 0 ? /* @__PURE__ */ (0, F.jsx)(re, {
				title: "No lights included",
				children: "Add compatible lights from Devices or change the Lights inclusion policy."
			}) : /* @__PURE__ */ (0, F.jsx)("div", {
				className: "room-sections",
				children: [..._.entries()].map(([t, n]) => /* @__PURE__ */ (0, F.jsxs)("section", {
					className: "room-section",
					"aria-labelledby": `room-${ke(t)}`,
					children: [/* @__PURE__ */ (0, F.jsxs)("header", { children: [/* @__PURE__ */ (0, F.jsx)("h2", {
						id: `room-${ke(t)}`,
						children: t
					}), /* @__PURE__ */ (0, F.jsxs)("span", { children: [n.filter(({ registry: t }) => e.getEntity(t.entity_id)?.state === "on").length, " on"] })] }), /* @__PURE__ */ (0, F.jsx)("div", {
						className: "device-grid",
						children: n.map(({ registry: t, displayName: n }) => /* @__PURE__ */ (0, F.jsx)(j, {
							adapter: e,
							entityId: t.entity_id,
							registryIcon: t.icon ?? void 0,
							name: n,
							recovering: y,
							feedback: u[t.entity_id],
							onToggle: (e) => void S(t.entity_id, e),
							onDetails: () => m(t.entity_id)
						}, t.entity_id))
					})]
				}, t))
			}),
			C && /* @__PURE__ */ (0, F.jsx)(Oe, {
				adapter: e,
				entityId: C.registry.entity_id,
				name: C.displayName,
				onClose: () => m(void 0)
			})
		]
	});
}
function j({ adapter: e, entityId: t, registryIcon: n, name: r, recovering: i, feedback: a, onToggle: o, onDetails: s }) {
	let c = e.getEntity(t), l = !c || ["unavailable", "unknown"].includes(c.state), u = i && l, d = l && !u, f = c?.state === "on", p = typeof c?.attributes.brightness == "number" ? Math.round(c.attributes.brightness / 2.55) : void 0, m = typeof c?.attributes.icon == "string" ? c.attributes.icon : n ?? "mdi:lightbulb", h = u || d ? "mdi:lightbulb-outline" : m, g = (0, P.useRef)(void 0), _ = (0, P.useRef)(!1), v = () => {
		_.current = !1, g.current = window.setTimeout(() => {
			_.current = !0, s();
		}, 550);
	}, y = () => {
		g.current && window.clearTimeout(g.current);
	}, b = a?.phase === "pending", x = () => {
		_.current ? _.current = !1 : u || d || b || o(!f);
	}, ee = u ? "Starting up…" : d ? "No response" : f && p !== void 0 ? `${p}%` : f ? "On" : "Off";
	return /* @__PURE__ */ (0, F.jsxs)("article", {
		className: `light-pill ${f ? "on" : "off"} ${u ? "initialising" : d ? "unavailable" : ""}`,
		children: [/* @__PURE__ */ (0, F.jsxs)("button", {
			type: "button",
			className: "light-pill-button",
			"aria-label": `${f ? "Turn off" : "Turn on"} ${r}. ${ee}.${b ? " Waiting for confirmation." : a?.phase === "error" ? ` ${a.error}.` : ""} Long press for controls.`,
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
			children: [/* @__PURE__ */ (0, F.jsx)("span", {
				className: `light-state-icon ${u ? "feedback-connecting" : a ? `feedback-${a.phase}` : ""}`,
				"aria-hidden": "true",
				children: (0, P.createElement)("ha-icon", { icon: h })
			}), /* @__PURE__ */ (0, F.jsxs)("span", {
				className: "light-copy",
				children: [/* @__PURE__ */ (0, F.jsx)("strong", { children: r }), /* @__PURE__ */ (0, F.jsx)("small", { children: ee })]
			})]
		}), a?.phase === "error" && /* @__PURE__ */ (0, F.jsx)("span", {
			className: "light-feedback-a11y",
			role: "alert",
			children: a.error
		})]
	});
}
function Oe({ adapter: e, entityId: t, name: n, onClose: r }) {
	let i = e.getEntity(t), a = w(i), [o, s] = (0, P.useState)(() => typeof i?.attributes.brightness == "number" ? Math.max(1, Math.round(i.attributes.brightness / 2.55)) : 100), c = Ae(i?.attributes.min_color_temp_kelvin, 2e3), l = Ae(i?.attributes.max_color_temp_kelvin, 6500), [u, d] = (0, P.useState)(() => je(Ae(i?.attributes.color_temp_kelvin, Math.round((c + l) / 2)), c, l, 50)), [f, p] = (0, P.useState)(() => Me(i?.attributes.rgb_color)), [m, h] = (0, P.useState)(() => typeof i?.attributes.effect == "string" ? i.attributes.effect : ""), [g, _] = (0, P.useState)({}), v = (0, P.useRef)(/* @__PURE__ */ new Map()), y = (0, P.useRef)(/* @__PURE__ */ new Map()), b = (e) => {
		let t = y.current.get(e);
		t && window.clearTimeout(t), y.current.delete(e), v.current.delete(e), _((t) => {
			let n = { ...t };
			return delete n[e], n;
		});
	}, x = (e, t) => {
		let n = y.current.get(e);
		n && window.clearTimeout(n), v.current.delete(e), _((n) => ({
			...n,
			[e]: {
				phase: "error",
				error: t
			}
		})), y.current.set(e, window.setTimeout(() => b(e), 950));
	}, ee = async (n, r) => {
		try {
			if (Pe(await e.refreshEntity(t), r)) {
				b(n);
				return;
			}
			x(n, "Home Assistant did not confirm the change");
		} catch {
			x(n, "Could not verify the change with Home Assistant");
		}
	};
	(0, P.useEffect)(() => e.subscribe(() => {
		for (let [n, r] of v.current) {
			if (!Pe(e.getEntity(t), r)) continue;
			let i = y.current.get(n);
			i && window.clearTimeout(i), y.current.delete(n), v.current.delete(n), _((e) => {
				let t = { ...e };
				return delete t[n], t;
			});
		}
	}), [e, t]), (0, P.useEffect)(() => () => {
		for (let e of y.current.values()) window.clearTimeout(e);
	}, []);
	let te = async (n, r, i, a = "turn_on") => {
		if (g[n]?.phase === "pending") return;
		let o = y.current.get(n);
		o && window.clearTimeout(o), v.current.set(n, i), _((e) => ({
			...e,
			[n]: { phase: "pending" }
		})), y.current.set(n, window.setTimeout(() => void ee(n, i), 1e4));
		let s = await e.callService({
			domain: "light",
			service: a,
			target: { entity_id: t },
			data: r
		});
		s.success || x(n, s.error ?? "Action failed");
	}, ne = () => void te("brightness", { brightness_pct: o }, {
		kind: "brightness",
		value: o
	}), re = () => void te("temperature", { color_temp_kelvin: u }, {
		kind: "temperature",
		value: u
	}), ie = (e) => {
		p(e), te("colour", { rgb_color: Ne(e) }, {
			kind: "colour",
			value: e
		});
	}, S = (e) => {
		h(e), e && te("effect", { effect: e }, {
			kind: "effect",
			value: e
		});
	}, C = i?.state === "on", oe = () => {
		let e = C ? "off" : "on";
		te("power", {}, {
			kind: "power",
			value: e
		}, `turn_${e}`);
	}, se = Array.isArray(i?.attributes.effect_list) ? i.attributes.effect_list.filter((e) => typeof e == "string") : [], ce = (e) => `detail-glyph ${g[e] ? `feedback-${g[e].phase}` : ""}`, le = (e) => g[e]?.phase === "pending", ue = Object.values(g).find((e) => e?.phase === "error")?.error, de = ke(t);
	return /* @__PURE__ */ (0, F.jsxs)(ae, {
		title: n,
		onClose: r,
		children: [/* @__PURE__ */ (0, F.jsx)("style", { children: Ce }), /* @__PURE__ */ (0, F.jsxs)("div", {
			className: "light-detail-controls",
			children: [
				/* @__PURE__ */ (0, F.jsxs)("section", {
					className: "light-control-row power-control",
					"aria-labelledby": `${de}-power-label`,
					children: [
						/* @__PURE__ */ (0, F.jsx)("span", {
							className: ce("power"),
							"aria-hidden": "true",
							children: (0, P.createElement)("ha-icon", { icon: "mdi:power" })
						}),
						/* @__PURE__ */ (0, F.jsx)("span", {
							id: `${de}-power-label`,
							className: "control-label",
							children: "Power"
						}),
						/* @__PURE__ */ (0, F.jsx)("button", {
							type: "button",
							className: "power-toggle",
							role: "switch",
							"aria-checked": C,
							"aria-label": `Turn ${C ? "off" : "on"} ${n}`,
							disabled: le("power"),
							onClick: oe,
							children: /* @__PURE__ */ (0, F.jsx)("span", {})
						})
					]
				}),
				a.includes("brightness") && /* @__PURE__ */ (0, F.jsxs)("section", {
					className: "light-control-row",
					"aria-labelledby": `${de}-brightness-label`,
					children: [
						/* @__PURE__ */ (0, F.jsx)("span", {
							className: ce("brightness"),
							"aria-hidden": "true",
							children: (0, P.createElement)("ha-icon", { icon: "mdi:brightness-6" })
						}),
						/* @__PURE__ */ (0, F.jsx)("label", {
							id: `${de}-brightness-label`,
							htmlFor: `${de}-brightness`,
							children: "Brightness"
						}),
						/* @__PURE__ */ (0, F.jsxs)("output", { children: [o, "%"] }),
						/* @__PURE__ */ (0, F.jsx)("input", {
							id: `${de}-brightness`,
							"aria-label": `${n} brightness`,
							type: "range",
							min: "1",
							max: "100",
							value: o,
							disabled: le("brightness"),
							onChange: (e) => s(Number(e.target.value)),
							onPointerUp: ne,
							onKeyUp: (e) => {
								N(e.key) && ne();
							}
						})
					]
				}),
				a.includes("colour_temperature") && /* @__PURE__ */ (0, F.jsxs)("section", {
					className: "light-control-row",
					"aria-labelledby": `${de}-temperature-label`,
					children: [
						/* @__PURE__ */ (0, F.jsx)("span", {
							className: ce("temperature"),
							"aria-hidden": "true",
							children: (0, P.createElement)("ha-icon", { icon: "mdi:thermometer" })
						}),
						/* @__PURE__ */ (0, F.jsx)("label", {
							id: `${de}-temperature-label`,
							htmlFor: `${de}-temperature`,
							children: "Colour temperature"
						}),
						/* @__PURE__ */ (0, F.jsxs)("output", { children: [u, " K"] }),
						/* @__PURE__ */ (0, F.jsx)("input", {
							id: `${de}-temperature`,
							"aria-label": `${n} colour temperature`,
							type: "range",
							min: c,
							max: l,
							step: "50",
							value: u,
							disabled: le("temperature"),
							onChange: (e) => d(Number(e.target.value)),
							onPointerUp: re,
							onKeyUp: (e) => {
								N(e.key) && re();
							}
						})
					]
				}),
				a.includes("colour") && /* @__PURE__ */ (0, F.jsxs)("section", {
					className: "light-control-row colour-control",
					"aria-labelledby": `${de}-colour-label`,
					children: [
						/* @__PURE__ */ (0, F.jsx)("span", {
							className: ce("colour"),
							"aria-hidden": "true",
							children: (0, P.createElement)("ha-icon", { icon: "mdi:palette" })
						}),
						/* @__PURE__ */ (0, F.jsx)("span", {
							id: `${de}-colour-label`,
							className: "control-label",
							children: "Colour"
						}),
						/* @__PURE__ */ (0, F.jsxs)("div", {
							className: "colour-choices",
							children: [Ie.map((e) => /* @__PURE__ */ (0, F.jsx)("button", {
								type: "button",
								className: "colour-swatch",
								style: { background: e },
								"aria-label": `Set ${n} colour to ${e}`,
								"aria-pressed": f.toLowerCase() === e,
								disabled: le("colour"),
								onClick: () => ie(e)
							}, e)), /* @__PURE__ */ (0, F.jsxs)("label", {
								className: "custom-colour",
								"aria-label": `Choose custom colour for ${n}`,
								children: [/* @__PURE__ */ (0, F.jsx)("input", {
									"aria-label": `${n} colour`,
									type: "color",
									value: f,
									disabled: le("colour"),
									onChange: (e) => ie(e.target.value)
								}), /* @__PURE__ */ (0, F.jsx)("span", { style: { background: f } })]
							})]
						})
					]
				}),
				a.includes("effects") && /* @__PURE__ */ (0, F.jsxs)("section", {
					className: "light-control-row",
					"aria-labelledby": `${de}-effect-label`,
					children: [
						/* @__PURE__ */ (0, F.jsx)("span", {
							className: ce("effect"),
							"aria-hidden": "true",
							children: (0, P.createElement)("ha-icon", { icon: "mdi:creation" })
						}),
						/* @__PURE__ */ (0, F.jsx)("label", {
							id: `${de}-effect-label`,
							htmlFor: `${de}-effect`,
							children: "Effect"
						}),
						/* @__PURE__ */ (0, F.jsx)("span", {
							className: "select-wrap",
							children: /* @__PURE__ */ (0, F.jsxs)("select", {
								id: `${de}-effect`,
								"aria-label": `${n} effect`,
								value: m,
								disabled: le("effect"),
								onChange: (e) => S(e.target.value),
								children: [/* @__PURE__ */ (0, F.jsx)("option", {
									value: "",
									children: "Choose effect…"
								}), se.map((e) => /* @__PURE__ */ (0, F.jsx)("option", { children: e }, e))]
							})
						})
					]
				}),
				a.length === 1 && /* @__PURE__ */ (0, F.jsx)("p", { children: "This light supports on/off only." }),
				ue && /* @__PURE__ */ (0, F.jsx)("span", {
					className: "light-feedback-a11y",
					role: "alert",
					children: ue
				})
			]
		})]
	});
}
function ke(e) {
	return e.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}
function M(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) t.set(n.areaName, [...t.get(n.areaName) ?? [], n]);
	return t;
}
function Ae(e, t) {
	return typeof e == "number" ? e : t;
}
function je(e, t, n, r) {
	return Math.min(n, Math.max(t, t + Math.round((e - t) / r) * r));
}
function Me(e) {
	return !Array.isArray(e) || e.length < 3 || !e.slice(0, 3).every((e) => typeof e == "number") ? "#ffffff" : `#${e.slice(0, 3).map((e) => Math.max(0, Math.min(255, Math.round(e))).toString(16).padStart(2, "0")).join("")}`;
}
function Ne(e) {
	return [
		1,
		3,
		5
	].map((t) => Number.parseInt(e.slice(t, t + 2), 16));
}
function N(e) {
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
function Pe(e, t) {
	return e ? t.kind === "power" ? e.state === t.value : t.kind === "brightness" ? typeof e.attributes.brightness == "number" && Math.abs(e.attributes.brightness / 2.55 - Number(t.value)) <= 1 : t.kind === "temperature" ? typeof e.attributes.color_temp_kelvin == "number" && Math.abs(e.attributes.color_temp_kelvin - Number(t.value)) <= 50 : t.kind === "colour" ? Me(e.attributes.rgb_color).toLowerCase() === String(t.value).toLowerCase() : e.attributes.effect === t.value : !1;
}
var P, F, Fe, Ie, Le = t((() => {
	P = a(), C(), ce(), pe(), be(), Se(), we(), Te(), F = b(), Fe = `${xe}\n${A}`, Ie = [
		"#ffe0c2",
		"#ffbf78",
		"#ff9f43",
		"#7547f5"
	];
})), Re = /* @__PURE__ */ r({ default: () => ze }), ze = te({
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
	load: () => Promise.resolve().then(() => (Le(), Ee)).then((e) => ({ default: e.LightsApp }))
}), Be = Object.values(/* @__PURE__ */ Object.assign({ "./lights/app.ts": Re })).map((e) => e.default), Ve = {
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
}, He = [
	...Be,
	te({
		id: "climate",
		name: "Climate",
		description: "Temperature and comfort",
		icon: "∿",
		iconTheme: Ve.warm,
		domains: ["climate", "fan"],
		phase: 4,
		kind: "placeholder"
	}),
	te({
		id: "switches",
		name: "Switches",
		description: "Switches and helpers",
		icon: "⏻",
		iconTheme: Ve.neutral,
		domains: ["switch", "input_boolean"],
		phase: 4,
		kind: "placeholder"
	}),
	te({
		id: "sensors",
		name: "Sensors",
		description: "Live household readings",
		icon: "◌",
		iconTheme: Ve.purple,
		domains: ["sensor", "binary_sensor"],
		phase: 4,
		kind: "placeholder"
	}),
	te({
		id: "scenes",
		name: "Scenes",
		description: "Set the mood",
		icon: "✦",
		iconTheme: Ve.purple,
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
			iconTheme: Ve.green,
			domains: ["alarm_control_panel"],
			phase: 6
		},
		{
			id: "cameras",
			name: "Cameras",
			description: "Live views and events",
			icon: "▣",
			iconTheme: Ve.pink,
			domains: ["camera"],
			phase: 6
		},
		{
			id: "access",
			name: "Access",
			description: "Locks, gates and garages",
			icon: "◇",
			iconTheme: Ve.green,
			domains: ["lock"],
			phase: 6
		},
		{
			id: "blinds",
			name: "Blinds",
			description: "Covers and shades",
			icon: "☰",
			iconTheme: Ve.blue,
			domains: ["cover"],
			phase: 6
		},
		{
			id: "energy",
			name: "Energy",
			description: "Power and energy flows",
			icon: "≋",
			iconTheme: Ve.warm,
			domains: [],
			phase: 6
		},
		{
			id: "media",
			name: "Media",
			description: "Players and speakers",
			icon: "▶",
			iconTheme: Ve.pink,
			domains: ["media_player"],
			phase: 6
		},
		{
			id: "automations",
			name: "Automations",
			description: "Routines and scripts",
			icon: "⌘",
			iconTheme: Ve.blue,
			domains: ["automation", "script"],
			phase: 6
		}
	].map((e) => te({
		...e,
		kind: "placeholder"
	})),
	te({
		id: "devices",
		name: "Devices",
		description: "Show, hide and organise devices",
		icon: "▦",
		iconTheme: Ve.neutral,
		domains: [],
		phase: 2,
		kind: "system"
	}),
	te({
		id: "settings",
		name: "Settings",
		description: "Appearance and HomeOS",
		icon: "⚙",
		iconTheme: Ve.neutral,
		domains: [],
		phase: 1,
		kind: "system"
	})
];
function Ue(e) {
	return He.find((t) => t.id === e);
}
// src/apps/framework/AppHost.tsx
var We = new Map(He.filter((e) => e.load).map((e) => [e.id, (0, f.lazy)(e.load)]));
function Ge({ appId: e, adapter: t, onBack: n, onManage: r }) {
	let i = Ue(e);
	if (!i?.load) return /* @__PURE__ */ (0, x.jsx)(qe, {
		onBack: n,
		children: "This app is not installed or cannot be opened."
	});
	let a = We.get(e);
	return /* @__PURE__ */ (0, x.jsx)(Ke, {
		onBack: n,
		children: /* @__PURE__ */ (0, x.jsx)(f.Suspense, {
			fallback: /* @__PURE__ */ (0, x.jsx)("main", {
				className: "core-app",
				children: /* @__PURE__ */ (0, x.jsxs)("p", {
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
var Ke = class extends f.Component {
	state = {};
	static getDerivedStateFromError(e) {
		return { error: e instanceof Error ? e.message : String(e) };
	}
	componentDidCatch(e, t) {
		console.error("HomeOS app failed", e, t.componentStack);
	}
	render() {
		return this.state.error ? /* @__PURE__ */ (0, x.jsx)(qe, {
			onBack: this.props.onBack,
			children: this.state.error
		}) : this.props.children;
	}
};
function qe({ onBack: e, children: t }) {
	return /* @__PURE__ */ (0, x.jsx)("main", {
		className: "core-app",
		children: /* @__PURE__ */ (0, x.jsxs)("section", {
			className: "app-state error-state",
			role: "alert",
			children: [
				/* @__PURE__ */ (0, x.jsx)("h1", { children: "Could not open app" }),
				/* @__PURE__ */ (0, x.jsx)("p", { children: t }),
				/* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					onClick: e,
					children: "Return Home"
				})
			]
		})
	});
}
// src/components/GlassSurface.tsx
function Je({ children: e, className: t = "", ...n }) {
	return /* @__PURE__ */ (0, x.jsx)("section", {
		className: `glass-surface ${t}`.trim(),
		...n,
		children: e
	});
}
function Ye(e, t) {
	if (!e.discoveryInitialized) return {
		profile: {
			...e,
			discoveryInitialized: !0,
			knownEntities: t.map(D)
		},
		newEntityIds: []
	};
	let n = t.filter((t) => !e.knownEntities.some((e) => Qe(e, t)));
	if (e.newDevicePolicy === "ask") return {
		profile: e,
		newEntityIds: n.map((e) => e.entity_id)
	};
	let r = Ze(e.knownEntities, n);
	if (e.newDevicePolicy === "auto_include") return {
		profile: {
			...e,
			knownEntities: r
		},
		newEntityIds: []
	};
	let i = { ...e.entityOverrides }, a = { ...e.entityReferences };
	return n.forEach((e) => {
		let t = ge(e, a);
		i[t] || (i[t] = {
			included: !1,
			order: Object.keys(i).length
		}), a[t] = D(e);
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
function Xe(e, t, n) {
	let r = ge(t, e.entityReferences), i = e.entityOverrides[r] ?? {
		order: Object.keys(e.entityOverrides).length,
		included: n
	};
	return {
		...e,
		knownEntities: Ze(e.knownEntities, [t]),
		entityOverrides: {
			...e.entityOverrides,
			[r]: {
				...i,
				included: n
			}
		},
		entityReferences: {
			...e.entityReferences,
			[r]: D(t)
		}
	};
}
function Ze(e, t) {
	let n = [...e];
	return t.forEach((e) => {
		n.some((t) => Qe(t, e)) || n.push(D(e));
	}), n;
}
function Qe(e, t) {
	return e.platform && e.uniqueId && t.platform && t.unique_id ? e.platform === t.platform && e.uniqueId === t.unique_id : e.entityId === t.entity_id;
}
// src/components/virtual-range.ts
function $e(e, t, n, r, i = 4) {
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
function et({ items: e, itemHeight: t, mobileItemHeight: n, height: r, ariaLabel: i, getKey: a, renderItem: o, className: s = "" }) {
	let c = (0, f.useRef)(null), [l, u] = (0, f.useState)(0), [d, p] = (0, f.useState)(() => typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(max-width: 599px)").matches);
	(0, f.useEffect)(() => {
		if (typeof window.matchMedia != "function") return;
		let e = window.matchMedia("(max-width: 599px)"), t = () => p(e.matches);
		return e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, []);
	let m = d && n ? n : t, h = (0, f.useMemo)(() => $e(e.length, l, r, m), [
		r,
		e.length,
		m,
		l
	]), g = e.slice(h.start, h.end);
	return /* @__PURE__ */ (0, x.jsx)("div", {
		ref: c,
		className: `virtual-list ${s}`.trim(),
		style: { height: r },
		onScroll: (e) => u(e.currentTarget.scrollTop),
		role: "list",
		"aria-label": i,
		tabIndex: 0,
		children: /* @__PURE__ */ (0, x.jsx)("div", {
			className: "virtual-list-space",
			style: { height: e.length * m },
			children: g.map((t, n) => {
				let r = h.start + n;
				return /* @__PURE__ */ (0, x.jsx)("div", {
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
function tt(e, t = globalThis.crypto, n = Date.now, r = Math.random) {
	return typeof t?.randomUUID == "function" ? `${e}-${t.randomUUID()}` : `${e}-${n().toString(36)}-${Math.floor(r() * (2 ** 53 - 1)).toString(36).padStart(11, "0")}`;
}
// src/core/discovery/entity-manager.css?inline
var nt = ".group-actions{align-items:end;gap:10px;padding-top:12px;display:flex}.group-actions label{flex:1;gap:6px;font-size:.78rem;font-weight:700;display:grid}.group-actions input{border:1px solid var(--edge);min-height:44px;color:var(--text-primary);background:#0002;border-radius:12px;padding:10px 12px}.group-actions button{border:1px solid var(--edge);min-height:44px;color:var(--text-primary);background:#9d2d3d33;border-radius:12px;padding:8px 14px;font-weight:800}@media (width<=599px){.group-actions{flex-direction:column;align-items:stretch}}";
pe();
function rt({ adapter: e, onBack: t }) {
	let [n, r] = (0, f.useState)(), [i, a] = (0, f.useState)(), [o, s] = (0, f.useState)(!1), [c, l] = (0, f.useState)(""), [u, d] = (0, f.useState)("all"), [p, m] = (0, f.useState)("all"), [h, g] = (0, f.useState)("Loading entities…"), [_, v] = (0, f.useState)(""), [y, b] = (0, f.useState)(""), [ee, te] = (0, f.useState)(""), [ne, re] = (0, f.useState)(""), [ie, S] = (0, f.useState)(""), [C, ae] = (0, f.useState)(""), [oe, se] = (0, f.useState)(""), [ce, w] = (0, f.useState)("lights"), [le, ue] = (0, f.useState)({}), [fe, pe] = (0, f.useState)([]);
	(0, f.useEffect)(() => {
		Promise.all([
			e.getConfiguration(),
			e.getRegistries(),
			e.getInfo()
		]).then(([e, t, n]) => {
			let i = e.configuration.profiles[e.configuration.activeProfileId], o = i ? {
				...i,
				entityReferences: k(i, t.entities)
			} : void 0, c = o ? Ye(o, t.entities) : void 0, l = c ? {
				...e,
				configuration: {
					...e.configuration,
					profiles: {
						...e.configuration.profiles,
						[c.profile.id]: c.profile
					}
				}
			} : e;
			pe(c?.newEntityIds ?? []), r(l), a(t), s(n.isAdmin), g("Ready");
		}).catch((e) => g(`Could not load entity management: ${String(e)}`));
	}, [e]);
	let T = n?.configuration.profiles[n.configuration.activeProfileId], E = (0, f.useMemo)(() => new Map([...i?.entities ?? []].sort((e, t) => e.entity_id.localeCompare(t.entity_id)).map((e, t) => [e.entity_id, t])), [i]), he = (0, f.useMemo)(() => !i || !T ? [] : [...i.entities].sort((e, t) => (at(e, T)?.order ?? E.get(e.entity_id) ?? 0) - (at(t, T)?.order ?? E.get(t.entity_id) ?? 0) || e.entity_id.localeCompare(t.entity_id)).filter((t) => {
		let n = ot(t, T, fe), r = it(t, T).toLowerCase(), a = ct(t, i, e), o = e.getEntity(t.entity_id)?.state === "unavailable";
		return (u === "all" || (u === "included" ? n : !n)) && (p === "all" || (p === "unavailable" ? o : !o)) && (!c || r.includes(c.toLowerCase()) || t.entity_id.includes(c.toLowerCase())) && (!y || a.domain === y) && (!ee || a.areaId === ee) && (!ne || a.floorId === ne) && (!ie || a.labelIds.includes(ie)) && (!C || a.deviceClass === C) && (!oe || a.capabilities.includes(oe));
	}), [
		e,
		ee,
		p,
		oe,
		E,
		C,
		y,
		u,
		ne,
		ie,
		fe,
		T,
		c,
		i
	]), O = He.find((e) => e.id === ce), ye = T?.apps[ce] ?? {
		inclusionMode: "automatic",
		explicitEntities: [],
		excludedEntities: [],
		rules: []
	}, be = i && T ? {
		...ye,
		explicitEntities: _e(ye.explicitEntities, T.entityReferences, i.entities),
		excludedEntities: _e(ye.excludedEntities, T.entityReferences, i.entities)
	} : ye, xe = i && T ? i.entities.filter((t) => me({
		...ct(t, i, e),
		compatible: O.domains.length === 0 || O.domains.includes(t.entity_id.split(".")[0] ?? "")
	}, be)).length : 0, Se = i && T ? ve(T.entityReferences, i.entities) : [], Ce = [
		c,
		u,
		p,
		y,
		ee,
		ne,
		ie,
		C,
		oe
	].join("|"), we = (e) => {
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
	}, A = (e, t) => {
		if (!T || !i) return;
		let n = i.entities.find((t) => t.entity_id === e);
		if (!n) return;
		let r = ge(n, T.entityReferences), a = T.entityOverrides[r] ?? {
			included: !0,
			order: Object.keys(T.entityOverrides).length
		};
		we({
			...T,
			entityOverrides: {
				...T.entityOverrides,
				[r]: {
					...a,
					...t
				}
			},
			entityReferences: {
				...T.entityReferences,
				[r]: D(n)
			}
		});
	}, Te = (e, t) => {
		let n = he.findIndex((t) => t.entity_id === e), r = he[n], i = he[n + t];
		if (!T || !r || n < 0 || !i) return;
		let a = {
			...T,
			entityOverrides: { ...T.entityOverrides }
		}, o = ge(r, T.entityReferences), s = ge(i, T.entityReferences), c = a.entityOverrides[o]?.order ?? E.get(r.entity_id) ?? n, l = a.entityOverrides[s]?.order ?? E.get(i.entity_id) ?? n + t;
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
			[o]: D(r),
			[s]: D(i)
		}, we(a);
	}, Ee = () => {
		if (!T || !_.trim()) return;
		let e = tt("group");
		we({
			...T,
			groups: [...T.groups, {
				id: e,
				name: _.trim(),
				entityIds: []
			}]
		}), v("");
	}, De = (e, t) => {
		T && we({
			...T,
			groups: T.groups.map((n) => n.id === e ? {
				...n,
				name: t
			} : n)
		});
	}, j = (e) => {
		if (!T) return;
		let t = T.groups.filter((t) => t.id !== e), n = /* @__PURE__ */ new Set([
			...t.flatMap((e) => e.entityIds),
			...Object.keys(T.entityOverrides),
			...Object.values(T.apps).flatMap((e) => [...e.explicitEntities, ...e.excludedEntities])
		]), r = Object.fromEntries(Object.entries(T.entityReferences).filter(([e]) => n.has(e)));
		we({
			...T,
			groups: t,
			entityReferences: r
		});
	}, Oe = (e) => {
		if (!T) return;
		let t = { ...T.entityOverrides }, n = { ...T.entityReferences };
		he.forEach((r, i) => {
			let a = ge(r, n);
			t[a] = {
				...t[a] ?? { order: i },
				included: e
			}, n[a] = D(r);
		}), we({
			...T,
			entityOverrides: t,
			entityReferences: n
		});
	}, ke = (e) => {
		T && we({
			...T,
			apps: {
				...T.apps,
				[ce]: {
					...ye,
					...e
				}
			}
		});
	}, M = (e) => {
		if (!T) return;
		let t = ge(e, T.entityReferences), n = { ...T.entityOverrides };
		delete n[t];
		let r = T.groups.some((e) => e.entityIds.includes(t)) || Object.values(T.apps).some((e) => e.explicitEntities.includes(t) || e.excludedEntities.includes(t)), i = { ...T.entityReferences };
		r || delete i[t], we({
			...T,
			entityOverrides: n,
			entityReferences: i
		});
	}, Ae = (e) => {
		if (!T || !i) return;
		let t = le[e], n = i.entities.find((e) => e.entity_id === t);
		n && (we({
			...T,
			entityReferences: {
				...T.entityReferences,
				[e]: D(n)
			}
		}), ue((t) => {
			let n = { ...t };
			return delete n[e], n;
		}));
	}, je = (e) => {
		if (!T || !i) return;
		let t = Ye({
			...T,
			newDevicePolicy: e
		}, i.entities);
		we(t.profile), pe(t.newEntityIds);
	}, Me = (e, t) => {
		if (!T || !i) return;
		let n = i.entities.find((t) => t.entity_id === e);
		n && (we(Xe(T, n, t)), pe((t) => t.filter((t) => t !== e)));
	}, Ne = () => {
		if (!T) return;
		let e = {
			id: tt("rule"),
			areaIds: ee ? [ee] : [],
			floorIds: ne ? [ne] : [],
			labelIds: ie ? [ie] : [],
			domains: y ? [y] : [...O.domains],
			deviceClasses: C ? [C] : [],
			capabilities: oe ? [oe] : []
		};
		ke({
			inclusionMode: "rules",
			rules: [...ye.rules, e]
		});
	}, N = (e) => {
		if (!T) return;
		let t = he.map((e) => ge(e, T.entityReferences)), n = { ...T.entityReferences };
		he.forEach((e) => {
			n[ge(e, n)] = D(e);
		});
		let r = e === "select" ? {
			...ye,
			explicitEntities: st([...ye.explicitEntities, ...t]),
			excludedEntities: ye.excludedEntities.filter((e) => !t.includes(e))
		} : {
			...ye,
			excludedEntities: st([...ye.excludedEntities, ...t]),
			explicitEntities: ye.explicitEntities.filter((e) => !t.includes(e))
		};
		we({
			...T,
			entityReferences: n,
			apps: {
				...T.apps,
				[ce]: r
			}
		});
	}, Pe = (e, t) => {
		if (!T || !i) return;
		let n = i.entities.find((e) => e.entity_id === t);
		if (!n) return;
		let r = ge(n, T.entityReferences), a = _e(e.entityIds, T.entityReferences, i.entities).includes(t) ? e.entityIds.filter((e) => e !== r) : [...e.entityIds, r];
		we({
			...T,
			entityReferences: {
				...T.entityReferences,
				[r]: D(n)
			},
			groups: T.groups.map((t) => t.id === e.id ? {
				...t,
				entityIds: a
			} : t)
		});
	};
	return /* @__PURE__ */ (0, x.jsxs)("main", {
		className: "manager-shell",
		id: "homeos-content",
		children: [
			/* @__PURE__ */ (0, x.jsx)("style", {
				"data-homeos-styles": "entity-manager",
				children: nt
			}),
			/* @__PURE__ */ (0, x.jsx)("button", {
				type: "button",
				className: "back-button",
				onClick: t,
				children: "‹ Home"
			}),
			/* @__PURE__ */ (0, x.jsxs)("header", {
				className: "hero",
				children: [
					/* @__PURE__ */ (0, x.jsx)("p", {
						className: "eyebrow",
						children: "Phase 2"
					}),
					/* @__PURE__ */ (0, x.jsx)("h1", { children: "Manage entities" }),
					/* @__PURE__ */ (0, x.jsx)("p", { children: "Organise HomeOS without changing the Home Assistant registry." })
				]
			}),
			/* @__PURE__ */ (0, x.jsxs)("p", {
				className: "manager-status",
				role: "status",
				children: [h, !o && n ? " · Read-only for non-admin users." : ""]
			}),
			/* @__PURE__ */ (0, x.jsxs)("section", {
				className: "manager-tools",
				"aria-label": "Entity filters",
				children: [
					/* @__PURE__ */ (0, x.jsxs)("label", { children: ["Search", /* @__PURE__ */ (0, x.jsx)("input", {
						value: c,
						onChange: (e) => l(e.target.value),
						placeholder: "Name or entity ID"
					})] }),
					/* @__PURE__ */ (0, x.jsx)("div", {
						className: "segmented",
						children: [
							"all",
							"included",
							"excluded"
						].map((e) => /* @__PURE__ */ (0, x.jsx)("button", {
							type: "button",
							"aria-pressed": u === e,
							onClick: () => d(e),
							children: e
						}, e))
					}),
					/* @__PURE__ */ (0, x.jsxs)("label", { children: ["Availability", /* @__PURE__ */ (0, x.jsxs)("select", {
						value: p,
						onChange: (e) => m(e.target.value),
						children: [
							/* @__PURE__ */ (0, x.jsx)("option", {
								value: "all",
								children: "All availability"
							}),
							/* @__PURE__ */ (0, x.jsx)("option", {
								value: "available",
								children: "Available"
							}),
							/* @__PURE__ */ (0, x.jsx)("option", {
								value: "unavailable",
								children: "Unavailable"
							})
						]
					})] }),
					/* @__PURE__ */ (0, x.jsxs)("label", { children: ["Domain", /* @__PURE__ */ (0, x.jsxs)("select", {
						value: y,
						onChange: (e) => b(e.target.value),
						children: [/* @__PURE__ */ (0, x.jsx)("option", {
							value: "",
							children: "All domains"
						}), st(i?.entities.map((e) => e.entity_id.split(".")[0] ?? "") ?? []).map((e) => /* @__PURE__ */ (0, x.jsx)("option", { children: e }, e))]
					})] }),
					/* @__PURE__ */ (0, x.jsxs)("label", { children: ["Area", /* @__PURE__ */ (0, x.jsxs)("select", {
						value: ee,
						onChange: (e) => te(e.target.value),
						children: [/* @__PURE__ */ (0, x.jsx)("option", {
							value: "",
							children: "All areas"
						}), i?.areas.map((e) => /* @__PURE__ */ (0, x.jsx)("option", {
							value: e.area_id,
							children: e.name ?? e.area_id
						}, e.area_id))]
					})] }),
					/* @__PURE__ */ (0, x.jsxs)("label", { children: ["Floor", /* @__PURE__ */ (0, x.jsxs)("select", {
						value: ne,
						onChange: (e) => re(e.target.value),
						children: [/* @__PURE__ */ (0, x.jsx)("option", {
							value: "",
							children: "All floors"
						}), i?.floors.map((e) => /* @__PURE__ */ (0, x.jsx)("option", {
							value: e.floor_id,
							children: e.name ?? e.floor_id
						}, e.floor_id))]
					})] }),
					/* @__PURE__ */ (0, x.jsxs)("label", { children: ["Label", /* @__PURE__ */ (0, x.jsxs)("select", {
						value: ie,
						onChange: (e) => S(e.target.value),
						children: [/* @__PURE__ */ (0, x.jsx)("option", {
							value: "",
							children: "All labels"
						}), i?.labels.map((e) => /* @__PURE__ */ (0, x.jsx)("option", {
							value: e.label_id,
							children: e.name ?? e.label_id
						}, e.label_id))]
					})] }),
					/* @__PURE__ */ (0, x.jsxs)("label", { children: ["Device class", /* @__PURE__ */ (0, x.jsxs)("select", {
						value: C,
						onChange: (e) => ae(e.target.value),
						children: [/* @__PURE__ */ (0, x.jsx)("option", {
							value: "",
							children: "All device classes"
						}), st(e.getStates().map((e) => typeof e.attributes.device_class == "string" ? e.attributes.device_class : "")).map((e) => /* @__PURE__ */ (0, x.jsx)("option", { children: e }, e))]
					})] }),
					/* @__PURE__ */ (0, x.jsxs)("label", { children: ["Capability", /* @__PURE__ */ (0, x.jsxs)("select", {
						value: oe,
						onChange: (e) => se(e.target.value),
						children: [/* @__PURE__ */ (0, x.jsx)("option", {
							value: "",
							children: "All capabilities"
						}), Object.entries(de).map(([e, t]) => /* @__PURE__ */ (0, x.jsx)("option", {
							value: e,
							children: t
						}, e))]
					})] }),
					/* @__PURE__ */ (0, x.jsxs)("div", {
						className: "bulk-actions",
						children: [/* @__PURE__ */ (0, x.jsx)("button", {
							type: "button",
							onClick: () => Oe(!0),
							disabled: !o || he.length === 0,
							children: "Include filtered"
						}), /* @__PURE__ */ (0, x.jsx)("button", {
							type: "button",
							onClick: () => Oe(!1),
							disabled: !o || he.length === 0,
							children: "Exclude filtered"
						})]
					})
				]
			}),
			T && /* @__PURE__ */ (0, x.jsxs)("section", {
				className: "new-device-policy",
				children: [
					/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("p", {
						className: "eyebrow",
						children: "Discovery"
					}), /* @__PURE__ */ (0, x.jsx)("h2", { children: "New-device policy" })] }),
					/* @__PURE__ */ (0, x.jsxs)("label", { children: ["After initial discovery", /* @__PURE__ */ (0, x.jsxs)("select", {
						value: T.newDevicePolicy,
						onChange: (e) => je(e.target.value),
						disabled: !o,
						children: [
							/* @__PURE__ */ (0, x.jsx)("option", {
								value: "auto_include",
								children: "Auto include"
							}),
							/* @__PURE__ */ (0, x.jsx)("option", {
								value: "ask",
								children: "Ask before including"
							}),
							/* @__PURE__ */ (0, x.jsx)("option", {
								value: "keep_excluded",
								children: "Keep excluded until added"
							})
						]
					})] }),
					/* @__PURE__ */ (0, x.jsx)("p", { children: "The first registry snapshot is included automatically. This policy applies only to entities discovered later and never resets existing overrides." }),
					fe.length > 0 && i && /* @__PURE__ */ (0, x.jsxs)("div", {
						className: "new-entity-list",
						children: [/* @__PURE__ */ (0, x.jsxs)("strong", { children: [
							fe.length,
							" new ",
							fe.length === 1 ? "entity" : "entities",
							" need a decision"
						] }), fe.map((e) => {
							let t = i.entities.find((t) => t.entity_id === e);
							return t ? /* @__PURE__ */ (0, x.jsxs)("article", { children: [
								/* @__PURE__ */ (0, x.jsxs)("span", { children: [it(t, T), /* @__PURE__ */ (0, x.jsx)("code", { children: e })] }),
								/* @__PURE__ */ (0, x.jsx)("button", {
									type: "button",
									onClick: () => Me(e, !0),
									disabled: !o,
									children: "Include"
								}),
								/* @__PURE__ */ (0, x.jsx)("button", {
									type: "button",
									onClick: () => Me(e, !1),
									disabled: !o,
									children: "Keep excluded"
								})
							] }, e) : null;
						})]
					})
				]
			}),
			T && /* @__PURE__ */ (0, x.jsxs)("section", {
				className: "policy-editor",
				children: [
					/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("p", {
						className: "eyebrow",
						children: "App discovery"
					}), /* @__PURE__ */ (0, x.jsx)("h2", { children: "Inclusion policy" })] }),
					/* @__PURE__ */ (0, x.jsxs)("label", { children: ["App", /* @__PURE__ */ (0, x.jsx)("select", {
						value: ce,
						onChange: (e) => w(e.target.value),
						children: He.filter((e) => e.id !== "settings").map((e) => /* @__PURE__ */ (0, x.jsx)("option", {
							value: e.id,
							children: e.name
						}, e.id))
					})] }),
					/* @__PURE__ */ (0, x.jsxs)("label", { children: ["Mode", /* @__PURE__ */ (0, x.jsxs)("select", {
						value: ye.inclusionMode,
						onChange: (e) => ke({ inclusionMode: e.target.value }),
						disabled: !o,
						children: [
							/* @__PURE__ */ (0, x.jsx)("option", {
								value: "automatic",
								children: "Automatic"
							}),
							/* @__PURE__ */ (0, x.jsx)("option", {
								value: "manual",
								children: "Manual"
							}),
							/* @__PURE__ */ (0, x.jsx)("option", {
								value: "rules",
								children: "Rules"
							})
						]
					})] }),
					/* @__PURE__ */ (0, x.jsxs)("div", {
						className: "rule-preview",
						children: [/* @__PURE__ */ (0, x.jsx)("strong", { children: xe }), /* @__PURE__ */ (0, x.jsxs)("span", { children: ["entities currently resolve into ", O.name] })]
					}),
					/* @__PURE__ */ (0, x.jsx)("button", {
						type: "button",
						onClick: Ne,
						disabled: !o,
						children: "Add rule from current filters"
					}),
					/* @__PURE__ */ (0, x.jsxs)("div", {
						className: "app-bulk",
						children: [/* @__PURE__ */ (0, x.jsx)("button", {
							type: "button",
							onClick: () => N("select"),
							disabled: !o,
							children: "Select filtered for app"
						}), /* @__PURE__ */ (0, x.jsx)("button", {
							type: "button",
							onClick: () => N("exclude"),
							disabled: !o,
							children: "Exclude filtered from app"
						})]
					}),
					ye.rules.length > 0 && /* @__PURE__ */ (0, x.jsx)("ul", { children: ye.rules.map((e) => /* @__PURE__ */ (0, x.jsx)("li", { children: [
						...e.domains,
						...e.areaIds,
						...e.floorIds,
						...e.labelIds,
						...e.deviceClasses,
						...e.capabilities
					].join(" · ") || "All compatible entities" }, e.id)) }),
					/* @__PURE__ */ (0, x.jsx)("p", { children: "Explicit exclusions always override rules and manual selections." })
				]
			}),
			T && /* @__PURE__ */ (0, x.jsxs)("section", {
				className: "group-editor",
				children: [
					/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("p", {
						className: "eyebrow",
						children: "Virtual groups"
					}), /* @__PURE__ */ (0, x.jsx)("h2", { children: "Independent HomeOS groups" })] }),
					/* @__PURE__ */ (0, x.jsxs)("div", {
						className: "group-create",
						children: [/* @__PURE__ */ (0, x.jsx)("input", {
							"aria-label": "New group name",
							value: _,
							onChange: (e) => v(e.target.value),
							placeholder: "e.g. Evening",
							disabled: !o
						}), /* @__PURE__ */ (0, x.jsx)("button", {
							type: "button",
							onClick: Ee,
							disabled: !o || !_.trim(),
							children: "Add group"
						})]
					}),
					T.groups.map((e) => /* @__PURE__ */ (0, x.jsxs)("details", { children: [
						/* @__PURE__ */ (0, x.jsxs)("summary", { children: [
							e.name,
							" ",
							/* @__PURE__ */ (0, x.jsx)("span", { children: e.entityIds.length })
						] }),
						/* @__PURE__ */ (0, x.jsxs)("div", {
							className: "group-actions",
							children: [/* @__PURE__ */ (0, x.jsxs)("label", { children: ["Group name", /* @__PURE__ */ (0, x.jsx)("input", {
								"aria-label": `Name for ${e.name}`,
								value: e.name,
								onChange: (t) => De(e.id, t.target.value),
								disabled: !o
							})] }), /* @__PURE__ */ (0, x.jsx)("button", {
								type: "button",
								onClick: () => j(e.id),
								disabled: !o,
								children: "Delete group"
							})]
						}),
						/* @__PURE__ */ (0, x.jsx)(et, {
							className: "membership-grid",
							items: he,
							itemHeight: 48,
							height: 280,
							ariaLabel: `${e.name} entity membership`,
							getKey: (e) => e.entity_id,
							renderItem: (t) => /* @__PURE__ */ (0, x.jsxs)("label", { children: [/* @__PURE__ */ (0, x.jsx)("input", {
								type: "checkbox",
								checked: !!(i && _e(e.entityIds, T.entityReferences, i.entities).includes(t.entity_id)),
								onChange: () => Pe(e, t.entity_id),
								disabled: !o
							}), it(t, T)] })
						}, `${e.id}-${Ce}`)
					] }, e.id))
				]
			}),
			Se.length > 0 && i && /* @__PURE__ */ (0, x.jsxs)("section", {
				className: "missing-entities",
				"aria-label": "Missing entities",
				children: [
					/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("p", {
						className: "eyebrow",
						children: "Needs attention"
					}), /* @__PURE__ */ (0, x.jsx)("h2", { children: "Missing entities" })] }),
					/* @__PURE__ */ (0, x.jsx)("p", { children: "These configured entities are no longer present in Home Assistant. Their HomeOS settings have been preserved. Choose a replacement only when it is the same logical device." }),
					/* @__PURE__ */ (0, x.jsx)("ul", { children: Se.map((e) => {
						let t = e.split(".")[0], n = i.entities.filter((e) => e.entity_id.split(".")[0] === t);
						return /* @__PURE__ */ (0, x.jsxs)("li", { children: [
							/* @__PURE__ */ (0, x.jsx)("code", { children: e }),
							/* @__PURE__ */ (0, x.jsxs)("select", {
								"aria-label": `Replacement for ${e}`,
								value: le[e] ?? "",
								onChange: (t) => ue((n) => ({
									...n,
									[e]: t.target.value
								})),
								disabled: !o,
								children: [/* @__PURE__ */ (0, x.jsx)("option", {
									value: "",
									children: "Choose replacement…"
								}), n.map((e) => /* @__PURE__ */ (0, x.jsxs)("option", {
									value: e.entity_id,
									children: [
										it(e, T),
										" · ",
										e.entity_id
									]
								}, e.entity_id))]
							}),
							/* @__PURE__ */ (0, x.jsx)("button", {
								type: "button",
								onClick: () => Ae(e),
								disabled: !o || !le[e],
								children: "Replace"
							})
						] }, e);
					}) })
				]
			}),
			he.length === 0 ? /* @__PURE__ */ (0, x.jsx)("section", {
				className: "entity-list",
				"aria-label": "Entities",
				children: /* @__PURE__ */ (0, x.jsx)("p", {
					className: "empty-state",
					children: "No entities match these filters."
				})
			}) : /* @__PURE__ */ (0, x.jsx)(et, {
				className: "entity-list",
				items: he,
				itemHeight: 112,
				mobileItemHeight: 208,
				height: 720,
				ariaLabel: "Entities",
				getKey: (e) => e.entity_id,
				renderItem: (t, n) => {
					let r = T ? at(t, T) : void 0, i = !T || ot(t, T, fe);
					return /* @__PURE__ */ (0, x.jsxs)("article", {
						className: `entity-row ${i ? "" : "excluded"}`,
						children: [
							/* @__PURE__ */ (0, x.jsxs)("div", {
								className: "entity-identity",
								children: [
									/* @__PURE__ */ (0, x.jsx)("strong", { children: it(t, T) }),
									/* @__PURE__ */ (0, x.jsx)("code", { children: t.entity_id }),
									e.getEntity(t.entity_id)?.state === "unavailable" && /* @__PURE__ */ (0, x.jsx)("span", {
										className: "unavailable-state",
										children: "Unavailable"
									})
								]
							}),
							/* @__PURE__ */ (0, x.jsxs)("label", {
								className: "rename",
								children: ["HomeOS name", /* @__PURE__ */ (0, x.jsx)("input", {
									value: r?.displayName ?? "",
									onChange: (e) => A(t.entity_id, { displayName: e.target.value }),
									placeholder: "Use HA name",
									disabled: !o
								})]
							}),
							/* @__PURE__ */ (0, x.jsx)("button", {
								type: "button",
								className: "include-button",
								"aria-pressed": i,
								onClick: () => A(t.entity_id, { included: !i }),
								disabled: !o,
								children: i ? "Included" : "Excluded"
							}),
							/* @__PURE__ */ (0, x.jsx)("button", {
								type: "button",
								className: "reset-button",
								onClick: () => M(t),
								disabled: !o || !r,
								children: "Reset override"
							}),
							/* @__PURE__ */ (0, x.jsxs)("div", {
								className: "reorder",
								children: [/* @__PURE__ */ (0, x.jsx)("button", {
									type: "button",
									"aria-label": `Move ${it(t, T)} up`,
									onClick: () => Te(t.entity_id, -1),
									disabled: !o || n === 0,
									children: "↑"
								}), /* @__PURE__ */ (0, x.jsx)("button", {
									type: "button",
									"aria-label": `Move ${it(t, T)} down`,
									onClick: () => Te(t.entity_id, 1),
									disabled: !o || n === he.length - 1,
									children: "↓"
								})]
							})
						]
					}, t.entity_id);
				}
			}, Ce),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "save-bar",
				children: [/* @__PURE__ */ (0, x.jsxs)("span", { children: [he.length, " shown · rendered on demand"] }), /* @__PURE__ */ (0, x.jsx)("button", {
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
function it(e, t) {
	return (t ? at(e, t)?.displayName : void 0) || e.name || e.original_name || e.entity_id;
}
function at(e, t) {
	return t.entityOverrides[ge(e, t.entityReferences)];
}
function ot(e, t, n) {
	let r = at(e, t);
	return r ? r.included : !(t.newDevicePolicy === "ask" && n.includes(e.entity_id));
}
function st(e) {
	return [...new Set(e.filter(Boolean))].sort();
}
function ct(e, t, n) {
	let r = t.devices.find((t) => t.id === e.device_id), i = e.area_id ?? r?.area_id ?? void 0, a = t.areas.find((e) => e.area_id === i), o = n.getEntity(e.entity_id), s = typeof o?.attributes.device_class == "string" ? o.attributes.device_class : void 0;
	return {
		entityId: e.entity_id,
		domain: e.entity_id.split(".")[0] ?? "",
		labelIds: st([...e.labels ?? [], ...r?.labels ?? []]),
		...i ? { areaId: i } : {},
		...a?.floor_id ? { floorId: a.floor_id } : {},
		...s ? { deviceClass: s } : {},
		capabilities: w(o)
	};
}
// src/shell/phase-zero.css?inline
var lt = ":root{color:#17202a;background:#eef3f8;font-family:system-ui,sans-serif}*{box-sizing:border-box}body{margin:0}main{max-width:850px;margin:0 auto;padding:32px 20px 64px}header{margin-bottom:24px}h1{margin:4px 0 8px;font-size:clamp(2rem,5vw,3.5rem)}h2{margin-top:0}.eyebrow{color:#315c8c;text-transform:uppercase;letter-spacing:.08em;font-weight:700}.mode,.status,section{border-radius:12px;margin:16px 0;padding:16px}.mode{font-weight:800}.mode.mock{color:#4b3100;background:#ffe29a;border:2px solid #986500}.mode.home-assistant{color:#063b2d;background:#bcebdc;border:2px solid #16805f}.status{background:#dbe9f8}section{background:#fff;box-shadow:0 2px 12px #243b5314}dl{gap:8px;display:grid}dl div{grid-template-columns:minmax(140px,1fr) 2fr;gap:16px;display:grid}dt{text-transform:capitalize;font-weight:700}dd{overflow-wrap:anywhere;margin:0}label{margin:12px 0 6px;font-weight:700;display:block}input,textarea,button{font:inherit;min-height:44px}input,textarea{border:1px solid #718096;border-radius:8px;width:100%;padding:10px}textarea{resize:vertical;min-height:90px}button{color:#fff;cursor:pointer;background:#1769aa;border:0;border-radius:8px;margin-top:12px;padding:8px 16px;font-weight:700}button:disabled{opacity:.5;cursor:not-allowed}button:focus-visible,input:focus-visible,textarea:focus-visible{outline-offset:2px;outline:3px solid #f09d25}.actions{flex-wrap:wrap;gap:12px;display:flex}@media (width<=520px){dl div{grid-template-columns:1fr;gap:2px}main{padding:20px 12px 48px}}@media (prefers-reduced-motion:reduce){*,:before,:after{scroll-behavior:auto!important;transition:none!important;animation:none!important}}";
// src/shell/PhaseZeroPanel.tsx
function ut({ adapter: e, onBack: t }) {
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
	}, v = e.getStates(), y = e.getEntity(d);
	return /* @__PURE__ */ (0, x.jsxs)("main", { children: [
		/* @__PURE__ */ (0, x.jsx)("style", { children: lt }),
		/* @__PURE__ */ (0, x.jsxs)("header", { children: [
			t && /* @__PURE__ */ (0, x.jsx)("button", {
				type: "button",
				className: "back-button",
				onClick: t,
				children: "‹ Settings"
			}),
			/* @__PURE__ */ (0, x.jsx)("p", {
				className: "eyebrow",
				children: "HomeOS · Phase 0"
			}),
			/* @__PURE__ */ (0, x.jsx)("h1", { children: "Technical validation" }),
			/* @__PURE__ */ (0, x.jsx)("p", { children: "This diagnostic surface preserves the validated Phase 0 tools." })
		] }),
		/* @__PURE__ */ (0, x.jsxs)("div", {
			className: `mode ${e.mode}`,
			children: ["Mode: ", e.mode === "mock" ? "STANDALONE MOCK — no real devices" : "HOME ASSISTANT"]
		}),
		/* @__PURE__ */ (0, x.jsx)("p", {
			role: "status",
			"aria-live": "polite",
			className: "status",
			children: m
		}),
		/* @__PURE__ */ (0, x.jsxs)("section", {
			"aria-labelledby": "connection-heading",
			children: [/* @__PURE__ */ (0, x.jsx)("h2", {
				id: "connection-heading",
				children: "Connection"
			}), /* @__PURE__ */ (0, x.jsxs)("dl", { children: [
				/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("dt", { children: "Adapter" }), /* @__PURE__ */ (0, x.jsx)("dd", { children: e.mode })] }),
				/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("dt", { children: "Authenticated by HA" }), /* @__PURE__ */ (0, x.jsx)("dd", { children: r?.authenticated ? "Yes" : "No / mock" })] }),
				/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("dt", { children: "HomeOS version" }), /* @__PURE__ */ (0, x.jsx)("dd", { children: r?.version ?? "Loading" })] }),
				/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("dt", { children: "States" }), /* @__PURE__ */ (0, x.jsx)("dd", { children: v.length })] })
			] })]
		}),
		/* @__PURE__ */ (0, x.jsxs)("section", {
			"aria-labelledby": "registry-heading",
			children: [/* @__PURE__ */ (0, x.jsx)("h2", {
				id: "registry-heading",
				children: "Registry metadata"
			}), /* @__PURE__ */ (0, x.jsx)("dl", { children: [
				"entities",
				"devices",
				"areas",
				"floors",
				"labels"
			].map((e) => /* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("dt", { children: e }), /* @__PURE__ */ (0, x.jsx)("dd", { children: a?.errors[e] ? `Unavailable: ${a.errors[e]}` : a?.[e].length ?? "Loading" })] }, e)) })]
		}),
		/* @__PURE__ */ (0, x.jsxs)("section", {
			"aria-labelledby": "storage-heading",
			children: [
				/* @__PURE__ */ (0, x.jsx)("h2", {
					id: "storage-heading",
					children: "Persistence probe"
				}),
				/* @__PURE__ */ (0, x.jsx)("label", {
					htmlFor: "note",
					children: "Diagnostic note (safe, non-sensitive)"
				}),
				/* @__PURE__ */ (0, x.jsx)("textarea", {
					id: "note",
					maxLength: 500,
					value: l,
					onChange: (e) => u(e.target.value),
					disabled: r?.isAdmin === !1
				}),
				r?.isAdmin === !1 && /* @__PURE__ */ (0, x.jsx)("p", { children: "Read-only: HomeOS configuration changes require a Home Assistant administrator." }),
				/* @__PURE__ */ (0, x.jsxs)("button", {
					type: "button",
					onClick: g,
					disabled: !s || r?.isAdmin === !1,
					children: ["Save revision ", s ? s.revision + 1 : "…"]
				})
			]
		}),
		/* @__PURE__ */ (0, x.jsxs)("section", {
			"aria-labelledby": "control-heading",
			children: [
				/* @__PURE__ */ (0, x.jsx)("h2", {
					id: "control-heading",
					children: "Explicit test-light control"
				}),
				/* @__PURE__ */ (0, x.jsx)("p", { children: "No entity is preselected. Use only an authorised, non-critical test light." }),
				/* @__PURE__ */ (0, x.jsx)("label", {
					htmlFor: "light-id",
					children: "Test light entity ID"
				}),
				/* @__PURE__ */ (0, x.jsx)("input", {
					id: "light-id",
					value: d,
					onChange: (e) => p(e.target.value.trim()),
					placeholder: "light.authorised_test",
					autoComplete: "off"
				}),
				/* @__PURE__ */ (0, x.jsxs)("p", { children: ["Confirmed state: ", /* @__PURE__ */ (0, x.jsx)("strong", { children: y?.state ?? "not found" })] }),
				/* @__PURE__ */ (0, x.jsxs)("div", {
					className: "actions",
					children: [/* @__PURE__ */ (0, x.jsx)("button", {
						type: "button",
						onClick: () => _("turn_on"),
						disabled: !d,
						children: "Turn on…"
					}), /* @__PURE__ */ (0, x.jsx)("button", {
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
var dt = {
	theme: "system",
	glass: "full"
};
function ft(e) {
	let t = document.documentElement;
	t.dataset.homeosTheme = e.theme, t.dataset.homeosGlass = e.glass;
}
// src/shell/shell.css?inline
var pt = ":root,.homeos-shell,.homeos-route-root{color:var(--text-primary);background:var(--wallpaper);--space-1:4px;--space-2:8px;--space-3:12px;--space-4:16px;--space-6:24px;--space-8:32px;--radius-card:24px;--radius-icon:22%;--touch-target:44px;--transition:.22s;--blur:20px;--text-primary:#f7fbff;--text-secondary:#c5d2e1;--text-muted:#91a2b5;--accent:#84caff;--accent-strong:#2599ed;--focus:#ffd166;--surface:#11213794;--surface-strong:#111f32c7;--edge:#fff3;--wallpaper:linear-gradient(#04111e2e,#04111e24),url(/homeos_static/wallpapers/homeos-alpine-dusk-landscape.jpg) center/cover no-repeat fixed;--lightningcss-light: ;--lightningcss-dark:initial;color-scheme:dark;font-family:ui-rounded,-apple-system,BlinkMacSystemFont,SF Pro Display,Segoe UI,sans-serif}:root[data-homeos-theme=light],.homeos-shell[data-homeos-theme=light],.homeos-route-root[data-homeos-theme=light]{--text-primary:#132034;--text-secondary:#3f5269;--text-muted:#65788f;--surface:#ffffff9e;--surface-strong:#ffffffdb;--edge:#ffffffbf;--wallpaper:linear-gradient(#ffffff1f,#ffffff14),url(/homeos_static/wallpapers/homeos-alpine-dawn-landscape.jpg) center/cover no-repeat fixed;--lightningcss-light:initial;--lightningcss-dark: ;color-scheme:light}@media (prefers-color-scheme:light){:root[data-homeos-theme=system],.homeos-shell[data-homeos-theme=system],.homeos-route-root[data-homeos-theme=system]{--text-primary:#132034;--text-secondary:#3f5269;--text-muted:#65788f;--surface:#ffffff9e;--surface-strong:#ffffffdb;--edge:#ffffffbf;--wallpaper:linear-gradient(#ffffff1f,#ffffff14),url(/homeos_static/wallpapers/homeos-alpine-dawn-landscape.jpg) center/cover no-repeat fixed;--lightningcss-light:initial;--lightningcss-dark: ;color-scheme:light}}:root[data-homeos-glass=reduced],.homeos-shell[data-homeos-glass=reduced],.homeos-route-root[data-homeos-glass=reduced]{--blur:8px;--surface:#142337d1}:root[data-homeos-glass=opaque],.homeos-shell[data-homeos-glass=opaque],.homeos-route-root[data-homeos-glass=opaque]{--blur:0px;--surface:#182a41;--surface-strong:#122136}:root[data-homeos-wallpaper=aurora]{--wallpaper:radial-gradient(circle at 12% 10%,#1a8f85 0,transparent 42%),radial-gradient(circle at 85% 30%,#694f9e 0,transparent 38%),linear-gradient(145deg,#071d29,#16263e)}:root[data-homeos-wallpaper=sunset]{--wallpaper:radial-gradient(circle at 75% 12%,#d46b66 0,transparent 42%),radial-gradient(circle at 18% 45%,#6b3c73 0,transparent 42%),linear-gradient(145deg,#20152b,#17243b)}:root[data-homeos-wallpaper=midnight]{--wallpaper:radial-gradient(circle at 50% -10%,#263f64 0,transparent 45%),linear-gradient(160deg,#050a12,#101b2d 70%,#070b14)}*{box-sizing:border-box}@media (width<=599px){:root,.homeos-shell,.homeos-route-root{--wallpaper:linear-gradient(#04111e29,#04111e1f),url(/homeos_static/wallpapers/homeos-alpine-dusk-portrait.jpg) center/cover no-repeat fixed}:root[data-homeos-theme=light],.homeos-shell[data-homeos-theme=light],.homeos-route-root[data-homeos-theme=light]{--wallpaper:linear-gradient(#ffffff17,#ffffff0d),url(/homeos_static/wallpapers/homeos-alpine-dawn-portrait.jpg) center/cover no-repeat fixed}}@media (width<=599px) and (prefers-color-scheme:light){:root[data-homeos-theme=system],.homeos-shell[data-homeos-theme=system],.homeos-route-root[data-homeos-theme=system]{--wallpaper:linear-gradient(#ffffff17,#ffffff0d),url(/homeos_static/wallpapers/homeos-alpine-dawn-portrait.jpg) center/cover no-repeat fixed}}body{min-width:320px;min-height:100vh;margin:0}.homeos-route-root{min-height:100vh;color:var(--text-primary);background:var(--wallpaper)}.app-route{isolation:isolate;background:var(--surface-strong);position:relative}.app-route:before{content:\"\";z-index:-2;background:var(--wallpaper);filter:blur(9px)saturate(92%);position:fixed;inset:-24px;transform:scale(1.018)}.app-route:after{content:\"\";z-index:-1;pointer-events:none;background:#040d1b1a;position:fixed;inset:0}.app-route[data-homeos-glass=reduced]:before{filter:blur(4px)saturate(96%)}.app-route[data-homeos-glass=opaque]:before{background:var(--surface-strong);filter:none;transform:none}.app-route[data-homeos-glass=opaque]:after{background:0 0}button,input,textarea{font:inherit}button{min-height:var(--touch-target)}button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible,summary:focus-visible{outline:3px solid var(--focus);outline-offset:3px}.homeos-shell{background:var(--wallpaper);min-height:100vh;color:var(--text-primary);transition:color var(--transition), background var(--transition);background-attachment:fixed}.skip-link{z-index:20;color:#111;background:#fff;border-radius:12px;padding:10px 14px;position:fixed;top:8px;left:8px;transform:translateY(-160%)}.skip-link:focus{transform:translateY(0)}.sidebar{z-index:10;background:var(--surface-strong);border-right:1px solid var(--edge);width:92px;-webkit-backdrop-filter:blur(var(--blur)) saturate(140%);backdrop-filter:blur(var(--blur)) saturate(140%);flex-direction:column;align-items:center;gap:28px;padding:24px 12px;display:flex;position:fixed;inset:0 auto 0 0}.brand-mark{border-radius:var(--radius-icon);color:#07223a;background:linear-gradient(145deg,#91d4ff,#278ad0);place-items:center;width:48px;height:48px;font-size:1.35rem;font-weight:900;display:grid;box-shadow:inset 0 1px #fffa,0 10px 30px #00152d66}.sidebar nav{gap:12px;width:100%;display:grid}.sidebar button,.bottom-nav button{color:var(--text-secondary);cursor:pointer;transition:background var(--transition),color var(--transition),transform var(--transition);background:0 0;border:0;border-radius:16px}.sidebar button{justify-items:center;gap:4px;padding:9px 4px;font-size:.72rem;display:grid}.sidebar button span:first-child{font-size:1.35rem}.sidebar button.active,.bottom-nav button.active{background:color-mix(in srgb,var(--accent) 22%,transparent);color:var(--text-primary)}.connection-dot{color:var(--text-muted);text-align:center;justify-items:center;gap:6px;margin-top:auto;font-size:.65rem;display:grid}.connection-dot span{background:#f1bc57;border-radius:50%;width:9px;height:9px;box-shadow:0 0 0 4px #f1bc5722}.connection-dot.online span{background:#6ee7a8;box-shadow:0 0 0 4px #6ee7a822}.shell-content{width:min(1180px,100%);margin-inline:auto;padding:clamp(18px,4vw,48px)}.hero{max-width:760px;margin-bottom:32px}.eyebrow{color:var(--accent);letter-spacing:.14em;text-transform:uppercase;margin:0 0 6px;font-size:.72rem;font-weight:800}.hero h1{letter-spacing:-.055em;margin:0;font-size:clamp(2.4rem,7vw,5rem);line-height:.98}.hero p:last-child{color:var(--text-secondary);font-size:clamp(1rem,2vw,1.2rem)}.glass-surface{border:1px solid var(--edge);border-radius:var(--radius-card);background:var(--surface);-webkit-backdrop-filter:blur(var(--blur)) saturate(145%);backdrop-filter:blur(var(--blur)) saturate(145%);padding:clamp(20px,3vw,30px);position:relative;overflow:hidden;box-shadow:inset 0 1px #ffffff1f,0 20px 60px #0010202e}.glass-surface:before{content:\"\";pointer-events:none;background:linear-gradient(145deg,#ffffff14,#0000 38%);position:absolute;inset:0}.summary{justify-content:space-between;align-items:center;gap:20px;margin-bottom:14px;display:flex}.manage-callout{border:1px solid var(--edge);background:var(--surface);width:100%;color:var(--text-primary);text-align:left;cursor:pointer;-webkit-backdrop-filter:blur(var(--blur));backdrop-filter:blur(var(--blur));border-radius:18px;justify-content:space-between;align-items:center;gap:16px;margin-bottom:40px;padding:16px 20px;display:flex}.manage-callout span:first-child{gap:3px;display:grid}.manage-callout small{color:var(--text-secondary)}.summary h2,.settings-shell h2{margin:4px 0 0;font-size:clamp(1.45rem,3vw,2rem)}.status-chip,.phase-label{border:1px solid var(--edge);color:var(--text-secondary);background:#ffffff0e;border-radius:999px;padding:7px 11px;font-size:.75rem}.section-heading{justify-content:space-between;align-items:end;margin-bottom:18px;display:flex}.section-heading h2{margin:0;font-size:1.8rem}.section-heading>span{color:var(--text-muted)}.app-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;display:grid}.app-tile{border:1px solid var(--edge);border-radius:var(--radius-card);background:var(--surface);min-height:190px;color:var(--text-primary);text-align:left;cursor:pointer;-webkit-backdrop-filter:blur(var(--blur));backdrop-filter:blur(var(--blur));transition:transform var(--transition),background var(--transition);flex-direction:column;align-items:flex-start;gap:8px;padding:20px;display:flex;position:relative}.app-tile:hover{background:color-mix(in srgb,var(--surface) 85%,white 15%);transform:translateY(-3px)}.app-icon{border-radius:var(--radius-icon);background:linear-gradient(145deg,var(--app-icon-start,#86d5ff),var(--app-icon-end,#267fc4));width:58px;height:58px;color:var(--app-icon-foreground,white);box-shadow:inset 0 1px #fff9,0 12px 25px var(--app-icon-shadow,#00142a55);place-items:center;margin-bottom:8px;font-size:1.8rem;display:grid}.app-icon ha-icon{--mdc-icon-size:35px;filter:drop-shadow(0 2px 2px var(--app-glyph-shadow,transparent))}.app-name{font-size:1.05rem;font-weight:800}.app-description{color:var(--text-secondary);font-size:.82rem;line-height:1.35}.phase-label{margin-top:auto;padding:4px 8px;font-size:.65rem}.settings-shell{max-width:850px}.settings-shell>.glass-surface{margin-bottom:18px}.settings-shell fieldset{border:0;margin:24px 0 0;padding:0}.settings-shell legend{margin-bottom:10px;font-weight:750}.segmented{border:1px solid var(--edge);background:#00000016;border-radius:16px;grid-template-columns:repeat(3,1fr);gap:6px;padding:5px;display:grid}.segmented button{color:var(--text-secondary);text-transform:capitalize;cursor:pointer;background:0 0;border:0;border-radius:12px}.segmented button[aria-pressed=true]{background:var(--surface-strong);color:var(--text-primary);box-shadow:0 4px 16px #0010202b}.row-action{border:1px solid var(--edge);width:100%;color:var(--text-primary);cursor:pointer;text-align:left;background:#ffffff0a;border-radius:16px;justify-content:space-between;align-items:center;margin-top:18px;padding:12px 14px;display:flex}.version{color:var(--text-muted);font-size:.78rem}.bottom-nav{display:none}.fatal-error{background:var(--wallpaper);min-height:100vh;color:var(--text-primary);place-content:center;padding:32px;display:grid}.back-button{color:inherit;background:0 0;border:1px solid;margin:0 0 20px}.manager-shell{min-height:100vh;color:var(--text-primary);background:var(--wallpaper);padding:clamp(24px,5vw,64px)}.manager-shell>.hero{margin-bottom:20px}.manager-status,.manager-tools,.group-editor,.entity-list,.save-bar{max-width:1180px;margin-inline:auto}.manager-status{color:var(--text-secondary)}.manager-tools,.group-editor{border:1px solid var(--edge);border-radius:var(--radius-card);background:var(--surface);-webkit-backdrop-filter:blur(var(--blur));backdrop-filter:blur(var(--blur));margin-bottom:16px;padding:20px}.manager-tools{grid-template-columns:minmax(240px,1fr) auto;align-items:end;gap:16px;display:grid}.manager-tools label,.rename{gap:6px;font-size:.78rem;font-weight:700;display:grid}.manager-tools input,.group-create input,.rename input{border:1px solid var(--edge);min-height:44px;color:var(--text-primary);background:#0002;border-radius:12px;padding:10px 12px}.group-editor h2{margin:4px 0 16px}.group-create{gap:8px;display:flex}.group-create input{flex:1}.group-create button,.save-bar button{background:var(--accent-strong);color:#fff;border:0;border-radius:12px;padding:8px 18px;font-weight:800}.group-editor details{border-top:1px solid var(--edge);padding:12px 0}.group-editor summary{cursor:pointer;font-weight:800}.group-editor summary span{color:var(--text-muted)}.membership-grid{grid-template-columns:repeat(3,1fr);gap:8px;max-height:280px;padding:12px 0;display:grid;overflow:auto}.membership-grid label{align-items:center;gap:8px;font-size:.8rem;display:flex}.entity-list{gap:8px;padding-bottom:88px;display:grid}.entity-row{border:1px solid var(--edge);background:var(--surface);-webkit-backdrop-filter:blur(var(--blur));backdrop-filter:blur(var(--blur));border-radius:18px;grid-template-columns:minmax(180px,1.2fr) minmax(180px,1fr) auto auto;align-items:center;gap:14px;padding:14px 16px;display:grid}.entity-row.excluded{opacity:.68}.entity-identity{gap:4px;min-width:0;display:grid}.entity-identity code{color:var(--text-muted);text-overflow:ellipsis;overflow:hidden}.include-button,.reorder button{border:1px solid var(--edge);color:var(--text-primary);background:#ffffff0b;border-radius:12px}.include-button[aria-pressed=true]{background:#2d9d6d55}.reorder{gap:5px;display:flex}.reorder button{width:44px}.save-bar{z-index:12;border:1px solid var(--edge);background:var(--surface-strong);-webkit-backdrop-filter:blur(var(--blur));backdrop-filter:blur(var(--blur));border-radius:18px;justify-content:space-between;align-items:center;padding:12px 16px;display:flex;position:fixed;inset:auto 20px 18px;box-shadow:0 14px 40px #0006}.manager-status,.policy-editor{max-width:1180px;margin-inline:auto}.manager-tools{grid-template-columns:repeat(4,minmax(140px,1fr))}.manager-tools label,.policy-editor label{gap:6px;font-size:.78rem;font-weight:700;display:grid}.manager-tools select,.policy-editor select{border:1px solid var(--edge);background:var(--surface-strong);min-height:44px;color:var(--text-primary);border-radius:12px;padding:10px 12px}.bulk-actions{gap:8px;display:flex}.bulk-actions button,.policy-editor button{border:1px solid var(--edge);min-height:44px;color:var(--text-primary);background:#ffffff0d;border-radius:12px;padding:8px 12px}.policy-editor{border:1px solid var(--edge);border-radius:var(--radius-card);background:var(--surface);-webkit-backdrop-filter:blur(var(--blur));backdrop-filter:blur(var(--blur));grid-template-columns:1fr 180px 180px 1fr auto;align-items:end;gap:16px;margin-bottom:16px;padding:20px;display:grid}.policy-editor h2{margin:4px 0 0}.rule-preview{display:grid}.rule-preview strong{font-size:1.7rem}.rule-preview span,.policy-editor>p{color:var(--text-secondary);font-size:.78rem}.policy-editor ul,.policy-editor>p{grid-column:1/-1}.new-device-policy{border:1px solid var(--edge);border-radius:var(--radius-card);background:var(--surface);max-width:1180px;-webkit-backdrop-filter:blur(var(--blur));backdrop-filter:blur(var(--blur));grid-template-columns:1fr minmax(220px,280px);align-items:end;gap:16px;margin:0 auto 16px;padding:20px;display:grid}.new-device-policy h2{margin:4px 0 0}.new-device-policy label{gap:6px;font-size:.78rem;font-weight:700;display:grid}.new-device-policy select{border:1px solid var(--edge);background:var(--surface-strong);min-height:44px;color:var(--text-primary);border-radius:12px;padding:10px 12px}.new-device-policy>p,.new-entity-list{grid-column:1/-1}.new-device-policy>p{color:var(--text-secondary);margin:0;font-size:.82rem}.new-entity-list{gap:8px;display:grid}.new-entity-list article{border-top:1px solid var(--edge);grid-template-columns:1fr auto auto;align-items:center;gap:8px;padding:10px 0;display:grid}.new-entity-list span{gap:3px;min-width:0;display:grid}.new-entity-list code{color:var(--text-muted);text-overflow:ellipsis;overflow:hidden}.new-entity-list button{border:1px solid var(--edge);min-height:40px;color:var(--text-primary);background:#ffffff0d;border-radius:12px;padding:7px 11px}.missing-entities{border-radius:var(--radius-card);background:var(--surface);max-width:1180px;-webkit-backdrop-filter:blur(var(--blur));backdrop-filter:blur(var(--blur));border:1px solid #d99a3d88;margin:0 auto 16px;padding:20px}.missing-entities h2{margin:4px 0 8px}.missing-entities p{color:var(--text-secondary)}.missing-entities code{color:var(--text-primary)}@media (width<=1023px){.app-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.manager-tools,.policy-editor{grid-template-columns:repeat(2,1fr)}}@media (width<=599px){.shell-content{width:100%;margin:0;padding:18px 12px 88px}.hero h1{font-size:3rem}.summary{flex-direction:column;align-items:flex-start}.app-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.app-tile{min-height:170px;padding:16px}.app-icon{width:52px;height:52px}.segmented{grid-template-columns:1fr}.manager-shell{padding:24px 12px 100px}.manager-tools,.policy-editor,.new-device-policy{grid-template-columns:1fr}.policy-editor ul,.policy-editor>p,.new-device-policy>p,.new-entity-list{grid-column:1}.new-entity-list article{grid-template-columns:1fr 1fr}.new-entity-list article span{grid-column:1/-1}.entity-row{grid-template-columns:1fr auto}.rename{grid-column:1/-1}.membership-grid{grid-template-columns:1fr}.save-bar{inset:auto 10px 10px}.save-bar span{font-size:.72rem}}.entity-row{grid-template-columns:minmax(180px,1.2fr) minmax(180px,1fr) auto auto auto}.include-button,.reset-button,.reorder button{min-height:44px}.reset-button{border:1px solid var(--edge);color:var(--text-primary);background:#ffffff0b;border-radius:12px}.unavailable-state{background:#a94a4555;border-radius:999px;width:max-content;padding:2px 7px;font-size:.7rem;font-weight:800}.missing-entities ul{gap:8px;padding:0;list-style:none;display:grid}.missing-entities li{grid-template-columns:minmax(180px,1fr) minmax(240px,2fr) auto;align-items:center;gap:10px;display:grid}.missing-entities select,.missing-entities button{border:1px solid var(--edge);background:var(--surface-strong);min-height:44px;color:var(--text-primary);border-radius:12px}@media (width<=599px){.entity-row{grid-template-columns:1fr auto}.missing-entities li{grid-template-columns:1fr}}@media (prefers-reduced-motion:reduce){*,:before,:after{scroll-behavior:auto!important;transition:none!important;animation:none!important}}.virtual-list{overscroll-behavior:contain;scrollbar-gutter:stable;position:relative;overflow:auto}.virtual-list:focus-visible{outline:3px solid var(--focus);outline-offset:3px}.virtual-list-space{width:100%;position:relative}.virtual-list-item{padding-bottom:8px;position:absolute;inset:0 0 auto}.entity-list.virtual-list{max-width:1180px;margin-inline:auto;padding-bottom:0;display:block}.entity-list .entity-row{min-height:100%}.membership-grid.virtual-list{padding:0;display:block}.membership-grid .virtual-list-item{padding:4px 0}.membership-grid .virtual-list-item label{min-height:40px;padding:0 4px}";
// src/home-screen/folder-management.ts
function mt(e) {
	return new Set(e.items.flatMap((e) => e.type === "folder" ? e.appIds : []));
}
function ht(e) {
	let t = mt(e);
	return e.items.filter((e) => e.type !== "app" || !t.has(e.appId));
}
function gt(e, t, n, r, i) {
	let a = e.pages.find((e) => e.id === t), o = r.trim(), s = a ? mt(a) : /* @__PURE__ */ new Set(), c = a?.items.filter((t) => t.type === "app" && !e.dock.includes(t.id) && !s.has(t.appId)) ?? [], l = [...new Set(i)].filter((e) => c.some((t) => t.appId === e)), u = c.find((e) => e.appId === l[0]);
	if (!a || !o || !u || l.length === 0 || a.items.some((e) => e.id === n)) return e;
	let d = {
		id: n,
		type: "folder",
		name: o,
		appIds: l,
		position: { ...u.position }
	};
	return Ct(e, {
		...a,
		items: [...a.items, d]
	});
}
function _t(e, t, n, r) {
	let i = r.trim();
	return i ? St(e, t, n, (e) => ({
		...e,
		name: i
	})) : e;
}
function vt(e, t, n) {
	let r = e.pages.find((e) => e.id === t);
	return !r || !r.items.some((e) => e.id === n && e.type === "folder") ? e : Ct(e, {
		...r,
		items: r.items.filter((e) => e.id !== n)
	});
}
function yt(e, t, n, r) {
	let i = e.pages.find((e) => e.id === t), a = i?.items.some((t) => t.type === "app" && t.appId === r && !e.dock.includes(t.id));
	return !i || !a ? e : Ct(e, {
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
function bt(e, t, n, r) {
	return St(e, t, n, (e) => ({
		...e,
		appIds: e.appIds.filter((e) => e !== r)
	}));
}
function xt(e, t, n, r, i) {
	return St(e, t, n, (e) => {
		let t = e.appIds.indexOf(r), n = i === "up" ? t - 1 : t + 1;
		if (t < 0 || n < 0 || n >= e.appIds.length) return e;
		let a = [...e.appIds];
		return [a[t], a[n]] = [a[n], a[t]], {
			...e,
			appIds: a
		};
	});
}
function St(e, t, n, r) {
	let i = e.pages.find((e) => e.id === t);
	return !i || !i.items.some((e) => e.id === n && e.type === "folder") ? e : Ct(e, i, n, r);
}
function Ct(e, t, n, r) {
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
function wt(e) {
	return e < 600 ? 4 : e < 1024 ? 6 : e < 1440 ? 8 : 12;
}
function Tt(e, t) {
	return e.x < t.x + t.width && e.x + e.width > t.x && e.y < t.y + t.height && e.y + e.height > t.y;
}
function Et(e, t, n, r) {
	return Ft(t, n) && !e.some((e) => e.id !== r && Tt(e.position, t));
}
function Dt(e, t, n, r, i) {
	let a = Pt(n, r);
	if (!Lt(a, i) && Et(e, a, r, t.id)) return It(t, a);
	let o = Math.max(a.y + e.length * 4 + 8, 16);
	for (let n = 1; n <= o + r; n += 1) {
		let s = [];
		for (let e = 0; e <= o; e += 1) for (let t = 0; t <= r - a.width; t += 1) Math.abs(t - a.x) + Math.abs(e - a.y) === n && s.push({
			...a,
			x: t,
			y: e
		});
		s.sort((e, t) => e.y - t.y || e.x - t.x);
		let c = s.find((n) => !Lt(n, i) && Et(e, n, r, t.id));
		if (c) return It(t, c);
	}
	return It(t, {
		...a,
		x: 0,
		y: o + 1
	});
}
function Ot(e, t, n) {
	return [...e].sort((e, t) => e.position.y - t.position.y || e.position.x - t.position.x || e.id.localeCompare(t.id)).reduce((e, r) => {
		let i = Math.min(r.position.width, n), a = Math.max(1, t - r.position.width), o = Math.max(0, n - i), s = Math.round(r.position.x / a * o);
		return [...e, Dt(e, r, {
			...r.position,
			x: s,
			width: i
		}, n)];
	}, []);
}
function kt(e, t, n, r) {
	let i = e.find((e) => e.id === t);
	if (!i) return [...e];
	let a = n === "left" ? [-1, 0] : n === "right" ? [1, 0] : n === "up" ? [0, -1] : [0, 1], o = Dt(e, i, {
		...i.position,
		x: i.position.x + a[0],
		y: i.position.y + a[1]
	}, r, i.position);
	return e.map((e) => e.id === t ? o : e);
}
function At(e, t, n, r, i) {
	let a = e.find((e) => e.id === t);
	if (!a) return [...e];
	let o = Dt(e, a, {
		...a.position,
		x: n,
		y: r
	}, i, a.position);
	return e.map((e) => e.id === t ? o : e);
}
function jt(e, t, n, r, i, a) {
	let o = Math.max(0, Math.min(r - 1, Math.floor((e - n.left) / Math.max(n.width, 1) * r))), s = r === 1 ? 0 : Math.round(o / (r - 1) * (i - 1)), c = Number.isFinite(a) && a > 0 ? a : 1;
	return {
		x: s,
		y: Math.max(0, Math.floor((t - n.top) / c))
	};
}
function Mt(e, t, n) {
	let r = Number.isFinite(e) && e > 0 ? e : t;
	return (Number.isFinite(r) && r > 0 ? r : 1) + (Number.isFinite(n) && n > 0 ? n : 0);
}
function Nt(e, t, n, r, i) {
	let a = e.find((e) => e.id === t);
	if (!a) return [...e];
	let o = Pt({
		...a.position,
		width: n,
		height: r
	}, i);
	return Et(e, o, i, t) ? e.map((e) => e.id === t ? It(a, o) : e) : [...e];
}
function Pt(e, t) {
	let n = Math.max(1, Math.min(Math.trunc(e.width), t)), r = Math.max(1, Math.min(Math.trunc(e.height), 12));
	return {
		x: Math.max(0, Math.min(Math.trunc(e.x), t - n)),
		y: Math.max(0, Math.trunc(e.y)),
		width: n,
		height: r
	};
}
function Ft(e, t) {
	return Number.isInteger(e.x) && Number.isInteger(e.y) && Number.isInteger(e.width) && Number.isInteger(e.height) && e.x >= 0 && e.y >= 0 && e.width >= 1 && e.height >= 1 && e.x + e.width <= t;
}
function It(e, t) {
	return {
		...e,
		position: t
	};
}
function Lt(e, t) {
	return !!(t && e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height);
}
function Rt(e) {
	let t = e.map((e, t) => ({
		id: `app-${e.id}`,
		type: "app",
		appId: e.id,
		position: {
			x: t % 4,
			y: Math.floor(t / 4),
			width: 1,
			height: 1
		}
	})), n = [
		"lights",
		"climate",
		"switches"
	].map((e) => `app-${e}`).filter((e) => t.some((t) => t.id === e));
	return {
		pages: [{
			id: "main",
			name: "Home",
			items: t
		}],
		dock: n
	};
}
// src/home-screen/page-management.ts
function zt(e, t, n) {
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
function Bt(e, t, n) {
	let r = n.trim();
	return r ? {
		...e,
		pages: e.pages.map((e) => e.id === t ? {
			...e,
			name: r
		} : e)
	} : e;
}
function Vt(e, t, n) {
	let r = e.pages.findIndex((e) => e.id === t), i = n === "left" ? r - 1 : r + 1;
	if (r < 0 || i < 0 || i >= e.pages.length) return e;
	let a = [...e.pages];
	return [a[r], a[i]] = [a[i], a[r]], {
		...e,
		pages: a
	};
}
function Ht(e, t, n, r, i) {
	if (n === r) return e;
	let a = e.pages.find((e) => e.id === n), o = e.pages.find((e) => e.id === r), s = a?.items.find((e) => e.id === t);
	if (!a || !o || !s || e.dock.includes(t)) return e;
	let c = Dt(o.items, s, s.position, i);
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
function Ut(e, t, n) {
	if (e.pages.length <= 1) return e;
	let r = e.pages.find((e) => e.id === t), i = e.pages.filter((e) => e.id !== t);
	if (!r || i.length === e.pages.length) return e;
	let a = i[0], o = r.items.reduce((e, t) => ({
		...e,
		items: [...e.items, Dt(e.items, t, t.position, n)]
	}), a);
	return {
		...e,
		pages: i.map((e) => e.id === a.id ? o : e)
	};
}
// src/home-screen/launcher-management.ts
function Wt(e, t, n, r, i) {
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
	return qt(e, t, [...a.items, Dt(a.items, s, o, i)]);
}
function Gt(e, t) {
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
function Kt(e, t, n, r = 6) {
	let i = e.pages.flatMap((e) => e.items).find((e) => e.id === t);
	return !i || i.type !== "app" || n === e.dock.includes(t) || n && e.dock.length >= r ? e : {
		...e,
		dock: n ? [...e.dock, t] : e.dock.filter((e) => e !== t)
	};
}
function qt(e, t, n) {
	return {
		...e,
		pages: e.pages.map((e) => e.id === t ? {
			...e,
			items: n
		} : e)
	};
}
// src/widgets/registry.tsx
pe();
function Jt({ configuration: e }) {
	let t = e.showSeconds === !0, n = e.hour12 !== !1, [r, i] = (0, f.useState)(() => /* @__PURE__ */ new Date());
	return (0, f.useEffect)(() => {
		let e = window.setInterval(() => i(/* @__PURE__ */ new Date()), t ? 1e3 : 3e4);
		return () => window.clearInterval(e);
	}, [t]), /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "clock-widget",
		children: [/* @__PURE__ */ (0, x.jsx)("time", {
			dateTime: r.toISOString(),
			children: new Intl.DateTimeFormat(void 0, {
				hour: "numeric",
				minute: "2-digit",
				second: t ? "2-digit" : void 0,
				hour12: n
			}).format(r)
		}), /* @__PURE__ */ (0, x.jsx)("span", { children: new Intl.DateTimeFormat(void 0, {
			weekday: "long",
			day: "numeric",
			month: "short"
		}).format(r) })]
	});
}
function Yt(e) {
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
function Xt(e, t) {
	let n = typeof e.entityId == "string" ? e.entityId : "";
	return {
		entityId: n,
		entity: t.getEntity(n),
		name: typeof e.name == "string" && e.name.trim() ? e.name.trim() : void 0
	};
}
function Zt({ configuration: e, adapter: t, interactive: n }) {
	let { entityId: r, entity: i, name: a } = Xt(e, t), { pending: o, message: s, run: c } = Yt(t), l = typeof i?.attributes.brightness == "number" ? Math.round(i.attributes.brightness / 2.55) : 0, [u, d] = (0, f.useState)(), p = u ?? l;
	if (!i) return /* @__PURE__ */ (0, x.jsx)(en, {
		name: a || r || "Light",
		state: r ? "Entity not found" : "Choose an entity",
		error: !0
	});
	let m = i.state === "unavailable" || i.state === "unknown", h = w(i).includes("brightness"), g = !n || m || o, _ = () => void c({
		domain: "light",
		service: i.state === "on" ? "turn_off" : "turn_on",
		target: { entity_id: r }
	}, "Command sent"), v = () => void c({
		domain: "light",
		service: "turn_on",
		target: { entity_id: r },
		data: { brightness_pct: p }
	}, "Brightness sent");
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "control-widget light-widget",
		children: [
			/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("strong", { children: a || rn(i) }), /* @__PURE__ */ (0, x.jsx)("span", { children: m ? "Unavailable" : i.state === "on" ? "On" : "Off" })] }),
			/* @__PURE__ */ (0, x.jsx)("button", {
				type: "button",
				"aria-label": `${i.state === "on" ? "Turn off" : "Turn on"} ${a || rn(i)}`,
				"aria-pressed": i.state === "on",
				disabled: g,
				onClick: _,
				children: o ? "…" : i.state === "on" ? "On" : "Off"
			}),
			h && /* @__PURE__ */ (0, x.jsxs)("label", { children: [
				"Brightness ",
				/* @__PURE__ */ (0, x.jsx)("input", {
					type: "range",
					min: "1",
					max: "100",
					value: p || 1,
					disabled: g,
					"aria-label": `${a || rn(i)} brightness`,
					onChange: (e) => d(Number(e.target.value)),
					onPointerUp: v,
					onKeyUp: v
				}),
				/* @__PURE__ */ (0, x.jsxs)("span", { children: [p, "%"] })
			] }),
			s && /* @__PURE__ */ (0, x.jsx)("small", {
				role: s === "Action failed" ? "alert" : "status",
				children: s
			})
		]
	});
}
function Qt({ configuration: e, adapter: t, interactive: n }) {
	let { entityId: r, entity: i, name: a } = Xt(e, t), { pending: o, message: s, run: c } = Yt(t);
	if (!i) return /* @__PURE__ */ (0, x.jsx)(en, {
		name: a || r || "Climate",
		state: r ? "Entity not found" : "Choose an entity",
		error: !0
	});
	let l = i.state === "unavailable" || i.state === "unknown", u = tn(i.attributes.current_temperature), d = tn(i.attributes.temperature), f = tn(i.attributes.min_temp) ?? 7, p = tn(i.attributes.max_temp) ?? 35, m = tn(i.attributes.target_temp_step) ?? .5, h = typeof i.attributes.temperature_unit == "string" ? i.attributes.temperature_unit : "°", g = (e) => {
		if (d === void 0) return;
		let t = Math.min(p, Math.max(f, Math.round((d + e * m) / m) * m));
		c({
			domain: "climate",
			service: "set_temperature",
			target: { entity_id: r },
			data: { temperature: t }
		}, "Temperature sent");
	};
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "control-widget climate-widget",
		children: [
			/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("strong", { children: a || rn(i) }), /* @__PURE__ */ (0, x.jsx)("span", { children: l ? "Unavailable" : i.state })] }),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "climate-readings",
				children: [/* @__PURE__ */ (0, x.jsxs)("span", { children: ["Current ", /* @__PURE__ */ (0, x.jsxs)("b", { children: [u ?? "—", u !== void 0 && h] })] }), /* @__PURE__ */ (0, x.jsxs)("span", { children: ["Target ", /* @__PURE__ */ (0, x.jsxs)("b", { children: [d ?? "—", d !== void 0 && h] })] })]
			}),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "stepper",
				"aria-label": `${a || rn(i)} target temperature`,
				children: [/* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					"aria-label": "Decrease target temperature",
					disabled: !n || l || o || d === void 0 || d <= f,
					onClick: () => g(-1),
					children: "−"
				}), /* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					"aria-label": "Increase target temperature",
					disabled: !n || l || o || d === void 0 || d >= p,
					onClick: () => g(1),
					children: "+"
				})]
			}),
			s && /* @__PURE__ */ (0, x.jsx)("small", {
				role: "status",
				children: s
			})
		]
	});
}
function $t({ configuration: e, adapter: t, interactive: n }) {
	let { entityId: r, entity: i, name: a } = Xt(e, t), { pending: o, message: s, run: c } = Yt(t);
	if (!i) return /* @__PURE__ */ (0, x.jsx)(en, {
		name: a || r || "Scene",
		state: r ? "Entity not found" : "Choose an entity",
		error: !0
	});
	let l = i.state === "unavailable" || i.state === "unknown";
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "control-widget scene-widget",
		children: [
			/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("strong", { children: a || rn(i) }), /* @__PURE__ */ (0, x.jsx)("span", { children: l ? "Unavailable" : "Ready" })] }),
			/* @__PURE__ */ (0, x.jsx)("button", {
				type: "button",
				disabled: !n || l || o,
				onClick: () => void c({
					domain: "scene",
					service: "turn_on",
					target: { entity_id: r }
				}, "Scene activated"),
				children: o ? "Activating…" : "Activate"
			}),
			s && /* @__PURE__ */ (0, x.jsx)("small", {
				role: "status",
				children: s
			})
		]
	});
}
function en({ name: e, state: t, error: n = !1 }) {
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: `entity-widget-state ${n ? "widget-error" : "unavailable"}`,
		role: "status",
		children: [/* @__PURE__ */ (0, x.jsx)("strong", { children: e }), /* @__PURE__ */ (0, x.jsx)("span", { children: t })]
	});
}
function tn(e) {
	return typeof e == "number" && Number.isFinite(e) ? e : void 0;
}
function nn({ configuration: e, adapter: t }) {
	let n = typeof e.entityId == "string" ? e.entityId : "", r = t.getEntity(n), i = typeof e.name == "string" ? e.name.trim() : "";
	if (!r) return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "entity-widget-state widget-error",
		role: "status",
		children: [/* @__PURE__ */ (0, x.jsx)("strong", { children: i || n || "Entity" }), /* @__PURE__ */ (0, x.jsx)("span", { children: n ? "Entity not found" : "Choose an entity" })]
	});
	let a = i || rn(r);
	if (r.state === "unavailable" || r.state === "unknown") return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "entity-widget-state unavailable",
		role: "status",
		children: [/* @__PURE__ */ (0, x.jsx)("strong", { children: a }), /* @__PURE__ */ (0, x.jsx)("span", { children: r.state === "unknown" ? "Unknown" : "Unavailable" })]
	});
	let o = typeof r.attributes.unit_of_measurement == "string" ? r.attributes.unit_of_measurement : "";
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "entity-widget-state",
		children: [/* @__PURE__ */ (0, x.jsx)("strong", { children: a }), /* @__PURE__ */ (0, x.jsxs)("span", {
			className: "entity-widget-value",
			children: [r.state, o && /* @__PURE__ */ (0, x.jsxs)("small", { children: [" ", o] })]
		})]
	});
}
function rn(e) {
	return typeof e.attributes.friendly_name == "string" ? e.attributes.friendly_name : e.entity_id;
}
function an(e) {
	return typeof e.entityId == "string" && (!e.entityId || e.entityId.includes(".")) && typeof e.name == "string" && e.name.length <= 80;
}
var on = [{
	width: 2,
	height: 1
}, {
	width: 2,
	height: 2
}], sn = [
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
		component: Jt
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
		validateConfiguration: an,
		supportsEntity: (e) => e.entity_id.startsWith("light."),
		component: Zt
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
		validateConfiguration: an,
		supportsEntity: (e) => e.entity_id.startsWith("climate."),
		component: Qt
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
		validateConfiguration: an,
		supportsEntity: (e) => e.entity_id.startsWith("scene."),
		component: $t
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
		supportedSizes: [...on],
		defaultConfiguration: {
			entityId: "",
			name: ""
		},
		validateConfiguration: an,
		supportsEntity: (e) => e.entity_id.startsWith("sensor.") || e.entity_id.startsWith("binary_sensor."),
		component: nn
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
		supportedSizes: [...on],
		defaultConfiguration: {
			entityId: "",
			name: ""
		},
		validateConfiguration: an,
		supportsEntity: (e) => e.attributes.device_class === "battery",
		component: nn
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
		supportedSizes: [...on],
		defaultConfiguration: {
			entityId: "",
			name: ""
		},
		validateConfiguration: an,
		supportsEntity: () => !0,
		component: nn
	}
];
function cn(e) {
	return sn.find((t) => t.id === e);
}
var ln = class extends f.Component {
	state = { failed: !1 };
	static getDerivedStateFromError() {
		return { failed: !0 };
	}
	componentDidCatch() {}
	render() {
		return this.state.failed ? /* @__PURE__ */ (0, x.jsxs)("div", {
			className: "widget-error",
			role: "alert",
			children: [this.props.name, " could not be displayed."]
		}) : this.props.children;
	}
};
// src/widgets/widget-management.ts
function un(e, t, n, r, i) {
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
	}, c = Dt(a.items, s, o, i);
	return hn(e, t, [...a.items, c]);
}
function dn(e, t, n, r, i) {
	return i.validateConfiguration(r) ? mn(e, t, n, (e) => ({
		...e,
		configuration: structuredClone(r)
	})) : e;
}
function fn(e, t, n, r, i, a, o) {
	if (!a.supportedSizes.some((e) => e.width === r && e.height === i)) return e;
	let s = e.pages.find((e) => e.id === t);
	if (!s) return e;
	let c = Nt(s.items, n, r, i, o);
	return c.every((e, t) => e === s.items[t]) ? e : hn(e, t, c);
}
function pn(e, t, n) {
	let r = e.pages.find((e) => e.id === t);
	return !r || !r.items.some((e) => e.id === n && e.type === "widget") ? e : hn(e, t, r.items.filter((e) => e.id !== n));
}
function mn(e, t, n, r) {
	let i = e.pages.find((e) => e.id === t);
	return !i || !i.items.some((e) => e.id === n && e.type === "widget") ? e : hn(e, t, i.items.map((e) => e.id === n && e.type === "widget" ? r(e) : e));
}
function hn(e, t, n) {
	return {
		...e,
		pages: e.pages.map((e) => e.id === t ? {
			...e,
			items: n
		} : e)
	};
}
// src/home-screen/home-screen.css?inline
var gn = ".home-layout{min-height:calc(100vh - 96px)}.home-layout .section-heading{align-items:center}.edit-layout,.edit-toolbar button,.page-tabs button{border:1px solid var(--edge);background:var(--surface);color:var(--text-primary);border-radius:14px;padding:8px 14px}.home-layout-status{min-height:1.3em;color:var(--text-muted);font-size:.78rem}.home-grid{--home-row-height:112px;grid-template-columns:repeat(var(--home-columns),minmax(0,1fr));grid-auto-rows:var(--home-row-height);gap:14px;min-height:112px;display:grid}.home-launcher{min-width:0;position:relative}.launcher-button{width:100%;min-width:44px;height:100%;min-height:44px;color:var(--text-primary);background:0 0;border:0;border-radius:18px;align-content:center;place-items:center;gap:7px;display:grid}.app-icon-wrap{place-items:center;display:grid;position:relative}.launcher-button .app-icon{width:58px;height:58px;margin:0}.launcher-name{text-overflow:ellipsis;white-space:nowrap;max-width:100%;font-size:.76rem;font-weight:800;overflow:hidden}.home-layout[data-show-labels=false] .launcher-name{display:none}.home-layout[data-icon-size=small] .launcher-button .app-icon{width:46px;height:46px}.home-layout[data-icon-size=large] .launcher-button .app-icon{width:70px;height:70px}.app-badge{border:2px solid var(--surface-strong);color:#fff;background:#e24355;border-radius:999px;place-items:center;min-width:22px;min-height:22px;padding:2px 6px;font-size:.67rem;font-weight:900;display:grid;position:absolute;top:-7px;right:-9px}.home-layout.editing .launcher-button .app-icon,.home-layout.editing .folder-icon{outline:1px dashed var(--focus);outline-offset:4px}.home-layout.editing .home-launcher:not(.dock-launcher){cursor:grab;touch-action:none}.home-layout.editing .home-launcher.dragging{z-index:4;cursor:grabbing;opacity:.62;transform:scale(.96)}.home-grid.is-dragging{outline:2px solid var(--focus);outline-offset:6px;border-radius:18px}.launcher-moves{z-index:2;pointer-events:none;grid-template-columns:repeat(2,1fr);gap:2px;display:grid;position:absolute;inset:4px}.launcher-moves button{background:var(--surface-strong);min-height:32px;color:var(--text-primary);pointer-events:auto;opacity:.9;border:0;border-radius:9px}.edit-toolbar{z-index:8;border:1px solid var(--edge);background:var(--surface-strong);-webkit-backdrop-filter:blur(var(--blur));backdrop-filter:blur(var(--blur));border-radius:18px;justify-content:flex-end;gap:8px;margin:0 0 16px;padding:10px;display:flex;position:sticky;top:12px}.edit-toolbar .primary{background:var(--accent-strong);color:#fff}.page-tabs{gap:8px;margin-bottom:16px;display:flex}.page-dots{justify-content:center;gap:8px;margin:14px 0 4px;display:flex}.page-dots button{background:color-mix(in srgb,var(--text-primary) 35%,transparent);border:0;border-radius:999px;width:9px;min-width:9px;height:9px;min-height:9px;padding:0}.page-dots button[aria-selected=true]{background:var(--text-primary);width:22px}.launcher-gallery{border:1px solid var(--edge);background:var(--surface);border-radius:20px;gap:10px;margin:0 0 16px;padding:14px;display:grid}.launcher-gallery>div:last-child{grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;display:grid}.launcher-gallery button{border:1px solid var(--edge);background:var(--surface-strong);color:var(--text-primary);border-radius:14px;justify-items:center;gap:4px;padding:10px;display:grid}.launcher-gallery button:disabled{opacity:.55}.launcher-gallery .app-icon{margin:0}.launcher-gallery small{color:var(--text-muted);text-align:center;font-size:.68rem}.page-tabs button[aria-selected=true]{background:var(--accent-strong)}.page-editor{border:1px solid var(--edge);background:var(--surface);border-radius:18px;grid-template-columns:minmax(150px,1fr) repeat(4,auto);gap:8px;margin:0 0 16px;padding:12px;display:grid}.appearance-editor{border:1px solid var(--edge);background:var(--surface);border-radius:20px;grid-template-columns:repeat(4,minmax(130px,1fr));gap:10px;margin:0 0 16px;padding:14px;display:grid}.appearance-editor>div:first-child,.badge-apps{grid-column:1/-1}.appearance-editor label{color:var(--text-muted);gap:5px;font-size:.75rem;font-weight:800;display:grid}.appearance-editor select{border:1px solid var(--edge);background:var(--surface-strong);min-height:40px;color:var(--text-primary);border-radius:10px;padding:7px 10px}.badge-apps{grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:6px;display:grid}.badge-apps label{align-items:center;gap:6px;display:flex}.page-editor label{color:var(--text-muted);gap:4px;font-size:.72rem;font-weight:800;display:grid}.page-editor input,.page-editor button,.move-page-select{border:1px solid var(--edge);background:var(--surface-strong);min-height:36px;color:var(--text-primary);border-radius:10px;padding:7px 10px}.move-page-select{z-index:3;width:calc(100% - 8px);font-size:.7rem;position:absolute;bottom:4px;left:4px;right:4px}.launcher-actions{z-index:4;gap:3px;display:grid;position:absolute;inset:auto 4px 4px}.launcher-actions button{border:1px solid var(--edge);background:var(--surface-strong);min-height:30px;color:var(--text-primary);border-radius:8px;font-size:.62rem}.move-page-select+.launcher-actions{bottom:42px}.launcher-actions:has(+.move-page-select){bottom:42px}.folder-editor,.folder-contents{border:1px solid var(--edge);background:var(--surface);border-radius:20px;margin:0 0 16px;padding:14px}.folder-editor{gap:10px;display:grid}.folder-editor input,.folder-editor select,.folder-editor button,.folder-contents button{border:1px solid var(--edge);background:var(--surface-strong);min-height:36px;color:var(--text-primary);border-radius:10px;padding:7px 10px}.folder-candidates{flex-wrap:wrap;gap:10px;display:flex}.folder-candidates label{align-items:center;gap:6px;display:flex}.folder-icon{background:var(--accent-soft);border-radius:14px;grid-template-columns:repeat(2,22px);grid-auto-rows:22px;gap:3px;padding:7px;font-size:.9rem;display:grid}.selected-folder-editor{border-top:1px solid var(--edge);grid-template-columns:1fr auto auto;gap:8px;padding-top:10px;display:grid}.selected-folder-editor h4,.selected-folder-editor ol{grid-column:1/-1}.selected-folder-editor li{grid-template-columns:1fr auto auto auto;align-items:center;gap:6px;margin-bottom:6px;display:grid}.folder-apps{grid-template-columns:repeat(auto-fit,minmax(90px,1fr));gap:10px;display:grid}.folder-apps button{place-items:center;gap:6px;display:grid}.widget-gallery{border:1px solid var(--edge);background:var(--surface);border-radius:20px;gap:12px;margin:0 0 16px;padding:14px;display:grid}.widget-gallery-grid{grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;display:grid}.widget-gallery-grid>button{text-align:left;border:1px solid var(--edge);background:var(--surface-strong);color:var(--text-primary);border-radius:14px;grid-template-columns:auto 1fr;gap:3px 8px;padding:12px;display:grid}.widget-gallery-grid>button span{grid-row:1/3;font-size:1.5rem}.widget-gallery-grid small{color:var(--text-muted)}.home-widget{border:1px solid var(--edge);background:var(--surface);min-width:0;color:var(--text-primary);-webkit-backdrop-filter:blur(var(--blur));backdrop-filter:blur(var(--blur));border-radius:24px;place-items:center;display:grid;position:relative;overflow:hidden}.home-widget.dragging{z-index:4;opacity:.62;transform:scale(.98)}.clock-widget{place-items:center;gap:4px;display:grid}.clock-widget time{letter-spacing:-.04em;font-size:clamp(1.5rem,4vw,2.7rem);font-weight:800}.clock-widget span{color:var(--text-muted);font-size:.78rem}.entity-widget-state{text-align:center;place-items:center;gap:8px;padding:14px;display:grid}.entity-widget-state strong{text-overflow:ellipsis;white-space:nowrap;max-width:100%;overflow:hidden}.entity-widget-value{letter-spacing:-.04em;font-size:clamp(1.6rem,4vw,2.8rem);font-weight:800;line-height:1}.entity-widget-value small{color:var(--text-muted);letter-spacing:0;font-size:.45em}.entity-widget-state.unavailable{color:var(--text-muted)}.control-widget{align-content:center;gap:10px;width:100%;height:100%;padding:14px;display:grid}.control-widget>div:first-child{justify-content:space-between;align-items:center;gap:8px;display:flex}.control-widget>div:first-child span,.control-widget small{color:var(--text-muted);font-size:.72rem}.control-widget>button,.stepper button{border:1px solid var(--edge);background:var(--surface-strong);min-height:42px;color:var(--text-primary);border-radius:13px}.light-widget>button[aria-pressed=true]{background:color-mix(in srgb,#ffd166 45%,var(--surface-strong))}.light-widget label{grid-template-columns:auto 1fr auto;align-items:center;gap:8px;font-size:.72rem;display:grid}.light-widget input{min-width:0;accent-color:var(--accent)}.climate-readings{grid-template-columns:1fr 1fr;gap:8px;display:grid}.climate-readings span{color:var(--text-muted);font-size:.7rem;display:grid}.climate-readings b{color:var(--text-primary);font-size:1.35rem}.stepper{grid-template-columns:1fr 1fr;gap:8px;display:grid}.scene-widget>button{background:color-mix(in srgb,var(--accent-strong) 70%,var(--surface))}.widget-edit{z-index:3;border:1px solid var(--edge);background:var(--surface-strong);min-height:32px;color:var(--text-primary);border-radius:9px;position:absolute;bottom:8px;left:8px;right:8px}.selected-widget-editor{border-top:1px solid var(--edge);grid-template-columns:repeat(auto-fit,minmax(150px,auto));gap:10px;padding-top:10px;display:grid}.selected-widget-editor h4{grid-column:1/-1}.selected-widget-editor label{align-items:center;gap:7px;display:flex}.selected-widget-editor select,.selected-widget-editor input,.selected-widget-editor button{border:1px solid var(--edge);background:var(--surface-strong);min-height:36px;color:var(--text-primary);border-radius:10px;padding:7px 10px}.widget-sizes{flex-wrap:wrap;gap:6px;display:flex}.widget-sizes button[aria-pressed=true]{background:var(--accent-strong);color:#fff}.widget-error{color:var(--danger,#b42318);padding:12px}.home-dock{border:1px solid var(--edge);background:var(--surface-strong);width:min(520px,100%);-webkit-backdrop-filter:blur(var(--blur));backdrop-filter:blur(var(--blur));border-radius:24px;justify-content:center;gap:12px;margin:22px auto 0;padding:12px;display:flex}.dock-launcher{flex:0 96px;height:88px}.dock-launcher .launcher-name{display:none}.home-placeholder{border:1px solid var(--edge);background:var(--surface);color:var(--text-secondary);border-radius:22px;place-items:center;display:grid}@media (width<=599px){.home-grid{--home-row-height:96px;gap:10px}.launcher-button .app-icon{width:50px;height:50px}.home-dock{margin-bottom:14px;position:relative}.edit-toolbar{flex-wrap:wrap}.edit-toolbar button{flex:1}.page-editor{grid-template-columns:1fr 1fr}.page-editor label{grid-column:1/-1}.appearance-editor{grid-template-columns:1fr 1fr}}";
// src/home-screen/HomeScreen.tsx
function _n({ adapter: e, apps: t, onOpenApp: n }) {
	let [r, i] = (0, f.useState)(), [a, o] = (0, f.useState)(!1), [s, c] = (0, f.useState)(), [l, u] = (0, f.useState)(), [d, p] = (0, f.useState)(), [m, h] = (0, f.useState)(), [g, _] = (0, f.useState)([]), [v, y] = (0, f.useState)("main"), [b, ee] = (0, f.useState)(!1), [te, ne] = (0, f.useState)("Loading layout…"), [re, ie] = (0, f.useState)(() => window.innerWidth), [S, C] = (0, f.useState)(), [ae, oe] = (0, f.useState)(""), [se, ce] = (0, f.useState)(""), [w, le] = (0, f.useState)(""), [ue, de] = (0, f.useState)([]), [fe, pe] = (0, f.useState)(), [me, T] = (0, f.useState)(""), [E, he] = (0, f.useState)(), D = (0, f.useRef)(null), O = (0, f.useRef)(void 0), ge = (0, f.useRef)(void 0), _e = (0, f.useRef)(!1), ve = (0, f.useMemo)(() => Rt(t), [t]);
	if ((0, f.useEffect)(() => {
		Promise.all([e.getConfiguration(), e.getInfo()]).then(([e, t]) => {
			let n = e.configuration.profiles[e.configuration.activeProfileId], r = En(n && n.homeScreen.pages.some((e) => e.items.length > 0) ? n.homeScreen : ve);
			if (i(e), o(t.isAdmin), c(structuredClone(r)), u(structuredClone(r)), n) {
				let e = {
					...n.appearance,
					badgeApps: n.appearance.badgeApps ?? {}
				};
				p(structuredClone(e)), h(structuredClone(e));
			}
			y(r.pages[0]?.id ?? "main"), ce(r.pages[0]?.name ?? "Home"), ne(n?.homeScreen.pages.some((e) => e.items.length > 0) ? "Layout loaded." : "Recommended layout ready to save.");
		}).catch((e) => ne(`Could not load layout: ${On(e)}`));
	}, [e, ve]), (0, f.useEffect)(() => {
		let e = () => ie(window.innerWidth);
		return window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
	}, []), (0, f.useEffect)(() => {
		d && (document.documentElement.dataset.homeosWallpaper = d.wallpaper);
	}, [d]), !s || !d) return /* @__PURE__ */ (0, x.jsx)("p", {
		className: "home-layout-status",
		role: "status",
		children: te
	});
	let k = s.pages.find((e) => e.id === v) ?? s.pages[0], ye = wt(re), be = Ot(ht(k), 4, ye), xe = new Set(s.dock), Se = be.filter((e) => !xe.has(e.id)), Ce = s.pages.flatMap((e) => e.items), we = s.dock.map((e) => Ce.find((t) => t.id === e)).filter((e) => !!e), A = (e) => {
		_((e) => [...e.slice(-19), {
			homeScreen: structuredClone(s),
			appearance: structuredClone(d)
		}]), c(e);
	}, Te = (e) => {
		_((e) => [...e.slice(-19), {
			homeScreen: structuredClone(s),
			appearance: structuredClone(d)
		}]), p(e);
	}, Ee = (e, t) => {
		let n = s.pages.map((n) => n.id === k.id ? {
			...n,
			items: kt(n.items, e, t, 4)
		} : n);
		A({
			...s,
			pages: n
		});
	}, De = (e, t) => {
		b && !t.target.closest(".launcher-moves") && (O.current = {
			itemId: e,
			pointerId: t.pointerId,
			startX: t.clientX,
			startY: t.clientY,
			active: !1
		});
	}, j = (e) => {
		let t = O.current;
		t && t.pointerId === e.pointerId && (!t.active && Math.hypot(e.clientX - t.startX, e.clientY - t.startY) < 8 || (t.active = !0, e.currentTarget.setPointerCapture?.(e.pointerId), C(t.itemId), e.preventDefault()));
	}, Oe = (e) => {
		let t = O.current;
		if (O.current = void 0, C(void 0), !t?.active || t.pointerId !== e.pointerId || !D.current) return;
		let n = D.current.getBoundingClientRect(), r = window.getComputedStyle(D.current), i = Mt(Number.parseFloat(r.getPropertyValue("--home-row-height")), D.current.querySelector(".home-launcher")?.getBoundingClientRect().height ?? 0, Number.parseFloat(r.rowGap || r.gap || "0")), a = jt(e.clientX, e.clientY, n, ye, 4, i), o = s.pages.map((e) => e.id === k.id ? {
			...e,
			items: At(e.items, t.itemId, a.x, a.y, 4)
		} : e);
		A({
			...s,
			pages: o
		}), ne("Layout changed. Save to keep it.");
	}, ke = async () => {
		if (!r || !a) return;
		ne("Saving layout…");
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
			i(o), u(structuredClone(s)), h(structuredClone(d)), _([]), ee(!1), ne(`Layout saved at revision ${o.revision}.`);
		} catch (e) {
			ne(`Layout save failed: ${On(e)}`);
		}
	}, M = () => {
		l && c(structuredClone(l)), m && p(structuredClone(m)), _([]), ee(!1), ne("Layout changes cancelled.");
	}, Ae = () => {
		let e = g.at(-1);
		e && (c(e.homeScreen), p(e.appearance), _((e) => e.slice(0, -1)));
	}, je = (e) => {
		let t = s.pages.find((t) => t.id === e);
		y(e), ce(t?.name ?? "");
	}, Me = (e) => {
		if (b || !a) return;
		let t = window.setTimeout(() => {
			_e.current = !0, window.setTimeout(() => {
				_e.current = !1;
			}, 750), ee(!0), ne("Editing home screen. Drag icons or use the accessible move controls."), ge.current = void 0;
		}, 550);
		ge.current = {
			pointerId: e.pointerId,
			startX: e.clientX,
			startY: e.clientY,
			timer: t
		};
	}, Ne = (e) => {
		let t = ge.current;
		if (!t || t.pointerId !== e.pointerId) return;
		window.clearTimeout(t.timer), ge.current = void 0;
		let n = e.clientX - t.startX, r = e.clientY - t.startY;
		if (Math.abs(n) < 50 || Math.abs(n) <= Math.abs(r)) return;
		_e.current = !0, window.setTimeout(() => {
			_e.current = !1;
		}, 0);
		let i = s.pages.findIndex((e) => e.id === k.id), a = s.pages[i + (n < 0 ? 1 : -1)];
		a && je(a.id);
	}, N = () => {
		let e = ae.trim();
		if (!e) return;
		let t = tt("page");
		A(zt(s, t, e)), y(t), ce(e), oe("");
	}, Pe = () => {
		let e = Ut(s, k.id, 4);
		e !== s && (A(e), y(e.pages[0].id), ce(e.pages[0].name));
	}, P = (e, t) => {
		A(Ht(s, e, k.id, t, 4)), ne("Launcher moved. Save to keep it.");
	}, F = k.items.find((e) => e.id === fe && e.type === "folder"), Fe = mt(k), Ie = k.items.filter((e) => e.type === "app" && !xe.has(e.id) && !Fe.has(e.appId)), Le = () => {
		let e = tt("folder"), t = gt(s, k.id, e, w, ue);
		t !== s && (A(t), pe(e), T(w.trim()), le(""), de([]));
	}, Re = k.items.find((e) => e.id === E && e.type === "widget"), ze = (e) => {
		let t = cn(e);
		if (!t) return;
		let n = tt("widget");
		A(un(s, k.id, n, t, 4)), he(n);
	}, Be = new Set(s.pages.flatMap((e) => e.items.filter((e) => e.type === "app").map((e) => e.appId))), Ve = (e) => A(Wt(s, k.id, tt("app"), e, 4)), Ue = (e) => A(Gt(s, e)), We = (e) => A(Kt(s, e, !s.dock.includes(e))), Ge = (e) => {
		_e.current ? _e.current = !1 : n(e);
	};
	return /* @__PURE__ */ (0, x.jsxs)("section", {
		className: `home-layout ${b ? "editing" : ""}`,
		"data-icon-size": d.iconSize,
		"data-show-labels": d.showLabels,
		"aria-labelledby": "home-layout-title",
		children: [
			/* @__PURE__ */ (0, x.jsx)("style", {
				"data-homeos-styles": "home-screen",
				children: gn
			}),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "section-heading",
				children: [/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("p", {
					className: "eyebrow",
					children: "Home screen"
				}), /* @__PURE__ */ (0, x.jsx)("h2", {
					id: "home-layout-title",
					children: k.name
				})] }), /* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					className: "edit-layout",
					onClick: () => ee(!0),
					disabled: b || !a,
					children: "Edit"
				})]
			}),
			/* @__PURE__ */ (0, x.jsxs)("p", {
				className: "home-layout-status",
				role: "status",
				children: [te, a ? "" : " Read-only for non-admin users."]
			}),
			b && /* @__PURE__ */ (0, x.jsx)("div", {
				className: "page-tabs",
				role: "tablist",
				"aria-label": "Home screen pages",
				children: s.pages.map((e) => /* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					role: "tab",
					"aria-selected": e.id === k.id,
					onClick: () => je(e.id),
					children: e.name
				}, e.id))
			}),
			b && /* @__PURE__ */ (0, x.jsxs)("div", {
				className: "edit-toolbar",
				"aria-label": "Layout editing controls",
				children: [
					/* @__PURE__ */ (0, x.jsx)("button", {
						type: "button",
						onClick: Ae,
						disabled: g.length === 0,
						children: "Undo"
					}),
					/* @__PURE__ */ (0, x.jsx)("button", {
						type: "button",
						onClick: () => A(ve),
						children: "Restore defaults"
					}),
					/* @__PURE__ */ (0, x.jsx)("button", {
						type: "button",
						onClick: M,
						children: "Cancel"
					}),
					/* @__PURE__ */ (0, x.jsx)("button", {
						type: "button",
						className: "primary",
						onClick: () => void ke(),
						children: "Save layout"
					})
				]
			}),
			b && /* @__PURE__ */ (0, x.jsxs)("section", {
				className: "appearance-editor",
				"aria-label": "Home screen appearance",
				children: [
					/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("p", {
						className: "eyebrow",
						children: "Appearance"
					}), /* @__PURE__ */ (0, x.jsx)("h3", { children: "Home screen style" })] }),
					/* @__PURE__ */ (0, x.jsxs)("label", { children: ["Wallpaper", /* @__PURE__ */ (0, x.jsxs)("select", {
						value: d.wallpaper,
						onChange: (e) => Te({
							...d,
							wallpaper: e.target.value
						}),
						children: [
							/* @__PURE__ */ (0, x.jsx)("option", {
								value: "default-blue",
								children: "Blue"
							}),
							/* @__PURE__ */ (0, x.jsx)("option", {
								value: "aurora",
								children: "Aurora"
							}),
							/* @__PURE__ */ (0, x.jsx)("option", {
								value: "sunset",
								children: "Sunset"
							}),
							/* @__PURE__ */ (0, x.jsx)("option", {
								value: "midnight",
								children: "Midnight"
							})
						]
					})] }),
					/* @__PURE__ */ (0, x.jsxs)("label", { children: ["Icon size", /* @__PURE__ */ (0, x.jsxs)("select", {
						value: d.iconSize,
						onChange: (e) => Te({
							...d,
							iconSize: e.target.value
						}),
						children: [
							/* @__PURE__ */ (0, x.jsx)("option", {
								value: "small",
								children: "Small"
							}),
							/* @__PURE__ */ (0, x.jsx)("option", {
								value: "medium",
								children: "Medium"
							}),
							/* @__PURE__ */ (0, x.jsx)("option", {
								value: "large",
								children: "Large"
							})
						]
					})] }),
					/* @__PURE__ */ (0, x.jsxs)("label", { children: [/* @__PURE__ */ (0, x.jsx)("input", {
						type: "checkbox",
						checked: d.showLabels,
						onChange: (e) => Te({
							...d,
							showLabels: e.target.checked
						})
					}), "Show labels"] }),
					/* @__PURE__ */ (0, x.jsxs)("label", { children: [/* @__PURE__ */ (0, x.jsx)("input", {
						type: "checkbox",
						checked: d.badgesEnabled,
						onChange: (e) => Te({
							...d,
							badgesEnabled: e.target.checked
						})
					}), "Show badges"] }),
					/* @__PURE__ */ (0, x.jsx)("div", {
						className: "badge-apps",
						children: He.map((e) => /* @__PURE__ */ (0, x.jsxs)("label", { children: [
							/* @__PURE__ */ (0, x.jsx)("input", {
								type: "checkbox",
								checked: d.badgeApps[e.id] !== !1,
								disabled: !d.badgesEnabled,
								onChange: (t) => Te({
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
			b && /* @__PURE__ */ (0, x.jsxs)("div", {
				className: "page-editor",
				"aria-label": "Page editing controls",
				children: [
					/* @__PURE__ */ (0, x.jsxs)("label", { children: ["Page name", /* @__PURE__ */ (0, x.jsx)("input", {
						"aria-label": "Current page name",
						value: se,
						maxLength: 80,
						onChange: (e) => ce(e.target.value)
					})] }),
					/* @__PURE__ */ (0, x.jsx)("button", {
						type: "button",
						onClick: () => A(Bt(s, k.id, se)),
						disabled: !se.trim() || se.trim() === k.name,
						children: "Rename"
					}),
					/* @__PURE__ */ (0, x.jsx)("button", {
						type: "button",
						onClick: () => A(Vt(s, k.id, "left")),
						disabled: s.pages[0]?.id === k.id,
						children: "Move page left"
					}),
					/* @__PURE__ */ (0, x.jsx)("button", {
						type: "button",
						onClick: () => A(Vt(s, k.id, "right")),
						disabled: s.pages.at(-1)?.id === k.id,
						children: "Move page right"
					}),
					/* @__PURE__ */ (0, x.jsx)("button", {
						type: "button",
						onClick: Pe,
						disabled: s.pages.length === 1,
						children: "Delete page"
					}),
					/* @__PURE__ */ (0, x.jsxs)("label", { children: ["New page", /* @__PURE__ */ (0, x.jsx)("input", {
						"aria-label": "New page name",
						value: ae,
						maxLength: 80,
						onChange: (e) => oe(e.target.value)
					})] }),
					/* @__PURE__ */ (0, x.jsx)("button", {
						type: "button",
						onClick: N,
						disabled: !ae.trim() || s.pages.length >= 20,
						children: "Add page"
					})
				]
			}),
			b && /* @__PURE__ */ (0, x.jsxs)("section", {
				className: "launcher-gallery",
				"aria-label": "App launcher gallery",
				children: [/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("p", {
					className: "eyebrow",
					children: "Apps"
				}), /* @__PURE__ */ (0, x.jsx)("h3", { children: "Add launchers" })] }), /* @__PURE__ */ (0, x.jsx)("div", { children: He.map((e) => /* @__PURE__ */ (0, x.jsxs)("button", {
					type: "button",
					disabled: Be.has(e.id),
					onClick: () => Ve(e.id),
					children: [
						/* @__PURE__ */ (0, x.jsx)(wn, { app: e }),
						/* @__PURE__ */ (0, x.jsx)("span", { children: e.name }),
						/* @__PURE__ */ (0, x.jsx)("small", { children: Be.has(e.id) ? "Already added" : e.description })
					]
				}, e.id)) })]
			}),
			b && /* @__PURE__ */ (0, x.jsxs)("section", {
				className: "folder-editor",
				"aria-label": "Folder editing controls",
				children: [
					/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("p", {
						className: "eyebrow",
						children: "Folders"
					}), /* @__PURE__ */ (0, x.jsx)("h3", { children: "Group app launchers" })] }),
					/* @__PURE__ */ (0, x.jsxs)("label", { children: ["New folder name", /* @__PURE__ */ (0, x.jsx)("input", {
						"aria-label": "New folder name",
						value: w,
						maxLength: 80,
						onChange: (e) => le(e.target.value)
					})] }),
					/* @__PURE__ */ (0, x.jsx)("div", {
						className: "folder-candidates",
						children: Ie.map((e) => {
							let t = He.find((t) => t.id === e.appId);
							return t && /* @__PURE__ */ (0, x.jsxs)("label", { children: [/* @__PURE__ */ (0, x.jsx)("input", {
								type: "checkbox",
								checked: ue.includes(e.appId),
								onChange: () => de((t) => t.includes(e.appId) ? t.filter((t) => t !== e.appId) : [...t, e.appId])
							}), t.name] }, e.id);
						})
					}),
					/* @__PURE__ */ (0, x.jsx)("button", {
						type: "button",
						onClick: Le,
						disabled: !w.trim() || ue.length === 0,
						children: "Add folder"
					}),
					F && /* @__PURE__ */ (0, x.jsx)(Sn, {
						folder: F,
						apps: He,
						pageItems: k.items,
						name: me || F.name,
						onNameChange: T,
						onUpdate: (e) => A(e),
						configuration: s,
						pageId: k.id,
						onDelete: () => {
							A(vt(s, k.id, F.id)), pe(void 0), T("");
						}
					})
				]
			}),
			b && /* @__PURE__ */ (0, x.jsxs)("section", {
				className: "widget-gallery",
				"aria-label": "Widget gallery",
				children: [
					/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("p", {
						className: "eyebrow",
						children: "Widgets"
					}), /* @__PURE__ */ (0, x.jsx)("h3", { children: "Add a widget" })] }),
					/* @__PURE__ */ (0, x.jsx)("div", {
						className: "widget-gallery-grid",
						children: sn.map((e) => /* @__PURE__ */ (0, x.jsxs)("button", {
							type: "button",
							onClick: () => ze(e.id),
							children: [
								/* @__PURE__ */ (0, x.jsx)("span", {
									"aria-hidden": "true",
									children: e.icon
								}),
								/* @__PURE__ */ (0, x.jsx)("strong", { children: e.name }),
								/* @__PURE__ */ (0, x.jsx)("small", { children: e.description })
							]
						}, e.id))
					}),
					Re && /* @__PURE__ */ (0, x.jsx)(yn, {
						item: Re,
						adapter: e,
						configuration: s,
						pageId: k.id,
						onUpdate: A,
						onDelete: () => {
							A(pn(s, k.id, Re.id)), he(void 0);
						}
					})
				]
			}),
			/* @__PURE__ */ (0, x.jsx)("div", {
				ref: D,
				className: `home-grid ${S ? "is-dragging" : ""}`,
				style: { "--home-columns": ye },
				onPointerDown: Me,
				onPointerUp: Ne,
				onPointerCancel: Ne,
				children: Se.map((t) => t.type === "folder" ? /* @__PURE__ */ (0, x.jsx)(xn, {
					item: t,
					apps: He,
					editing: b,
					onOpenApp: Ge,
					onSelect: () => {
						pe(t.id), T(t.name);
					},
					onMove: Ee
				}, t.id) : t.type === "widget" ? /* @__PURE__ */ (0, x.jsx)(vn, {
					item: t,
					adapter: e,
					editing: b,
					dragging: S === t.id,
					onSelect: () => he(t.id),
					onMove: Ee,
					onPointerDown: De,
					onPointerMove: j,
					onPointerUp: Oe,
					onPointerCancel: Oe
				}, t.id) : /* @__PURE__ */ (0, x.jsx)(Cn, {
					item: t,
					apps: He,
					editing: b,
					dragging: S === t.id,
					pages: s.pages.filter((e) => e.id !== k.id),
					docked: s.dock.includes(t.id),
					badge: d.badgesEnabled && d.badgeApps[t.appId] !== !1 ? Tn(t.appId, e) : void 0,
					onOpenApp: Ge,
					onMove: Ee,
					onMoveToPage: P,
					onRemove: Ue,
					onToggleDock: We,
					onPointerDown: De,
					onPointerMove: j,
					onPointerUp: Oe,
					onPointerCancel: Oe
				}, t.id))
			}),
			s.pages.length > 1 && !b && /* @__PURE__ */ (0, x.jsx)("div", {
				className: "page-dots",
				role: "tablist",
				"aria-label": "Home screen pages",
				children: s.pages.map((e) => /* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					role: "tab",
					"aria-label": `Open ${e.name} page`,
					"aria-selected": e.id === k.id,
					onClick: () => je(e.id)
				}, e.id))
			}),
			!b && F && /* @__PURE__ */ (0, x.jsxs)("div", {
				className: "folder-contents",
				"aria-label": `${F.name} folder`,
				children: [/* @__PURE__ */ (0, x.jsxs)("div", {
					className: "section-heading",
					children: [/* @__PURE__ */ (0, x.jsx)("h3", { children: F.name }), /* @__PURE__ */ (0, x.jsx)("button", {
						type: "button",
						onClick: () => pe(void 0),
						children: "Close folder"
					})]
				}), /* @__PURE__ */ (0, x.jsx)("div", {
					className: "folder-apps",
					children: F.appIds.map((e) => {
						let r = t.find((t) => t.id === e);
						return r && /* @__PURE__ */ (0, x.jsxs)("button", {
							type: "button",
							onClick: () => n(r.id),
							"aria-label": `${r.name}: ${r.description}`,
							children: [/* @__PURE__ */ (0, x.jsx)(wn, { app: r }), /* @__PURE__ */ (0, x.jsx)("span", { children: r.name })]
						}, e);
					})
				})]
			}),
			we.length > 0 && /* @__PURE__ */ (0, x.jsx)("div", {
				className: "home-dock",
				"aria-label": "Dock",
				children: we.map((t) => /* @__PURE__ */ (0, x.jsx)(Cn, {
					item: t,
					apps: He,
					editing: b,
					docked: !0,
					badge: t.type === "app" && d.badgesEnabled && d.badgeApps[t.appId] !== !1 ? Tn(t.appId, e) : void 0,
					onOpenApp: Ge,
					onMove: Ee,
					onRemove: Ue,
					onToggleDock: We,
					dock: !0
				}, t.id))
			})
		]
	});
}
function vn({ item: e, adapter: t, editing: n, dragging: r, onSelect: i, onMove: a, onPointerDown: o, onPointerMove: s, onPointerUp: c, onPointerCancel: l }) {
	let u = cn(e.widgetType);
	if (!u) return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "home-widget widget-error",
		style: Dn(e),
		role: "alert",
		children: [
			"Unknown widget: ",
			e.widgetType,
			n && /* @__PURE__ */ (0, x.jsx)("button", {
				type: "button",
				className: "widget-edit",
				onClick: i,
				children: "Manage unavailable widget"
			})
		]
	});
	let d = u.component;
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: `home-widget ${r ? "dragging" : ""}`,
		style: Dn(e),
		onPointerDown: (t) => o(e.id, t),
		onPointerMove: s,
		onPointerUp: c,
		onPointerCancel: l,
		children: [/* @__PURE__ */ (0, x.jsx)(ln, {
			name: u.name,
			children: /* @__PURE__ */ (0, x.jsx)(d, {
				configuration: e.configuration,
				adapter: t,
				interactive: !n
			})
		}), n && /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [/* @__PURE__ */ (0, x.jsxs)("button", {
			type: "button",
			className: "widget-edit",
			onClick: i,
			children: ["Configure ", u.name]
		}), /* @__PURE__ */ (0, x.jsxs)("div", {
			className: "launcher-moves",
			"aria-label": `Move ${u.name} widget`,
			children: [
				/* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					"aria-label": `Move ${u.name} widget left`,
					onClick: () => a(e.id, "left"),
					children: "←"
				}),
				/* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					"aria-label": `Move ${u.name} widget up`,
					onClick: () => a(e.id, "up"),
					children: "↑"
				}),
				/* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					"aria-label": `Move ${u.name} widget down`,
					onClick: () => a(e.id, "down"),
					children: "↓"
				}),
				/* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					"aria-label": `Move ${u.name} widget right`,
					onClick: () => a(e.id, "right"),
					children: "→"
				})
			]
		})] })]
	});
}
function yn({ item: e, adapter: t, configuration: n, pageId: r, onUpdate: i, onDelete: a }) {
	let o = cn(e.widgetType);
	if (!o) return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "selected-widget-editor",
		role: "alert",
		children: ["This widget type is unavailable.", /* @__PURE__ */ (0, x.jsx)("button", {
			type: "button",
			onClick: a,
			children: "Remove widget"
		})]
	});
	let s = o.supportsEntity ? t.getStates().filter(o.supportsEntity).sort((e, t) => bn(e).localeCompare(bn(t))) : [];
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "selected-widget-editor",
		children: [
			/* @__PURE__ */ (0, x.jsxs)("h4", { children: ["Configure ", o.name] }),
			o.id === "clock" && /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [/* @__PURE__ */ (0, x.jsxs)("label", { children: [/* @__PURE__ */ (0, x.jsx)("input", {
				type: "checkbox",
				checked: e.configuration.showSeconds === !0,
				onChange: (t) => i(dn(n, r, e.id, {
					...e.configuration,
					showSeconds: t.target.checked
				}, o))
			}), "Show seconds"] }), /* @__PURE__ */ (0, x.jsxs)("label", { children: [/* @__PURE__ */ (0, x.jsx)("input", {
				type: "checkbox",
				checked: e.configuration.hour12 !== !1,
				onChange: (t) => i(dn(n, r, e.id, {
					...e.configuration,
					hour12: t.target.checked
				}, o))
			}), "Use 12-hour time"] })] }),
			o.supportsEntity && /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [
				/* @__PURE__ */ (0, x.jsxs)("label", { children: ["Entity", /* @__PURE__ */ (0, x.jsxs)("select", {
					"aria-label": `${o.name} entity`,
					value: typeof e.configuration.entityId == "string" ? e.configuration.entityId : "",
					onChange: (t) => i(dn(n, r, e.id, {
						...e.configuration,
						entityId: t.target.value
					}, o)),
					children: [/* @__PURE__ */ (0, x.jsx)("option", {
						value: "",
						disabled: !0,
						children: "Choose an entity…"
					}), s.map((e) => /* @__PURE__ */ (0, x.jsx)("option", {
						value: e.entity_id,
						children: bn(e)
					}, e.entity_id))]
				})] }),
				/* @__PURE__ */ (0, x.jsxs)("label", { children: ["Custom name", /* @__PURE__ */ (0, x.jsx)("input", {
					"aria-label": `${o.name} custom name`,
					maxLength: 80,
					value: typeof e.configuration.name == "string" ? e.configuration.name : "",
					onChange: (t) => i(dn(n, r, e.id, {
						...e.configuration,
						name: t.target.value
					}, o))
				})] }),
				s.length === 0 && /* @__PURE__ */ (0, x.jsx)("p", {
					role: "status",
					children: "No compatible entities are available."
				})
			] }),
			/* @__PURE__ */ (0, x.jsx)("div", {
				className: "widget-sizes",
				"aria-label": `${o.name} widget sizes`,
				children: o.supportedSizes.map((t) => /* @__PURE__ */ (0, x.jsxs)("button", {
					type: "button",
					"aria-pressed": e.position.width === t.width && e.position.height === t.height,
					onClick: () => i(fn(n, r, e.id, t.width, t.height, o, 4)),
					children: [
						t.width,
						" × ",
						t.height
					]
				}, `${t.width}x${t.height}`))
			}),
			/* @__PURE__ */ (0, x.jsx)("button", {
				type: "button",
				onClick: a,
				children: "Remove widget"
			})
		]
	});
}
function bn(e) {
	return typeof e.attributes.friendly_name == "string" ? e.attributes.friendly_name : e.entity_id;
}
function xn({ item: e, apps: t, editing: n, onOpenApp: r, onSelect: i, onMove: a }) {
	let o = e.appIds.map((e) => t.find((t) => t.id === e)).filter((e) => !!e);
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "home-launcher folder-launcher",
		style: Dn(e),
		children: [/* @__PURE__ */ (0, x.jsxs)("button", {
			type: "button",
			className: "launcher-button",
			onClick: () => n ? i() : o.length === 1 ? r(o[0].id) : i(),
			"aria-label": `${e.name} folder, ${o.length} apps`,
			children: [/* @__PURE__ */ (0, x.jsx)("span", {
				className: "folder-icon",
				"aria-hidden": "true",
				children: o.slice(0, 4).map((e) => /* @__PURE__ */ (0, x.jsx)("span", { children: e.icon.startsWith("mdi:") ? (0, f.createElement)("ha-icon", { icon: e.icon }) : e.icon }, e.id))
			}), /* @__PURE__ */ (0, x.jsx)("span", {
				className: "launcher-name",
				children: e.name
			})]
		}), n && /* @__PURE__ */ (0, x.jsxs)("div", {
			className: "launcher-moves",
			"aria-label": `Move ${e.name}`,
			children: [
				/* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					"aria-label": `Move ${e.name} left`,
					onClick: () => a(e.id, "left"),
					children: "←"
				}),
				/* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					"aria-label": `Move ${e.name} up`,
					onClick: () => a(e.id, "up"),
					children: "↑"
				}),
				/* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					"aria-label": `Move ${e.name} down`,
					onClick: () => a(e.id, "down"),
					children: "↓"
				}),
				/* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					"aria-label": `Move ${e.name} right`,
					onClick: () => a(e.id, "right"),
					children: "→"
				})
			]
		})]
	});
}
function Sn({ folder: e, apps: t, pageItems: n, name: r, configuration: i, pageId: a, onNameChange: o, onUpdate: s, onDelete: c }) {
	let l = n.filter((t) => t.type === "app" && !e.appIds.includes(t.appId) && !i.dock.includes(t.id));
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "selected-folder-editor",
		children: [
			/* @__PURE__ */ (0, x.jsxs)("h4", { children: ["Edit ", e.name] }),
			/* @__PURE__ */ (0, x.jsxs)("label", { children: ["Folder name", /* @__PURE__ */ (0, x.jsx)("input", {
				"aria-label": `Name for ${e.name} folder`,
				value: r,
				maxLength: 80,
				onChange: (e) => o(e.target.value)
			})] }),
			/* @__PURE__ */ (0, x.jsx)("button", {
				type: "button",
				onClick: () => s(_t(i, a, e.id, r)),
				disabled: !r.trim() || r.trim() === e.name,
				children: "Rename folder"
			}),
			/* @__PURE__ */ (0, x.jsx)("button", {
				type: "button",
				onClick: c,
				children: "Delete folder"
			}),
			/* @__PURE__ */ (0, x.jsx)("ol", { children: e.appIds.map((n, r) => {
				let o = t.find((e) => e.id === n);
				return /* @__PURE__ */ (0, x.jsxs)("li", { children: [
					/* @__PURE__ */ (0, x.jsx)("span", { children: o?.name ?? n }),
					/* @__PURE__ */ (0, x.jsx)("button", {
						type: "button",
						"aria-label": `Move ${o?.name ?? n} up in ${e.name}`,
						disabled: r === 0,
						onClick: () => s(xt(i, a, e.id, n, "up")),
						children: "↑"
					}),
					/* @__PURE__ */ (0, x.jsx)("button", {
						type: "button",
						"aria-label": `Move ${o?.name ?? n} down in ${e.name}`,
						disabled: r === e.appIds.length - 1,
						onClick: () => s(xt(i, a, e.id, n, "down")),
						children: "↓"
					}),
					/* @__PURE__ */ (0, x.jsx)("button", {
						type: "button",
						"aria-label": `Remove ${o?.name ?? n} from ${e.name}`,
						onClick: () => s(bt(i, a, e.id, n)),
						children: "Remove"
					})
				] }, n);
			}) }),
			l.length > 0 && /* @__PURE__ */ (0, x.jsxs)("label", { children: ["Add app", /* @__PURE__ */ (0, x.jsxs)("select", {
				"aria-label": `Add app to ${e.name}`,
				defaultValue: "",
				onChange: (t) => {
					t.target.value && s(yt(i, a, e.id, t.target.value)), t.target.value = "";
				},
				children: [/* @__PURE__ */ (0, x.jsx)("option", {
					value: "",
					disabled: !0,
					children: "Choose app…"
				}), l.map((e) => {
					let n = t.find((t) => t.id === e.appId);
					return n && /* @__PURE__ */ (0, x.jsx)("option", {
						value: e.appId,
						children: n.name
					}, e.id);
				})]
			})] })
		]
	});
}
function Cn({ item: e, apps: t, editing: n, dragging: r = !1, pages: i = [], docked: a = !1, badge: o, onOpenApp: s, onMove: c, onMoveToPage: l, onRemove: u, onToggleDock: d, onPointerDown: f, onPointerMove: p, onPointerUp: m, onPointerCancel: h, dock: g = !1 }) {
	if (e.type !== "app") return /* @__PURE__ */ (0, x.jsx)("div", {
		className: "home-placeholder",
		style: g ? void 0 : Dn(e),
		children: e.type === "folder" ? e.name : e.widgetType
	});
	let _ = t.find((t) => t.id === e.appId);
	return _ ? /* @__PURE__ */ (0, x.jsxs)("div", {
		className: `home-launcher ${g ? "dock-launcher" : ""} ${r ? "dragging" : ""}`,
		style: g ? void 0 : Dn(e),
		onPointerDown: (t) => f?.(e.id, t),
		onPointerMove: p,
		onPointerUp: m,
		onPointerCancel: h,
		children: [/* @__PURE__ */ (0, x.jsxs)("button", {
			type: "button",
			className: "launcher-button",
			onClick: () => !n && s(_.id),
			"aria-label": `${_.name}: ${_.description}${o ? `, ${o}` : ""}`,
			"aria-describedby": n && !g ? `${e.id}-drag-help` : void 0,
			children: [/* @__PURE__ */ (0, x.jsxs)("span", {
				className: "app-icon-wrap",
				children: [/* @__PURE__ */ (0, x.jsx)(wn, { app: _ }), !!o && /* @__PURE__ */ (0, x.jsx)("span", {
					className: "app-badge",
					"aria-hidden": "true",
					children: o
				})]
			}), /* @__PURE__ */ (0, x.jsx)("span", {
				className: "launcher-name",
				children: _.name
			})]
		}), n && /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [
			/* @__PURE__ */ (0, x.jsx)("span", {
				className: "sr-only",
				id: `${e.id}-drag-help`,
				children: "Drag to reposition, or use the directional move buttons."
			}),
			!g && /* @__PURE__ */ (0, x.jsxs)("div", {
				className: "launcher-moves",
				"aria-label": `Move ${_.name}`,
				children: [
					/* @__PURE__ */ (0, x.jsx)("button", {
						type: "button",
						"aria-label": `Move ${_.name} left`,
						onClick: () => c(e.id, "left"),
						children: "←"
					}),
					/* @__PURE__ */ (0, x.jsx)("button", {
						type: "button",
						"aria-label": `Move ${_.name} up`,
						onClick: () => c(e.id, "up"),
						children: "↑"
					}),
					/* @__PURE__ */ (0, x.jsx)("button", {
						type: "button",
						"aria-label": `Move ${_.name} down`,
						onClick: () => c(e.id, "down"),
						children: "↓"
					}),
					/* @__PURE__ */ (0, x.jsx)("button", {
						type: "button",
						"aria-label": `Move ${_.name} right`,
						onClick: () => c(e.id, "right"),
						children: "→"
					})
				]
			}),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "launcher-actions",
				children: [/* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					onClick: () => d?.(e.id),
					children: a ? "Remove from dock" : "Add to dock"
				}), /* @__PURE__ */ (0, x.jsxs)("button", {
					type: "button",
					onClick: () => u?.(e.id),
					children: ["Remove ", _.name]
				})]
			}),
			!g && i.length > 0 && /* @__PURE__ */ (0, x.jsxs)("select", {
				className: "move-page-select",
				"aria-label": `Move ${_.name} to page`,
				defaultValue: "",
				onChange: (t) => {
					t.target.value && l?.(e.id, t.target.value);
				},
				children: [/* @__PURE__ */ (0, x.jsx)("option", {
					value: "",
					disabled: !0,
					children: "Move to page…"
				}), i.map((e) => /* @__PURE__ */ (0, x.jsx)("option", {
					value: e.id,
					children: e.name
				}, e.id))]
			})
		] })]
	}) : null;
}
function wn({ app: e }) {
	let t = e.iconTheme, n = t ? {
		"--app-icon-start": t.gradientStart,
		"--app-icon-end": t.gradientEnd,
		"--app-icon-foreground": t.foreground,
		"--app-icon-shadow": t.shadow ?? "#00142a55",
		"--app-glyph-shadow": t.glyphShadow ?? "transparent"
	} : void 0;
	return /* @__PURE__ */ (0, x.jsx)("span", {
		className: "app-icon",
		style: n,
		"aria-hidden": "true",
		children: e.icon.startsWith("mdi:") ? (0, f.createElement)("ha-icon", { icon: e.icon }) : e.icon
	});
}
function Tn(e, t) {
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
function En(e) {
	let t = structuredClone(e);
	for (let e of ["devices", "settings"]) t.pages.some((t) => t.items.some((t) => t.type === "app" && t.appId === e)) || (t = Wt(t, t.pages[0].id, `app-${e}`, e, 4));
	let n = new Set(t.pages.flatMap((e) => e.items.filter((e) => e.type === "app" && ["devices", "settings"].includes(e.appId)).map((e) => e.id)));
	return {
		...t,
		dock: t.dock.filter((e) => !n.has(e))
	};
}
function Dn(e) {
	return {
		gridColumn: `${e.position.x + 1} / span ${e.position.width}`,
		gridRow: `${e.position.y + 1} / span ${e.position.height}`
	};
}
function On(e) {
	if (e instanceof Error) return e.message;
	if (typeof e == "object" && e) {
		let t = e, n = typeof t.message == "string" ? t.message : void 0, r = typeof t.code == "string" ? t.code : void 0;
		if (n && r) return `${n} (${r})`;
		if (n) return n;
	}
	return String(e);
}
// src/control-centre/control-centre.css?inline
var kn = ".control-centre-trigger{z-index:18;border:1px solid var(--edge);background:var(--surface-strong);width:48px;height:48px;color:var(--text-primary);-webkit-backdrop-filter:blur(var(--blur));backdrop-filter:blur(var(--blur));border-radius:16px;font-size:1.4rem;position:fixed;top:18px;right:22px}.control-centre{z-index:30;border:1px solid var(--edge);background:color-mix(in srgb,var(--surface-strong) 94%,transparent);width:min(430px,100% - 24px);color:var(--text-primary);-webkit-backdrop-filter:blur(28px);backdrop-filter:blur(28px);border-radius:28px;padding:20px;position:fixed;inset:12px 12px 12px auto;overflow:auto;box-shadow:0 24px 80px #0009}.control-centre header,.control-centre footer{justify-content:space-between;align-items:center;gap:10px;display:flex}.control-centre header p{color:var(--accent);letter-spacing:.14em;margin:0;font-size:.68rem;font-weight:900}.control-centre h2{margin:3px 0}.control-centre header button,.control-centre footer button,.control-editor button{border:1px solid var(--edge);background:var(--surface);color:var(--text-primary);border-radius:12px;padding:8px 13px}.control-message{min-height:1.2em;color:var(--text-muted);font-size:.75rem}.control-editor{border:1px solid var(--edge);background:var(--surface);border-radius:16px;grid-template-columns:1fr 1fr auto;gap:8px;margin-bottom:14px;padding:12px;display:grid}.control-editor label{gap:4px;font-size:.7rem;font-weight:800;display:grid}.control-editor select{border:1px solid var(--edge);background:var(--surface-strong);min-height:40px;color:var(--text-primary);border-radius:10px;padding:7px}.control-grid{grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px;display:grid}.control-item{border:1px solid var(--edge);background:var(--surface);border-radius:20px;min-height:104px;position:relative;overflow:hidden}.control-item.wide{grid-column:1/-1}.control-item>button{width:100%;height:100%;color:var(--text-primary);text-align:left;background:0 0;border:0;align-content:center;justify-items:start;gap:5px;padding:16px;display:grid}.control-item>button span,.control-item small{color:var(--text-muted);font-size:.72rem}.control-item small{position:absolute;bottom:8px;left:16px}.control-edit-actions{grid-template-columns:1fr 1fr;gap:3px;display:grid;position:absolute;inset:4px}.control-edit-actions button{border:1px solid var(--edge);background:var(--surface-strong);color:var(--text-primary);border-radius:8px;font-size:.68rem}.control-centre footer{justify-content:flex-end}@media (width<=599px){.control-centre-trigger{top:auto;bottom:86px;right:20px}.control-centre{width:calc(100% - 16px);inset:8px}.control-editor{grid-template-columns:1fr}.control-grid{grid-template-columns:1fr 1fr}}";
// src/control-centre/ControlCentre.tsx
function An({ adapter: e, onOpenApp: t }) {
	let [n, r] = (0, f.useState)(!1), [i, a] = (0, f.useState)(!1), [o, s] = (0, f.useState)(), [c, l] = (0, f.useState)([]), [u, d] = (0, f.useState)([]), [p, m] = (0, f.useState)(!1), [h, g] = (0, f.useState)("entity"), [_, v] = (0, f.useState)(""), [y, b] = (0, f.useState)(""), ee = async () => {
		let [t, n] = await Promise.all([e.getConfiguration(), e.getInfo()]), r = t.configuration.profiles[t.configuration.activeProfileId]?.controlCentre.items ?? [];
		s(t), l(structuredClone(r)), d(structuredClone(r)), m(n.isAdmin);
	};
	(0, f.useEffect)(() => {
		n && ee().catch((e) => b(String(e)));
	}, [n]);
	let te = o?.configuration.profiles[o.configuration.activeProfileId], ne = (0, f.useMemo)(() => h === "app" ? He.map((e) => ({
		id: e.id,
		name: e.name
	})) : h === "group" ? (te?.groups ?? []).map((e) => ({
		id: e.id,
		name: e.name
	})) : e.getStates().filter((e) => h === "scene" ? e.entity_id.startsWith("scene.") : h === "script" ? e.entity_id.startsWith("script.") : !e.entity_id.startsWith("scene.") && !e.entity_id.startsWith("script.")).map((e) => ({
		id: e.entity_id,
		name: Mn(e)
	})).sort((e, t) => e.name.localeCompare(t.name)), [
		e,
		h,
		te?.groups
	]), re = () => {
		let e = ne.find((e) => e.id === _);
		!e || c.length >= 24 || (l((t) => [...t, {
			id: tt("control"),
			type: h,
			targetId: _,
			name: e.name,
			size: "small"
		}]), v(""));
	}, ie = (e, t) => l((n) => {
		let r = e + t;
		if (r < 0 || r >= n.length) return n;
		let i = [...n];
		return [i[e], i[r]] = [i[r], i[e]], i;
	}), S = async () => {
		if (o && te && p) {
			b("Saving…");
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
				s(i), d(structuredClone(c)), a(!1), b(`Saved revision ${i.revision}.`);
			} catch (e) {
				b(`Save failed: ${String(e)}`);
			}
		}
	};
	return /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [
		/* @__PURE__ */ (0, x.jsx)("style", {
			"data-homeos-styles": "control-centre",
			children: kn
		}),
		/* @__PURE__ */ (0, x.jsx)("button", {
			type: "button",
			className: "control-centre-trigger",
			"aria-label": "Open Control Centre",
			onClick: () => r(!0),
			children: "⌁"
		}),
		n && /* @__PURE__ */ (0, x.jsxs)("aside", {
			className: "control-centre",
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": "control-centre-title",
			children: [
				/* @__PURE__ */ (0, x.jsxs)("header", { children: [/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("p", { children: "HOMEOS" }), /* @__PURE__ */ (0, x.jsx)("h2", {
					id: "control-centre-title",
					children: "Control Centre"
				})] }), /* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					"aria-label": "Close Control Centre",
					onClick: () => r(!1),
					children: "×"
				})] }),
				/* @__PURE__ */ (0, x.jsx)("p", {
					className: "control-message",
					role: "status",
					children: y
				}),
				i && /* @__PURE__ */ (0, x.jsxs)("section", {
					className: "control-editor",
					"aria-label": "Control Centre editor",
					children: [
						/* @__PURE__ */ (0, x.jsxs)("label", { children: ["Control type", /* @__PURE__ */ (0, x.jsxs)("select", {
							value: h,
							onChange: (e) => {
								g(e.target.value), v("");
							},
							children: [
								/* @__PURE__ */ (0, x.jsx)("option", {
									value: "entity",
									children: "Entity"
								}),
								/* @__PURE__ */ (0, x.jsx)("option", {
									value: "scene",
									children: "Scene"
								}),
								/* @__PURE__ */ (0, x.jsx)("option", {
									value: "script",
									children: "Script"
								}),
								/* @__PURE__ */ (0, x.jsx)("option", {
									value: "group",
									children: "Group"
								}),
								/* @__PURE__ */ (0, x.jsx)("option", {
									value: "app",
									children: "App"
								})
							]
						})] }),
						/* @__PURE__ */ (0, x.jsxs)("label", { children: ["Target", /* @__PURE__ */ (0, x.jsxs)("select", {
							value: _,
							onChange: (e) => v(e.target.value),
							children: [/* @__PURE__ */ (0, x.jsx)("option", {
								value: "",
								children: "Choose…"
							}), ne.map((e) => /* @__PURE__ */ (0, x.jsx)("option", {
								value: e.id,
								children: e.name
							}, e.id))]
						})] }),
						/* @__PURE__ */ (0, x.jsx)("button", {
							type: "button",
							onClick: re,
							disabled: !_,
							children: "Add control"
						})
					]
				}),
				/* @__PURE__ */ (0, x.jsxs)("div", {
					className: "control-grid",
					children: [c.length === 0 && /* @__PURE__ */ (0, x.jsx)("p", { children: "No controls yet." }), c.map((n, a) => /* @__PURE__ */ (0, x.jsx)(jn, {
						item: n,
						adapter: e,
						profile: te,
						onOpenApp: (e) => {
							t(e), r(!1);
						},
						editing: i,
						onRemove: () => l((e) => e.filter((e) => e.id !== n.id)),
						onResize: () => l((e) => e.map((e) => e.id === n.id ? {
							...e,
							size: e.size === "small" ? "wide" : "small"
						} : e)),
						onMoveUp: () => ie(a, -1),
						onMoveDown: () => ie(a, 1),
						first: a === 0,
						last: a === c.length - 1
					}, n.id))]
				}),
				/* @__PURE__ */ (0, x.jsx)("footer", { children: i ? /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [/* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					onClick: () => {
						l(structuredClone(u)), a(!1), b("Changes cancelled.");
					},
					children: "Cancel"
				}), /* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					onClick: () => void S(),
					children: "Save"
				})] }) : /* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					onClick: () => a(!0),
					disabled: !p,
					children: "Edit controls"
				}) })
			]
		})
	] });
}
function jn({ item: e, adapter: t, profile: n, onOpenApp: r, editing: i, onRemove: a, onResize: o, onMoveUp: s, onMoveDown: c, first: l, last: u }) {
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
	return /* @__PURE__ */ (0, x.jsxs)("article", {
		className: `control-item ${e.size}`,
		children: [
			/* @__PURE__ */ (0, x.jsxs)("button", {
				type: "button",
				onClick: () => void h(),
				disabled: i,
				"aria-label": `${e.name} control`,
				children: [/* @__PURE__ */ (0, x.jsx)("strong", { children: e.name }), /* @__PURE__ */ (0, x.jsx)("span", { children: e.type === "entity" && m ? m.state : e.type })]
			}),
			d && /* @__PURE__ */ (0, x.jsx)("small", {
				role: "status",
				children: d
			}),
			i && /* @__PURE__ */ (0, x.jsxs)("div", {
				className: "control-edit-actions",
				children: [
					/* @__PURE__ */ (0, x.jsx)("button", {
						type: "button",
						onClick: s,
						disabled: l,
						"aria-label": `Move ${e.name} up`,
						children: "↑"
					}),
					/* @__PURE__ */ (0, x.jsx)("button", {
						type: "button",
						onClick: c,
						disabled: u,
						"aria-label": `Move ${e.name} down`,
						children: "↓"
					}),
					/* @__PURE__ */ (0, x.jsx)("button", {
						type: "button",
						onClick: o,
						children: e.size === "small" ? "Wide" : "Small"
					}),
					/* @__PURE__ */ (0, x.jsx)("button", {
						type: "button",
						onClick: a,
						children: "Remove"
					})
				]
			})
		]
	});
}
function Mn(e) {
	return typeof e.attributes.friendly_name == "string" ? e.attributes.friendly_name : e.entity_id;
}
// src/shell/HomeOSShell.tsx
function Nn({ adapter: e }) {
	let [, t] = (0, f.useState)(0), [n, r] = (0, f.useState)("home"), [i, a] = (0, f.useState)(), [o, s] = (0, f.useState)(), [c, l] = (0, f.useState)(dt);
	(0, f.useEffect)(() => e.subscribe(() => t((e) => e + 1)), [e]), (0, f.useEffect)(() => {
		e.getInfo().then(s);
	}, [e]), (0, f.useEffect)(() => ft(c), [c]);
	let u = e.getStates(), d = [...new Set(u.map((e) => e.entity_id.split(".")[0]))].sort().join("|"), p = (0, f.useMemo)(() => {
		let e = new Set(d.split("|").filter(Boolean));
		return He.filter((t) => ["settings", "devices"].includes(t.id) || t.domains.some((t) => e.has(t)));
	}, [d]), m = (e) => {
		e === "settings" && r("settings"), e === "devices" && r("manage"), Ue(e)?.load && (a(e), r("app"));
	};
	return n === "diagnostics" ? /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "homeos-route-root app-route",
		"data-homeos-theme": c.theme,
		"data-homeos-glass": c.glass,
		children: [
			/* @__PURE__ */ (0, x.jsx)("style", { children: pt }),
			/* @__PURE__ */ (0, x.jsx)(ut, {
				adapter: e,
				onBack: () => r("settings")
			}),
			/* @__PURE__ */ (0, x.jsx)(An, {
				adapter: e,
				onOpenApp: m
			})
		]
	}) : n === "manage" ? /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "homeos-route-root app-route",
		"data-homeos-theme": c.theme,
		"data-homeos-glass": c.glass,
		children: [
			/* @__PURE__ */ (0, x.jsx)("style", { children: pt }),
			/* @__PURE__ */ (0, x.jsx)(rt, {
				adapter: e,
				onBack: () => r("home")
			}),
			/* @__PURE__ */ (0, x.jsx)(An, {
				adapter: e,
				onOpenApp: m
			})
		]
	}) : n === "app" && i ? /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "homeos-route-root app-route",
		"data-homeos-theme": c.theme,
		"data-homeos-glass": c.glass,
		children: [
			/* @__PURE__ */ (0, x.jsx)("style", { children: pt }),
			/* @__PURE__ */ (0, x.jsx)("div", {
				className: "shell-content",
				children: /* @__PURE__ */ (0, x.jsx)(Ge, {
					appId: i,
					adapter: e,
					onBack: () => r("home"),
					onManage: () => r("manage")
				})
			}),
			/* @__PURE__ */ (0, x.jsx)(An, {
				adapter: e,
				onOpenApp: m
			})
		]
	}) : /* @__PURE__ */ (0, x.jsxs)("div", {
		className: `homeos-shell ${n === "home" ? "" : "app-route"}`,
		"data-homeos-theme": c.theme,
		"data-homeos-glass": c.glass,
		children: [
			/* @__PURE__ */ (0, x.jsx)("style", { children: pt }),
			/* @__PURE__ */ (0, x.jsx)("a", {
				className: "skip-link",
				href: "#homeos-content",
				children: "Skip to content"
			}),
			/* @__PURE__ */ (0, x.jsx)("main", {
				id: "homeos-content",
				className: "shell-content",
				children: n === "home" ? /* @__PURE__ */ (0, x.jsx)(_n, {
					adapter: e,
					apps: p,
					onOpenApp: m
				}) : /* @__PURE__ */ (0, x.jsx)(Pn, {
					appearance: c,
					onChange: l,
					onBack: () => r("home"),
					onDiagnostics: () => r("diagnostics"),
					version: o?.version
				})
			}),
			/* @__PURE__ */ (0, x.jsx)(An, {
				adapter: e,
				onOpenApp: m
			})
		]
	});
}
function Pn({ appearance: e, onChange: t, onBack: n, onDiagnostics: r, version: i }) {
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "settings-shell",
		children: [
			/* @__PURE__ */ (0, x.jsx)("button", {
				type: "button",
				className: "back-button",
				onClick: n,
				children: "← Home"
			}),
			/* @__PURE__ */ (0, x.jsxs)("header", {
				className: "hero",
				children: [
					/* @__PURE__ */ (0, x.jsx)("p", {
						className: "eyebrow",
						children: "HomeOS"
					}),
					/* @__PURE__ */ (0, x.jsx)("h1", { children: "Settings" }),
					/* @__PURE__ */ (0, x.jsx)("p", { children: "Shape the interface without changing Home Assistant." })
				]
			}),
			/* @__PURE__ */ (0, x.jsxs)(Je, {
				"aria-labelledby": "appearance-title",
				children: [
					/* @__PURE__ */ (0, x.jsx)("p", {
						className: "eyebrow",
						children: "Display"
					}),
					/* @__PURE__ */ (0, x.jsx)("h2", {
						id: "appearance-title",
						children: "Appearance"
					}),
					/* @__PURE__ */ (0, x.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, x.jsx)("legend", { children: "Theme" }), /* @__PURE__ */ (0, x.jsx)("div", {
						className: "segmented",
						children: [
							"system",
							"light",
							"dark"
						].map((n) => /* @__PURE__ */ (0, x.jsx)("button", {
							type: "button",
							"aria-pressed": e.theme === n,
							onClick: () => t({
								...e,
								theme: n
							}),
							children: n
						}, n))
					})] }),
					/* @__PURE__ */ (0, x.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, x.jsx)("legend", { children: "Glass quality" }), /* @__PURE__ */ (0, x.jsx)("div", {
						className: "segmented",
						children: [
							"full",
							"reduced",
							"opaque"
						].map((n) => /* @__PURE__ */ (0, x.jsx)("button", {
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
			/* @__PURE__ */ (0, x.jsxs)(Je, {
				"aria-labelledby": "system-title",
				children: [
					/* @__PURE__ */ (0, x.jsx)("p", {
						className: "eyebrow",
						children: "System"
					}),
					/* @__PURE__ */ (0, x.jsx)("h2", {
						id: "system-title",
						children: "Diagnostics"
					}),
					/* @__PURE__ */ (0, x.jsx)("p", { children: "Connection, registries and the Phase 0 validation tools." }),
					/* @__PURE__ */ (0, x.jsxs)("button", {
						className: "row-action",
						type: "button",
						onClick: r,
						children: ["Open diagnostics ", /* @__PURE__ */ (0, x.jsx)("span", {
							"aria-hidden": "true",
							children: "›"
						})]
					}),
					/* @__PURE__ */ (0, x.jsxs)("p", {
						className: "version",
						children: ["HomeOS ", i ?? "loading"]
					})
				]
			})
		]
	});
}
// src/main.tsx
var Fn = class extends HTMLElement {
	root;
	adapter;
	set hass(e) {
		this.adapter ? this.adapter.updateHass(e) : (this.adapter = new h(e), this.mount(this.adapter));
	}
	connectedCallback() {
		this.root || this.mount(new _());
	}
	disconnectedCallback() {
		this.root?.unmount(), this.root = void 0;
	}
	mount(e) {
		this.root = (0, p.createRoot)(this), this.root.render(/* @__PURE__ */ (0, x.jsx)(f.StrictMode, { children: /* @__PURE__ */ (0, x.jsx)(ee, { children: /* @__PURE__ */ (0, x.jsx)(Nn, { adapter: e }) }) }));
	}
};
customElements.get("homeos-panel") || customElements.define("homeos-panel", Fn);
{
	let e = document.getElementById("root");
	e && (0, p.createRoot)(e).render(/* @__PURE__ */ (0, x.jsx)(f.StrictMode, { children: /* @__PURE__ */ (0, x.jsx)(ee, { children: /* @__PURE__ */ (0, x.jsx)(Nn, { adapter: new _() }) }) }));
}
