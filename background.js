/*! For license information please see background.js.LICENSE.txt */
(() => {
    "use strict";

    function t(e) {
        return t = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
            return typeof t
        } : function(t) {
            return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
        }, t(e)
    }

    function e(e, r, n) {
        var o;
        return o = function(e, r) {
            if ("object" != t(e) || !e) return e;
            var n = e[Symbol.toPrimitive];
            if (void 0 !== n) {
                var o = n.call(e, r || "default");
                if ("object" != t(o)) return o;
                throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return ("string" === r ? String : Number)(e)
        }(r, "string"), (r = "symbol" == t(o) ? o : o + "") in e ? Object.defineProperty(e, r, {
            value: n,
            enumerable: !0,
            configurable: !0,
            writable: !0
        }) : e[r] = n, e
    }
    const r = {
        setstate: function(t, r) {
            return new Promise((function(n) {
                chrome.storage.local.set(e({}, t, r), (function() {
                    chrome.runtime.lastError ? n({
                        status: !1,
                        data: chrome.runtime.lastError
                    }) : n({
                        status: !0
                    })
                }))
            }))
        },
        getstate: function(t) {
            return new Promise((function(e) {
                chrome.storage.local.get([t], (function(r) {
                    "undefined" == r[t] || null == r[t] ? e({
                        status: !1,
                        data: null,
                        error: !0
                    }) : e({
                        status: !0,
                        data: r[t]
                    })
                }))
            }))
        },
        removestate: function(t) {
            return new Promise((function(e, r) {
                chrome.storage.local.remove(t, (function() {
                    chrome.runtime.lastError ? e({
                        status: !1
                    }) : e({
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
    };
    var n = "https://syntaximos.com";
    const o = {
        dashboard: "".concat(n, "/member/dashboard/extensions"),
        profile: "".concat(n, "/member/dashboard/setting"),
        subscription: "".concat(n, "/member/dashboard/myaddons"),
        changeplan: "".concat(n, "/extensions/pricing/fiverr_mate"),
        contact: "".concat(n, "/contact"),
        logout: "".concat(n, "/member/dashboard/extensions"),
        premium: "".concat(n, "/extensions/fiverr_mate"),
        verify: "".concat(n, "/extensions/verifyme/fiverr_mate"),
        register: "".concat(n, "/member/register"),
        home: n,
        fiverrmate: "".concat(n, "/extensions/fiverr_mate"),
        welcome: "".concat(n, "/extension/install/fiverr_mate"),
        social: {
            youtube: "https://www.youtube.com/channel/UCxEYRHGmlsBVuLgPVHUvMrg"
        },
        youtube: {
            getopenaikey: "https://youtu.be/-2SJ0is7T1k"
        }
    };
    const i = {
        fiverrcategoriesurl: /^https:\/\/www\.fiverr\.com\/categories\/[^\/]+\/[^\/]+$/,
        fiverrsearchurl: /^https:\/\/www\.fiverr\.com\/search\/gigs\?query=[^&]+/,
        fiverrcategoryurl: /^https:\/\/www\.fiverr\.com\/categories\/[^\/]+\/[^\/]+$/,
        fiverrgigpageurl: /^https:\/\/www\.fiverr\.com\/[^\/]+\/[^\/]+\?context_referrer=[^&]+&[^/]+$/
    };

    function a(t) {
        return a = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
            return typeof t
        } : function(t) {
            return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
        }, a(t)
    }

    function c() {
        c = function() {
            return e
        };
        var t, e = {},
            r = Object.prototype,
            n = r.hasOwnProperty,
            o = Object.defineProperty || function(t, e, r) {
                t[e] = r.value
            },
            i = "function" == typeof Symbol ? Symbol : {},
            u = i.iterator || "@@iterator",
            s = i.asyncIterator || "@@asyncIterator",
            l = i.toStringTag || "@@toStringTag";

        function f(t, e, r) {
            return Object.defineProperty(t, e, {
                value: r,
                enumerable: !0,
                configurable: !0,
                writable: !0
            }), t[e]
        }
        try {
            f({}, "")
        } catch (t) {
            f = function(t, e, r) {
                return t[e] = r
            }
        }

        function h(t, e, r, n) {
            var i = e && e.prototype instanceof w ? e : w,
                a = Object.create(i.prototype),
                c = new T(n || []);
            return o(a, "_invoke", {
                value: j(t, r, c)
            }), a
        }

        function m(t, e, r) {
            try {
                return {
                    type: "normal",
                    arg: t.call(e, r)
                }
            } catch (t) {
                return {
                    type: "throw",
                    arg: t
                }
            }
        }
        e.wrap = h;
        var p = "suspendedStart",
            y = "suspendedYield",
            v = "executing",
            d = "completed",
            g = {};

        function w() {}

        function b() {}

        function x() {}
        var L = {};
        f(L, u, (function() {
            return this
        }));
        var E = Object.getPrototypeOf,
            k = E && E(E(U([])));
        k && k !== r && n.call(k, u) && (L = k);
        var S = x.prototype = w.prototype = Object.create(L);

        function _(t) {
            ["next", "throw", "return"].forEach((function(e) {
                f(t, e, (function(t) {
                    return this._invoke(e, t)
                }))
            }))
        }

        function P(t, e) {
            function r(o, i, c, u) {
                var s = m(t[o], t, i);
                if ("throw" !== s.type) {
                    var l = s.arg,
                        f = l.value;
                    return f && "object" == a(f) && n.call(f, "__await") ? e.resolve(f.__await).then((function(t) {
                        r("next", t, c, u)
                    }), (function(t) {
                        r("throw", t, c, u)
                    })) : e.resolve(f).then((function(t) {
                        l.value = t, c(l)
                    }), (function(t) {
                        return r("throw", t, c, u)
                    }))
                }
                u(s.arg)
            }
            var i;
            o(this, "_invoke", {
                value: function(t, n) {
                    function o() {
                        return new e((function(e, o) {
                            r(t, n, e, o)
                        }))
                    }
                    return i = i ? i.then(o, o) : o()
                }
            })
        }

        function j(e, r, n) {
            var o = p;
            return function(i, a) {
                if (o === v) throw Error("Generator is already running");
                if (o === d) {
                    if ("throw" === i) throw a;
                    return {
                        value: t,
                        done: !0
                    }
                }
                for (n.method = i, n.arg = a;;) {
                    var c = n.delegate;
                    if (c) {
                        var u = O(c, n);
                        if (u) {
                            if (u === g) continue;
                            return u
                        }
                    }
                    if ("next" === n.method) n.sent = n._sent = n.arg;
                    else if ("throw" === n.method) {
                        if (o === p) throw o = d, n.arg;
                        n.dispatchException(n.arg)
                    } else "return" === n.method && n.abrupt("return", n.arg);
                    o = v;
                    var s = m(e, r, n);
                    if ("normal" === s.type) {
                        if (o = n.done ? d : y, s.arg === g) continue;
                        return {
                            value: s.arg,
                            done: n.done
                        }
                    }
                    "throw" === s.type && (o = d, n.method = "throw", n.arg = s.arg)
                }
            }
        }

        function O(e, r) {
            var n = r.method,
                o = e.iterator[n];
            if (o === t) return r.delegate = null, "throw" === n && e.iterator.return && (r.method = "return", r.arg = t, O(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), g;
            var i = m(o, e.iterator, r.arg);
            if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, g;
            var a = i.arg;
            return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, g) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, g)
        }

        function N(t) {
            var e = {
                tryLoc: t[0]
            };
            1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e)
        }

        function G(t) {
            var e = t.completion || {};
            e.type = "normal", delete e.arg, t.completion = e
        }

        function T(t) {
            this.tryEntries = [{
                tryLoc: "root"
            }], t.forEach(N, this), this.reset(!0)
        }

        function U(e) {
            if (e || "" === e) {
                var r = e[u];
                if (r) return r.call(e);
                if ("function" == typeof e.next) return e;
                if (!isNaN(e.length)) {
                    var o = -1,
                        i = function r() {
                            for (; ++o < e.length;)
                                if (n.call(e, o)) return r.value = e[o], r.done = !1, r;
                            return r.value = t, r.done = !0, r
                        };
                    return i.next = i
                }
            }
            throw new TypeError(a(e) + " is not iterable")
        }
        return b.prototype = x, o(S, "constructor", {
            value: x,
            configurable: !0
        }), o(x, "constructor", {
            value: b,
            configurable: !0
        }), b.displayName = f(x, l, "GeneratorFunction"), e.isGeneratorFunction = function(t) {
            var e = "function" == typeof t && t.constructor;
            return !!e && (e === b || "GeneratorFunction" === (e.displayName || e.name))
        }, e.mark = function(t) {
            return Object.setPrototypeOf ? Object.setPrototypeOf(t, x) : (t.__proto__ = x, f(t, l, "GeneratorFunction")), t.prototype = Object.create(S), t
        }, e.awrap = function(t) {
            return {
                __await: t
            }
        }, _(P.prototype), f(P.prototype, s, (function() {
            return this
        })), e.AsyncIterator = P, e.async = function(t, r, n, o, i) {
            void 0 === i && (i = Promise);
            var a = new P(h(t, r, n, o), i);
            return e.isGeneratorFunction(r) ? a : a.next().then((function(t) {
                return t.done ? t.value : a.next()
            }))
        }, _(S), f(S, l, "Generator"), f(S, u, (function() {
            return this
        })), f(S, "toString", (function() {
            return "[object Generator]"
        })), e.keys = function(t) {
            var e = Object(t),
                r = [];
            for (var n in e) r.push(n);
            return r.reverse(),
                function t() {
                    for (; r.length;) {
                        var n = r.pop();
                        if (n in e) return t.value = n, t.done = !1, t
                    }
                    return t.done = !0, t
                }
        }, e.values = U, T.prototype = {
            constructor: T,
            reset: function(e) {
                if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(G), !e)
                    for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t)
            },
            stop: function() {
                this.done = !0;
                var t = this.tryEntries[0].completion;
                if ("throw" === t.type) throw t.arg;
                return this.rval
            },
            dispatchException: function(e) {
                if (this.done) throw e;
                var r = this;

                function o(n, o) {
                    return c.type = "throw", c.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o
                }
                for (var i = this.tryEntries.length - 1; i >= 0; --i) {
                    var a = this.tryEntries[i],
                        c = a.completion;
                    if ("root" === a.tryLoc) return o("end");
                    if (a.tryLoc <= this.prev) {
                        var u = n.call(a, "catchLoc"),
                            s = n.call(a, "finallyLoc");
                        if (u && s) {
                            if (this.prev < a.catchLoc) return o(a.catchLoc, !0);
                            if (this.prev < a.finallyLoc) return o(a.finallyLoc)
                        } else if (u) {
                            if (this.prev < a.catchLoc) return o(a.catchLoc, !0)
                        } else {
                            if (!s) throw Error("try statement without catch or finally");
                            if (this.prev < a.finallyLoc) return o(a.finallyLoc)
                        }
                    }
                }
            },
            abrupt: function(t, e) {
                for (var r = this.tryEntries.length - 1; r >= 0; --r) {
                    var o = this.tryEntries[r];
                    if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) {
                        var i = o;
                        break
                    }
                }
                i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null);
                var a = i ? i.completion : {};
                return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, g) : this.complete(a)
            },
            complete: function(t, e) {
                if ("throw" === t.type) throw t.arg;
                return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), g
            },
            finish: function(t) {
                for (var e = this.tryEntries.length - 1; e >= 0; --e) {
                    var r = this.tryEntries[e];
                    if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), G(r), g
                }
            },
            catch: function(t) {
                for (var e = this.tryEntries.length - 1; e >= 0; --e) {
                    var r = this.tryEntries[e];
                    if (r.tryLoc === t) {
                        var n = r.completion;
                        if ("throw" === n.type) {
                            var o = n.arg;
                            G(r)
                        }
                        return o
                    }
                }
                throw Error("illegal catch attempt")
            },
            delegateYield: function(e, r, n) {
                return this.delegate = {
                    iterator: U(e),
                    resultName: r,
                    nextLoc: n
                }, "next" === this.method && (this.arg = t), g
            }
        }, e
    }

    function u(t, e, r, n, o, i, a) {
        try {
            var c = t[i](a),
                u = c.value
        } catch (t) {
            return void r(t)
        }
        c.done ? e(u) : Promise.resolve(u).then(n, o)
    }

    function s(t) {
        return function() {
            var e = this,
                r = arguments;
            return new Promise((function(n, o) {
                var i = t.apply(e, r);

                function a(t) {
                    u(i, n, o, a, c, "next", t)
                }

                function c(t) {
                    u(i, n, o, a, c, "throw", t)
                }
                a(void 0)
            }))
        }
    }
    chrome.management.getSelf(function() {
        var t = s(c().mark((function t(e) {
            var r;
            return c().wrap((function(t) {
                for (;;) switch (t.prev = t.next) {
                    case 0:
                        r = e.id, r.startsWith("chrome-extension://") ? console.log("extension is from web store") : console.log("extension is not from web store");
                    case 3:
                    case "end":
                        return t.stop()
                }
            }), t)
        })));
        return function(e) {
            return t.apply(this, arguments)
        }
    }()), chrome.runtime.onUpdateAvailable.addListener((function(t) {
        r.setstate("executeupdate", JSON.stringify({
            prev: extension_version,
            next: t.version
        }))
    })), chrome.runtime.onInstalled.addListener(function() {
        var t = s(c().mark((function t(e) {
            var r;
            return c().wrap((function(t) {
                for (;;) switch (t.prev = t.next) {
                    case 0:
                        r = e.reason, t.t0 = r, t.next = "install" === t.t0 ? 4 : "update" === t.t0 ? 6 : ("chrome_update" === t.t0 || t.t0, 7);
                        break;
                    case 4:
                        return chrome.tabs.create({
                            url: o.welcome,
                            active: !0
                        }), t.abrupt("break", 8);
                    case 6:
                    case 7:
                        return t.abrupt("break", 8);
                    case 8:
                    case "end":
                        return t.stop()
                }
            }), t)
        })));
        return function(e) {
            return t.apply(this, arguments)
        }
    }()), chrome.tabs.onUpdated.addListener(function() {
        var t = s(c().mark((function t(e, n, a) {
            var u, s, l, f, h;
            return c().wrap((function(t) {
                for (;;) switch (t.prev = t.next) {
                    case 0:
                        "complete" === n.status && a.url && a.url.includes("fiverr.com") && chrome.tabs.sendMessage(e, {
                            any: !0
                        }), "complete" === n.status && a.url && ((a.url.match(i.fiverrcategoriesurl) || a.url.match(i.fiverrsearchurl)) && (u = new URLSearchParams(new URL(a.url).search), s = u.get("query"), r.setstate("keyword", s || ""), chrome.tabs.sendMessage(e, {
                            main: !0,
                            keyword: s,
                            isCategory: a.url.match(i.fiverrcategoryurl),
                            pages: o
                        })), a.url.match(i.fiverrgigpageurl) && (f = new URLSearchParams(new URL(a.url).search), h = f.get("keyword"), chrome.tabs.sendMessage(e, {
                            gigpage: !0,
                            keyword: h,
                            url: null == a || null === (l = a.url) || void 0 === l ? void 0 : l.split("?")[0],
                            pages: o
                        })), a.url.includes("syntaximos.com") && chrome.tabs.sendMessage(e, {
                            syntaximos: !0
                        }));
                    case 2:
                    case "end":
                        return t.stop()
                }
            }), t)
        })));
        return function(e, r, n) {
            return t.apply(this, arguments)
        }
    }()), chrome.runtime.onMessage.addListener((function(t, e, n) {
        if (void 0 !== t) {
            if (null != t && t.getLocal) {
                var o = t.key;
                return r.getstate(o).then((function(t) {
                    t.status && t.data ? n({
                        value: t.data
                    }) : n({
                        value: null
                    })
                })), !0
            }
            if (null != t && t.clearLocal) return r.reset().then((function(t) {
                n({
                    value: t.status
                })
            })), !0;
            if (null != t && t.removeCookie) {
                try {
                    chrome.cookies.remove({
                        name: t.key,
                        url: "https://temp.syntaximos.com"
                    }, (function(t) {
                        n({
                            deleted: !0
                        })
                    })), chrome.cookies.remove({
                        name: t.key,
                        url: "https://syntaximos.com"
                    }, (function(t) {
                        n({
                            deleted: !0
                        })
                    }))
                } catch (t) {}
                return !0
            }
        }
    }))
})();