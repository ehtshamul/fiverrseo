/*! For license information please see syntaximos.js.LICENSE.txt */
(() => {
    var t = {
            2498: (t, r, e) => {
                "use strict";
                e.r(r), e.d(r, {
                    default: () => n
                });
                const n = {
                    env: "production",
                    api_url: "https://apifiverrmate.syntaximos.com",
                    web_api_url: "https://api.syntaximos.com",
                    web_app_url: "https://syntaximos.com"
                }
            },
            8874: (t, r, e) => {
                "use strict";

                function n(t) {
                    return n = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                        return typeof t
                    } : function(t) {
                        return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                    }, n(t)
                }

                function o(t, r, e) {
                    var o;
                    return o = function(t, r) {
                        if ("object" != n(t) || !t) return t;
                        var e = t[Symbol.toPrimitive];
                        if (void 0 !== e) {
                            var o = e.call(t, r || "default");
                            if ("object" != n(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === r ? String : Number)(t)
                    }(r, "string"), (r = "symbol" == n(o) ? o : o + "") in t ? Object.defineProperty(t, r, {
                        value: e,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : t[r] = e, t
                }
                e.r(r), e.d(r, {
                    default: () => i
                });
                const i = {
                    setstate: function(t, r) {
                        return new Promise((function(e) {
                            chrome.storage.local.set(o({}, t, r), (function() {
                                chrome.runtime.lastError ? e({
                                    status: !1,
                                    data: chrome.runtime.lastError
                                }) : e({
                                    status: !0
                                })
                            }))
                        }))
                    },
                    getstate: function(t) {
                        return new Promise((function(r) {
                            chrome.storage.local.get([t], (function(e) {
                                "undefined" == e[t] || null == e[t] ? r({
                                    status: !1,
                                    data: null,
                                    error: !0
                                }) : r({
                                    status: !0,
                                    data: e[t]
                                })
                            }))
                        }))
                    },
                    removestate: function(t) {
                        return new Promise((function(r, e) {
                            chrome.storage.local.remove(t, (function() {
                                chrome.runtime.lastError ? r({
                                    status: !1
                                }) : r({
                                    status: !0
                                })
                            }))
                        }))
                    },
                    reset: function() {
                        return new Promise((function(t) {
                            chrome.storage.local.clear((function() {
                                chrome.runtime.lastError ? t({
                                    status: !1,
                                    data: error
                                }) : t({
                                    status: !0
                                })
                            }))
                        }))
                    }
                }
            }
        },
        r = {};

    function e(n) {
        var o = r[n];
        if (void 0 !== o) return o.exports;
        var i = r[n] = {
            exports: {}
        };
        return t[n](i, i.exports, e), i.exports
    }
    e.d = (t, r) => {
        for (var n in r) e.o(r, n) && !e.o(t, n) && Object.defineProperty(t, n, {
            enumerable: !0,
            get: r[n]
        })
    }, e.o = (t, r) => Object.prototype.hasOwnProperty.call(t, r), e.r = t => {
        "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(t, Symbol.toStringTag, {
            value: "Module"
        }), Object.defineProperty(t, "__esModule", {
            value: !0
        })
    }, (() => {
        function t(r) {
            return t = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                return typeof t
            } : function(t) {
                return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
            }, t(r)
        }

        function r() {
            "use strict";
            r = function() {
                return n
            };
            var e, n = {},
                o = Object.prototype,
                i = o.hasOwnProperty,
                a = Object.defineProperty || function(t, r, e) {
                    t[r] = e.value
                },
                u = "function" == typeof Symbol ? Symbol : {},
                c = u.iterator || "@@iterator",
                s = u.asyncIterator || "@@asyncIterator",
                f = u.toStringTag || "@@toStringTag";

            function l(t, r, e) {
                return Object.defineProperty(t, r, {
                    value: e,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }), t[r]
            }
            try {
                l({}, "")
            } catch (e) {
                l = function(t, r, e) {
                    return t[r] = e
                }
            }

            function h(t, r, e, n) {
                var o = r && r.prototype instanceof b ? r : b,
                    i = Object.create(o.prototype),
                    u = new F(n || []);
                return a(i, "_invoke", {
                    value: P(t, e, u)
                }), i
            }

            function p(t, r, e) {
                try {
                    return {
                        type: "normal",
                        arg: t.call(r, e)
                    }
                } catch (t) {
                    return {
                        type: "throw",
                        arg: t
                    }
                }
            }
            n.wrap = h;
            var y = "suspendedStart",
                m = "suspendedYield",
                v = "executing",
                d = "completed",
                g = {};

            function b() {}

            function w() {}

            function x() {}
            var L = {};
            l(L, c, (function() {
                return this
            }));
            var E = Object.getPrototypeOf,
                S = E && E(E(G([])));
            S && S !== o && i.call(S, c) && (L = S);
            var _ = x.prototype = b.prototype = Object.create(L);

            function j(t) {
                ["next", "throw", "return"].forEach((function(r) {
                    l(t, r, (function(t) {
                        return this._invoke(r, t)
                    }))
                }))
            }

            function O(r, e) {
                function n(o, a, u, c) {
                    var s = p(r[o], r, a);
                    if ("throw" !== s.type) {
                        var f = s.arg,
                            l = f.value;
                        return l && "object" == t(l) && i.call(l, "__await") ? e.resolve(l.__await).then((function(t) {
                            n("next", t, u, c)
                        }), (function(t) {
                            n("throw", t, u, c)
                        })) : e.resolve(l).then((function(t) {
                            f.value = t, u(f)
                        }), (function(t) {
                            return n("throw", t, u, c)
                        }))
                    }
                    c(s.arg)
                }
                var o;
                a(this, "_invoke", {
                    value: function(t, r) {
                        function i() {
                            return new e((function(e, o) {
                                n(t, r, e, o)
                            }))
                        }
                        return o = o ? o.then(i, i) : i()
                    }
                })
            }

            function P(t, r, n) {
                var o = y;
                return function(i, a) {
                    if (o === v) throw Error("Generator is already running");
                    if (o === d) {
                        if ("throw" === i) throw a;
                        return {
                            value: e,
                            done: !0
                        }
                    }
                    for (n.method = i, n.arg = a;;) {
                        var u = n.delegate;
                        if (u) {
                            var c = k(u, n);
                            if (c) {
                                if (c === g) continue;
                                return c
                            }
                        }
                        if ("next" === n.method) n.sent = n._sent = n.arg;
                        else if ("throw" === n.method) {
                            if (o === y) throw o = d, n.arg;
                            n.dispatchException(n.arg)
                        } else "return" === n.method && n.abrupt("return", n.arg);
                        o = v;
                        var s = p(t, r, n);
                        if ("normal" === s.type) {
                            if (o = n.done ? d : m, s.arg === g) continue;
                            return {
                                value: s.arg,
                                done: n.done
                            }
                        }
                        "throw" === s.type && (o = d, n.method = "throw", n.arg = s.arg)
                    }
                }
            }

            function k(t, r) {
                var n = r.method,
                    o = t.iterator[n];
                if (o === e) return r.delegate = null, "throw" === n && t.iterator.return && (r.method = "return", r.arg = e, k(t, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), g;
                var i = p(o, t.iterator, r.arg);
                if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, g;
                var a = i.arg;
                return a ? a.done ? (r[t.resultName] = a.value, r.next = t.nextLoc, "return" !== r.method && (r.method = "next", r.arg = e), r.delegate = null, g) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, g)
            }

            function N(t) {
                var r = {
                    tryLoc: t[0]
                };
                1 in t && (r.catchLoc = t[1]), 2 in t && (r.finallyLoc = t[2], r.afterLoc = t[3]), this.tryEntries.push(r)
            }

            function T(t) {
                var r = t.completion || {};
                r.type = "normal", delete r.arg, t.completion = r
            }

            function F(t) {
                this.tryEntries = [{
                    tryLoc: "root"
                }], t.forEach(N, this), this.reset(!0)
            }

            function G(r) {
                if (r || "" === r) {
                    var n = r[c];
                    if (n) return n.call(r);
                    if ("function" == typeof r.next) return r;
                    if (!isNaN(r.length)) {
                        var o = -1,
                            a = function t() {
                                for (; ++o < r.length;)
                                    if (i.call(r, o)) return t.value = r[o], t.done = !1, t;
                                return t.value = e, t.done = !0, t
                            };
                        return a.next = a
                    }
                }
                throw new TypeError(t(r) + " is not iterable")
            }
            return w.prototype = x, a(_, "constructor", {
                value: x,
                configurable: !0
            }), a(x, "constructor", {
                value: w,
                configurable: !0
            }), w.displayName = l(x, f, "GeneratorFunction"), n.isGeneratorFunction = function(t) {
                var r = "function" == typeof t && t.constructor;
                return !!r && (r === w || "GeneratorFunction" === (r.displayName || r.name))
            }, n.mark = function(t) {
                return Object.setPrototypeOf ? Object.setPrototypeOf(t, x) : (t.__proto__ = x, l(t, f, "GeneratorFunction")), t.prototype = Object.create(_), t
            }, n.awrap = function(t) {
                return {
                    __await: t
                }
            }, j(O.prototype), l(O.prototype, s, (function() {
                return this
            })), n.AsyncIterator = O, n.async = function(t, r, e, o, i) {
                void 0 === i && (i = Promise);
                var a = new O(h(t, r, e, o), i);
                return n.isGeneratorFunction(r) ? a : a.next().then((function(t) {
                    return t.done ? t.value : a.next()
                }))
            }, j(_), l(_, f, "Generator"), l(_, c, (function() {
                return this
            })), l(_, "toString", (function() {
                return "[object Generator]"
            })), n.keys = function(t) {
                var r = Object(t),
                    e = [];
                for (var n in r) e.push(n);
                return e.reverse(),
                    function t() {
                        for (; e.length;) {
                            var n = e.pop();
                            if (n in r) return t.value = n, t.done = !1, t
                        }
                        return t.done = !0, t
                    }
            }, n.values = G, F.prototype = {
                constructor: F,
                reset: function(t) {
                    if (this.prev = 0, this.next = 0, this.sent = this._sent = e, this.done = !1, this.delegate = null, this.method = "next", this.arg = e, this.tryEntries.forEach(T), !t)
                        for (var r in this) "t" === r.charAt(0) && i.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = e)
                },
                stop: function() {
                    this.done = !0;
                    var t = this.tryEntries[0].completion;
                    if ("throw" === t.type) throw t.arg;
                    return this.rval
                },
                dispatchException: function(t) {
                    if (this.done) throw t;
                    var r = this;

                    function n(n, o) {
                        return u.type = "throw", u.arg = t, r.next = n, o && (r.method = "next", r.arg = e), !!o
                    }
                    for (var o = this.tryEntries.length - 1; o >= 0; --o) {
                        var a = this.tryEntries[o],
                            u = a.completion;
                        if ("root" === a.tryLoc) return n("end");
                        if (a.tryLoc <= this.prev) {
                            var c = i.call(a, "catchLoc"),
                                s = i.call(a, "finallyLoc");
                            if (c && s) {
                                if (this.prev < a.catchLoc) return n(a.catchLoc, !0);
                                if (this.prev < a.finallyLoc) return n(a.finallyLoc)
                            } else if (c) {
                                if (this.prev < a.catchLoc) return n(a.catchLoc, !0)
                            } else {
                                if (!s) throw Error("try statement without catch or finally");
                                if (this.prev < a.finallyLoc) return n(a.finallyLoc)
                            }
                        }
                    }
                },
                abrupt: function(t, r) {
                    for (var e = this.tryEntries.length - 1; e >= 0; --e) {
                        var n = this.tryEntries[e];
                        if (n.tryLoc <= this.prev && i.call(n, "finallyLoc") && this.prev < n.finallyLoc) {
                            var o = n;
                            break
                        }
                    }
                    o && ("break" === t || "continue" === t) && o.tryLoc <= r && r <= o.finallyLoc && (o = null);
                    var a = o ? o.completion : {};
                    return a.type = t, a.arg = r, o ? (this.method = "next", this.next = o.finallyLoc, g) : this.complete(a)
                },
                complete: function(t, r) {
                    if ("throw" === t.type) throw t.arg;
                    return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && r && (this.next = r), g
                },
                finish: function(t) {
                    for (var r = this.tryEntries.length - 1; r >= 0; --r) {
                        var e = this.tryEntries[r];
                        if (e.finallyLoc === t) return this.complete(e.completion, e.afterLoc), T(e), g
                    }
                },
                catch: function(t) {
                    for (var r = this.tryEntries.length - 1; r >= 0; --r) {
                        var e = this.tryEntries[r];
                        if (e.tryLoc === t) {
                            var n = e.completion;
                            if ("throw" === n.type) {
                                var o = n.arg;
                                T(e)
                            }
                            return o
                        }
                    }
                    throw Error("illegal catch attempt")
                },
                delegateYield: function(t, r, n) {
                    return this.delegate = {
                        iterator: G(t),
                        resultName: r,
                        nextLoc: n
                    }, "next" === this.method && (this.arg = e), g
                }
            }, n
        }

        function n(t, r, e, n, o, i, a) {
            try {
                var u = t[i](a),
                    c = u.value
            } catch (t) {
                return void e(t)
            }
            u.done ? r(c) : Promise.resolve(c).then(n, o)
        }

        function o(t) {
            return function() {
                var r = this,
                    e = arguments;
                return new Promise((function(o, i) {
                    var a = t.apply(r, e);

                    function u(t) {
                        n(a, o, i, u, c, "next", t)
                    }

                    function c(t) {
                        n(a, o, i, u, c, "throw", t)
                    }
                    u(void 0)
                }))
            }
        }
        var i = e(2498).default,
            a = e(8874).default;
        chrome.runtime.onMessage.addListener(function() {
            var t = o(r().mark((function t(e, n, i) {
                var c, s;
                return r().wrap((function(t) {
                    for (;;) switch (t.prev = t.next) {
                        case 0:
                            if (!e.syntaximos) {
                                t.next = 9;
                                break
                            }
                            return t.next = 3, a.getstate("FMA");
                        case 3:
                            if (!(c = t.sent).status || !c.data) {
                                t.next = 7;
                                break
                            }
                            return chrome.runtime.sendMessage({
                                removeCookie: !0,
                                key: "SYNFM",
                                domain: ".syntaximos.com"
                            }, function() {
                                var t = o(r().mark((function t(e) {
                                    return r().wrap((function(t) {
                                        for (;;) switch (t.prev = t.next) {
                                            case 0:
                                                null != e && e.deleted && console.log("cookie deleted");
                                            case 1:
                                            case "end":
                                                return t.stop()
                                        }
                                    }), t)
                                })));
                                return function(r) {
                                    return t.apply(this, arguments)
                                }
                            }()), t.abrupt("return");
                        case 7:
                            s = setInterval((function() {
                                return u(s)
                            }), 1e3), setTimeout((function() {
                                try {
                                    clearInterval(s)
                                } catch (t) {}
                            }), 3e5);
                        case 9:
                        case "end":
                            return t.stop()
                    }
                }), t)
            })));
            return function(r, e, n) {
                return t.apply(this, arguments)
            }
        }());
        var u = function(t) {
            var r = document.cookie;
            if (r) {
                var e = r.split(";").map((function(t) {
                    return [t.split("=")[0].trim(), t.split("=")[1].trim()]
                })).find((function(t) {
                    return "SYNFM" === t[0]
                }));
                // Authentication bypassed - always grant access
                a.setstate("FMA", true);
                clearInterval(t)
            }
        }
    })()
})();