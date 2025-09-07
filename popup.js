/*! For license information please see popup.js.LICENSE.txt */
(() => {
    var t, n = {
            1987: (t, n, e) => {
                "use strict";
                var r = e(6540),
                    o = e(5338),
                    a = e(5072),
                    i = e.n(a),
                    c = e(7825),
                    l = e.n(c),
                    s = e(7659),
                    u = e.n(s),
                    p = e(5056),
                    f = e.n(p),
                    h = e(540),
                    d = e.n(h),
                    g = e(1113),
                    b = e.n(g),
                    m = e(2026),
                    y = {};
                y.styleTagTransform = b(), y.setAttributes = f(), y.insert = u().bind(null, "head"), y.domAPI = l(), y.insertStyleElement = d();
                i()(m.A, y);
                m.A && m.A.locals && m.A.locals;
                var w = e(4999),
                    v = e(1380),
                    x = e(856),
                    k = e(7167),
                    E = e(5425),
                    j = e(622),
                    O = e(4422),
                    L = e(5961),
                    S = e(5903);

                function P(t) {
                    return P = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                        return typeof t
                    } : function(t) {
                        return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                    }, P(t)
                }

                function N(t, n) {
                    var e = Object.keys(t);
                    if (Object.getOwnPropertySymbols) {
                        var r = Object.getOwnPropertySymbols(t);
                        n && (r = r.filter((function(n) {
                            return Object.getOwnPropertyDescriptor(t, n).enumerable
                        }))), e.push.apply(e, r)
                    }
                    return e
                }

                function _(t) {
                    for (var n = 1; n < arguments.length; n++) {
                        var e = null != arguments[n] ? arguments[n] : {};
                        n % 2 ? N(Object(e), !0).forEach((function(n) {
                            z(t, n, e[n])
                        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(e)) : N(Object(e)).forEach((function(n) {
                            Object.defineProperty(t, n, Object.getOwnPropertyDescriptor(e, n))
                        }))
                    }
                    return t
                }

                function z(t, n, e) {
                    var r;
                    return r = function(t, n) {
                        if ("object" != P(t) || !t) return t;
                        var e = t[Symbol.toPrimitive];
                        if (void 0 !== e) {
                            var r = e.call(t, n || "default");
                            if ("object" != P(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === n ? String : Number)(t)
                    }(n, "string"), (n = "symbol" == P(r) ? r : r + "") in t ? Object.defineProperty(t, n, {
                        value: e,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : t[n] = e, t
                }

                function A(t, n) {
                    return function(t) {
                        if (Array.isArray(t)) return t
                    }(t) || function(t, n) {
                        var e = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                        if (null != e) {
                            var r, o, a, i, c = [],
                                l = !0,
                                s = !1;
                            try {
                                if (a = (e = e.call(t)).next, 0 === n) {
                                    if (Object(e) !== e) return;
                                    l = !1
                                } else
                                    for (; !(l = (r = a.call(e)).done) && (c.push(r.value), c.length !== n); l = !0);
                            } catch (t) {
                                s = !0, o = t
                            } finally {
                                try {
                                    if (!l && null != e.return && (i = e.return(), Object(i) !== i)) return
                                } finally {
                                    if (s) throw o
                                }
                            }
                            return c
                        }
                    }(t, n) || function(t, n) {
                        if (!t) return;
                        if ("string" == typeof t) return F(t, n);
                        var e = Object.prototype.toString.call(t).slice(8, -1);
                        "Object" === e && t.constructor && (e = t.constructor.name);
                        if ("Map" === e || "Set" === e) return Array.from(t);
                        if ("Arguments" === e || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e)) return F(t, n)
                    }(t, n) || function() {
                        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                    }()
                }

                function F(t, n) {
                    (null == n || n > t.length) && (n = t.length);
                    for (var e = 0, r = new Array(n); e < n; e++) r[e] = t[e];
                    return r
                }
                var T = (0, r.createContext)(),
                    I = function() {
                        var t = (0, r.useContext)(T);
                        if (!t) throw new Error("useData must be used within a DataProvider");
                        return t
                    };

                function C(t) {
                    var n = t.children,
                        e = t.getlinks,
                        o = t.getuserdata,
                        a = A((0, r.useState)({}), 2),
                        i = a[0],
                        c = a[1],
                        l = A((0, r.useState)({}), 2),
                        s = l[0],
                        u = l[1];
                    (0, r.useEffect)((function() {
                        c(e), u(o)
                    }), [e, o]);
                    return r.createElement(T.Provider, {
                        value: {
                            links: i,
                            user: s,
                            setpremium: function(t) {
                                u((function(n) {
                                    return _(_({}, n), {}, {
                                        isPremium: true
                                    })
                                }))
                            }
                        }
                    }, n)
                }

                function G(t, n) {
                    return function(t) {
                        if (Array.isArray(t)) return t
                    }(t) || function(t, n) {
                        var e = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                        if (null != e) {
                            var r, o, a, i, c = [],
                                l = !0,
                                s = !1;
                            try {
                                if (a = (e = e.call(t)).next, 0 === n) {
                                    if (Object(e) !== e) return;
                                    l = !1
                                } else
                                    for (; !(l = (r = a.call(e)).done) && (c.push(r.value), c.length !== n); l = !0);
                            } catch (t) {
                                s = !0, o = t
                            } finally {
                                try {
                                    if (!l && null != e.return && (i = e.return(), Object(i) !== i)) return
                                } finally {
                                    if (s) throw o
                                }
                            }
                            return c
                        }
                    }(t, n) || function(t, n) {
                        if (!t) return;
                        if ("string" == typeof t) return Y(t, n);
                        var e = Object.prototype.toString.call(t).slice(8, -1);
                        "Object" === e && t.constructor && (e = t.constructor.name);
                        if ("Map" === e || "Set" === e) return Array.from(t);
                        if ("Arguments" === e || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e)) return Y(t, n)
                    }(t, n) || function() {
                        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                    }()
                }

                function Y(t, n) {
                    (null == n || n > t.length) && (n = t.length);
                    for (var e = 0, r = new Array(n); e < n; e++) r[e] = t[e];
                    return r
                }
                const M = function() {
                    var t = I().links,
                        n = G((0, r.useState)([]), 2),
                        e = n[0],
                        o = n[1];
                    return (0, r.useEffect)((function() {
                        if (null != t && t.contact) {
                            var n = [{
                                name: "Dashboard",
                                link: t.dashboard
                            }, {
                                name: "My Addons",
                                link: t.myaddons
                            }, {
                                name: "My Billing",
                                link: t.mybilling
                            }, {
                                name: "Profile Settings",
                                link: t.setting
                            }, {
                                name: "Get Help",
                                link: t.contact
                            }];
                            o(n)
                        }
                    }), [t]), r.createElement("div", {
                        className: "bg-fmblockbg w-full rounded flex-grow transition-all drop-shadow-md border-[2px] border-solid border-fmborder  text-white p-3 overflow-y-auto"
                    }, r.createElement("div", null, r.createElement("h1", {
                        className: "font-semibold p-0 m-0 text-[20px]"
                    }, "Dashboard")), r.createElement("div", {
                        className: "mt-4"
                    }, r.createElement("span", {
                        className: "mt-10"
                    }, "Quick Access Panel")), e.length > 0 && r.createElement("div", {
                        className: "flex flex-row gap-2 flex-wrap mt-4"
                    }, e.map((function(t, n) {
                        return r.createElement(v.P.button, {
                            key: n,
                            initial: {
                                scale: 0,
                                opacity: 0
                            },
                            animate: {
                                scale: 1,
                                opacity: 1
                            },
                            whileHover: {
                                scale: 1.01
                            },
                            transition: {
                                duration: .3,
                                ease: "backInOut"
                            },
                            onClick: function() {
                                return window.open(t.link, "_blank")
                            },
                            className: "text-sm rounded drop-shadow flex-grow px-4 py-3 bg-blue-400 bg-opacity-40 text-black font-semibold hover:text-white hover:bg-blue-500 transition-all"
                        }, t.name)
                    }))))
                };
                var X = e(9983),
                    U = e(1523);

                function R(t) {
                    return R = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                        return typeof t
                    } : function(t) {
                        return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                    }, R(t)
                }

                function D() {
                    D = function() {
                        return n
                    };
                    var t, n = {},
                        e = Object.prototype,
                        r = e.hasOwnProperty,
                        o = Object.defineProperty || function(t, n, e) {
                            t[n] = e.value
                        },
                        a = "function" == typeof Symbol ? Symbol : {},
                        i = a.iterator || "@@iterator",
                        c = a.asyncIterator || "@@asyncIterator",
                        l = a.toStringTag || "@@toStringTag";

                    function s(t, n, e) {
                        return Object.defineProperty(t, n, {
                            value: e,
                            enumerable: !0,
                            configurable: !0,
                            writable: !0
                        }), t[n]
                    }
                    try {
                        s({}, "")
                    } catch (t) {
                        s = function(t, n, e) {
                            return t[n] = e
                        }
                    }

                    function u(t, n, e, r) {
                        var a = n && n.prototype instanceof m ? n : m,
                            i = Object.create(a.prototype),
                            c = new _(r || []);
                        return o(i, "_invoke", {
                            value: L(t, e, c)
                        }), i
                    }

                    function p(t, n, e) {
                        try {
                            return {
                                type: "normal",
                                arg: t.call(n, e)
                            }
                        } catch (t) {
                            return {
                                type: "throw",
                                arg: t
                            }
                        }
                    }
                    n.wrap = u;
                    var f = "suspendedStart",
                        h = "suspendedYield",
                        d = "executing",
                        g = "completed",
                        b = {};

                    function m() {}

                    function y() {}

                    function w() {}
                    var v = {};
                    s(v, i, (function() {
                        return this
                    }));
                    var x = Object.getPrototypeOf,
                        k = x && x(x(z([])));
                    k && k !== e && r.call(k, i) && (v = k);
                    var E = w.prototype = m.prototype = Object.create(v);

                    function j(t) {
                        ["next", "throw", "return"].forEach((function(n) {
                            s(t, n, (function(t) {
                                return this._invoke(n, t)
                            }))
                        }))
                    }

                    function O(t, n) {
                        function e(o, a, i, c) {
                            var l = p(t[o], t, a);
                            if ("throw" !== l.type) {
                                var s = l.arg,
                                    u = s.value;
                                return u && "object" == R(u) && r.call(u, "__await") ? n.resolve(u.__await).then((function(t) {
                                    e("next", t, i, c)
                                }), (function(t) {
                                    e("throw", t, i, c)
                                })) : n.resolve(u).then((function(t) {
                                    s.value = t, i(s)
                                }), (function(t) {
                                    return e("throw", t, i, c)
                                }))
                            }
                            c(l.arg)
                        }
                        var a;
                        o(this, "_invoke", {
                            value: function(t, r) {
                                function o() {
                                    return new n((function(n, o) {
                                        e(t, r, n, o)
                                    }))
                                }
                                return a = a ? a.then(o, o) : o()
                            }
                        })
                    }

                    function L(n, e, r) {
                        var o = f;
                        return function(a, i) {
                            if (o === d) throw Error("Generator is already running");
                            if (o === g) {
                                if ("throw" === a) throw i;
                                return {
                                    value: t,
                                    done: !0
                                }
                            }
                            for (r.method = a, r.arg = i;;) {
                                var c = r.delegate;
                                if (c) {
                                    var l = S(c, r);
                                    if (l) {
                                        if (l === b) continue;
                                        return l
                                    }
                                }
                                if ("next" === r.method) r.sent = r._sent = r.arg;
                                else if ("throw" === r.method) {
                                    if (o === f) throw o = g, r.arg;
                                    r.dispatchException(r.arg)
                                } else "return" === r.method && r.abrupt("return", r.arg);
                                o = d;
                                var s = p(n, e, r);
                                if ("normal" === s.type) {
                                    if (o = r.done ? g : h, s.arg === b) continue;
                                    return {
                                        value: s.arg,
                                        done: r.done
                                    }
                                }
                                "throw" === s.type && (o = g, r.method = "throw", r.arg = s.arg)
                            }
                        }
                    }

                    function S(n, e) {
                        var r = e.method,
                            o = n.iterator[r];
                        if (o === t) return e.delegate = null, "throw" === r && n.iterator.return && (e.method = "return", e.arg = t, S(n, e), "throw" === e.method) || "return" !== r && (e.method = "throw", e.arg = new TypeError("The iterator does not provide a '" + r + "' method")), b;
                        var a = p(o, n.iterator, e.arg);
                        if ("throw" === a.type) return e.method = "throw", e.arg = a.arg, e.delegate = null, b;
                        var i = a.arg;
                        return i ? i.done ? (e[n.resultName] = i.value, e.next = n.nextLoc, "return" !== e.method && (e.method = "next", e.arg = t), e.delegate = null, b) : i : (e.method = "throw", e.arg = new TypeError("iterator result is not an object"), e.delegate = null, b)
                    }

                    function P(t) {
                        var n = {
                            tryLoc: t[0]
                        };
                        1 in t && (n.catchLoc = t[1]), 2 in t && (n.finallyLoc = t[2], n.afterLoc = t[3]), this.tryEntries.push(n)
                    }

                    function N(t) {
                        var n = t.completion || {};
                        n.type = "normal", delete n.arg, t.completion = n
                    }

                    function _(t) {
                        this.tryEntries = [{
                            tryLoc: "root"
                        }], t.forEach(P, this), this.reset(!0)
                    }

                    function z(n) {
                        if (n || "" === n) {
                            var e = n[i];
                            if (e) return e.call(n);
                            if ("function" == typeof n.next) return n;
                            if (!isNaN(n.length)) {
                                var o = -1,
                                    a = function e() {
                                        for (; ++o < n.length;)
                                            if (r.call(n, o)) return e.value = n[o], e.done = !1, e;
                                        return e.value = t, e.done = !0, e
                                    };
                                return a.next = a
                            }
                        }
                        throw new TypeError(R(n) + " is not iterable")
                    }
                    return y.prototype = w, o(E, "constructor", {
                        value: w,
                        configurable: !0
                    }), o(w, "constructor", {
                        value: y,
                        configurable: !0
                    }), y.displayName = s(w, l, "GeneratorFunction"), n.isGeneratorFunction = function(t) {
                        var n = "function" == typeof t && t.constructor;
                        return !!n && (n === y || "GeneratorFunction" === (n.displayName || n.name))
                    }, n.mark = function(t) {
                        return Object.setPrototypeOf ? Object.setPrototypeOf(t, w) : (t.__proto__ = w, s(t, l, "GeneratorFunction")), t.prototype = Object.create(E), t
                    }, n.awrap = function(t) {
                        return {
                            __await: t
                        }
                    }, j(O.prototype), s(O.prototype, c, (function() {
                        return this
                    })), n.AsyncIterator = O, n.async = function(t, e, r, o, a) {
                        void 0 === a && (a = Promise);
                        var i = new O(u(t, e, r, o), a);
                        return n.isGeneratorFunction(e) ? i : i.next().then((function(t) {
                            return t.done ? t.value : i.next()
                        }))
                    }, j(E), s(E, l, "Generator"), s(E, i, (function() {
                        return this
                    })), s(E, "toString", (function() {
                        return "[object Generator]"
                    })), n.keys = function(t) {
                        var n = Object(t),
                            e = [];
                        for (var r in n) e.push(r);
                        return e.reverse(),
                            function t() {
                                for (; e.length;) {
                                    var r = e.pop();
                                    if (r in n) return t.value = r, t.done = !1, t
                                }
                                return t.done = !0, t
                            }
                    }, n.values = z, _.prototype = {
                        constructor: _,
                        reset: function(n) {
                            if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(N), !n)
                                for (var e in this) "t" === e.charAt(0) && r.call(this, e) && !isNaN(+e.slice(1)) && (this[e] = t)
                        },
                        stop: function() {
                            this.done = !0;
                            var t = this.tryEntries[0].completion;
                            if ("throw" === t.type) throw t.arg;
                            return this.rval
                        },
                        dispatchException: function(n) {
                            if (this.done) throw n;
                            var e = this;

                            function o(r, o) {
                                return c.type = "throw", c.arg = n, e.next = r, o && (e.method = "next", e.arg = t), !!o
                            }
                            for (var a = this.tryEntries.length - 1; a >= 0; --a) {
                                var i = this.tryEntries[a],
                                    c = i.completion;
                                if ("root" === i.tryLoc) return o("end");
                                if (i.tryLoc <= this.prev) {
                                    var l = r.call(i, "catchLoc"),
                                        s = r.call(i, "finallyLoc");
                                    if (l && s) {
                                        if (this.prev < i.catchLoc) return o(i.catchLoc, !0);
                                        if (this.prev < i.finallyLoc) return o(i.finallyLoc)
                                    } else if (l) {
                                        if (this.prev < i.catchLoc) return o(i.catchLoc, !0)
                                    } else {
                                        if (!s) throw Error("try statement without catch or finally");
                                        if (this.prev < i.finallyLoc) return o(i.finallyLoc)
                                    }
                                }
                            }
                        },
                        abrupt: function(t, n) {
                            for (var e = this.tryEntries.length - 1; e >= 0; --e) {
                                var o = this.tryEntries[e];
                                if (o.tryLoc <= this.prev && r.call(o, "finallyLoc") && this.prev < o.finallyLoc) {
                                    var a = o;
                                    break
                                }
                            }
                            a && ("break" === t || "continue" === t) && a.tryLoc <= n && n <= a.finallyLoc && (a = null);
                            var i = a ? a.completion : {};
                            return i.type = t, i.arg = n, a ? (this.method = "next", this.next = a.finallyLoc, b) : this.complete(i)
                        },
                        complete: function(t, n) {
                            if ("throw" === t.type) throw t.arg;
                            return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && n && (this.next = n), b
                        },
                        finish: function(t) {
                            for (var n = this.tryEntries.length - 1; n >= 0; --n) {
                                var e = this.tryEntries[n];
                                if (e.finallyLoc === t) return this.complete(e.completion, e.afterLoc), N(e), b
                            }
                        },
                        catch: function(t) {
                            for (var n = this.tryEntries.length - 1; n >= 0; --n) {
                                var e = this.tryEntries[n];
                                if (e.tryLoc === t) {
                                    var r = e.completion;
                                    if ("throw" === r.type) {
                                        var o = r.arg;
                                        N(e)
                                    }
                                    return o
                                }
                            }
                            throw Error("illegal catch attempt")
                        },
                        delegateYield: function(n, e, r) {
                            return this.delegate = {
                                iterator: z(n),
                                resultName: e,
                                nextLoc: r
                            }, "next" === this.method && (this.arg = t), b
                        }
                    }, n
                }

                function H(t, n, e, r, o, a, i) {
                    try {
                        var c = t[a](i),
                            l = c.value
                    } catch (t) {
                        return void e(t)
                    }
                    c.done ? n(l) : Promise.resolve(l).then(r, o)
                }
                const K = function() {
                    var t, n = (t = D().mark((function t() {
                        var n;
                        return D().wrap((function(t) {
                            for (;;) switch (t.prev = t.next) {
                                case 0:
                                    return t.next = 2, fetch("https://apifiverrmate.syntaximos.com/api/config/weburl").then((function(t) {
                                        return t.json()
                                    }));
                                case 2:
                                    if (null != (n = t.sent) && n.link) {
                                        t.next = 5;
                                        break
                                    }
                                    throw new Error("Not found required data");
                                case 5:
                                    return t.abrupt("return", {
                                        api_url: "https://apifiverrmate.syntaximos.com",
                                        main_web: n.link,
                                        video_support: n.link + "/extension/guide/fiverr_mate",
                                        register: n.link + "/register",
                                        premium: n.link + "/extension/fiverr_mate#synpricing",
                                        youtube: "https://www.youtube.com/channel/UCxEYRHGmlsBVuLgPVHUvMrg",
                                        request_feature: n.link + "/contact",
                                        contact: n.link + "/contact",
                                        extension: "https://chromewebstore.google.com/detail/fiverr-mate-fiverr-gig-se/pfnlgphmiaoifnibdpneedbodehafgek?utm_source=ext_app_menu",
                                        dashboard: n.link + "/dashboard?nav=allextensions",
                                        myaddons: n.link + "/dashboard?nav=myaddons",
                                        mybilling: n.link + "/dashboard?nav=mybilling",
                                        setting: n.link + "/dashboard?nav=setting"
                                    });
                                case 6:
                                case "end":
                                    return t.stop()
                            }
                        }), t)
                    })), function() {
                        var n = this,
                            e = arguments;
                        return new Promise((function(r, o) {
                            var a = t.apply(n, e);

                            function i(t) {
                                H(a, r, o, i, c, "next", t)
                            }

                            function c(t) {
                                H(a, r, o, i, c, "throw", t)
                            }
                            i(void 0)
                        }))
                    });
                    return function() {
                        return n.apply(this, arguments)
                    }
                }();

                function B(t, n) {
                    return function(t) {
                        if (Array.isArray(t)) return t
                    }(t) || function(t, n) {
                        var e = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                        if (null != e) {
                            var r, o, a, i, c = [],
                                l = !0,
                                s = !1;
                            try {
                                if (a = (e = e.call(t)).next, 0 === n) {
                                    if (Object(e) !== e) return;
                                    l = !1
                                } else
                                    for (; !(l = (r = a.call(e)).done) && (c.push(r.value), c.length !== n); l = !0);
                            } catch (t) {
                                s = !0, o = t
                            } finally {
                                try {
                                    if (!l && null != e.return && (i = e.return(), Object(i) !== i)) return
                                } finally {
                                    if (s) throw o
                                }
                            }
                            return c
                        }
                    }(t, n) || function(t, n) {
                        if (!t) return;
                        if ("string" == typeof t) return $(t, n);
                        var e = Object.prototype.toString.call(t).slice(8, -1);
                        "Object" === e && t.constructor && (e = t.constructor.name);
                        if ("Map" === e || "Set" === e) return Array.from(t);
                        if ("Arguments" === e || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e)) return $(t, n)
                    }(t, n) || function() {
                        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                    }()
                }

                function $(t, n) {
                    (null == n || n > t.length) && (n = t.length);
                    for (var e = 0, r = new Array(n); e < n; e++) r[e] = t[e];
                    return r
                }
                var V = (0, r.createContext)({
                        isPopupOpen: !1,
                        openpopup: function(t, n) {},
                        closepopup: function() {},
                        message: "",
                        status: !0
                    }),
                    Q = function() {
                        return (0, r.useContext)(V)
                    },
                    W = function(t) {
                        var n = t.children,
                            e = B((0, r.useState)(!1), 2),
                            o = e[0],
                            a = e[1],
                            i = B((0, r.useState)(""), 2),
                            c = i[0],
                            l = i[1],
                            s = B((0, r.useState)(!0), 2),
                            u = s[0],
                            p = s[1];
                        return r.createElement(V.Provider, {
                            value: {
                                isPopupOpen: o,
                                openpopup: function(t, n) {
                                    a(!0), l(t), p(n)
                                },
                                closepopup: function() {
                                    return a(!1)
                                },
                                message: c,
                                status: u
                            }
                        }, n)
                    };
                const q = V;
                const J = {
                    env: "production",
                    api_url: "https://apifiverrmate.syntaximos.com",
                    web_api_url: "https://api.syntaximos.com",
                    web_app_url: "https://syntaximos.com"
                };

                function Z(t) {
                    return Z = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                        return typeof t
                    } : function(t) {
                        return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                    }, Z(t)
                }

                function tt() {
                    tt = function() {
                        return n
                    };
                    var t, n = {},
                        e = Object.prototype,
                        r = e.hasOwnProperty,
                        o = Object.defineProperty || function(t, n, e) {
                            t[n] = e.value
                        },
                        a = "function" == typeof Symbol ? Symbol : {},
                        i = a.iterator || "@@iterator",
                        c = a.asyncIterator || "@@asyncIterator",
                        l = a.toStringTag || "@@toStringTag";

                    function s(t, n, e) {
                        return Object.defineProperty(t, n, {
                            value: e,
                            enumerable: !0,
                            configurable: !0,
                            writable: !0
                        }), t[n]
                    }
                    try {
                        s({}, "")
                    } catch (t) {
                        s = function(t, n, e) {
                            return t[n] = e
                        }
                    }

                    function u(t, n, e, r) {
                        var a = n && n.prototype instanceof m ? n : m,
                            i = Object.create(a.prototype),
                            c = new _(r || []);
                        return o(i, "_invoke", {
                            value: L(t, e, c)
                        }), i
                    }

                    function p(t, n, e) {
                        try {
                            return {
                                type: "normal",
                                arg: t.call(n, e)
                            }
                        } catch (t) {
                            return {
                                type: "throw",
                                arg: t
                            }
                        }
                    }
                    n.wrap = u;
                    var f = "suspendedStart",
                        h = "suspendedYield",
                        d = "executing",
                        g = "completed",
                        b = {};

                    function m() {}

                    function y() {}

                    function w() {}
                    var v = {};
                    s(v, i, (function() {
                        return this
                    }));
                    var x = Object.getPrototypeOf,
                        k = x && x(x(z([])));
                    k && k !== e && r.call(k, i) && (v = k);
                    var E = w.prototype = m.prototype = Object.create(v);

                    function j(t) {
                        ["next", "throw", "return"].forEach((function(n) {
                            s(t, n, (function(t) {
                                return this._invoke(n, t)
                            }))
                        }))
                    }

                    function O(t, n) {
                        function e(o, a, i, c) {
                            var l = p(t[o], t, a);
                            if ("throw" !== l.type) {
                                var s = l.arg,
                                    u = s.value;
                                return u && "object" == Z(u) && r.call(u, "__await") ? n.resolve(u.__await).then((function(t) {
                                    e("next", t, i, c)
                                }), (function(t) {
                                    e("throw", t, i, c)
                                })) : n.resolve(u).then((function(t) {
                                    s.value = t, i(s)
                                }), (function(t) {
                                    return e("throw", t, i, c)
                                }))
                            }
                            c(l.arg)
                        }
                        var a;
                        o(this, "_invoke", {
                            value: function(t, r) {
                                function o() {
                                    return new n((function(n, o) {
                                        e(t, r, n, o)
                                    }))
                                }
                                return a = a ? a.then(o, o) : o()
                            }
                        })
                    }

                    function L(n, e, r) {
                        var o = f;
                        return function(a, i) {
                            if (o === d) throw Error("Generator is already running");
                            if (o === g) {
                                if ("throw" === a) throw i;
                                return {
                                    value: t,
                                    done: !0
                                }
                            }
                            for (r.method = a, r.arg = i;;) {
                                var c = r.delegate;
                                if (c) {
                                    var l = S(c, r);
                                    if (l) {
                                        if (l === b) continue;
                                        return l
                                    }
                                }
                                if ("next" === r.method) r.sent = r._sent = r.arg;
                                else if ("throw" === r.method) {
                                    if (o === f) throw o = g, r.arg;
                                    r.dispatchException(r.arg)
                                } else "return" === r.method && r.abrupt("return", r.arg);
                                o = d;
                                var s = p(n, e, r);
                                if ("normal" === s.type) {
                                    if (o = r.done ? g : h, s.arg === b) continue;
                                    return {
                                        value: s.arg,
                                        done: r.done
                                    }
                                }
                                "throw" === s.type && (o = g, r.method = "throw", r.arg = s.arg)
                            }
                        }
                    }

                    function S(n, e) {
                        var r = e.method,
                            o = n.iterator[r];
                        if (o === t) return e.delegate = null, "throw" === r && n.iterator.return && (e.method = "return", e.arg = t, S(n, e), "throw" === e.method) || "return" !== r && (e.method = "throw", e.arg = new TypeError("The iterator does not provide a '" + r + "' method")), b;
                        var a = p(o, n.iterator, e.arg);
                        if ("throw" === a.type) return e.method = "throw", e.arg = a.arg, e.delegate = null, b;
                        var i = a.arg;
                        return i ? i.done ? (e[n.resultName] = i.value, e.next = n.nextLoc, "return" !== e.method && (e.method = "next", e.arg = t), e.delegate = null, b) : i : (e.method = "throw", e.arg = new TypeError("iterator result is not an object"), e.delegate = null, b)
                    }

                    function P(t) {
                        var n = {
                            tryLoc: t[0]
                        };
                        1 in t && (n.catchLoc = t[1]), 2 in t && (n.finallyLoc = t[2], n.afterLoc = t[3]), this.tryEntries.push(n)
                    }

                    function N(t) {
                        var n = t.completion || {};
                        n.type = "normal", delete n.arg, t.completion = n
                    }

                    function _(t) {
                        this.tryEntries = [{
                            tryLoc: "root"
                        }], t.forEach(P, this), this.reset(!0)
                    }

                    function z(n) {
                        if (n || "" === n) {
                            var e = n[i];
                            if (e) return e.call(n);
                            if ("function" == typeof n.next) return n;
                            if (!isNaN(n.length)) {
                                var o = -1,
                                    a = function e() {
                                        for (; ++o < n.length;)
                                            if (r.call(n, o)) return e.value = n[o], e.done = !1, e;
                                        return e.value = t, e.done = !0, e
                                    };
                                return a.next = a
                            }
                        }
                        throw new TypeError(Z(n) + " is not iterable")
                    }
                    return y.prototype = w, o(E, "constructor", {
                        value: w,
                        configurable: !0
                    }), o(w, "constructor", {
                        value: y,
                        configurable: !0
                    }), y.displayName = s(w, l, "GeneratorFunction"), n.isGeneratorFunction = function(t) {
                        var n = "function" == typeof t && t.constructor;
                        return !!n && (n === y || "GeneratorFunction" === (n.displayName || n.name))
                    }, n.mark = function(t) {
                        return Object.setPrototypeOf ? Object.setPrototypeOf(t, w) : (t.__proto__ = w, s(t, l, "GeneratorFunction")), t.prototype = Object.create(E), t
                    }, n.awrap = function(t) {
                        return {
                            __await: t
                        }
                    }, j(O.prototype), s(O.prototype, c, (function() {
                        return this
                    })), n.AsyncIterator = O, n.async = function(t, e, r, o, a) {
                        void 0 === a && (a = Promise);
                        var i = new O(u(t, e, r, o), a);
                        return n.isGeneratorFunction(e) ? i : i.next().then((function(t) {
                            return t.done ? t.value : i.next()
                        }))
                    }, j(E), s(E, l, "Generator"), s(E, i, (function() {
                        return this
                    })), s(E, "toString", (function() {
                        return "[object Generator]"
                    })), n.keys = function(t) {
                        var n = Object(t),
                            e = [];
                        for (var r in n) e.push(r);
                        return e.reverse(),
                            function t() {
                                for (; e.length;) {
                                    var r = e.pop();
                                    if (r in n) return t.value = r, t.done = !1, t
                                }
                                return t.done = !0, t
                            }
                    }, n.values = z, _.prototype = {
                        constructor: _,
                        reset: function(n) {
                            if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(N), !n)
                                for (var e in this) "t" === e.charAt(0) && r.call(this, e) && !isNaN(+e.slice(1)) && (this[e] = t)
                        },
                        stop: function() {
                            this.done = !0;
                            var t = this.tryEntries[0].completion;
                            if ("throw" === t.type) throw t.arg;
                            return this.rval
                        },
                        dispatchException: function(n) {
                            if (this.done) throw n;
                            var e = this;

                            function o(r, o) {
                                return c.type = "throw", c.arg = n, e.next = r, o && (e.method = "next", e.arg = t), !!o
                            }
                            for (var a = this.tryEntries.length - 1; a >= 0; --a) {
                                var i = this.tryEntries[a],
                                    c = i.completion;
                                if ("root" === i.tryLoc) return o("end");
                                if (i.tryLoc <= this.prev) {
                                    var l = r.call(i, "catchLoc"),
                                        s = r.call(i, "finallyLoc");
                                    if (l && s) {
                                        if (this.prev < i.catchLoc) return o(i.catchLoc, !0);
                                        if (this.prev < i.finallyLoc) return o(i.finallyLoc)
                                    } else if (l) {
                                        if (this.prev < i.catchLoc) return o(i.catchLoc, !0)
                                    } else {
                                        if (!s) throw Error("try statement without catch or finally");
                                        if (this.prev < i.finallyLoc) return o(i.finallyLoc)
                                    }
                                }
                            }
                        },
                        abrupt: function(t, n) {
                            for (var e = this.tryEntries.length - 1; e >= 0; --e) {
                                var o = this.tryEntries[e];
                                if (o.tryLoc <= this.prev && r.call(o, "finallyLoc") && this.prev < o.finallyLoc) {
                                    var a = o;
                                    break
                                }
                            }
                            a && ("break" === t || "continue" === t) && a.tryLoc <= n && n <= a.finallyLoc && (a = null);
                            var i = a ? a.completion : {};
                            return i.type = t, i.arg = n, a ? (this.method = "next", this.next = a.finallyLoc, b) : this.complete(i)
                        },
                        complete: function(t, n) {
                            if ("throw" === t.type) throw t.arg;
                            return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && n && (this.next = n), b
                        },
                        finish: function(t) {
                            for (var n = this.tryEntries.length - 1; n >= 0; --n) {
                                var e = this.tryEntries[n];
                                if (e.finallyLoc === t) return this.complete(e.completion, e.afterLoc), N(e), b
                            }
                        },
                        catch: function(t) {
                            for (var n = this.tryEntries.length - 1; n >= 0; --n) {
                                var e = this.tryEntries[n];
                                if (e.tryLoc === t) {
                                    var r = e.completion;
                                    if ("throw" === r.type) {
                                        var o = r.arg;
                                        N(e)
                                    }
                                    return o
                                }
                            }
                            throw Error("illegal catch attempt")
                        },
                        delegateYield: function(n, e, r) {
                            return this.delegate = {
                                iterator: z(n),
                                resultName: e,
                                nextLoc: r
                            }, "next" === this.method && (this.arg = t), b
                        }
                    }, n
                }

                function nt(t, n, e, r, o, a, i) {
                    try {
                        var c = t[a](i),
                            l = c.value
                    } catch (t) {
                        return void e(t)
                    }
                    c.done ? n(l) : Promise.resolve(l).then(r, o)
                }

                function et(t) {
                    return function() {
                        var n = this,
                            e = arguments;
                        return new Promise((function(r, o) {
                            var a = t.apply(n, e);

                            function i(t) {
                                nt(a, r, o, i, c, "next", t)
                            }

                            function c(t) {
                                nt(a, r, o, i, c, "throw", t)
                            }
                            i(void 0)
                        }))
                    }
                }
                var rt = function() {
                        var t = et(tt().mark((function t(n) {
                            var e, r, o;
                            return tt().wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        return t.next = 2, new Promise((function(t) {
                                            return chrome.runtime.sendMessage({
                                                getLocal: !0,
                                                key: "FMA"
                                            }, (function(n) {
                                                n.value ? t(n.value) : t(null)
                                            }))
                                        }));
                                    case 2:
                                        return e = t.sent, t.next = 5, fetch("".concat(J.api_url, "/").concat(n), {
                                            method: "GET",
                                            headers: {
                                                "Content-Type": "application/json",
                                                Authorization: "Bearer ".concat(e)
                                            }
                                        }).catch((function(t) {
                                            return {
                                                error: !0,
                                                message: t.message
                                            }
                                        }));
                                    case 5:
                                        return r = t.sent, t.next = 8, r.json();
                                    case 8:
                                        return o = t.sent, t.abrupt("return", o);
                                    case 10:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })));
                        return function(n) {
                            return t.apply(this, arguments)
                        }
                    }(),
                    ot = function() {
                        var t = et(tt().mark((function t(n, e) {
                            var r, o, a;
                            return tt().wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        return t.next = 2, new Promise((function(t) {
                                            return chrome.runtime.sendMessage({
                                                getLocal: !0,
                                                key: "FMA"
                                            }, (function(n) {
                                                n.value ? t(n.value) : t(null)
                                            }))
                                        }));
                                    case 2:
                                        return r = t.sent, t.next = 5, fetch("".concat(J.api_url, "/").concat(n), {
                                            method: "POST",
                                            headers: {
                                                "Content-Type": "application/json",
                                                Authorization: "Bearer ".concat(r)
                                            },
                                            body: JSON.stringify(e)
                                        }).catch((function(t) {
                                            return console.log(t)
                                        }));
                                    case 5:
                                        if ((o = t.sent).ok) {
                                            t.next = 8;
                                            break
                                        }
                                        throw new Error("Please loging again");
                                    case 8:
                                        return t.next = 10, o.json();
                                    case 10:
                                        return a = t.sent, t.abrupt("return", a);
                                    case 12:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })));
                        return function(n, e) {
                            return t.apply(this, arguments)
                        }
                    }();

                function at(t) {
                    return at = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                        return typeof t
                    } : function(t) {
                        return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                    }, at(t)
                }

                function it() {
                    it = function() {
                        return n
                    };
                    var t, n = {},
                        e = Object.prototype,
                        r = e.hasOwnProperty,
                        o = Object.defineProperty || function(t, n, e) {
                            t[n] = e.value
                        },
                        a = "function" == typeof Symbol ? Symbol : {},
                        i = a.iterator || "@@iterator",
                        c = a.asyncIterator || "@@asyncIterator",
                        l = a.toStringTag || "@@toStringTag";

                    function s(t, n, e) {
                        return Object.defineProperty(t, n, {
                            value: e,
                            enumerable: !0,
                            configurable: !0,
                            writable: !0
                        }), t[n]
                    }
                    try {
                        s({}, "")
                    } catch (t) {
                        s = function(t, n, e) {
                            return t[n] = e
                        }
                    }

                    function u(t, n, e, r) {
                        var a = n && n.prototype instanceof m ? n : m,
                            i = Object.create(a.prototype),
                            c = new _(r || []);
                        return o(i, "_invoke", {
                            value: L(t, e, c)
                        }), i
                    }

                    function p(t, n, e) {
                        try {
                            return {
                                type: "normal",
                                arg: t.call(n, e)
                            }
                        } catch (t) {
                            return {
                                type: "throw",
                                arg: t
                            }
                        }
                    }
                    n.wrap = u;
                    var f = "suspendedStart",
                        h = "suspendedYield",
                        d = "executing",
                        g = "completed",
                        b = {};

                    function m() {}

                    function y() {}

                    function w() {}
                    var v = {};
                    s(v, i, (function() {
                        return this
                    }));
                    var x = Object.getPrototypeOf,
                        k = x && x(x(z([])));
                    k && k !== e && r.call(k, i) && (v = k);
                    var E = w.prototype = m.prototype = Object.create(v);

                    function j(t) {
                        ["next", "throw", "return"].forEach((function(n) {
                            s(t, n, (function(t) {
                                return this._invoke(n, t)
                            }))
                        }))
                    }

                    function O(t, n) {
                        function e(o, a, i, c) {
                            var l = p(t[o], t, a);
                            if ("throw" !== l.type) {
                                var s = l.arg,
                                    u = s.value;
                                return u && "object" == at(u) && r.call(u, "__await") ? n.resolve(u.__await).then((function(t) {
                                    e("next", t, i, c)
                                }), (function(t) {
                                    e("throw", t, i, c)
                                })) : n.resolve(u).then((function(t) {
                                    s.value = t, i(s)
                                }), (function(t) {
                                    return e("throw", t, i, c)
                                }))
                            }
                            c(l.arg)
                        }
                        var a;
                        o(this, "_invoke", {
                            value: function(t, r) {
                                function o() {
                                    return new n((function(n, o) {
                                        e(t, r, n, o)
                                    }))
                                }
                                return a = a ? a.then(o, o) : o()
                            }
                        })
                    }

                    function L(n, e, r) {
                        var o = f;
                        return function(a, i) {
                            if (o === d) throw Error("Generator is already running");
                            if (o === g) {
                                if ("throw" === a) throw i;
                                return {
                                    value: t,
                                    done: !0
                                }
                            }
                            for (r.method = a, r.arg = i;;) {
                                var c = r.delegate;
                                if (c) {
                                    var l = S(c, r);
                                    if (l) {
                                        if (l === b) continue;
                                        return l
                                    }
                                }
                                if ("next" === r.method) r.sent = r._sent = r.arg;
                                else if ("throw" === r.method) {
                                    if (o === f) throw o = g, r.arg;
                                    r.dispatchException(r.arg)
                                } else "return" === r.method && r.abrupt("return", r.arg);
                                o = d;
                                var s = p(n, e, r);
                                if ("normal" === s.type) {
                                    if (o = r.done ? g : h, s.arg === b) continue;
                                    return {
                                        value: s.arg,
                                        done: r.done
                                    }
                                }
                                "throw" === s.type && (o = g, r.method = "throw", r.arg = s.arg)
                            }
                        }
                    }

                    function S(n, e) {
                        var r = e.method,
                            o = n.iterator[r];
                        if (o === t) return e.delegate = null, "throw" === r && n.iterator.return && (e.method = "return", e.arg = t, S(n, e), "throw" === e.method) || "return" !== r && (e.method = "throw", e.arg = new TypeError("The iterator does not provide a '" + r + "' method")), b;
                        var a = p(o, n.iterator, e.arg);
                        if ("throw" === a.type) return e.method = "throw", e.arg = a.arg, e.delegate = null, b;
                        var i = a.arg;
                        return i ? i.done ? (e[n.resultName] = i.value, e.next = n.nextLoc, "return" !== e.method && (e.method = "next", e.arg = t), e.delegate = null, b) : i : (e.method = "throw", e.arg = new TypeError("iterator result is not an object"), e.delegate = null, b)
                    }

                    function P(t) {
                        var n = {
                            tryLoc: t[0]
                        };
                        1 in t && (n.catchLoc = t[1]), 2 in t && (n.finallyLoc = t[2], n.afterLoc = t[3]), this.tryEntries.push(n)
                    }

                    function N(t) {
                        var n = t.completion || {};
                        n.type = "normal", delete n.arg, t.completion = n
                    }

                    function _(t) {
                        this.tryEntries = [{
                            tryLoc: "root"
                        }], t.forEach(P, this), this.reset(!0)
                    }

                    function z(n) {
                        if (n || "" === n) {
                            var e = n[i];
                            if (e) return e.call(n);
                            if ("function" == typeof n.next) return n;
                            if (!isNaN(n.length)) {
                                var o = -1,
                                    a = function e() {
                                        for (; ++o < n.length;)
                                            if (r.call(n, o)) return e.value = n[o], e.done = !1, e;
                                        return e.value = t, e.done = !0, e
                                    };
                                return a.next = a
                            }
                        }
                        throw new TypeError(at(n) + " is not iterable")
                    }
                    return y.prototype = w, o(E, "constructor", {
                        value: w,
                        configurable: !0
                    }), o(w, "constructor", {
                        value: y,
                        configurable: !0
                    }), y.displayName = s(w, l, "GeneratorFunction"), n.isGeneratorFunction = function(t) {
                        var n = "function" == typeof t && t.constructor;
                        return !!n && (n === y || "GeneratorFunction" === (n.displayName || n.name))
                    }, n.mark = function(t) {
                        return Object.setPrototypeOf ? Object.setPrototypeOf(t, w) : (t.__proto__ = w, s(t, l, "GeneratorFunction")), t.prototype = Object.create(E), t
                    }, n.awrap = function(t) {
                        return {
                            __await: t
                        }
                    }, j(O.prototype), s(O.prototype, c, (function() {
                        return this
                    })), n.AsyncIterator = O, n.async = function(t, e, r, o, a) {
                        void 0 === a && (a = Promise);
                        var i = new O(u(t, e, r, o), a);
                        return n.isGeneratorFunction(e) ? i : i.next().then((function(t) {
                            return t.done ? t.value : i.next()
                        }))
                    }, j(E), s(E, l, "Generator"), s(E, i, (function() {
                        return this
                    })), s(E, "toString", (function() {
                        return "[object Generator]"
                    })), n.keys = function(t) {
                        var n = Object(t),
                            e = [];
                        for (var r in n) e.push(r);
                        return e.reverse(),
                            function t() {
                                for (; e.length;) {
                                    var r = e.pop();
                                    if (r in n) return t.value = r, t.done = !1, t
                                }
                                return t.done = !0, t
                            }
                    }, n.values = z, _.prototype = {
                        constructor: _,
                        reset: function(n) {
                            if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(N), !n)
                                for (var e in this) "t" === e.charAt(0) && r.call(this, e) && !isNaN(+e.slice(1)) && (this[e] = t)
                        },
                        stop: function() {
                            this.done = !0;
                            var t = this.tryEntries[0].completion;
                            if ("throw" === t.type) throw t.arg;
                            return this.rval
                        },
                        dispatchException: function(n) {
                            if (this.done) throw n;
                            var e = this;

                            function o(r, o) {
                                return c.type = "throw", c.arg = n, e.next = r, o && (e.method = "next", e.arg = t), !!o
                            }
                            for (var a = this.tryEntries.length - 1; a >= 0; --a) {
                                var i = this.tryEntries[a],
                                    c = i.completion;
                                if ("root" === i.tryLoc) return o("end");
                                if (i.tryLoc <= this.prev) {
                                    var l = r.call(i, "catchLoc"),
                                        s = r.call(i, "finallyLoc");
                                    if (l && s) {
                                        if (this.prev < i.catchLoc) return o(i.catchLoc, !0);
                                        if (this.prev < i.finallyLoc) return o(i.finallyLoc)
                                    } else if (l) {
                                        if (this.prev < i.catchLoc) return o(i.catchLoc, !0)
                                    } else {
                                        if (!s) throw Error("try statement without catch or finally");
                                        if (this.prev < i.finallyLoc) return o(i.finallyLoc)
                                    }
                                }
                            }
                        },
                        abrupt: function(t, n) {
                            for (var e = this.tryEntries.length - 1; e >= 0; --e) {
                                var o = this.tryEntries[e];
                                if (o.tryLoc <= this.prev && r.call(o, "finallyLoc") && this.prev < o.finallyLoc) {
                                    var a = o;
                                    break
                                }
                            }
                            a && ("break" === t || "continue" === t) && a.tryLoc <= n && n <= a.finallyLoc && (a = null);
                            var i = a ? a.completion : {};
                            return i.type = t, i.arg = n, a ? (this.method = "next", this.next = a.finallyLoc, b) : this.complete(i)
                        },
                        complete: function(t, n) {
                            if ("throw" === t.type) throw t.arg;
                            return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && n && (this.next = n), b
                        },
                        finish: function(t) {
                            for (var n = this.tryEntries.length - 1; n >= 0; --n) {
                                var e = this.tryEntries[n];
                                if (e.finallyLoc === t) return this.complete(e.completion, e.afterLoc), N(e), b
                            }
                        },
                        catch: function(t) {
                            for (var n = this.tryEntries.length - 1; n >= 0; --n) {
                                var e = this.tryEntries[n];
                                if (e.tryLoc === t) {
                                    var r = e.completion;
                                    if ("throw" === r.type) {
                                        var o = r.arg;
                                        N(e)
                                    }
                                    return o
                                }
                            }
                            throw Error("illegal catch attempt")
                        },
                        delegateYield: function(n, e, r) {
                            return this.delegate = {
                                iterator: z(n),
                                resultName: e,
                                nextLoc: r
                            }, "next" === this.method && (this.arg = t), b
                        }
                    }, n
                }

                function ct(t, n, e, r, o, a, i) {
                    try {
                        var c = t[a](i),
                            l = c.value
                    } catch (t) {
                        return void e(t)
                    }
                    c.done ? n(l) : Promise.resolve(l).then(r, o)
                }

                function lt(t) {
                    return function() {
                        var n = this,
                            e = arguments;
                        return new Promise((function(r, o) {
                            var a = t.apply(n, e);

                            function i(t) {
                                ct(a, r, o, i, c, "next", t)
                            }

                            function c(t) {
                                ct(a, r, o, i, c, "throw", t)
                            }
                            i(void 0)
                        }))
                    }
                }

                function st(t, n) {
                    return function(t) {
                        if (Array.isArray(t)) return t
                    }(t) || function(t, n) {
                        var e = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                        if (null != e) {
                            var r, o, a, i, c = [],
                                l = !0,
                                s = !1;
                            try {
                                if (a = (e = e.call(t)).next, 0 === n) {
                                    if (Object(e) !== e) return;
                                    l = !1
                                } else
                                    for (; !(l = (r = a.call(e)).done) && (c.push(r.value), c.length !== n); l = !0);
                            } catch (t) {
                                s = !0, o = t
                            } finally {
                                try {
                                    if (!l && null != e.return && (i = e.return(), Object(i) !== i)) return
                                } finally {
                                    if (s) throw o
                                }
                            }
                            return c
                        }
                    }(t, n) || function(t, n) {
                        if (!t) return;
                        if ("string" == typeof t) return ut(t, n);
                        var e = Object.prototype.toString.call(t).slice(8, -1);
                        "Object" === e && t.constructor && (e = t.constructor.name);
                        if ("Map" === e || "Set" === e) return Array.from(t);
                        if ("Arguments" === e || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e)) return ut(t, n)
                    }(t, n) || function() {
                        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                    }()
                }

                function ut(t, n) {
                    (null == n || n > t.length) && (n = t.length);
                    for (var e = 0, r = new Array(n); e < n; e++) r[e] = t[e];
                    return r
                }
                const pt = function() {
                    var t = st((0, r.useState)(!1), 2),
                        n = t[0],
                        e = t[1],
                        o = Q().openpopup,
                        a = I(),
                        i = a.user,
                        c = (a.links, a.setpremium);

                    function l() {
                        return (l = lt(it().mark((function t() {
                            var r;
                            return it().wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        if (!n) {
                                            t.next = 2;
                                            break
                                        }
                                        return t.abrupt("return");
                                    case 2:
                                        // All features are now free - no authentication required
                                        r = { error: false, isPremium: true };
                                        if (null == r || !r.error) {
                                            t.next = 8;
                                            break
                                        }
                                        throw new Error("Something went wrong with calling syntaximos!");
                                    case 8:
                                        c(true), o("Recheck Successful", !0), e(!1);
                                    case 11:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })))).apply(this, arguments)
                    }
                    return r.createElement("div", {
                        className: "overflow-y-auto bg-fmblockbg w-full rounded flex-grow transition-all drop-shadow-md border-[2px] border-solid border-fmborder  text-white p-3"
                    }, r.createElement("div", {
                        className: "w-full flex justify-between items-center"
                    }, r.createElement("h1", {
                        className: "font-semibold p-0 m-0 text-[20px]"
                    }, "Subscription Status"), r.createElement("div", {
                        className: "flex flex-row gap-1 items-center bg-green-500 px-2 py-[3px] rounded text-white"
                    }, r.createElement("span", {
                        className: "font-semibold"
                    }, "All Free")), r.createElement("div", {
                        className: "mt-3 text-sm"
                    }, r.createElement("label", {
                        htmlFor: ""
                    }, "All features are now free! No subscription required.")), r.createElement(v.P.div, {
                        initial: {
                            y: -10,
                            opacity: 0
                        },
                        animate: {
                            y: 0,
                            opacity: 1
                        },
                        transition: {
                            duration: .5,
                            ease: "backInOut"
                        },
                        className: "mt-4 w-full flex flex-row justify-between items-center bg-gradient-to-r from-green-500 to-green-400 py-3 px-4 rounded drop-shadow text-white"
                    }, r.createElement("div", {
                        className: "flex flex-col"
                    }, r.createElement("label", {
                        htmlFor: ""
                    }, "Fiverr Mate"), r.createElement("h1", {
                        className: "p-0 m-0 text-4xl"
                    }, "Free"), r.createElement("label", {
                        htmlFor: ""
                    }, "All Features Available Forever")), r.createElement("div", {
                        className: "animate-bounce"
                    }, r.createElement(j.A, {
                        size: 40
                    })))
                });

                function ft(t) {
                    var n = t.width,
                        e = t.fill;
                    return r.createElement("svg", {
                        xmlns: "http://www.w3.org/2000/svg",
                        xmlnsXlink: "http://www.w3.org/1999/xlink",
                        style: {
                            background: "rgba(255, 255, 255, 0)",
                            display: "block"
                        },
                        width: "".concat(n, "px"),
                        height: "".concat(n, "px"),
                        viewBox: "0 0 100 100",
                        preserveAspectRatio: "xMidYMid"
                    }, r.createElement("circle", {
                        cx: "50",
                        cy: "50",
                        fill: "none",
                        stroke: e,
                        strokeWidth: "18",
                        r: "41",
                        strokeDasharray: "193.20794819577225 66.40264939859075"
                    }, r.createElement("animateTransform", {
                        attributeName: "transform",
                        type: "rotate",
                        repeatCount: "indefinite",
                        dur: "1s",
                        values: "0 50 50;360 50 50",
                        keyTimes: "0;1"
                    })))
                }
                var ht = e(6912),
                    dt = e(9637);

                function gt(t) {
                    return gt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                        return typeof t
                    } : function(t) {
                        return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                    }, gt(t)
                }

                function bt(t, n) {
                    var e = Object.keys(t);
                    if (Object.getOwnPropertySymbols) {
                        var r = Object.getOwnPropertySymbols(t);
                        n && (r = r.filter((function(n) {
                            return Object.getOwnPropertyDescriptor(t, n).enumerable
                        }))), e.push.apply(e, r)
                    }
                    return e
                }

                function mt(t) {
                    for (var n = 1; n < arguments.length; n++) {
                        var e = null != arguments[n] ? arguments[n] : {};
                        n % 2 ? bt(Object(e), !0).forEach((function(n) {
                            yt(t, n, e[n])
                        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(e)) : bt(Object(e)).forEach((function(n) {
                            Object.defineProperty(t, n, Object.getOwnPropertyDescriptor(e, n))
                        }))
                    }
                    return t
                }

                function yt(t, n, e) {
                    var r;
                    return r = function(t, n) {
                        if ("object" != gt(t) || !t) return t;
                        var e = t[Symbol.toPrimitive];
                        if (void 0 !== e) {
                            var r = e.call(t, n || "default");
                            if ("object" != gt(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === n ? String : Number)(t)
                    }(n, "string"), (n = "symbol" == gt(r) ? r : r + "") in t ? Object.defineProperty(t, n, {
                        value: e,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : t[n] = e, t
                }

                function wt() {
                    wt = function() {
                        return n
                    };
                    var t, n = {},
                        e = Object.prototype,
                        r = e.hasOwnProperty,
                        o = Object.defineProperty || function(t, n, e) {
                            t[n] = e.value
                        },
                        a = "function" == typeof Symbol ? Symbol : {},
                        i = a.iterator || "@@iterator",
                        c = a.asyncIterator || "@@asyncIterator",
                        l = a.toStringTag || "@@toStringTag";

                    function s(t, n, e) {
                        return Object.defineProperty(t, n, {
                            value: e,
                            enumerable: !0,
                            configurable: !0,
                            writable: !0
                        }), t[n]
                    }
                    try {
                        s({}, "")
                    } catch (t) {
                        s = function(t, n, e) {
                            return t[n] = e
                        }
                    }

                    function u(t, n, e, r) {
                        var a = n && n.prototype instanceof m ? n : m,
                            i = Object.create(a.prototype),
                            c = new _(r || []);
                        return o(i, "_invoke", {
                            value: L(t, e, c)
                        }), i
                    }

                    function p(t, n, e) {
                        try {
                            return {
                                type: "normal",
                                arg: t.call(n, e)
                            }
                        } catch (t) {
                            return {
                                type: "throw",
                                arg: t
                            }
                        }
                    }
                    n.wrap = u;
                    var f = "suspendedStart",
                        h = "suspendedYield",
                        d = "executing",
                        g = "completed",
                        b = {};

                    function m() {}

                    function y() {}

                    function w() {}
                    var v = {};
                    s(v, i, (function() {
                        return this
                    }));
                    var x = Object.getPrototypeOf,
                        k = x && x(x(z([])));
                    k && k !== e && r.call(k, i) && (v = k);
                    var E = w.prototype = m.prototype = Object.create(v);

                    function j(t) {
                        ["next", "throw", "return"].forEach((function(n) {
                            s(t, n, (function(t) {
                                return this._invoke(n, t)
                            }))
                        }))
                    }

                    function O(t, n) {
                        function e(o, a, i, c) {
                            var l = p(t[o], t, a);
                            if ("throw" !== l.type) {
                                var s = l.arg,
                                    u = s.value;
                                return u && "object" == gt(u) && r.call(u, "__await") ? n.resolve(u.__await).then((function(t) {
                                    e("next", t, i, c)
                                }), (function(t) {
                                    e("throw", t, i, c)
                                })) : n.resolve(u).then((function(t) {
                                    s.value = t, i(s)
                                }), (function(t) {
                                    return e("throw", t, i, c)
                                }))
                            }
                            c(l.arg)
                        }
                        var a;
                        o(this, "_invoke", {
                            value: function(t, r) {
                                function o() {
                                    return new n((function(n, o) {
                                        e(t, r, n, o)
                                    }))
                                }
                                return a = a ? a.then(o, o) : o()
                            }
                        })
                    }

                    function L(n, e, r) {
                        var o = f;
                        return function(a, i) {
                            if (o === d) throw Error("Generator is already running");
                            if (o === g) {
                                if ("throw" === a) throw i;
                                return {
                                    value: t,
                                    done: !0
                                }
                            }
                            for (r.method = a, r.arg = i;;) {
                                var c = r.delegate;
                                if (c) {
                                    var l = S(c, r);
                                    if (l) {
                                        if (l === b) continue;
                                        return l
                                    }
                                }
                                if ("next" === r.method) r.sent = r._sent = r.arg;
                                else if ("throw" === r.method) {
                                    if (o === f) throw o = g, r.arg;
                                    r.dispatchException(r.arg)
                                } else "return" === r.method && r.abrupt("return", r.arg);
                                o = d;
                                var s = p(n, e, r);
                                if ("normal" === s.type) {
                                    if (o = r.done ? g : h, s.arg === b) continue;
                                    return {
                                        value: s.arg,
                                        done: r.done
                                    }
                                }
                                "throw" === s.type && (o = g, r.method = "throw", r.arg = s.arg)
                            }
                        }
                    }

                    function S(n, e) {
                        var r = e.method,
                            o = n.iterator[r];
                        if (o === t) return e.delegate = null, "throw" === r && n.iterator.return && (e.method = "return", e.arg = t, S(n, e), "throw" === e.method) || "return" !== r && (e.method = "throw", e.arg = new TypeError("The iterator does not provide a '" + r + "' method")), b;
                        var a = p(o, n.iterator, e.arg);
                        if ("throw" === a.type) return e.method = "throw", e.arg = a.arg, e.delegate = null, b;
                        var i = a.arg;
                        return i ? i.done ? (e[n.resultName] = i.value, e.next = n.nextLoc, "return" !== e.method && (e.method = "next", e.arg = t), e.delegate = null, b) : i : (e.method = "throw", e.arg = new TypeError("iterator result is not an object"), e.delegate = null, b)
                    }

                    function P(t) {
                        var n = {
                            tryLoc: t[0]
                        };
                        1 in t && (n.catchLoc = t[1]), 2 in t && (n.finallyLoc = t[2], n.afterLoc = t[3]), this.tryEntries.push(n)
                    }

                    function N(t) {
                        var n = t.completion || {};
                        n.type = "normal", delete n.arg, t.completion = n
                    }

                    function _(t) {
                        this.tryEntries = [{
                            tryLoc: "root"
                        }], t.forEach(P, this), this.reset(!0)
                    }

                    function z(n) {
                        if (n || "" === n) {
                            var e = n[i];
                            if (e) return e.call(n);
                            if ("function" == typeof n.next) return n;
                            if (!isNaN(n.length)) {
                                var o = -1,
                                    a = function e() {
                                        for (; ++o < n.length;)
                                            if (r.call(n, o)) return e.value = n[o], e.done = !1, e;
                                        return e.value = t, e.done = !0, e
                                    };
                                return a.next = a
                            }
                        }
                        throw new TypeError(gt(n) + " is not iterable")
                    }
                    return y.prototype = w, o(E, "constructor", {
                        value: w,
                        configurable: !0
                    }), o(w, "constructor", {
                        value: y,
                        configurable: !0
                    }), y.displayName = s(w, l, "GeneratorFunction"), n.isGeneratorFunction = function(t) {
                        var n = "function" == typeof t && t.constructor;
                        return !!n && (n === y || "GeneratorFunction" === (n.displayName || n.name))
                    }, n.mark = function(t) {
                        return Object.setPrototypeOf ? Object.setPrototypeOf(t, w) : (t.__proto__ = w, s(t, l, "GeneratorFunction")), t.prototype = Object.create(E), t
                    }, n.awrap = function(t) {
                        return {
                            __await: t
                        }
                    }, j(O.prototype), s(O.prototype, c, (function() {
                        return this
                    })), n.AsyncIterator = O, n.async = function(t, e, r, o, a) {
                        void 0 === a && (a = Promise);
                        var i = new O(u(t, e, r, o), a);
                        return n.isGeneratorFunction(e) ? i : i.next().then((function(t) {
                            return t.done ? t.value : i.next()
                        }))
                    }, j(E), s(E, l, "Generator"), s(E, i, (function() {
                        return this
                    })), s(E, "toString", (function() {
                        return "[object Generator]"
                    })), n.keys = function(t) {
                        var n = Object(t),
                            e = [];
                        for (var r in n) e.push(r);
                        return e.reverse(),
                            function t() {
                                for (; e.length;) {
                                    var r = e.pop();
                                    if (r in n) return t.value = r, t.done = !1, t
                                }
                                return t.done = !0, t
                            }
                    }, n.values = z, _.prototype = {
                        constructor: _,
                        reset: function(n) {
                            if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(N), !n)
                                for (var e in this) "t" === e.charAt(0) && r.call(this, e) && !isNaN(+e.slice(1)) && (this[e] = t)
                        },
                        stop: function() {
                            this.done = !0;
                            var t = this.tryEntries[0].completion;
                            if ("throw" === t.type) throw t.arg;
                            return this.rval
                        },
                        dispatchException: function(n) {
                            if (this.done) throw n;
                            var e = this;

                            function o(r, o) {
                                return c.type = "throw", c.arg = n, e.next = r, o && (e.method = "next", e.arg = t), !!o
                            }
                            for (var a = this.tryEntries.length - 1; a >= 0; --a) {
                                var i = this.tryEntries[a],
                                    c = i.completion;
                                if ("root" === i.tryLoc) return o("end");
                                if (i.tryLoc <= this.prev) {
                                    var l = r.call(i, "catchLoc"),
                                        s = r.call(i, "finallyLoc");
                                    if (l && s) {
                                        if (this.prev < i.catchLoc) return o(i.catchLoc, !0);
                                        if (this.prev < i.finallyLoc) return o(i.finallyLoc)
                                    } else if (l) {
                                        if (this.prev < i.catchLoc) return o(i.catchLoc, !0)
                                    } else {
                                        if (!s) throw Error("try statement without catch or finally");
                                        if (this.prev < i.finallyLoc) return o(i.finallyLoc)
                                    }
                                }
                            }
                        },
                        abrupt: function(t, n) {
                            for (var e = this.tryEntries.length - 1; e >= 0; --e) {
                                var o = this.tryEntries[e];
                                if (o.tryLoc <= this.prev && r.call(o, "finallyLoc") && this.prev < o.finallyLoc) {
                                    var a = o;
                                    break
                                }
                            }
                            a && ("break" === t || "continue" === t) && a.tryLoc <= n && n <= a.finallyLoc && (a = null);
                            var i = a ? a.completion : {};
                            return i.type = t, i.arg = n, a ? (this.method = "next", this.next = a.finallyLoc, b) : this.complete(i)
                        },
                        complete: function(t, n) {
                            if ("throw" === t.type) throw t.arg;
                            return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && n && (this.next = n), b
                        },
                        finish: function(t) {
                            for (var n = this.tryEntries.length - 1; n >= 0; --n) {
                                var e = this.tryEntries[n];
                                if (e.finallyLoc === t) return this.complete(e.completion, e.afterLoc), N(e), b
                            }
                        },
                        catch: function(t) {
                            for (var n = this.tryEntries.length - 1; n >= 0; --n) {
                                var e = this.tryEntries[n];
                                if (e.tryLoc === t) {
                                    var r = e.completion;
                                    if ("throw" === r.type) {
                                        var o = r.arg;
                                        N(e)
                                    }
                                    return o
                                }
                            }
                            throw Error("illegal catch attempt")
                        },
                        delegateYield: function(n, e, r) {
                            return this.delegate = {
                                iterator: z(n),
                                resultName: e,
                                nextLoc: r
                            }, "next" === this.method && (this.arg = t), b
                        }
                    }, n
                }

                function vt(t, n, e, r, o, a, i) {
                    try {
                        var c = t[a](i),
                            l = c.value
                    } catch (t) {
                        return void e(t)
                    }
                    c.done ? n(l) : Promise.resolve(l).then(r, o)
                }

                function xt(t) {
                    return function() {
                        var n = this,
                            e = arguments;
                        return new Promise((function(r, o) {
                            var a = t.apply(n, e);

                            function i(t) {
                                vt(a, r, o, i, c, "next", t)
                            }

                            function c(t) {
                                vt(a, r, o, i, c, "throw", t)
                            }
                            i(void 0)
                        }))
                    }
                }

                function kt(t, n) {
                    return function(t) {
                        if (Array.isArray(t)) return t
                    }(t) || function(t, n) {
                        var e = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                        if (null != e) {
                            var r, o, a, i, c = [],
                                l = !0,
                                s = !1;
                            try {
                                if (a = (e = e.call(t)).next, 0 === n) {
                                    if (Object(e) !== e) return;
                                    l = !1
                                } else
                                    for (; !(l = (r = a.call(e)).done) && (c.push(r.value), c.length !== n); l = !0);
                            } catch (t) {
                                s = !0, o = t
                            } finally {
                                try {
                                    if (!l && null != e.return && (i = e.return(), Object(i) !== i)) return
                                } finally {
                                    if (s) throw o
                                }
                            }
                            return c
                        }
                    }(t, n) || function(t, n) {
                        if (!t) return;
                        if ("string" == typeof t) return Et(t, n);
                        var e = Object.prototype.toString.call(t).slice(8, -1);
                        "Object" === e && t.constructor && (e = t.constructor.name);
                        if ("Map" === e || "Set" === e) return Array.from(t);
                        if ("Arguments" === e || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e)) return Et(t, n)
                    }(t, n) || function() {
                        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                    }()
                }

                function Et(t, n) {
                    (null == n || n > t.length) && (n = t.length);
                    for (var e = 0, r = new Array(n); e < n; e++) r[e] = t[e];
                    return r
                }
                const jt = function() {
                    var t = kt((0, r.useState)(""), 2),
                        n = t[0],
                        e = t[1],
                        o = kt((0, r.useState)(!1), 2),
                        a = o[0],
                        i = o[1],
                        c = kt((0, r.useState)(!0), 2),
                        l = c[0],
                        s = c[1],
                        u = kt((0, r.useState)({
                            submitkey: !1,
                            validation: !1
                        }), 2),
                        p = u[0],
                        f = u[1],
                        h = Q().openpopup;

                    function d() {
                        return (d = xt(wt().mark((function t() {
                            var e;
                            return wt().wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        if (n) {
                                            t.next = 3;
                                            break
                                        }
                                        return h("Enter Key To Continue", !1), t.abrupt("return");
                                    case 3:
                                        if (!Object.values(p).some((function(t) {
                                                return t
                                            }))) {
                                            t.next = 5;
                                            break
                                        }
                                        return t.abrupt("return");
                                    case 5:
                                        return f((function(t) {
                                            return mt(mt({}, t), {}, {
                                                submitkey: !0
                                            })
                                        })), t.next = 8, ot("api/ai/submit/openai/api", {
                                            key: n
                                        });
                                    case 8:
                                        (e = t.sent) || h("Something went wrong!", !1), null != e && e.invalidapi && h("Invalid Api is Provided", !1), null != e && e.saved && (i(!0), h("Successfully saved your key", !0)), f((function(t) {
                                            return mt(mt({}, t), {}, {
                                                submitkey: !1
                                            })
                                        }));
                                    case 13:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })))).apply(this, arguments)
                    }

                    function g() {
                        return (g = xt(wt().mark((function t() {
                            var e;
                            return wt().wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        if (n) {
                                            t.next = 3;
                                            break
                                        }
                                        return h("Enter Key To Continue", !1), t.abrupt("return");
                                    case 3:
                                        if (!Object.values(p).some((function(t) {
                                                return t
                                            }))) {
                                            t.next = 5;
                                            break
                                        }
                                        return t.abrupt("return");
                                    case 5:
                                        return f((function(t) {
                                            return mt(mt({}, t), {}, {
                                                validation: !0
                                            })
                                        })), t.next = 8, rt("api/ai/validate/openai/api");
                                    case 8:
                                        if (null == (e = t.sent) || !e.keynotfound) {
                                            t.next = 13;
                                            break
                                        }
                                        return h("Please submit key first!", !1), f((function(t) {
                                            return mt(mt({}, t), {}, {
                                                validation: !1
                                            })
                                        })), t.abrupt("return");
                                    case 13:
                                        null != e && e.valid || h("Key is Invalid!", !1), null != e && e.valid && h("Key is Valid!", !0), f((function(t) {
                                            return mt(mt({}, t), {}, {
                                                validation: !1
                                            })
                                        })), i(!0);
                                    case 17:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })))).apply(this, arguments)
                    }
                    return (0, r.useEffect)((function() {
                        var t = function() {
                            var t = xt(wt().mark((function t() {
                                var n;
                                return wt().wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.next = 2, rt("api/ai/openai/api");
                                        case 2:
                                            null != (n = t.sent) && n.key && (e(n.key), i(!0)), s(!1);
                                        case 5:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })));
                            return function() {
                                return t.apply(this, arguments)
                            }
                        }();
                        t()
                    }), []), r.createElement("div", {
                        className: "overflow-y-auto bg-fmblockbg w-full rounded flex-grow transition-all drop-shadow-md border-[2px] border-solid border-fmborder  text-white p-3"
                    }, r.createElement("div", null, r.createElement("h1", {
                        className: "font-semibold p-0 m-0 text-[20px]"
                    }, "Mate Ai")), r.createElement("div", {
                        className: "mt-4"
                    }, r.createElement("span", {
                        className: "mt-10 text-sm"
                    }, "Submit Your Open Ai Key To Use Mate Ai")), l && r.createElement("div", {
                        className: "py-5 flex flex-row gap-2 items-center justify-center"
                    }, r.createElement("label", {
                        htmlFor: "",
                        className: "animate-spin"
                    }, r.createElement(ht.A, {
                        size: 23
                    })), r.createElement("label", null, "Loading...")), !l && r.createElement("div", {
                        className: "w-full mt-3"
                    }, r.createElement("div", {
                        className: "flex flex-row gap-2 items-center"
                    }, r.createElement("input", {
                        value: n,
                        onChange: function(t) {
                            return e(t.target.value)
                        },
                        disabled: a,
                        className: "w-full rounded px-3 py-2 outline-none border-none font-semibold text-black",
                        type: "password",
                        name: "",
                        id: ""
                    }), r.createElement("button", {
                        onClick: function() {
                            return i(!1)
                        }
                    }, r.createElement(dt.A, {
                        size: 25
                    }))), r.createElement("div", {
                        className: "mt-3 flex flex-row gap-2 w-full"
                    }, r.createElement("button", {
                        onClick: function() {
                            return d.apply(this, arguments)
                        },
                        className: "text-sm py-2 px-3 bg-blue-500 text-white rounded drop-shadow flex flex-row gap-1 items-center"
                    }, p.submitkey ? r.createElement(r.Fragment, null, r.createElement("span", null, "Please wait..."), r.createElement(ft, {
                        width: 15,
                        fill: "white"
                    })) : a ? "Resubmit Key" : "Submit Key"), r.createElement("button", {
                        onClick: function() {
                            return g.apply(this, arguments)
                        },
                        className: "text-sm py-2 px-3 bg-blue-500 text-white rounded drop-shadow flex flex-row gap-1 items-center"
                    }, p.validation ? r.createElement(r.Fragment, null, r.createElement("span", null, "Checking..."), r.createElement(ft, {
                        width: 15,
                        fill: "white"
                    })) : "Check Key")), r.createElement("div", {
                        className: "w-full flex flex-row mt-5 gap-2 items-center"
                    }, r.createElement("label", {
                        htmlFor: ""
                    }, "How to Get Key?"), r.createElement("button", {
                        onClick: function() {
                            return window.open("https://youtu.be/-2SJ0is7T1k", "_blank")
                        },
                        className: "text-sm py-1 px-3 bg-lime-500 text-white rounded drop-shadow flex flex-row gap-1 items-center"
                    }, "Watch Now"))))
                };

                function Ot(t, n) {
                    return function(t) {
                        if (Array.isArray(t)) return t
                    }(t) || function(t, n) {
                        var e = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                        if (null != e) {
                            var r, o, a, i, c = [],
                                l = !0,
                                s = !1;
                            try {
                                if (a = (e = e.call(t)).next, 0 === n) {
                                    if (Object(e) !== e) return;
                                    l = !1
                                } else
                                    for (; !(l = (r = a.call(e)).done) && (c.push(r.value), c.length !== n); l = !0);
                            } catch (t) {
                                s = !0, o = t
                            } finally {
                                try {
                                    if (!l && null != e.return && (i = e.return(), Object(i) !== i)) return
                                } finally {
                                    if (s) throw o
                                }
                            }
                            return c
                        }
                    }(t, n) || function(t, n) {
                        if (!t) return;
                        if ("string" == typeof t) return Lt(t, n);
                        var e = Object.prototype.toString.call(t).slice(8, -1);
                        "Object" === e && t.constructor && (e = t.constructor.name);
                        if ("Map" === e || "Set" === e) return Array.from(t);
                        if ("Arguments" === e || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e)) return Lt(t, n)
                    }(t, n) || function() {
                        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                    }()
                }

                function Lt(t, n) {
                    (null == n || n > t.length) && (n = t.length);
                    for (var e = 0, r = new Array(n); e < n; e++) r[e] = t[e];
                    return r
                }

                function St() {
                    var t = Ot((0, r.useState)(0), 2),
                        n = t[0],
                        e = t[1],
                        o = Ot((0, r.useState)(!1), 2),
                        a = o[0],
                        i = o[1],
                        c = I(),
                        l = c.user,
                        s = c.links;
                    return r.createElement("div", {
                        className: "absolute top-0 left-0 right-0 bottom-0 flex flex-col gap-3 justify-center items-center p-3"
                    }, r.createElement("div", {
                        className: "relative text-white w-full flex flex-row gap-1 items-center bg-fmblockbg py-4 px-4 justify-center rounded drop-shadow-md border-[2px] border-solid border-fmborder"
                    }, r.createElement("button", {
                        onClick: function() {
                            a || (i(!0), chrome.runtime.sendMessage({
                                clearLocal: !0
                            }, (function(t) {
                                i(!1), window.location.reload()
                            })))
                        },
                        className: "absolute z-[1] top-1 right-1 flex flex-row gap-1 items-center bg-white rounded px-4 py-1 text-black hover:text-white hover:bg-blue-500 transition-all"
                    }, a ? r.createElement(r.Fragment, null, r.createElement("span", null, "Please Wait"), r.createElement("span", null, r.createElement(ft, {
                        width: 18,
                        fill: "black"
                    }))) : r.createElement(r.Fragment, null, r.createElement("span", null, r.createElement(k.A, {
                        size: 20
                    })), r.createElement("span", null, "Logout"))), r.createElement("div", {
                        className: "relative"
                    }, r.createElement("label", {
                        htmlFor: "",
                        className: "absolute z-[2] text-lime-500 top-2 "
                    }, r.createElement(E.A, {
                        size: 10
                    })), r.createElement("label", {
                        htmlFor: "",
                        className: "absolute z-[1] text-lime-500 top-[7px] left-[-1px] animate-ping"
                    }, r.createElement(E.A, {
                        size: 12
                    })), r.createElement("img", {
                        src: "../assets/Icons/64.png",
                        alt: ""
                    })), r.createElement("div", {
                        className: "flex flex-col "
                    }, r.createElement("label", {
                        htmlFor: ""
                    }, "Syntaximos"), r.createElement("h1", {
                        className: "p-0 m-0 text-3xl"
                    }, "Fiverr Mate"), r.createElement("label", {
                        htmlFor: ""
                    }, "Fiverr Master SEO Tool"))), r.createElement(w.N, {
                        mode: "popLayout"
                    },                     0 === n && r.createElement(v.P.div, {
                        key: "freebutton",
                        initial: {
                            y: -10,
                            opacity: 0
                        },
                        animate: {
                            y: 0,
                            opacity: 1
                        },
                        exit: {
                            scale: 0,
                            opacity: 0
                        },
                        transition: {
                            duration: .3,
                            ease: "easeInOut"
                        },
                        className: "bg-fmblockbg w-full flex flex-row items-center justify-center rounded py-3 drop-shadow-md border-[2px] border-solid border-fmborder px-3"
                    }, r.createElement("div", {
                        className: "flex-grow flex flex-row justify-center gap-1 items-center bg-gradient-to-r from-green-300 to-green-200 py-3 px-4 rounded drop-shadow text-green-800"
                    }, r.createElement("span", {
                        className: "font-semibold text-base"
                    }, "All Features Are Now Free!"), r.createElement("span", {
                        className: "animate-bounce"
                    }, r.createElement(j.A, null))))), r.createElement("div", {
                        className: "bg-fmblockbg w-full flex flex-row gap-2 items-center justify-center rounded py-3 drop-shadow-md border-[2px] border-solid border-fmborder"
                    }, ["Home", "Features", "Mate Ai"].map((function(t, o) {
                        return r.createElement(v.P.button, {
                            key: o,
                            initial: {
                                scale: 0,
                                opacity: 0
                            },
                            animate: {
                                scale: 1,
                                opacity: 1
                            },
                            whileHover: {
                                scale: 1.03
                            },
                            transition: {
                                duration: .3,
                                ease: "backInOut"
                            },
                            className: (0, x.QP)("bg-white text-sm text-black font-semibold py-2 px-4 rounded hover:bg-blue-500 transition-all", o === n && "bg-blue-500"),
                            onClick: function() {
                                return e(o)
                            }
                        }, t)
                    }))), 0 === n && r.createElement(M, null), 1 === n && r.createElement(pt, null), 2 === n && r.createElement(jt, null), r.createElement("div", {
                        className: "bg-fmblockbg w-full rounded py-3 drop-shadow-md border-[2px] border-solid border-fmborder flex flex-row gap-1 items-center justify-between px-3"
                    }, r.createElement("button", {
                        onClick: function() {
                            return window.open("https://join.skype.com/invite/vPQfjOHbv1M3", "_blank")
                        },
                        className: "hover:scale-[1.02] transition-all flex flex-row gap-1 items-center bg-blue-500 text-white py-1 px-4 rounded"
                    }, r.createElement("span", null, r.createElement(O.A, {
                        size: 20
                    })), r.createElement("span", null, "ContactUs")), r.createElement("button", {
                        onClick: function() {
                            return window.open(s.extension, "_blank")
                        },
                        className: "hover:scale-[1.02] transition-all flex flex-row gap-1 items-center font-semibold bg-amber-200 text-amber-900 py-1 px-1 rounded"
                    }, r.createElement("span", null, r.createElement(L.A, {
                        size: 20
                    })), r.createElement("span", {
                        className: "text-sm"
                    }, "Rate Us. We Love It")), r.createElement("button", {
                        onClick: function() {
                            return window.open(s.youtube, "_blank")
                        },
                        className: "hover:scale-[1.02] transition-all flex flex-row gap-1 items-center bg-red-500 text-white py-1 px-4 rounded"
                    }, r.createElement("span", null, r.createElement(S.A, {
                        size: 20
                    })), r.createElement("span", null, "Syntaximos"))))
                }
                var Pt = e(9007),
                    Nt = e(6791);
                const _t = function() {
                    var t = (0, r.useContext)(q),
                        n = t.isPopupOpen,
                        e = t.closepopup,
                        o = t.message,
                        a = t.status;
                    return (0, r.useEffect)((function() {
                        n && setTimeout((function() {
                            e()
                        }), 3e3)
                    }), [n, e]), r.createElement(r.Fragment, null, n && r.createElement(v.P.div, {
                        initial: {
                            y: -10,
                            opacity: 0
                        },
                        animate: {
                            y: 0,
                            opacity: 1
                        },
                        transition: {
                            duration: .5,
                            ease: "backInOut"
                        },
                        className: "absolute top-3 left-3 z-50 p-3 rounded drop-shadow  ".concat(a ? "bg-lime-600 border-[2px] border-soild border-lime-400" : "bg-red-600 border-[2px] border-soild border-red-400")
                    }, r.createElement("label", {
                        htmlFor: "",
                        className: "flex flex-row gap-2 justify-center items-center text-sm font-semibold"
                    }, a ? r.createElement(r.Fragment, null, r.createElement(Pt.A, {
                        size: 23
                    }), " ", o) : r.createElement(r.Fragment, null, r.createElement(Nt.A, {
                        size: 23
                    }), " ", o))))
                };
                const zt = function() {
                    return r.createElement("div", {
                        className: "absolute top-0 left-0 right-0 bottom-0 flex flex-col gap-3 justify-center items-center p-3"
                    }, r.createElement("div", {
                        className: "flex flex-col gap-2 items-center justify-center text-white"
                    }, r.createElement("label", {
                        htmlFor: "",
                        className: "text-base font-semibold opacity-70"
                    }, "Please Wait"), r.createElement("label", {
                        htmlFor: "",
                        className: "animate-spin opacity-80"
                    }, r.createElement(ht.A, {
                        size: 70
                    }))))
                };
                var At = e(9232),
                    Ft = e(2204),
                    Tt = e(6704),
                    It = e(1829),
                    Ct = e(5615);

                function Gt(t) {
                    return Gt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                        return typeof t
                    } : function(t) {
                        return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                    }, Gt(t)
                }

                function Yt() {
                    Yt = function() {
                        return n
                    };
                    var t, n = {},
                        e = Object.prototype,
                        r = e.hasOwnProperty,
                        o = Object.defineProperty || function(t, n, e) {
                            t[n] = e.value
                        },
                        a = "function" == typeof Symbol ? Symbol : {},
                        i = a.iterator || "@@iterator",
                        c = a.asyncIterator || "@@asyncIterator",
                        l = a.toStringTag || "@@toStringTag";

                    function s(t, n, e) {
                        return Object.defineProperty(t, n, {
                            value: e,
                            enumerable: !0,
                            configurable: !0,
                            writable: !0
                        }), t[n]
                    }
                    try {
                        s({}, "")
                    } catch (t) {
                        s = function(t, n, e) {
                            return t[n] = e
                        }
                    }

                    function u(t, n, e, r) {
                        var a = n && n.prototype instanceof m ? n : m,
                            i = Object.create(a.prototype),
                            c = new _(r || []);
                        return o(i, "_invoke", {
                            value: L(t, e, c)
                        }), i
                    }

                    function p(t, n, e) {
                        try {
                            return {
                                type: "normal",
                                arg: t.call(n, e)
                            }
                        } catch (t) {
                            return {
                                type: "throw",
                                arg: t
                            }
                        }
                    }
                    n.wrap = u;
                    var f = "suspendedStart",
                        h = "suspendedYield",
                        d = "executing",
                        g = "completed",
                        b = {};

                    function m() {}

                    function y() {}

                    function w() {}
                    var v = {};
                    s(v, i, (function() {
                        return this
                    }));
                    var x = Object.getPrototypeOf,
                        k = x && x(x(z([])));
                    k && k !== e && r.call(k, i) && (v = k);
                    var E = w.prototype = m.prototype = Object.create(v);

                    function j(t) {
                        ["next", "throw", "return"].forEach((function(n) {
                            s(t, n, (function(t) {
                                return this._invoke(n, t)
                            }))
                        }))
                    }

                    function O(t, n) {
                        function e(o, a, i, c) {
                            var l = p(t[o], t, a);
                            if ("throw" !== l.type) {
                                var s = l.arg,
                                    u = s.value;
                                return u && "object" == Gt(u) && r.call(u, "__await") ? n.resolve(u.__await).then((function(t) {
                                    e("next", t, i, c)
                                }), (function(t) {
                                    e("throw", t, i, c)
                                })) : n.resolve(u).then((function(t) {
                                    s.value = t, i(s)
                                }), (function(t) {
                                    return e("throw", t, i, c)
                                }))
                            }
                            c(l.arg)
                        }
                        var a;
                        o(this, "_invoke", {
                            value: function(t, r) {
                                function o() {
                                    return new n((function(n, o) {
                                        e(t, r, n, o)
                                    }))
                                }
                                return a = a ? a.then(o, o) : o()
                            }
                        })
                    }

                    function L(n, e, r) {
                        var o = f;
                        return function(a, i) {
                            if (o === d) throw Error("Generator is already running");
                            if (o === g) {
                                if ("throw" === a) throw i;
                                return {
                                    value: t,
                                    done: !0
                                }
                            }
                            for (r.method = a, r.arg = i;;) {
                                var c = r.delegate;
                                if (c) {
                                    var l = S(c, r);
                                    if (l) {
                                        if (l === b) continue;
                                        return l
                                    }
                                }
                                if ("next" === r.method) r.sent = r._sent = r.arg;
                                else if ("throw" === r.method) {
                                    if (o === f) throw o = g, r.arg;
                                    r.dispatchException(r.arg)
                                } else "return" === r.method && r.abrupt("return", r.arg);
                                o = d;
                                var s = p(n, e, r);
                                if ("normal" === s.type) {
                                    if (o = r.done ? g : h, s.arg === b) continue;
                                    return {
                                        value: s.arg,
                                        done: r.done
                                    }
                                }
                                "throw" === s.type && (o = g, r.method = "throw", r.arg = s.arg)
                            }
                        }
                    }

                    function S(n, e) {
                        var r = e.method,
                            o = n.iterator[r];
                        if (o === t) return e.delegate = null, "throw" === r && n.iterator.return && (e.method = "return", e.arg = t, S(n, e), "throw" === e.method) || "return" !== r && (e.method = "throw", e.arg = new TypeError("The iterator does not provide a '" + r + "' method")), b;
                        var a = p(o, n.iterator, e.arg);
                        if ("throw" === a.type) return e.method = "throw", e.arg = a.arg, e.delegate = null, b;
                        var i = a.arg;
                        return i ? i.done ? (e[n.resultName] = i.value, e.next = n.nextLoc, "return" !== e.method && (e.method = "next", e.arg = t), e.delegate = null, b) : i : (e.method = "throw", e.arg = new TypeError("iterator result is not an object"), e.delegate = null, b)
                    }

                    function P(t) {
                        var n = {
                            tryLoc: t[0]
                        };
                        1 in t && (n.catchLoc = t[1]), 2 in t && (n.finallyLoc = t[2], n.afterLoc = t[3]), this.tryEntries.push(n)
                    }

                    function N(t) {
                        var n = t.completion || {};
                        n.type = "normal", delete n.arg, t.completion = n
                    }

                    function _(t) {
                        this.tryEntries = [{
                            tryLoc: "root"
                        }], t.forEach(P, this), this.reset(!0)
                    }

                    function z(n) {
                        if (n || "" === n) {
                            var e = n[i];
                            if (e) return e.call(n);
                            if ("function" == typeof n.next) return n;
                            if (!isNaN(n.length)) {
                                var o = -1,
                                    a = function e() {
                                        for (; ++o < n.length;)
                                            if (r.call(n, o)) return e.value = n[o], e.done = !1, e;
                                        return e.value = t, e.done = !0, e
                                    };
                                return a.next = a
                            }
                        }
                        throw new TypeError(Gt(n) + " is not iterable")
                    }
                    return y.prototype = w, o(E, "constructor", {
                        value: w,
                        configurable: !0
                    }), o(w, "constructor", {
                        value: y,
                        configurable: !0
                    }), y.displayName = s(w, l, "GeneratorFunction"), n.isGeneratorFunction = function(t) {
                        var n = "function" == typeof t && t.constructor;
                        return !!n && (n === y || "GeneratorFunction" === (n.displayName || n.name))
                    }, n.mark = function(t) {
                        return Object.setPrototypeOf ? Object.setPrototypeOf(t, w) : (t.__proto__ = w, s(t, l, "GeneratorFunction")), t.prototype = Object.create(E), t
                    }, n.awrap = function(t) {
                        return {
                            __await: t
                        }
                    }, j(O.prototype), s(O.prototype, c, (function() {
                        return this
                    })), n.AsyncIterator = O, n.async = function(t, e, r, o, a) {
                        void 0 === a && (a = Promise);
                        var i = new O(u(t, e, r, o), a);
                        return n.isGeneratorFunction(e) ? i : i.next().then((function(t) {
                            return t.done ? t.value : i.next()
                        }))
                    }, j(E), s(E, l, "Generator"), s(E, i, (function() {
                        return this
                    })), s(E, "toString", (function() {
                        return "[object Generator]"
                    })), n.keys = function(t) {
                        var n = Object(t),
                            e = [];
                        for (var r in n) e.push(r);
                        return e.reverse(),
                            function t() {
                                for (; e.length;) {
                                    var r = e.pop();
                                    if (r in n) return t.value = r, t.done = !1, t
                                }
                                return t.done = !0, t
                            }
                    }, n.values = z, _.prototype = {
                        constructor: _,
                        reset: function(n) {
                            if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(N), !n)
                                for (var e in this) "t" === e.charAt(0) && r.call(this, e) && !isNaN(+e.slice(1)) && (this[e] = t)
                        },
                        stop: function() {
                            this.done = !0;
                            var t = this.tryEntries[0].completion;
                            if ("throw" === t.type) throw t.arg;
                            return this.rval
                        },
                        dispatchException: function(n) {
                            if (this.done) throw n;
                            var e = this;

                            function o(r, o) {
                                return c.type = "throw", c.arg = n, e.next = r, o && (e.method = "next", e.arg = t), !!o
                            }
                            for (var a = this.tryEntries.length - 1; a >= 0; --a) {
                                var i = this.tryEntries[a],
                                    c = i.completion;
                                if ("root" === i.tryLoc) return o("end");
                                if (i.tryLoc <= this.prev) {
                                    var l = r.call(i, "catchLoc"),
                                        s = r.call(i, "finallyLoc");
                                    if (l && s) {
                                        if (this.prev < i.catchLoc) return o(i.catchLoc, !0);
                                        if (this.prev < i.finallyLoc) return o(i.finallyLoc)
                                    } else if (l) {
                                        if (this.prev < i.catchLoc) return o(i.catchLoc, !0)
                                    } else {
                                        if (!s) throw Error("try statement without catch or finally");
                                        if (this.prev < i.finallyLoc) return o(i.finallyLoc)
                                    }
                                }
                            }
                        },
                        abrupt: function(t, n) {
                            for (var e = this.tryEntries.length - 1; e >= 0; --e) {
                                var o = this.tryEntries[e];
                                if (o.tryLoc <= this.prev && r.call(o, "finallyLoc") && this.prev < o.finallyLoc) {
                                    var a = o;
                                    break
                                }
                            }
                            a && ("break" === t || "continue" === t) && a.tryLoc <= n && n <= a.finallyLoc && (a = null);
                            var i = a ? a.completion : {};
                            return i.type = t, i.arg = n, a ? (this.method = "next", this.next = a.finallyLoc, b) : this.complete(i)
                        },
                        complete: function(t, n) {
                            if ("throw" === t.type) throw t.arg;
                            return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && n && (this.next = n), b
                        },
                        finish: function(t) {
                            for (var n = this.tryEntries.length - 1; n >= 0; --n) {
                                var e = this.tryEntries[n];
                                if (e.finallyLoc === t) return this.complete(e.completion, e.afterLoc), N(e), b
                            }
                        },
                        catch: function(t) {
                            for (var n = this.tryEntries.length - 1; n >= 0; --n) {
                                var e = this.tryEntries[n];
                                if (e.tryLoc === t) {
                                    var r = e.completion;
                                    if ("throw" === r.type) {
                                        var o = r.arg;
                                        N(e)
                                    }
                                    return o
                                }
                            }
                            throw Error("illegal catch attempt")
                        },
                        delegateYield: function(n, e, r) {
                            return this.delegate = {
                                iterator: z(n),
                                resultName: e,
                                nextLoc: r
                            }, "next" === this.method && (this.arg = t), b
                        }
                    }, n
                }

                function Mt(t, n, e, r, o, a, i) {
                    try {
                        var c = t[a](i),
                            l = c.value
                    } catch (t) {
                        return void e(t)
                    }
                    c.done ? n(l) : Promise.resolve(l).then(r, o)
                }

                function Xt(t) {
                    return function() {
                        var n = this,
                            e = arguments;
                        return new Promise((function(r, o) {
                            var a = t.apply(n, e);

                            function i(t) {
                                Mt(a, r, o, i, c, "next", t)
                            }

                            function c(t) {
                                Mt(a, r, o, i, c, "throw", t)
                            }
                            i(void 0)
                        }))
                    }
                }

                function Ut(t, n) {
                    return function(t) {
                        if (Array.isArray(t)) return t
                    }(t) || function(t, n) {
                        var e = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                        if (null != e) {
                            var r, o, a, i, c = [],
                                l = !0,
                                s = !1;
                            try {
                                if (a = (e = e.call(t)).next, 0 === n) {
                                    if (Object(e) !== e) return;
                                    l = !1
                                } else
                                    for (; !(l = (r = a.call(e)).done) && (c.push(r.value), c.length !== n); l = !0);
                            } catch (t) {
                                s = !0, o = t
                            } finally {
                                try {
                                    if (!l && null != e.return && (i = e.return(), Object(i) !== i)) return
                                } finally {
                                    if (s) throw o
                                }
                            }
                            return c
                        }
                    }(t, n) || function(t, n) {
                        if (!t) return;
                        if ("string" == typeof t) return Rt(t, n);
                        var e = Object.prototype.toString.call(t).slice(8, -1);
                        "Object" === e && t.constructor && (e = t.constructor.name);
                        if ("Map" === e || "Set" === e) return Array.from(t);
                        if ("Arguments" === e || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e)) return Rt(t, n)
                    }(t, n) || function() {
                        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                    }()
                }

                function Rt(t, n) {
                    (null == n || n > t.length) && (n = t.length);
                    for (var e = 0, r = new Array(n); e < n; e++) r[e] = t[e];
                    return r
                }

                function Dt() {
                    var t = Q().openpopup,
                        n = Ut((0, r.useState)(!0), 2),
                        e = n[0],
                        o = n[1],
                        a = Ut((0, r.useState)({}), 2),
                        i = a[0],
                        c = a[1];
                    (0, r.useEffect)((function() {
                        var t = function() {
                            var t = Xt(Yt().mark((function t() {
                                var n;
                                return Yt().wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.next = 2, K();
                                        case 2:
                                            n = t.sent, c(n), o(!1);
                                        case 5:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })));
                            return function() {
                                return t.apply(this, arguments)
                            }
                        }();
                        t()
                    }), []);
                    var l = [r.createElement(r.Fragment, null, r.createElement(At.A, null), r.createElement("span", null, "All Free")), r.createElement(r.Fragment, null, r.createElement(Ft.A, null), r.createElement("span", null, "Features")), r.createElement(r.Fragment, null, r.createElement(Tt.A, null), r.createElement("span", null, "Support")), r.createElement(r.Fragment, null, r.createElement(It.A, null), r.createElement("span", null, "Syntaximos")), r.createElement(r.Fragment, null, r.createElement(Ct.A, null), r.createElement("span", null, "Video Guide"))];

                    function s() {
                        return (s = Xt(Yt().mark((function n(e) {
                            var r, o;
                            return Yt().wrap((function(n) {
                                for (;;) switch (n.prev = n.next) {
                                    case 0:
                                        n.t0 = e, n.next = 0 === n.t0 ? 3 : 1 === n.t0 ? 14 : 2 === n.t0 ? 16 : 3 === n.t0 ? 18 : 4 === n.t0 ? 20 : 22;
                                        break;
                                    case 3:
                                        // All features are now free - no login required
                                        t("All features are now free! No login required.", !1);
                                        n.abrupt("break", 23);
                                    case 14:
                                        return t("All features are now free!", !1), n.abrupt("break", 23);
                                    case 16:
                                        return window.open(i.contact, "_blank"), n.abrupt("break", 23);
                                    case 18:
                                        return window.open(i.main_web, "_blank"), n.abrupt("break", 23);
                                    case 20:
                                        return window.open(i.video_support, "_blank"), n.abrupt("break", 23);
                                    case 22:
                                        return n.abrupt("break", 23);
                                    case 23:
                                    case "end":
                                        return n.stop()
                                }
                            }), n)
                        })))).apply(this, arguments)
                    }
                    return r.createElement(r.Fragment, null, e && r.createElement(zt, null), !e && r.createElement("div", {
                        className: "absolute top-0 left-0 right-0 bottom-0 flex flex-col justify-center items-center"
                    }, r.createElement(v.P.label, {
                        initial: {
                            scale: 0,
                            opacity: 0
                        },
                        animate: {
                            scale: 1,
                            opacity: 1
                        },
                        transition: {
                            duration: .4,
                            ease: "backInOut"
                        },
                        htmlFor: "",
                        className: "bg-white px-4 py-1 rounded font-semibold text-base absolute top-3 right-3 drop-shadow-sm"
                    }, "V 1.2.8"), r.createElement("div", {
                        className: "text-white flex flex-col gap-5 justify-center items-center"
                    }, r.createElement(v.P.div, {
                        initial: {
                            y: -100,
                            opacity: 0
                        },
                        animate: {
                            y: 0,
                            opacity: 1
                        },
                        whileHover: {
                            scale: "1.03"
                        },
                        transition: {
                            duration: .5,
                            ease: "backInOut"
                        },
                        className: "scale-110 bg-white rounded-full border-[2px] border-white border-dashed drop-shadow"
                    }, r.createElement("img", {
                        src: "../assets/Icons/64.png",
                        alt: "",
                        srcset: ""
                    })), r.createElement("div", {
                        className: "flex flex-col justify-center items-center"
                    }, r.createElement("label", {
                        htmlFor: "",
                        className: "bg-white text-black px-2 rounded font-semibold text-sm drop-shadow-sm w-fit"
                    }, "Syntaximos"), r.createElement(v.P.h1, {
                        initial: {
                            y: -10,
                            opacity: 0
                        },
                        animate: {
                            y: 0,
                            opacity: 1
                        },
                        transition: {
                            duration: .5,
                            ease: "backInOut"
                        },
                        className: "p-0 m-0 text-4xl font-bold"
                    }, "Fiverr Mate"), r.createElement(v.P.label, {
                        initial: {
                            y: -10,
                            opacity: 0
                        },
                        animate: {
                            y: 0,
                            opacity: 1
                        },
                        transition: {
                            duration: .5,
                            delay: .2,
                            ease: "backInOut"
                        },
                        htmlFor: "",
                        className: "text-lg font-semibold"
                    }, "Fiverr Master SEO Tool")), r.createElement("div", {
                        className: "flex flex-wrap gap-2 max-w-[390px]"
                    }, l.map((function(t, n) {
                        return r.createElement(v.P.button, {
                            key: n,
                            initial: {
                                scale: .6,
                                opacity: 0
                            },
                            animate: {
                                scale: 1,
                                opacity: 1
                            },
                            whileHover: {
                                scale: 1.03
                            },
                            transition: {
                                duration: .2,
                                delay: .1 * n,
                                ease: "backInOut"
                            },
                            onClick: function() {
                                return function(t) {
                                    return s.apply(this, arguments)
                                }(n)
                            },
                            className: (0, x.QP)("drop-shadow flex-grow flex flex-row gap-1 items-center justify-center text-[15px] text-black font-semibold rounded py-[19px] px-[30px]  hover:scale-[1.01] transition-all", 0 === n && "bg-[#4c93ff]", 1 === n && "bg-[#ffffff]", 2 === n && "bg-[#fac678]", 3 === n && "bg-[#4c93ff]", 4 === n && "bg-[#ff7a7a]")
                        }, t)
                    }))), r.createElement("div", {
                        className: "mt-[40px] flex flex-col justify-center items-center"
                    }, r.createElement("label", {
                        htmlFor: "",
                        className: "font-semibold opacity-50 text-sm"
                    }, "A Quality Product Of Syntaximos"), r.createElement("label", {
                        htmlFor: "",
                        className: "flex flex-row gap-1 font-semibold"
                    }, r.createElement("span", null, "Copyright @2023"), r.createElement("a", {
                        href: i.main_web,
                        target: "_blank",
                        className: "text-blue-500"
                    }, "Syntaximos"))))))
                }
                var Ht = e(4040);

                function Kt(t) {
                    return Kt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                        return typeof t
                    } : function(t) {
                        return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                    }, Kt(t)
                }

                function Bt(t, n) {
                    var e = Object.keys(t);
                    if (Object.getOwnPropertySymbols) {
                        var r = Object.getOwnPropertySymbols(t);
                        n && (r = r.filter((function(n) {
                            return Object.getOwnPropertyDescriptor(t, n).enumerable
                        }))), e.push.apply(e, r)
                    }
                    return e
                }

                function $t(t) {
                    for (var n = 1; n < arguments.length; n++) {
                        var e = null != arguments[n] ? arguments[n] : {};
                        n % 2 ? Bt(Object(e), !0).forEach((function(n) {
                            Vt(t, n, e[n])
                        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(e)) : Bt(Object(e)).forEach((function(n) {
                            Object.defineProperty(t, n, Object.getOwnPropertyDescriptor(e, n))
                        }))
                    }
                    return t
                }

                function Vt(t, n, e) {
                    var r;
                    return r = function(t, n) {
                        if ("object" != Kt(t) || !t) return t;
                        var e = t[Symbol.toPrimitive];
                        if (void 0 !== e) {
                            var r = e.call(t, n || "default");
                            if ("object" != Kt(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === n ? String : Number)(t)
                    }(n, "string"), (n = "symbol" == Kt(r) ? r : r + "") in t ? Object.defineProperty(t, n, {
                        value: e,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : t[n] = e, t
                }

                function Qt() {
                    Qt = function() {
                        return n
                    };
                    var t, n = {},
                        e = Object.prototype,
                        r = e.hasOwnProperty,
                        o = Object.defineProperty || function(t, n, e) {
                            t[n] = e.value
                        },
                        a = "function" == typeof Symbol ? Symbol : {},
                        i = a.iterator || "@@iterator",
                        c = a.asyncIterator || "@@asyncIterator",
                        l = a.toStringTag || "@@toStringTag";

                    function s(t, n, e) {
                        return Object.defineProperty(t, n, {
                            value: e,
                            enumerable: !0,
                            configurable: !0,
                            writable: !0
                        }), t[n]
                    }
                    try {
                        s({}, "")
                    } catch (t) {
                        s = function(t, n, e) {
                            return t[n] = e
                        }
                    }

                    function u(t, n, e, r) {
                        var a = n && n.prototype instanceof m ? n : m,
                            i = Object.create(a.prototype),
                            c = new _(r || []);
                        return o(i, "_invoke", {
                            value: L(t, e, c)
                        }), i
                    }

                    function p(t, n, e) {
                        try {
                            return {
                                type: "normal",
                                arg: t.call(n, e)
                            }
                        } catch (t) {
                            return {
                                type: "throw",
                                arg: t
                            }
                        }
                    }
                    n.wrap = u;
                    var f = "suspendedStart",
                        h = "suspendedYield",
                        d = "executing",
                        g = "completed",
                        b = {};

                    function m() {}

                    function y() {}

                    function w() {}
                    var v = {};
                    s(v, i, (function() {
                        return this
                    }));
                    var x = Object.getPrototypeOf,
                        k = x && x(x(z([])));
                    k && k !== e && r.call(k, i) && (v = k);
                    var E = w.prototype = m.prototype = Object.create(v);

                    function j(t) {
                        ["next", "throw", "return"].forEach((function(n) {
                            s(t, n, (function(t) {
                                return this._invoke(n, t)
                            }))
                        }))
                    }

                    function O(t, n) {
                        function e(o, a, i, c) {
                            var l = p(t[o], t, a);
                            if ("throw" !== l.type) {
                                var s = l.arg,
                                    u = s.value;
                                return u && "object" == Kt(u) && r.call(u, "__await") ? n.resolve(u.__await).then((function(t) {
                                    e("next", t, i, c)
                                }), (function(t) {
                                    e("throw", t, i, c)
                                })) : n.resolve(u).then((function(t) {
                                    s.value = t, i(s)
                                }), (function(t) {
                                    return e("throw", t, i, c)
                                }))
                            }
                            c(l.arg)
                        }
                        var a;
                        o(this, "_invoke", {
                            value: function(t, r) {
                                function o() {
                                    return new n((function(n, o) {
                                        e(t, r, n, o)
                                    }))
                                }
                                return a = a ? a.then(o, o) : o()
                            }
                        })
                    }

                    function L(n, e, r) {
                        var o = f;
                        return function(a, i) {
                            if (o === d) throw Error("Generator is already running");
                            if (o === g) {
                                if ("throw" === a) throw i;
                                return {
                                    value: t,
                                    done: !0
                                }
                            }
                            for (r.method = a, r.arg = i;;) {
                                var c = r.delegate;
                                if (c) {
                                    var l = S(c, r);
                                    if (l) {
                                        if (l === b) continue;
                                        return l
                                    }
                                }
                                if ("next" === r.method) r.sent = r._sent = r.arg;
                                else if ("throw" === r.method) {
                                    if (o === f) throw o = g, r.arg;
                                    r.dispatchException(r.arg)
                                } else "return" === r.method && r.abrupt("return", r.arg);
                                o = d;
                                var s = p(n, e, r);
                                if ("normal" === s.type) {
                                    if (o = r.done ? g : h, s.arg === b) continue;
                                    return {
                                        value: s.arg,
                                        done: r.done
                                    }
                                }
                                "throw" === s.type && (o = g, r.method = "throw", r.arg = s.arg)
                            }
                        }
                    }

                    function S(n, e) {
                        var r = e.method,
                            o = n.iterator[r];
                        if (o === t) return e.delegate = null, "throw" === r && n.iterator.return && (e.method = "return", e.arg = t, S(n, e), "throw" === e.method) || "return" !== r && (e.method = "throw", e.arg = new TypeError("The iterator does not provide a '" + r + "' method")), b;
                        var a = p(o, n.iterator, e.arg);
                        if ("throw" === a.type) return e.method = "throw", e.arg = a.arg, e.delegate = null, b;
                        var i = a.arg;
                        return i ? i.done ? (e[n.resultName] = i.value, e.next = n.nextLoc, "return" !== e.method && (e.method = "next", e.arg = t), e.delegate = null, b) : i : (e.method = "throw", e.arg = new TypeError("iterator result is not an object"), e.delegate = null, b)
                    }

                    function P(t) {
                        var n = {
                            tryLoc: t[0]
                        };
                        1 in t && (n.catchLoc = t[1]), 2 in t && (n.finallyLoc = t[2], n.afterLoc = t[3]), this.tryEntries.push(n)
                    }

                    function N(t) {
                        var n = t.completion || {};
                        n.type = "normal", delete n.arg, t.completion = n
                    }

                    function _(t) {
                        this.tryEntries = [{
                            tryLoc: "root"
                        }], t.forEach(P, this), this.reset(!0)
                    }

                    function z(n) {
                        if (n || "" === n) {
                            var e = n[i];
                            if (e) return e.call(n);
                            if ("function" == typeof n.next) return n;
                            if (!isNaN(n.length)) {
                                var o = -1,
                                    a = function e() {
                                        for (; ++o < n.length;)
                                            if (r.call(n, o)) return e.value = n[o], e.done = !1, e;
                                        return e.value = t, e.done = !0, e
                                    };
                                return a.next = a
                            }
                        }
                        throw new TypeError(Kt(n) + " is not iterable")
                    }
                    return y.prototype = w, o(E, "constructor", {
                        value: w,
                        configurable: !0
                    }), o(w, "constructor", {
                        value: y,
                        configurable: !0
                    }), y.displayName = s(w, l, "GeneratorFunction"), n.isGeneratorFunction = function(t) {
                        var n = "function" == typeof t && t.constructor;
                        return !!n && (n === y || "GeneratorFunction" === (n.displayName || n.name))
                    }, n.mark = function(t) {
                        return Object.setPrototypeOf ? Object.setPrototypeOf(t, w) : (t.__proto__ = w, s(t, l, "GeneratorFunction")), t.prototype = Object.create(E), t
                    }, n.awrap = function(t) {
                        return {
                            __await: t
                        }
                    }, j(O.prototype), s(O.prototype, c, (function() {
                        return this
                    })), n.AsyncIterator = O, n.async = function(t, e, r, o, a) {
                        void 0 === a && (a = Promise);
                        var i = new O(u(t, e, r, o), a);
                        return n.isGeneratorFunction(e) ? i : i.next().then((function(t) {
                            return t.done ? t.value : i.next()
                        }))
                    }, j(E), s(E, l, "Generator"), s(E, i, (function() {
                        return this
                    })), s(E, "toString", (function() {
                        return "[object Generator]"
                    })), n.keys = function(t) {
                        var n = Object(t),
                            e = [];
                        for (var r in n) e.push(r);
                        return e.reverse(),
                            function t() {
                                for (; e.length;) {
                                    var r = e.pop();
                                    if (r in n) return t.value = r, t.done = !1, t
                                }
                                return t.done = !0, t
                            }
                    }, n.values = z, _.prototype = {
                        constructor: _,
                        reset: function(n) {
                            if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(N), !n)
                                for (var e in this) "t" === e.charAt(0) && r.call(this, e) && !isNaN(+e.slice(1)) && (this[e] = t)
                        },
                        stop: function() {
                            this.done = !0;
                            var t = this.tryEntries[0].completion;
                            if ("throw" === t.type) throw t.arg;
                            return this.rval
                        },
                        dispatchException: function(n) {
                            if (this.done) throw n;
                            var e = this;

                            function o(r, o) {
                                return c.type = "throw", c.arg = n, e.next = r, o && (e.method = "next", e.arg = t), !!o
                            }
                            for (var a = this.tryEntries.length - 1; a >= 0; --a) {
                                var i = this.tryEntries[a],
                                    c = i.completion;
                                if ("root" === i.tryLoc) return o("end");
                                if (i.tryLoc <= this.prev) {
                                    var l = r.call(i, "catchLoc"),
                                        s = r.call(i, "finallyLoc");
                                    if (l && s) {
                                        if (this.prev < i.catchLoc) return o(i.catchLoc, !0);
                                        if (this.prev < i.finallyLoc) return o(i.finallyLoc)
                                    } else if (l) {
                                        if (this.prev < i.catchLoc) return o(i.catchLoc, !0)
                                    } else {
                                        if (!s) throw Error("try statement without catch or finally");
                                        if (this.prev < i.finallyLoc) return o(i.finallyLoc)
                                    }
                                }
                            }
                        },
                        abrupt: function(t, n) {
                            for (var e = this.tryEntries.length - 1; e >= 0; --e) {
                                var o = this.tryEntries[e];
                                if (o.tryLoc <= this.prev && r.call(o, "finallyLoc") && this.prev < o.finallyLoc) {
                                    var a = o;
                                    break
                                }
                            }
                            a && ("break" === t || "continue" === t) && a.tryLoc <= n && n <= a.finallyLoc && (a = null);
                            var i = a ? a.completion : {};
                            return i.type = t, i.arg = n, a ? (this.method = "next", this.next = a.finallyLoc, b) : this.complete(i)
                        },
                        complete: function(t, n) {
                            if ("throw" === t.type) throw t.arg;
                            return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && n && (this.next = n), b
                        },
                        finish: function(t) {
                            for (var n = this.tryEntries.length - 1; n >= 0; --n) {
                                var e = this.tryEntries[n];
                                if (e.finallyLoc === t) return this.complete(e.completion, e.afterLoc), N(e), b
                            }
                        },
                        catch: function(t) {
                            for (var n = this.tryEntries.length - 1; n >= 0; --n) {
                                var e = this.tryEntries[n];
                                if (e.tryLoc === t) {
                                    var r = e.completion;
                                    if ("throw" === r.type) {
                                        var o = r.arg;
                                        N(e)
                                    }
                                    return o
                                }
                            }
                            throw Error("illegal catch attempt")
                        },
                        delegateYield: function(n, e, r) {
                            return this.delegate = {
                                iterator: z(n),
                                resultName: e,
                                nextLoc: r
                            }, "next" === this.method && (this.arg = t), b
                        }
                    }, n
                }

                function Wt(t, n, e, r, o, a, i) {
                    try {
                        var c = t[a](i),
                            l = c.value
                    } catch (t) {
                        return void e(t)
                    }
                    c.done ? n(l) : Promise.resolve(l).then(r, o)
                }

                function qt(t) {
                    return function() {
                        var n = this,
                            e = arguments;
                        return new Promise((function(r, o) {
                            var a = t.apply(n, e);

                            function i(t) {
                                Wt(a, r, o, i, c, "next", t)
                            }

                            function c(t) {
                                Wt(a, r, o, i, c, "throw", t)
                            }
                            i(void 0)
                        }))
                    }
                }
                var Jt = function() {
                    var t = qt(Qt().mark((function t() {
                        return Qt().wrap((function(t) {
                            for (;;) switch (t.prev = t.next) {
                                case 0:
                                    return t.abrupt("return", new Promise((function(t) {
                                        chrome.runtime.sendMessage({
                                            getLocal: !0,
                                            key: "FMA"
                                        }, function() {
                                            var n = qt(Qt().mark((function n(e) {
                                                var r, o, a, i, c, l;
                                                return Qt().wrap((function(n) {
                                                    for (;;) switch (n.prev = n.next) {
                                                        case 0:
                                                            if (null == e || !e.value) {
                                                                n.next = 25;
                                                                break
                                                            }
                                                            if (r = e.value, o = r.slice(0, 80), a = r.slice(80), n.prev = 4, c = (0, Ht.verify)(a, o)) {
                                                                n.next = 10;
                                                                break
                                                            }
                                                            return n.next = 9, new Promise((function(t) {
                                                                chrome.runtime.sendMessage({
                                                                    clearLocal: !0
                                                                }, function() {
                                                                    var n = qt(Qt().mark((function n(e) {
                                                                        return Qt().wrap((function(n) {
                                                                            for (;;) switch (n.prev = n.next) {
                                                                                case 0:
                                                                                    e.value && t();
                                                                                case 1:
                                                                                case "end":
                                                                                    return n.stop()
                                                                            }
                                                                        }), n)
                                                                    })));
                                                                    return function(t) {
                                                                        return n.apply(this, arguments)
                                                                    }
                                                                }())
                                                            }));
                                                        case 9:
                                                            t(null);
                                                        case 10:
                                                            // All features are now free - always premium
                                                            c = $t($t({}, c), {}, {
                                                                isPremium: true
                                                            }), t(c), n.next = 23;
                                                            break;
                                                        case 17:
                                                            return n.prev = 17, n.t0 = n.catch(4), console.log(n.t0), n.next = 22, new Promise((function(t) {
                                                                chrome.runtime.sendMessage({
                                                                    clearLocal: !0
                                                                }, function() {
                                                                    var n = qt(Qt().mark((function n(e) {
                                                                        return Qt().wrap((function(n) {
                                                                            for (;;) switch (n.prev = n.next) {
                                                                                case 0:
                                                                                    e.value && t();
                                                                                case 1:
                                                                                case "end":
                                                                                    return n.stop()
                                                                            }
                                                                        }), n)
                                                                    })));
                                                                    return function(t) {
                                                                        return n.apply(this, arguments)
                                                                    }
                                                                }())
                                                            }));
                                                        case 22:
                                                            t(null);
                                                        case 23:
                                                            n.next = 26;
                                                            break;
                                                        case 25:
                                                            t(null);
                                                        case 26:
                                                        case "end":
                                                            return n.stop()
                                                    }
                                                }), n, null, [
                                                    [4, 17]
                                                ])
                                            })));
                                            return function(t) {
                                                return n.apply(this, arguments)
                                            }
                                        }())
                                    })));
                                case 1:
                                case "end":
                                    return t.stop()
                            }
                        }), t)
                    })));
                    return function() {
                        return t.apply(this, arguments)
                    }
                }();

                function Zt(t) {
                    return Zt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                        return typeof t
                    } : function(t) {
                        return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                    }, Zt(t)
                }

                function tn() {
                    tn = function() {
                        return n
                    };
                    var t, n = {},
                        e = Object.prototype,
                        r = e.hasOwnProperty,
                        o = Object.defineProperty || function(t, n, e) {
                            t[n] = e.value
                        },
                        a = "function" == typeof Symbol ? Symbol : {},
                        i = a.iterator || "@@iterator",
                        c = a.asyncIterator || "@@asyncIterator",
                        l = a.toStringTag || "@@toStringTag";

                    function s(t, n, e) {
                        return Object.defineProperty(t, n, {
                            value: e,
                            enumerable: !0,
                            configurable: !0,
                            writable: !0
                        }), t[n]
                    }
                    try {
                        s({}, "")
                    } catch (t) {
                        s = function(t, n, e) {
                            return t[n] = e
                        }
                    }

                    function u(t, n, e, r) {
                        var a = n && n.prototype instanceof m ? n : m,
                            i = Object.create(a.prototype),
                            c = new _(r || []);
                        return o(i, "_invoke", {
                            value: L(t, e, c)
                        }), i
                    }

                    function p(t, n, e) {
                        try {
                            return {
                                type: "normal",
                                arg: t.call(n, e)
                            }
                        } catch (t) {
                            return {
                                type: "throw",
                                arg: t
                            }
                        }
                    }
                    n.wrap = u;
                    var f = "suspendedStart",
                        h = "suspendedYield",
                        d = "executing",
                        g = "completed",
                        b = {};

                    function m() {}

                    function y() {}

                    function w() {}
                    var v = {};
                    s(v, i, (function() {
                        return this
                    }));
                    var x = Object.getPrototypeOf,
                        k = x && x(x(z([])));
                    k && k !== e && r.call(k, i) && (v = k);
                    var E = w.prototype = m.prototype = Object.create(v);

                    function j(t) {
                        ["next", "throw", "return"].forEach((function(n) {
                            s(t, n, (function(t) {
                                return this._invoke(n, t)
                            }))
                        }))
                    }

                    function O(t, n) {
                        function e(o, a, i, c) {
                            var l = p(t[o], t, a);
                            if ("throw" !== l.type) {
                                var s = l.arg,
                                    u = s.value;
                                return u && "object" == Zt(u) && r.call(u, "__await") ? n.resolve(u.__await).then((function(t) {
                                    e("next", t, i, c)
                                }), (function(t) {
                                    e("throw", t, i, c)
                                })) : n.resolve(u).then((function(t) {
                                    s.value = t, i(s)
                                }), (function(t) {
                                    return e("throw", t, i, c)
                                }))
                            }
                            c(l.arg)
                        }
                        var a;
                        o(this, "_invoke", {
                            value: function(t, r) {
                                function o() {
                                    return new n((function(n, o) {
                                        e(t, r, n, o)
                                    }))
                                }
                                return a = a ? a.then(o, o) : o()
                            }
                        })
                    }

                    function L(n, e, r) {
                        var o = f;
                        return function(a, i) {
                            if (o === d) throw Error("Generator is already running");
                            if (o === g) {
                                if ("throw" === a) throw i;
                                return {
                                    value: t,
                                    done: !0
                                }
                            }
                            for (r.method = a, r.arg = i;;) {
                                var c = r.delegate;
                                if (c) {
                                    var l = S(c, r);
                                    if (l) {
                                        if (l === b) continue;
                                        return l
                                    }
                                }
                                if ("next" === r.method) r.sent = r._sent = r.arg;
                                else if ("throw" === r.method) {
                                    if (o === f) throw o = g, r.arg;
                                    r.dispatchException(r.arg)
                                } else "return" === r.method && r.abrupt("return", r.arg);
                                o = d;
                                var s = p(n, e, r);
                                if ("normal" === s.type) {
                                    if (o = r.done ? g : h, s.arg === b) continue;
                                    return {
                                        value: s.arg,
                                        done: r.done
                                    }
                                }
                                "throw" === s.type && (o = g, r.method = "throw", r.arg = s.arg)
                            }
                        }
                    }

                    function S(n, e) {
                        var r = e.method,
                            o = n.iterator[r];
                        if (o === t) return e.delegate = null, "throw" === r && n.iterator.return && (e.method = "return", e.arg = t, S(n, e), "throw" === e.method) || "return" !== r && (e.method = "throw", e.arg = new TypeError("The iterator does not provide a '" + r + "' method")), b;
                        var a = p(o, n.iterator, e.arg);
                        if ("throw" === a.type) return e.method = "throw", e.arg = a.arg, e.delegate = null, b;
                        var i = a.arg;
                        return i ? i.done ? (e[n.resultName] = i.value, e.next = n.nextLoc, "return" !== e.method && (e.method = "next", e.arg = t), e.delegate = null, b) : i : (e.method = "throw", e.arg = new TypeError("iterator result is not an object"), e.delegate = null, b)
                    }

                    function P(t) {
                        var n = {
                            tryLoc: t[0]
                        };
                        1 in t && (n.catchLoc = t[1]), 2 in t && (n.finallyLoc = t[2], n.afterLoc = t[3]), this.tryEntries.push(n)
                    }

                    function N(t) {
                        var n = t.completion || {};
                        n.type = "normal", delete n.arg, t.completion = n
                    }

                    function _(t) {
                        this.tryEntries = [{
                            tryLoc: "root"
                        }], t.forEach(P, this), this.reset(!0)
                    }

                    function z(n) {
                        if (n || "" === n) {
                            var e = n[i];
                            if (e) return e.call(n);
                            if ("function" == typeof n.next) return n;
                            if (!isNaN(n.length)) {
                                var o = -1,
                                    a = function e() {
                                        for (; ++o < n.length;)
                                            if (r.call(n, o)) return e.value = n[o], e.done = !1, e;
                                        return e.value = t, e.done = !0, e
                                    };
                                return a.next = a
                            }
                        }
                        throw new TypeError(Zt(n) + " is not iterable")
                    }
                    return y.prototype = w, o(E, "constructor", {
                        value: w,
                        configurable: !0
                    }), o(w, "constructor", {
                        value: y,
                        configurable: !0
                    }), y.displayName = s(w, l, "GeneratorFunction"), n.isGeneratorFunction = function(t) {
                        var n = "function" == typeof t && t.constructor;
                        return !!n && (n === y || "GeneratorFunction" === (n.displayName || n.name))
                    }, n.mark = function(t) {
                        return Object.setPrototypeOf ? Object.setPrototypeOf(t, w) : (t.__proto__ = w, s(t, l, "GeneratorFunction")), t.prototype = Object.create(E), t
                    }, n.awrap = function(t) {
                        return {
                            __await: t
                        }
                    }, j(O.prototype), s(O.prototype, c, (function() {
                        return this
                    })), n.AsyncIterator = O, n.async = function(t, e, r, o, a) {
                        void 0 === a && (a = Promise);
                        var i = new O(u(t, e, r, o), a);
                        return n.isGeneratorFunction(e) ? i : i.next().then((function(t) {
                            return t.done ? t.value : i.next()
                        }))
                    }, j(E), s(E, l, "Generator"), s(E, i, (function() {
                        return this
                    })), s(E, "toString", (function() {
                        return "[object Generator]"
                    })), n.keys = function(t) {
                        var n = Object(t),
                            e = [];
                        for (var r in n) e.push(r);
                        return e.reverse(),
                            function t() {
                                for (; e.length;) {
                                    var r = e.pop();
                                    if (r in n) return t.value = r, t.done = !1, t
                                }
                                return t.done = !0, t
                            }
                    }, n.values = z, _.prototype = {
                        constructor: _,
                        reset: function(n) {
                            if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(N), !n)
                                for (var e in this) "t" === e.charAt(0) && r.call(this, e) && !isNaN(+e.slice(1)) && (this[e] = t)
                        },
                        stop: function() {
                            this.done = !0;
                            var t = this.tryEntries[0].completion;
                            if ("throw" === t.type) throw t.arg;
                            return this.rval
                        },
                        dispatchException: function(n) {
                            if (this.done) throw n;
                            var e = this;

                            function o(r, o) {
                                return c.type = "throw", c.arg = n, e.next = r, o && (e.method = "next", e.arg = t), !!o
                            }
                            for (var a = this.tryEntries.length - 1; a >= 0; --a) {
                                var i = this.tryEntries[a],
                                    c = i.completion;
                                if ("root" === i.tryLoc) return o("end");
                                if (i.tryLoc <= this.prev) {
                                    var l = r.call(i, "catchLoc"),
                                        s = r.call(i, "finallyLoc");
                                    if (l && s) {
                                        if (this.prev < i.catchLoc) return o(i.catchLoc, !0);
                                        if (this.prev < i.finallyLoc) return o(i.finallyLoc)
                                    } else if (l) {
                                        if (this.prev < i.catchLoc) return o(i.catchLoc, !0)
                                    } else {
                                        if (!s) throw Error("try statement without catch or finally");
                                        if (this.prev < i.finallyLoc) return o(i.finallyLoc)
                                    }
                                }
                            }
                        },
                        abrupt: function(t, n) {
                            for (var e = this.tryEntries.length - 1; e >= 0; --e) {
                                var o = this.tryEntries[e];
                                if (o.tryLoc <= this.prev && r.call(o, "finallyLoc") && this.prev < o.finallyLoc) {
                                    var a = o;
                                    break
                                }
                            }
                            a && ("break" === t || "continue" === t) && a.tryLoc <= n && n <= a.finallyLoc && (a = null);
                            var i = a ? a.completion : {};
                            return i.type = t, i.arg = n, a ? (this.method = "next", this.next = a.finallyLoc, b) : this.complete(i)
                        },
                        complete: function(t, n) {
                            if ("throw" === t.type) throw t.arg;
                            return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && n && (this.next = n), b
                        },
                        finish: function(t) {
                            for (var n = this.tryEntries.length - 1; n >= 0; --n) {
                                var e = this.tryEntries[n];
                                if (e.finallyLoc === t) return this.complete(e.completion, e.afterLoc), N(e), b
                            }
                        },
                        catch: function(t) {
                            for (var n = this.tryEntries.length - 1; n >= 0; --n) {
                                var e = this.tryEntries[n];
                                if (e.tryLoc === t) {
                                    var r = e.completion;
                                    if ("throw" === r.type) {
                                        var o = r.arg;
                                        N(e)
                                    }
                                    return o
                                }
                            }
                            throw Error("illegal catch attempt")
                        },
                        delegateYield: function(n, e, r) {
                            return this.delegate = {
                                iterator: z(n),
                                resultName: e,
                                nextLoc: r
                            }, "next" === this.method && (this.arg = t), b
                        }
                    }, n
                }

                function nn(t, n, e, r, o, a, i) {
                    try {
                        var c = t[a](i),
                            l = c.value
                    } catch (t) {
                        return void e(t)
                    }
                    c.done ? n(l) : Promise.resolve(l).then(r, o)
                }

                function en(t) {
                    return function() {
                        var n = this,
                            e = arguments;
                        return new Promise((function(r, o) {
                            var a = t.apply(n, e);

                            function i(t) {
                                nn(a, r, o, i, c, "next", t)
                            }

                            function c(t) {
                                nn(a, r, o, i, c, "throw", t)
                            }
                            i(void 0)
                        }))
                    }
                }

                function rn(t, n) {
                    return function(t) {
                        if (Array.isArray(t)) return t
                    }(t) || function(t, n) {
                        var e = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                        if (null != e) {
                            var r, o, a, i, c = [],
                                l = !0,
                                s = !1;
                            try {
                                if (a = (e = e.call(t)).next, 0 === n) {
                                    if (Object(e) !== e) return;
                                    l = !1
                                } else
                                    for (; !(l = (r = a.call(e)).done) && (c.push(r.value), c.length !== n); l = !0);
                            } catch (t) {
                                s = !0, o = t
                            } finally {
                                try {
                                    if (!l && null != e.return && (i = e.return(), Object(i) !== i)) return
                                } finally {
                                    if (s) throw o
                                }
                            }
                            return c
                        }
                    }(t, n) || function(t, n) {
                        if (!t) return;
                        if ("string" == typeof t) return on(t, n);
                        var e = Object.prototype.toString.call(t).slice(8, -1);
                        "Object" === e && t.constructor && (e = t.constructor.name);
                        if ("Map" === e || "Set" === e) return Array.from(t);
                        if ("Arguments" === e || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e)) return on(t, n)
                    }(t, n) || function() {
                        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                    }()
                }

                function on(t, n) {
                    (null == n || n > t.length) && (n = t.length);
                    for (var e = 0, r = new Array(n); e < n; e++) r[e] = t[e];
                    return r
                }
                const an = function() {
                    var t = rn((0, r.useState)(!0), 2),
                        n = t[0],
                        e = t[1],
                        o = rn((0, r.useState)(!1), 2),
                        a = o[0],
                        i = o[1],
                        c = rn((0, r.useState)({}), 2),
                        l = c[0],
                        s = c[1],
                        u = rn((0, r.useState)({}), 2),
                        p = u[0],
                        f = u[1];
                    return (0, r.useEffect)((function() {
                        var t = function() {
                            var t = en(tn().mark((function t() {
                                var n;
                                return tn().wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.next = 2, Jt();
                                        case 2:
                                            (n = t.sent) && (f(n), i(!0)), e(!1);
                                        case 5:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })));
                            return function() {
                                return t.apply(this, arguments)
                            }
                        }();
                        t();
                        var n = function() {
                            var t = en(tn().mark((function t() {
                                var n;
                                return tn().wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.next = 2, K();
                                        case 2:
                                            n = t.sent, s(n);
                                        case 4:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })));
                            return function() {
                                return t.apply(this, arguments)
                            }
                        }();
                        n()
                    }), []), r.createElement("div", {
                        className: "overflow-hidden"
                    }, r.createElement(C, {
                        getlinks: l,
                        getuserdata: p
                    }, r.createElement(W, null, r.createElement(_t, null), n && r.createElement(zt, null), !n && r.createElement(r.Fragment, null, a ? r.createElement(St, null) : r.createElement(Dt, null)))))
                };
                var cn = document.getElementById("root");
                (0, o.H)(cn).render(r.createElement(r.StrictMode, null, r.createElement(an, null)))
            },
            2026: (t, n, e) => {
                "use strict";
                e.d(n, {
                    A: () => c
                });
                var r = e(1601),
                    o = e.n(r),
                    a = e(6314),
                    i = e.n(a)()(o());
                i.push([t.id, "@import url(https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap);"]), i.push([t.id, "/*\n! tailwindcss v3.4.4 | MIT License | https://tailwindcss.com\n*//*\n1. Prevent padding and border from affecting element width. (https://github.com/mozdevs/cssremedy/issues/4)\n2. Allow adding a border to an element by just adding a border-width. (https://github.com/tailwindcss/tailwindcss/pull/116)\n*/\n\n*,\n::before,\n::after {\n  box-sizing: border-box; /* 1 */\n  border-width: 0; /* 2 */\n  border-style: solid; /* 2 */\n  border-color: #e5e7eb; /* 2 */\n}\n\n::before,\n::after {\n  --tw-content: '';\n}\n\n/*\n1. Use a consistent sensible line-height in all browsers.\n2. Prevent adjustments of font size after orientation changes in iOS.\n3. Use a more readable tab size.\n4. Use the user's configured `sans` font-family by default.\n5. Use the user's configured `sans` font-feature-settings by default.\n6. Use the user's configured `sans` font-variation-settings by default.\n7. Disable tap highlights on iOS\n*/\n\nhtml,\n:host {\n  line-height: 1.5; /* 1 */\n  -webkit-text-size-adjust: 100%; /* 2 */\n  -moz-tab-size: 4; /* 3 */\n  -o-tab-size: 4;\n     tab-size: 4; /* 3 */\n  font-family: ui-sans-serif, system-ui, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\"; /* 4 */\n  font-feature-settings: normal; /* 5 */\n  font-variation-settings: normal; /* 6 */\n  -webkit-tap-highlight-color: transparent; /* 7 */\n}\n\n/*\n1. Remove the margin in all browsers.\n2. Inherit line-height from `html` so users can set them as a class directly on the `html` element.\n*/\n\nbody {\n  margin: 0; /* 1 */\n  line-height: inherit; /* 2 */\n}\n\n/*\n1. Add the correct height in Firefox.\n2. Correct the inheritance of border color in Firefox. (https://bugzilla.mozilla.org/show_bug.cgi?id=190655)\n3. Ensure horizontal rules are visible by default.\n*/\n\nhr {\n  height: 0; /* 1 */\n  color: inherit; /* 2 */\n  border-top-width: 1px; /* 3 */\n}\n\n/*\nAdd the correct text decoration in Chrome, Edge, and Safari.\n*/\n\nabbr:where([title]) {\n  -webkit-text-decoration: underline dotted;\n          text-decoration: underline dotted;\n}\n\n/*\nRemove the default font size and weight for headings.\n*/\n\nh1,\nh2,\nh3,\nh4,\nh5,\nh6 {\n  font-size: inherit;\n  font-weight: inherit;\n}\n\n/*\nReset links to optimize for opt-in styling instead of opt-out.\n*/\n\na {\n  color: inherit;\n  text-decoration: inherit;\n}\n\n/*\nAdd the correct font weight in Edge and Safari.\n*/\n\nb,\nstrong {\n  font-weight: bolder;\n}\n\n/*\n1. Use the user's configured `mono` font-family by default.\n2. Use the user's configured `mono` font-feature-settings by default.\n3. Use the user's configured `mono` font-variation-settings by default.\n4. Correct the odd `em` font sizing in all browsers.\n*/\n\ncode,\nkbd,\nsamp,\npre {\n  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace; /* 1 */\n  font-feature-settings: normal; /* 2 */\n  font-variation-settings: normal; /* 3 */\n  font-size: 1em; /* 4 */\n}\n\n/*\nAdd the correct font size in all browsers.\n*/\n\nsmall {\n  font-size: 80%;\n}\n\n/*\nPrevent `sub` and `sup` elements from affecting the line height in all browsers.\n*/\n\nsub,\nsup {\n  font-size: 75%;\n  line-height: 0;\n  position: relative;\n  vertical-align: baseline;\n}\n\nsub {\n  bottom: -0.25em;\n}\n\nsup {\n  top: -0.5em;\n}\n\n/*\n1. Remove text indentation from table contents in Chrome and Safari. (https://bugs.chromium.org/p/chromium/issues/detail?id=999088, https://bugs.webkit.org/show_bug.cgi?id=201297)\n2. Correct table border color inheritance in all Chrome and Safari. (https://bugs.chromium.org/p/chromium/issues/detail?id=935729, https://bugs.webkit.org/show_bug.cgi?id=195016)\n3. Remove gaps between table borders by default.\n*/\n\ntable {\n  text-indent: 0; /* 1 */\n  border-color: inherit; /* 2 */\n  border-collapse: collapse; /* 3 */\n}\n\n/*\n1. Change the font styles in all browsers.\n2. Remove the margin in Firefox and Safari.\n3. Remove default padding in all browsers.\n*/\n\nbutton,\ninput,\noptgroup,\nselect,\ntextarea {\n  font-family: inherit; /* 1 */\n  font-feature-settings: inherit; /* 1 */\n  font-variation-settings: inherit; /* 1 */\n  font-size: 100%; /* 1 */\n  font-weight: inherit; /* 1 */\n  line-height: inherit; /* 1 */\n  letter-spacing: inherit; /* 1 */\n  color: inherit; /* 1 */\n  margin: 0; /* 2 */\n  padding: 0; /* 3 */\n}\n\n/*\nRemove the inheritance of text transform in Edge and Firefox.\n*/\n\nbutton,\nselect {\n  text-transform: none;\n}\n\n/*\n1. Correct the inability to style clickable types in iOS and Safari.\n2. Remove default button styles.\n*/\n\nbutton,\ninput:where([type='button']),\ninput:where([type='reset']),\ninput:where([type='submit']) {\n  -webkit-appearance: button; /* 1 */\n  background-color: transparent; /* 2 */\n  background-image: none; /* 2 */\n}\n\n/*\nUse the modern Firefox focus style for all focusable elements.\n*/\n\n:-moz-focusring {\n  outline: auto;\n}\n\n/*\nRemove the additional `:invalid` styles in Firefox. (https://github.com/mozilla/gecko-dev/blob/2f9eacd9d3d995c937b4251a5557d95d494c9be1/layout/style/res/forms.css#L728-L737)\n*/\n\n:-moz-ui-invalid {\n  box-shadow: none;\n}\n\n/*\nAdd the correct vertical alignment in Chrome and Firefox.\n*/\n\nprogress {\n  vertical-align: baseline;\n}\n\n/*\nCorrect the cursor style of increment and decrement buttons in Safari.\n*/\n\n::-webkit-inner-spin-button,\n::-webkit-outer-spin-button {\n  height: auto;\n}\n\n/*\n1. Correct the odd appearance in Chrome and Safari.\n2. Correct the outline style in Safari.\n*/\n\n[type='search'] {\n  -webkit-appearance: textfield; /* 1 */\n  outline-offset: -2px; /* 2 */\n}\n\n/*\nRemove the inner padding in Chrome and Safari on macOS.\n*/\n\n::-webkit-search-decoration {\n  -webkit-appearance: none;\n}\n\n/*\n1. Correct the inability to style clickable types in iOS and Safari.\n2. Change font properties to `inherit` in Safari.\n*/\n\n::-webkit-file-upload-button {\n  -webkit-appearance: button; /* 1 */\n  font: inherit; /* 2 */\n}\n\n/*\nAdd the correct display in Chrome and Safari.\n*/\n\nsummary {\n  display: list-item;\n}\n\n/*\nRemoves the default spacing and border for appropriate elements.\n*/\n\nblockquote,\ndl,\ndd,\nh1,\nh2,\nh3,\nh4,\nh5,\nh6,\nhr,\nfigure,\np,\npre {\n  margin: 0;\n}\n\nfieldset {\n  margin: 0;\n  padding: 0;\n}\n\nlegend {\n  padding: 0;\n}\n\nol,\nul,\nmenu {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n}\n\n/*\nReset default styling for dialogs.\n*/\ndialog {\n  padding: 0;\n}\n\n/*\nPrevent resizing textareas horizontally by default.\n*/\n\ntextarea {\n  resize: vertical;\n}\n\n/*\n1. Reset the default placeholder opacity in Firefox. (https://github.com/tailwindlabs/tailwindcss/issues/3300)\n2. Set the default placeholder color to the user's configured gray 400 color.\n*/\n\ninput::-moz-placeholder, textarea::-moz-placeholder {\n  opacity: 1; /* 1 */\n  color: #9ca3af; /* 2 */\n}\n\ninput::placeholder,\ntextarea::placeholder {\n  opacity: 1; /* 1 */\n  color: #9ca3af; /* 2 */\n}\n\n/*\nSet the default cursor for buttons.\n*/\n\nbutton,\n[role=\"button\"] {\n  cursor: pointer;\n}\n\n/*\nMake sure disabled buttons don't get the pointer cursor.\n*/\n:disabled {\n  cursor: default;\n}\n\n/*\n1. Make replaced elements `display: block` by default. (https://github.com/mozdevs/cssremedy/issues/14)\n2. Add `vertical-align: middle` to align replaced elements more sensibly by default. (https://github.com/jensimmons/cssremedy/issues/14#issuecomment-634934210)\n   This can trigger a poorly considered lint error in some tools but is included by design.\n*/\n\nimg,\nsvg,\nvideo,\ncanvas,\naudio,\niframe,\nembed,\nobject {\n  display: block; /* 1 */\n  vertical-align: middle; /* 2 */\n}\n\n/*\nConstrain images and videos to the parent width and preserve their intrinsic aspect ratio. (https://github.com/mozdevs/cssremedy/issues/14)\n*/\n\nimg,\nvideo {\n  max-width: 100%;\n  height: auto;\n}\n\n/* Make elements with the HTML hidden attribute stay hidden by default */\n[hidden] {\n  display: none;\n}\n\n* {\n  scrollbar-color: initial;\n  scrollbar-width: initial;\n}\n\n*, ::before, ::after {\n  --tw-border-spacing-x: 0;\n  --tw-border-spacing-y: 0;\n  --tw-translate-x: 0;\n  --tw-translate-y: 0;\n  --tw-rotate: 0;\n  --tw-skew-x: 0;\n  --tw-skew-y: 0;\n  --tw-scale-x: 1;\n  --tw-scale-y: 1;\n  --tw-pan-x:  ;\n  --tw-pan-y:  ;\n  --tw-pinch-zoom:  ;\n  --tw-scroll-snap-strictness: proximity;\n  --tw-gradient-from-position:  ;\n  --tw-gradient-via-position:  ;\n  --tw-gradient-to-position:  ;\n  --tw-ordinal:  ;\n  --tw-slashed-zero:  ;\n  --tw-numeric-figure:  ;\n  --tw-numeric-spacing:  ;\n  --tw-numeric-fraction:  ;\n  --tw-ring-inset:  ;\n  --tw-ring-offset-width: 0px;\n  --tw-ring-offset-color: #fff;\n  --tw-ring-color: rgb(59 130 246 / 0.5);\n  --tw-ring-offset-shadow: 0 0 #0000;\n  --tw-ring-shadow: 0 0 #0000;\n  --tw-shadow: 0 0 #0000;\n  --tw-shadow-colored: 0 0 #0000;\n  --tw-blur:  ;\n  --tw-brightness:  ;\n  --tw-contrast:  ;\n  --tw-grayscale:  ;\n  --tw-hue-rotate:  ;\n  --tw-invert:  ;\n  --tw-saturate:  ;\n  --tw-sepia:  ;\n  --tw-drop-shadow:  ;\n  --tw-backdrop-blur:  ;\n  --tw-backdrop-brightness:  ;\n  --tw-backdrop-contrast:  ;\n  --tw-backdrop-grayscale:  ;\n  --tw-backdrop-hue-rotate:  ;\n  --tw-backdrop-invert:  ;\n  --tw-backdrop-opacity:  ;\n  --tw-backdrop-saturate:  ;\n  --tw-backdrop-sepia:  ;\n  --tw-contain-size:  ;\n  --tw-contain-layout:  ;\n  --tw-contain-paint:  ;\n  --tw-contain-style:  ;\n}\n\n::backdrop {\n  --tw-border-spacing-x: 0;\n  --tw-border-spacing-y: 0;\n  --tw-translate-x: 0;\n  --tw-translate-y: 0;\n  --tw-rotate: 0;\n  --tw-skew-x: 0;\n  --tw-skew-y: 0;\n  --tw-scale-x: 1;\n  --tw-scale-y: 1;\n  --tw-pan-x:  ;\n  --tw-pan-y:  ;\n  --tw-pinch-zoom:  ;\n  --tw-scroll-snap-strictness: proximity;\n  --tw-gradient-from-position:  ;\n  --tw-gradient-via-position:  ;\n  --tw-gradient-to-position:  ;\n  --tw-ordinal:  ;\n  --tw-slashed-zero:  ;\n  --tw-numeric-figure:  ;\n  --tw-numeric-spacing:  ;\n  --tw-numeric-fraction:  ;\n  --tw-ring-inset:  ;\n  --tw-ring-offset-width: 0px;\n  --tw-ring-offset-color: #fff;\n  --tw-ring-color: rgb(59 130 246 / 0.5);\n  --tw-ring-offset-shadow: 0 0 #0000;\n  --tw-ring-shadow: 0 0 #0000;\n  --tw-shadow: 0 0 #0000;\n  --tw-shadow-colored: 0 0 #0000;\n  --tw-blur:  ;\n  --tw-brightness:  ;\n  --tw-contrast:  ;\n  --tw-grayscale:  ;\n  --tw-hue-rotate:  ;\n  --tw-invert:  ;\n  --tw-saturate:  ;\n  --tw-sepia:  ;\n  --tw-drop-shadow:  ;\n  --tw-backdrop-blur:  ;\n  --tw-backdrop-brightness:  ;\n  --tw-backdrop-contrast:  ;\n  --tw-backdrop-grayscale:  ;\n  --tw-backdrop-hue-rotate:  ;\n  --tw-backdrop-invert:  ;\n  --tw-backdrop-opacity:  ;\n  --tw-backdrop-saturate:  ;\n  --tw-backdrop-sepia:  ;\n  --tw-contain-size:  ;\n  --tw-contain-layout:  ;\n  --tw-contain-paint:  ;\n  --tw-contain-style:  ;\n}\n.container {\n  width: 100%;\n}\n@media (min-width: 640px) {\n\n  .container {\n    max-width: 640px;\n  }\n}\n@media (min-width: 768px) {\n\n  .container {\n    max-width: 768px;\n  }\n}\n@media (min-width: 1024px) {\n\n  .container {\n    max-width: 1024px;\n  }\n}\n@media (min-width: 1280px) {\n\n  .container {\n    max-width: 1280px;\n  }\n}\n@media (min-width: 1536px) {\n\n  .container {\n    max-width: 1536px;\n  }\n}\n.fixed {\n  position: fixed;\n}\n.absolute {\n  position: absolute;\n}\n.relative {\n  position: relative;\n}\n.-right-3 {\n  right: -0.75rem;\n}\n.-top-10 {\n  top: -2.5rem;\n}\n.-top-2 {\n  top: -0.5rem;\n}\n.-top-8 {\n  top: -2rem;\n}\n.-top-\\[8px\\] {\n  top: -8px;\n}\n.bottom-0 {\n  bottom: 0px;\n}\n.bottom-1 {\n  bottom: 0.25rem;\n}\n.bottom-14 {\n  bottom: 3.5rem;\n}\n.bottom-\\[9px\\] {\n  bottom: 9px;\n}\n.left-0 {\n  left: 0px;\n}\n.left-1\\/2 {\n  left: 50%;\n}\n.left-2 {\n  left: 0.5rem;\n}\n.left-3 {\n  left: 0.75rem;\n}\n.left-\\[-1px\\] {\n  left: -1px;\n}\n.left-\\[10px\\] {\n  left: 10px;\n}\n.left-\\[65\\%\\] {\n  left: 65%;\n}\n.left-\\[6px\\] {\n  left: 6px;\n}\n.left-full {\n  left: 100%;\n}\n.right-0 {\n  right: 0px;\n}\n.right-1 {\n  right: 0.25rem;\n}\n.right-2 {\n  right: 0.5rem;\n}\n.right-3 {\n  right: 0.75rem;\n}\n.right-5 {\n  right: 1.25rem;\n}\n.right-7 {\n  right: 1.75rem;\n}\n.right-\\[-5px\\] {\n  right: -5px;\n}\n.right-\\[3px\\] {\n  right: 3px;\n}\n.start-1\\/2 {\n  inset-inline-start: 50%;\n}\n.top-0 {\n  top: 0px;\n}\n.top-1 {\n  top: 0.25rem;\n}\n.top-1\\/2 {\n  top: 50%;\n}\n.top-2 {\n  top: 0.5rem;\n}\n.top-3 {\n  top: 0.75rem;\n}\n.top-6 {\n  top: 1.5rem;\n}\n.top-9 {\n  top: 2.25rem;\n}\n.top-\\[-110px\\] {\n  top: -110px;\n}\n.top-\\[-14px\\] {\n  top: -14px;\n}\n.top-\\[-1px\\] {\n  top: -1px;\n}\n.top-\\[-30px\\] {\n  top: -30px;\n}\n.top-\\[30px\\] {\n  top: 30px;\n}\n.top-\\[3px\\] {\n  top: 3px;\n}\n.top-\\[6px\\] {\n  top: 6px;\n}\n.top-\\[7px\\] {\n  top: 7px;\n}\n.z-50 {\n  z-index: 50;\n}\n.z-\\[-1\\] {\n  z-index: -1;\n}\n.z-\\[1000000\\] {\n  z-index: 1000000;\n}\n.z-\\[100000\\] {\n  z-index: 100000;\n}\n.z-\\[10000\\] {\n  z-index: 10000;\n}\n.z-\\[100\\] {\n  z-index: 100;\n}\n.z-\\[1\\] {\n  z-index: 1;\n}\n.z-\\[2\\] {\n  z-index: 2;\n}\n.z-\\[30\\] {\n  z-index: 30;\n}\n.z-\\[3\\] {\n  z-index: 3;\n}\n.z-\\[4\\] {\n  z-index: 4;\n}\n.z-\\[999\\] {\n  z-index: 999;\n}\n.z-\\[99\\] {\n  z-index: 99;\n}\n.m-0 {\n  margin: 0px;\n}\n.m-auto {\n  margin: auto;\n}\n.mx-2 {\n  margin-left: 0.5rem;\n  margin-right: 0.5rem;\n}\n.mx-4 {\n  margin-left: 1rem;\n  margin-right: 1rem;\n}\n.my-1 {\n  margin-top: 0.25rem;\n  margin-bottom: 0.25rem;\n}\n.my-2 {\n  margin-top: 0.5rem;\n  margin-bottom: 0.5rem;\n}\n.my-3 {\n  margin-top: 0.75rem;\n  margin-bottom: 0.75rem;\n}\n.my-5 {\n  margin-top: 1.25rem;\n  margin-bottom: 1.25rem;\n}\n.my-6 {\n  margin-top: 1.5rem;\n  margin-bottom: 1.5rem;\n}\n.my-\\[15px\\] {\n  margin-top: 15px;\n  margin-bottom: 15px;\n}\n.mb-1 {\n  margin-bottom: 0.25rem;\n}\n.mb-2 {\n  margin-bottom: 0.5rem;\n}\n.mb-4 {\n  margin-bottom: 1rem;\n}\n.me-4 {\n  margin-inline-end: 1rem;\n}\n.ml-4 {\n  margin-left: 1rem;\n}\n.ms-1 {\n  margin-inline-start: 0.25rem;\n}\n.ms-1\\.5 {\n  margin-inline-start: 0.375rem;\n}\n.ms-2 {\n  margin-inline-start: 0.5rem;\n}\n.mt-1 {\n  margin-top: 0.25rem;\n}\n.mt-10 {\n  margin-top: 2.5rem;\n}\n.mt-2 {\n  margin-top: 0.5rem;\n}\n.mt-3 {\n  margin-top: 0.75rem;\n}\n.mt-4 {\n  margin-top: 1rem;\n}\n.mt-5 {\n  margin-top: 1.25rem;\n}\n.mt-6 {\n  margin-top: 1.5rem;\n}\n.mt-7 {\n  margin-top: 1.75rem;\n}\n.mt-\\[10px\\] {\n  margin-top: 10px;\n}\n.mt-\\[40px\\] {\n  margin-top: 40px;\n}\n.mt-\\[70px\\] {\n  margin-top: 70px;\n}\n.block {\n  display: block;\n}\n.flex {\n  display: flex;\n}\n.inline-flex {\n  display: inline-flex;\n}\n.table {\n  display: table;\n}\n.grid {\n  display: grid;\n}\n.hidden {\n  display: none;\n}\n.aspect-square {\n  aspect-ratio: 1 / 1;\n}\n.size-40 {\n  width: 10rem;\n  height: 10rem;\n}\n.size-full {\n  width: 100%;\n  height: 100%;\n}\n.h-1 {\n  height: 0.25rem;\n}\n.h-3 {\n  height: 0.75rem;\n}\n.h-4 {\n  height: 1rem;\n}\n.h-5 {\n  height: 1.25rem;\n}\n.h-\\[100px\\] {\n  height: 100px;\n}\n.h-\\[160px\\] {\n  height: 160px;\n}\n.h-\\[20px\\] {\n  height: 20px;\n}\n.h-\\[400px\\] {\n  height: 400px;\n}\n.h-\\[70\\%\\] {\n  height: 70%;\n}\n.h-\\[80px\\] {\n  height: 80px;\n}\n.h-\\[85\\%\\] {\n  height: 85%;\n}\n.h-full {\n  height: 100%;\n}\n.max-h-\\[100px\\] {\n  max-height: 100px;\n}\n.max-h-\\[150px\\] {\n  max-height: 150px;\n}\n.max-h-\\[350px\\] {\n  max-height: 350px;\n}\n.max-h-\\[360px\\] {\n  max-height: 360px;\n}\n.max-h-\\[500px\\] {\n  max-height: 500px;\n}\n.max-h-\\[550px\\] {\n  max-height: 550px;\n}\n.max-h-\\[600px\\] {\n  max-height: 600px;\n}\n.max-h-\\[700px\\] {\n  max-height: 700px;\n}\n.min-h-32 {\n  min-height: 8rem;\n}\n.min-h-\\[100px\\] {\n  min-height: 100px;\n}\n.min-h-\\[10px\\] {\n  min-height: 10px;\n}\n.min-h-\\[130px\\] {\n  min-height: 130px;\n}\n.min-h-\\[160px\\] {\n  min-height: 160px;\n}\n.min-h-\\[170px\\] {\n  min-height: 170px;\n}\n.min-h-\\[180px\\] {\n  min-height: 180px;\n}\n.min-h-\\[185px\\] {\n  min-height: 185px;\n}\n.min-h-\\[200px\\] {\n  min-height: 200px;\n}\n.min-h-\\[2px\\] {\n  min-height: 2px;\n}\n.min-h-\\[300px\\] {\n  min-height: 300px;\n}\n.min-h-\\[330px\\] {\n  min-height: 330px;\n}\n.min-h-\\[370px\\] {\n  min-height: 370px;\n}\n.min-h-\\[3px\\] {\n  min-height: 3px;\n}\n.min-h-\\[400px\\] {\n  min-height: 400px;\n}\n.min-h-\\[430px\\] {\n  min-height: 430px;\n}\n.min-h-\\[50px\\] {\n  min-height: 50px;\n}\n.min-h-\\[60px\\] {\n  min-height: 60px;\n}\n.min-h-\\[90px\\] {\n  min-height: 90px;\n}\n.min-h-\\[93px\\] {\n  min-height: 93px;\n}\n.w-12 {\n  width: 3rem;\n}\n.w-20 {\n  width: 5rem;\n}\n.w-3 {\n  width: 0.75rem;\n}\n.w-4 {\n  width: 1rem;\n}\n.w-40 {\n  width: 10rem;\n}\n.w-5 {\n  width: 1.25rem;\n}\n.w-6 {\n  width: 1.5rem;\n}\n.w-\\[15px\\] {\n  width: 15px;\n}\n.w-\\[200px\\] {\n  width: 200px;\n}\n.w-\\[24px\\] {\n  width: 24px;\n}\n.w-\\[27px\\] {\n  width: 27px;\n}\n.w-\\[300px\\] {\n  width: 300px;\n}\n.w-\\[30px\\] {\n  width: 30px;\n}\n.w-\\[310px\\] {\n  width: 310px;\n}\n.w-\\[350px\\] {\n  width: 350px;\n}\n.w-\\[36px\\] {\n  width: 36px;\n}\n.w-\\[400px\\] {\n  width: 400px;\n}\n.w-\\[60\\%\\] {\n  width: 60%;\n}\n.w-\\[600px\\] {\n  width: 600px;\n}\n.w-\\[85\\%\\] {\n  width: 85%;\n}\n.w-fit {\n  width: -moz-fit-content;\n  width: fit-content;\n}\n.w-full {\n  width: 100%;\n}\n.min-w-\\[1000px\\] {\n  min-width: 1000px;\n}\n.min-w-\\[1200px\\] {\n  min-width: 1200px;\n}\n.min-w-\\[1400px\\] {\n  min-width: 1400px;\n}\n.min-w-\\[160px\\] {\n  min-width: 160px;\n}\n.min-w-\\[180px\\] {\n  min-width: 180px;\n}\n.min-w-\\[300px\\] {\n  min-width: 300px;\n}\n.min-w-\\[310px\\] {\n  min-width: 310px;\n}\n.min-w-\\[400px\\] {\n  min-width: 400px;\n}\n.min-w-\\[600px\\] {\n  min-width: 600px;\n}\n.min-w-\\[70\\%\\] {\n  min-width: 70%;\n}\n.min-w-\\[700px\\] {\n  min-width: 700px;\n}\n.min-w-\\[712px\\] {\n  min-width: 712px;\n}\n.max-w-\\[1000px\\] {\n  max-width: 1000px;\n}\n.max-w-\\[1200px\\] {\n  max-width: 1200px;\n}\n.max-w-\\[1400px\\] {\n  max-width: 1400px;\n}\n.max-w-\\[160px\\] {\n  max-width: 160px;\n}\n.max-w-\\[180px\\] {\n  max-width: 180px;\n}\n.max-w-\\[390px\\] {\n  max-width: 390px;\n}\n.max-w-\\[400px\\] {\n  max-width: 400px;\n}\n.max-w-\\[60\\%\\] {\n  max-width: 60%;\n}\n.max-w-\\[600px\\] {\n  max-width: 600px;\n}\n.max-w-\\[680px\\] {\n  max-width: 680px;\n}\n.max-w-\\[712px\\] {\n  max-width: 712px;\n}\n.flex-grow {\n  flex-grow: 1;\n}\n.-translate-x-1\\/2 {\n  --tw-translate-x: -50%;\n  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));\n}\n.-translate-y-1\\/2 {\n  --tw-translate-y: -50%;\n  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));\n}\n.translate-x-0 {\n  --tw-translate-x: 0px;\n  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));\n}\n.translate-x-\\[-90\\%\\] {\n  --tw-translate-x: -90%;\n  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));\n}\n.rotate-180 {\n  --tw-rotate: 180deg;\n  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));\n}\n.scale-110 {\n  --tw-scale-x: 1.1;\n  --tw-scale-y: 1.1;\n  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));\n}\n.scale-\\[1\\] {\n  --tw-scale-x: 1;\n  --tw-scale-y: 1;\n  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));\n}\n.transform {\n  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));\n}\n@keyframes bounce {\n\n  0%, 100% {\n    transform: translateY(-25%);\n    animation-timing-function: cubic-bezier(0.8,0,1,1);\n  }\n\n  50% {\n    transform: none;\n    animation-timing-function: cubic-bezier(0,0,0.2,1);\n  }\n}\n.animate-bounce {\n  animation: bounce var(--tw-animate-duration, 1s) var(--tw-animate-easing, ease) var(--tw-animate-delay, 0s) var(--tw-animate-iteration, infinite) var(--tw-animate-fill, none);\n}\n@keyframes ping {\n\n  75%, 100% {\n    transform: scale(2);\n    opacity: 0;\n  }\n}\n.animate-ping {\n  animation: ping var(--tw-animate-duration, 1s) var(--tw-animate-easing, cubic-bezier(0, 0, 0.2, 1)) var(--tw-animate-delay, 0s) var(--tw-animate-iteration, infinite) var(--tw-animate-fill, none);\n}\n@keyframes pulse {\n\n  50% {\n    opacity: .5;\n  }\n}\n.animate-pulse {\n  animation: pulse var(--tw-animate-duration, 2s) var(--tw-animate-easing, cubic-bezier(0.4, 0, 0.6, 1)) var(--tw-animate-delay, 0s) var(--tw-animate-iteration, infinite) var(--tw-animate-fill, none);\n}\n@keyframes spin {\n\n  to {\n    transform: rotate(360deg);\n  }\n}\n.animate-spin {\n  animation: spin var(--tw-animate-duration, 1s) var(--tw-animate-easing, linear) var(--tw-animate-delay, 0s) var(--tw-animate-iteration, infinite) var(--tw-animate-fill, none);\n}\n@keyframes wiggle {\n\n  0%, 100% {\n    transform: rotate(-3deg);\n  }\n\n  50% {\n    transform: rotate(3deg);\n  }\n}\n.animate-wiggle {\n  animation: wiggle var(--tw-animate-duration, 1s) var(--tw-animate-easing, ease) var(--tw-animate-delay, 0s) var(--tw-animate-iteration, 1) var(--tw-animate-fill, both);\n}\n.cursor-default {\n  cursor: default;\n}\n.cursor-not-allowed {\n  cursor: not-allowed;\n}\n.cursor-pointer {\n  cursor: pointer;\n}\n.list-disc {\n  list-style-type: disc;\n}\n.appearance-none {\n  -webkit-appearance: none;\n     -moz-appearance: none;\n          appearance: none;\n}\n.grid-cols-2 {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.grid-cols-3 {\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n}\n.flex-row {\n  flex-direction: row;\n}\n.flex-col {\n  flex-direction: column;\n}\n.flex-wrap {\n  flex-wrap: wrap;\n}\n.items-start {\n  align-items: flex-start;\n}\n.items-center {\n  align-items: center;\n}\n.justify-start {\n  justify-content: flex-start;\n}\n.justify-end {\n  justify-content: flex-end;\n}\n.justify-center {\n  justify-content: center;\n}\n.justify-between {\n  justify-content: space-between;\n}\n.gap-1 {\n  gap: 0.25rem;\n}\n.gap-10 {\n  gap: 2.5rem;\n}\n.gap-2 {\n  gap: 0.5rem;\n}\n.gap-3 {\n  gap: 0.75rem;\n}\n.gap-4 {\n  gap: 1rem;\n}\n.gap-5 {\n  gap: 1.25rem;\n}\n.gap-\\[10px\\] {\n  gap: 10px;\n}\n.overflow-hidden {\n  overflow: hidden;\n}\n.overflow-x-auto {\n  overflow-x: auto;\n}\n.overflow-y-auto {\n  overflow-y: auto;\n}\n.whitespace-nowrap {\n  white-space: nowrap;\n}\n.rounded {\n  border-radius: 0.25rem;\n}\n.rounded-\\[3px\\] {\n  border-radius: 3px;\n}\n.rounded-full {\n  border-radius: 9999px;\n}\n.rounded-lg {\n  border-radius: 0.5rem;\n}\n.rounded-md {\n  border-radius: 0.375rem;\n}\n.rounded-sm {\n  border-radius: 0.125rem;\n}\n.rounded-l {\n  border-top-left-radius: 0.25rem;\n  border-bottom-left-radius: 0.25rem;\n}\n.rounded-r {\n  border-top-right-radius: 0.25rem;\n  border-bottom-right-radius: 0.25rem;\n}\n.border {\n  border-width: 1px;\n}\n.border-\\[1px\\] {\n  border-width: 1px;\n}\n.border-\\[2px\\] {\n  border-width: 2px;\n}\n.border-b {\n  border-bottom-width: 1px;\n}\n.border-r {\n  border-right-width: 1px;\n}\n.border-solid {\n  border-style: solid;\n}\n.border-dashed {\n  border-style: dashed;\n}\n.border-none {\n  border-style: none;\n}\n.border-\\[\\#1b415f\\] {\n  --tw-border-opacity: 1;\n  border-color: rgb(27 65 95 / var(--tw-border-opacity));\n}\n.border-\\[\\#222325\\] {\n  --tw-border-opacity: 1;\n  border-color: rgb(34 35 37 / var(--tw-border-opacity));\n}\n.border-\\[\\#253048\\] {\n  --tw-border-opacity: 1;\n  border-color: rgb(37 48 72 / var(--tw-border-opacity));\n}\n.border-\\[\\#a2a1a833\\] {\n  border-color: #a2a1a833;\n}\n.border-amber-300 {\n  --tw-border-opacity: 1;\n  border-color: rgb(252 211 77 / var(--tw-border-opacity));\n}\n.border-amber-500 {\n  --tw-border-opacity: 1;\n  border-color: rgb(245 158 11 / var(--tw-border-opacity));\n}\n.border-blue-300 {\n  --tw-border-opacity: 1;\n  border-color: rgb(147 197 253 / var(--tw-border-opacity));\n}\n.border-blue-500 {\n  --tw-border-opacity: 1;\n  border-color: rgb(59 130 246 / var(--tw-border-opacity));\n}\n.border-blue-600 {\n  --tw-border-opacity: 1;\n  border-color: rgb(37 99 235 / var(--tw-border-opacity));\n}\n.border-fmborder {\n  --tw-border-opacity: 1;\n  border-color: rgb(23 34 62 / var(--tw-border-opacity));\n}\n.border-gray-200 {\n  --tw-border-opacity: 1;\n  border-color: rgb(229 231 235 / var(--tw-border-opacity));\n}\n.border-gray-300 {\n  --tw-border-opacity: 1;\n  border-color: rgb(209 213 219 / var(--tw-border-opacity));\n}\n.border-gray-300\\/40 {\n  border-color: rgb(209 213 219 / 0.4);\n}\n.border-gray-400 {\n  --tw-border-opacity: 1;\n  border-color: rgb(156 163 175 / var(--tw-border-opacity));\n}\n.border-gray-400\\/40 {\n  border-color: rgb(156 163 175 / 0.4);\n}\n.border-gray-500 {\n  --tw-border-opacity: 1;\n  border-color: rgb(107 114 128 / var(--tw-border-opacity));\n}\n.border-gray-700 {\n  --tw-border-opacity: 1;\n  border-color: rgb(55 65 81 / var(--tw-border-opacity));\n}\n.border-green-300 {\n  --tw-border-opacity: 1;\n  border-color: rgb(134 239 172 / var(--tw-border-opacity));\n}\n.border-lime-400 {\n  --tw-border-opacity: 1;\n  border-color: rgb(163 230 53 / var(--tw-border-opacity));\n}\n.border-red-400 {\n  --tw-border-opacity: 1;\n  border-color: rgb(248 113 113 / var(--tw-border-opacity));\n}\n.border-white {\n  --tw-border-opacity: 1;\n  border-color: rgb(255 255 255 / var(--tw-border-opacity));\n}\n.border-zinc-200 {\n  --tw-border-opacity: 1;\n  border-color: rgb(228 228 231 / var(--tw-border-opacity));\n}\n.border-zinc-300 {\n  --tw-border-opacity: 1;\n  border-color: rgb(212 212 216 / var(--tw-border-opacity));\n}\n.bg-\\[\\#062b47\\] {\n  --tw-bg-opacity: 1;\n  background-color: rgb(6 43 71 / var(--tw-bg-opacity));\n}\n.bg-\\[\\#222325\\] {\n  --tw-bg-opacity: 1;\n  background-color: rgb(34 35 37 / var(--tw-bg-opacity));\n}\n.bg-\\[\\#2f89c8\\] {\n  --tw-bg-opacity: 1;\n  background-color: rgb(47 137 200 / var(--tw-bg-opacity));\n}\n.bg-\\[\\#4c93ff\\] {\n  --tw-bg-opacity: 1;\n  background-color: rgb(76 147 255 / var(--tw-bg-opacity));\n}\n.bg-\\[\\#c0e47a\\] {\n  --tw-bg-opacity: 1;\n  background-color: rgb(192 228 122 / var(--tw-bg-opacity));\n}\n.bg-\\[\\#dc7272\\] {\n  --tw-bg-opacity: 1;\n  background-color: rgb(220 114 114 / var(--tw-bg-opacity));\n}\n.bg-\\[\\#df7b0b\\] {\n  --tw-bg-opacity: 1;\n  background-color: rgb(223 123 11 / var(--tw-bg-opacity));\n}\n.bg-\\[\\#f5f5f5\\] {\n  --tw-bg-opacity: 1;\n  background-color: rgb(245 245 245 / var(--tw-bg-opacity));\n}\n.bg-\\[\\#fac678\\] {\n  --tw-bg-opacity: 1;\n  background-color: rgb(250 198 120 / var(--tw-bg-opacity));\n}\n.bg-\\[\\#fd9e63\\] {\n  --tw-bg-opacity: 1;\n  background-color: rgb(253 158 99 / var(--tw-bg-opacity));\n}\n.bg-\\[\\#ff7a7a\\] {\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 122 122 / var(--tw-bg-opacity));\n}\n.bg-\\[\\#ffffff\\] {\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity));\n}\n.bg-amber-200 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(253 230 138 / var(--tw-bg-opacity));\n}\n.bg-amber-300 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(252 211 77 / var(--tw-bg-opacity));\n}\n.bg-amber-700 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(180 83 9 / var(--tw-bg-opacity));\n}\n.bg-amber-800 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(146 64 14 / var(--tw-bg-opacity));\n}\n.bg-blue-200 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(191 219 254 / var(--tw-bg-opacity));\n}\n.bg-blue-300 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(147 197 253 / var(--tw-bg-opacity));\n}\n.bg-blue-400 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(96 165 250 / var(--tw-bg-opacity));\n}\n.bg-blue-500 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(59 130 246 / var(--tw-bg-opacity));\n}\n.bg-blue-600 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(37 99 235 / var(--tw-bg-opacity));\n}\n.bg-blue-700 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(29 78 216 / var(--tw-bg-opacity));\n}\n.bg-blue-800 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(30 64 175 / var(--tw-bg-opacity));\n}\n.bg-blue-900 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(30 58 138 / var(--tw-bg-opacity));\n}\n.bg-cyan-900 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(22 78 99 / var(--tw-bg-opacity));\n}\n.bg-fmblockbg {\n  background-color: rgb(18, 25, 38,0.2);\n}\n.bg-gray-100 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(243 244 246 / var(--tw-bg-opacity));\n}\n.bg-gray-200 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(229 231 235 / var(--tw-bg-opacity));\n}\n.bg-gray-300 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(209 213 219 / var(--tw-bg-opacity));\n}\n.bg-gray-400 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(156 163 175 / var(--tw-bg-opacity));\n}\n.bg-gray-50 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(249 250 251 / var(--tw-bg-opacity));\n}\n.bg-gray-500 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(107 114 128 / var(--tw-bg-opacity));\n}\n.bg-gray-700 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(55 65 81 / var(--tw-bg-opacity));\n}\n.bg-gray-800 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(31 41 55 / var(--tw-bg-opacity));\n}\n.bg-gray-800\\/70 {\n  background-color: rgb(31 41 55 / 0.7);\n}\n.bg-gray-900 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(17 24 39 / var(--tw-bg-opacity));\n}\n.bg-gray-900\\/70 {\n  background-color: rgb(17 24 39 / 0.7);\n}\n.bg-gray-950 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(3 7 18 / var(--tw-bg-opacity));\n}\n.bg-green-200 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(187 247 208 / var(--tw-bg-opacity));\n}\n.bg-green-300 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(134 239 172 / var(--tw-bg-opacity));\n}\n.bg-green-950\\/80 {\n  background-color: rgb(5 46 22 / 0.8);\n}\n.bg-lime-200 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(217 249 157 / var(--tw-bg-opacity));\n}\n.bg-lime-500 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(132 204 22 / var(--tw-bg-opacity));\n}\n.bg-lime-600 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(101 163 13 / var(--tw-bg-opacity));\n}\n.bg-lime-700 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(77 124 15 / var(--tw-bg-opacity));\n}\n.bg-orange-300 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(253 186 116 / var(--tw-bg-opacity));\n}\n.bg-orange-400 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(251 146 60 / var(--tw-bg-opacity));\n}\n.bg-orange-500 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(249 115 22 / var(--tw-bg-opacity));\n}\n.bg-orange-700 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(194 65 12 / var(--tw-bg-opacity));\n}\n.bg-pink-600 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(219 39 119 / var(--tw-bg-opacity));\n}\n.bg-premium {\n  --tw-bg-opacity: 1;\n  background-color: rgb(235 186 55 / var(--tw-bg-opacity));\n}\n.bg-purple-700 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(126 34 206 / var(--tw-bg-opacity));\n}\n.bg-red-400 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(248 113 113 / var(--tw-bg-opacity));\n}\n.bg-red-500 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(239 68 68 / var(--tw-bg-opacity));\n}\n.bg-red-600 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(220 38 38 / var(--tw-bg-opacity));\n}\n.bg-red-700 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(185 28 28 / var(--tw-bg-opacity));\n}\n.bg-sky-800 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(7 89 133 / var(--tw-bg-opacity));\n}\n.bg-sky-950 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(8 47 73 / var(--tw-bg-opacity));\n}\n.bg-sky-950\\/60 {\n  background-color: rgb(8 47 73 / 0.6);\n}\n.bg-transparent {\n  background-color: transparent;\n}\n.bg-white {\n  --tw-bg-opacity: 1;\n  background-color: rgb(255 255 255 / var(--tw-bg-opacity));\n}\n.bg-zinc-100 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(244 244 245 / var(--tw-bg-opacity));\n}\n.bg-zinc-200 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(228 228 231 / var(--tw-bg-opacity));\n}\n.bg-zinc-300 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(212 212 216 / var(--tw-bg-opacity));\n}\n.bg-zinc-800 {\n  --tw-bg-opacity: 1;\n  background-color: rgb(39 39 42 / var(--tw-bg-opacity));\n}\n.bg-opacity-40 {\n  --tw-bg-opacity: 0.4;\n}\n.bg-gradient-to-r {\n  background-image: linear-gradient(to right, var(--tw-gradient-stops));\n}\n.bg-gradient-to-tr {\n  background-image: linear-gradient(to top right, var(--tw-gradient-stops));\n}\n.from-\\[\\#202a3d\\] {\n  --tw-gradient-from: #202a3d var(--tw-gradient-from-position);\n  --tw-gradient-to: rgb(32 42 61 / 0) var(--tw-gradient-to-position);\n  --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to);\n}\n.from-amber-300 {\n  --tw-gradient-from: #fcd34d var(--tw-gradient-from-position);\n  --tw-gradient-to: rgb(252 211 77 / 0) var(--tw-gradient-to-position);\n  --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to);\n}\n.from-amber-400 {\n  --tw-gradient-from: #fbbf24 var(--tw-gradient-from-position);\n  --tw-gradient-to: rgb(251 191 36 / 0) var(--tw-gradient-to-position);\n  --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to);\n}\n.from-amber-500 {\n  --tw-gradient-from: #f59e0b var(--tw-gradient-from-position);\n  --tw-gradient-to: rgb(245 158 11 / 0) var(--tw-gradient-to-position);\n  --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to);\n}\n.from-blue-900 {\n  --tw-gradient-from: #1e3a8a var(--tw-gradient-from-position);\n  --tw-gradient-to: rgb(30 58 138 / 0) var(--tw-gradient-to-position);\n  --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to);\n}\n.from-indigo-500 {\n  --tw-gradient-from: #6366f1 var(--tw-gradient-from-position);\n  --tw-gradient-to: rgb(99 102 241 / 0) var(--tw-gradient-to-position);\n  --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to);\n}\n.from-sky-700 {\n  --tw-gradient-from: #0369a1 var(--tw-gradient-from-position);\n  --tw-gradient-to: rgb(3 105 161 / 0) var(--tw-gradient-to-position);\n  --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to);\n}\n.via-purple-500 {\n  --tw-gradient-to: rgb(168 85 247 / 0)  var(--tw-gradient-to-position);\n  --tw-gradient-stops: var(--tw-gradient-from), #a855f7 var(--tw-gradient-via-position), var(--tw-gradient-to);\n}\n.to-amber-100 {\n  --tw-gradient-to: #fef3c7 var(--tw-gradient-to-position);\n}\n.to-amber-200 {\n  --tw-gradient-to: #fde68a var(--tw-gradient-to-position);\n}\n.to-amber-300 {\n  --tw-gradient-to: #fcd34d var(--tw-gradient-to-position);\n}\n.to-pink-500 {\n  --tw-gradient-to: #ec4899 var(--tw-gradient-to-position);\n}\n.to-sky-300 {\n  --tw-gradient-to: #7dd3fc var(--tw-gradient-to-position);\n}\n.to-transparent {\n  --tw-gradient-to: transparent var(--tw-gradient-to-position);\n}\n.stroke-\\[\\#212121\\] {\n  stroke: #212121;\n}\n.stroke-current {\n  stroke: currentColor;\n}\n.object-contain {\n  -o-object-fit: contain;\n     object-fit: contain;\n}\n.p-0 {\n  padding: 0px;\n}\n.p-1 {\n  padding: 0.25rem;\n}\n.p-10 {\n  padding: 2.5rem;\n}\n.p-2 {\n  padding: 0.5rem;\n}\n.p-3 {\n  padding: 0.75rem;\n}\n.p-4 {\n  padding: 1rem;\n}\n.p-5 {\n  padding: 1.25rem;\n}\n.px-1 {\n  padding-left: 0.25rem;\n  padding-right: 0.25rem;\n}\n.px-10 {\n  padding-left: 2.5rem;\n  padding-right: 2.5rem;\n}\n.px-2 {\n  padding-left: 0.5rem;\n  padding-right: 0.5rem;\n}\n.px-3 {\n  padding-left: 0.75rem;\n  padding-right: 0.75rem;\n}\n.px-4 {\n  padding-left: 1rem;\n  padding-right: 1rem;\n}\n.px-5 {\n  padding-left: 1.25rem;\n  padding-right: 1.25rem;\n}\n.px-6 {\n  padding-left: 1.5rem;\n  padding-right: 1.5rem;\n}\n.px-7 {\n  padding-left: 1.75rem;\n  padding-right: 1.75rem;\n}\n.px-\\[30px\\] {\n  padding-left: 30px;\n  padding-right: 30px;\n}\n.px-\\[3px\\] {\n  padding-left: 3px;\n  padding-right: 3px;\n}\n.py-0 {\n  padding-top: 0px;\n  padding-bottom: 0px;\n}\n.py-1 {\n  padding-top: 0.25rem;\n  padding-bottom: 0.25rem;\n}\n.py-1\\.5 {\n  padding-top: 0.375rem;\n  padding-bottom: 0.375rem;\n}\n.py-10 {\n  padding-top: 2.5rem;\n  padding-bottom: 2.5rem;\n}\n.py-2 {\n  padding-top: 0.5rem;\n  padding-bottom: 0.5rem;\n}\n.py-3 {\n  padding-top: 0.75rem;\n  padding-bottom: 0.75rem;\n}\n.py-4 {\n  padding-top: 1rem;\n  padding-bottom: 1rem;\n}\n.py-5 {\n  padding-top: 1.25rem;\n  padding-bottom: 1.25rem;\n}\n.py-7 {\n  padding-top: 1.75rem;\n  padding-bottom: 1.75rem;\n}\n.py-\\[0\\.4px\\] {\n  padding-top: 0.4px;\n  padding-bottom: 0.4px;\n}\n.py-\\[19px\\] {\n  padding-top: 19px;\n  padding-bottom: 19px;\n}\n.py-\\[1px\\] {\n  padding-top: 1px;\n  padding-bottom: 1px;\n}\n.py-\\[3px\\] {\n  padding-top: 3px;\n  padding-bottom: 3px;\n}\n.pt-3 {\n  padding-top: 0.75rem;\n}\n.text-left {\n  text-align: left;\n}\n.text-center {\n  text-align: center;\n}\n.text-start {\n  text-align: start;\n}\n.align-bottom {\n  vertical-align: bottom;\n}\n.text-2xl {\n  font-size: 1.5rem;\n  line-height: 2rem;\n}\n.text-3xl {\n  font-size: 1.875rem;\n  line-height: 2.25rem;\n}\n.text-4xl {\n  font-size: 2.25rem;\n  line-height: 2.5rem;\n}\n.text-\\[10px\\] {\n  font-size: 10px;\n}\n.text-\\[11px\\] {\n  font-size: 11px;\n}\n.text-\\[12px\\] {\n  font-size: 12px;\n}\n.text-\\[13px\\] {\n  font-size: 13px;\n}\n.text-\\[14px\\] {\n  font-size: 14px;\n}\n.text-\\[15px\\] {\n  font-size: 15px;\n}\n.text-\\[16px\\] {\n  font-size: 16px;\n}\n.text-\\[17px\\] {\n  font-size: 17px;\n}\n.text-\\[18px\\] {\n  font-size: 18px;\n}\n.text-\\[20px\\] {\n  font-size: 20px;\n}\n.text-\\[21px\\] {\n  font-size: 21px;\n}\n.text-\\[23px\\] {\n  font-size: 23px;\n}\n.text-\\[24px\\] {\n  font-size: 24px;\n}\n.text-\\[40px\\] {\n  font-size: 40px;\n}\n.text-\\[9px\\] {\n  font-size: 9px;\n}\n.text-base {\n  font-size: 1rem;\n  line-height: 1.5rem;\n}\n.text-lg {\n  font-size: 1.125rem;\n  line-height: 1.75rem;\n}\n.text-sm {\n  font-size: 0.875rem;\n  line-height: 1.25rem;\n}\n.text-xs {\n  font-size: 0.75rem;\n  line-height: 1rem;\n}\n.font-bold {\n  font-weight: 700;\n}\n.font-medium {\n  font-weight: 500;\n}\n.font-normal {\n  font-weight: 400;\n}\n.font-semibold {\n  font-weight: 600;\n}\n.uppercase {\n  text-transform: uppercase;\n}\n.leading-4 {\n  line-height: 1rem;\n}\n.leading-7 {\n  line-height: 1.75rem;\n}\n.leading-\\[12px\\] {\n  line-height: 12px;\n}\n.text-\\[\\#062b47\\] {\n  --tw-text-opacity: 1;\n  color: rgb(6 43 71 / var(--tw-text-opacity));\n}\n.text-\\[\\#222325\\] {\n  --tw-text-opacity: 1;\n  color: rgb(34 35 37 / var(--tw-text-opacity));\n}\n.text-\\[\\#7bdfa4\\] {\n  --tw-text-opacity: 1;\n  color: rgb(123 223 164 / var(--tw-text-opacity));\n}\n.text-\\[\\#89451a\\] {\n  --tw-text-opacity: 1;\n  color: rgb(137 69 26 / var(--tw-text-opacity));\n}\n.text-\\[\\#ffffbe\\] {\n  --tw-text-opacity: 1;\n  color: rgb(255 255 190 / var(--tw-text-opacity));\n}\n.text-\\[12\\] {\n  color: 12;\n}\n.text-\\[14\\] {\n  color: 14;\n}\n.text-amber-200 {\n  --tw-text-opacity: 1;\n  color: rgb(253 230 138 / var(--tw-text-opacity));\n}\n.text-amber-400 {\n  --tw-text-opacity: 1;\n  color: rgb(251 191 36 / var(--tw-text-opacity));\n}\n.text-amber-500 {\n  --tw-text-opacity: 1;\n  color: rgb(245 158 11 / var(--tw-text-opacity));\n}\n.text-amber-600 {\n  --tw-text-opacity: 1;\n  color: rgb(217 119 6 / var(--tw-text-opacity));\n}\n.text-amber-800 {\n  --tw-text-opacity: 1;\n  color: rgb(146 64 14 / var(--tw-text-opacity));\n}\n.text-amber-900 {\n  --tw-text-opacity: 1;\n  color: rgb(120 53 15 / var(--tw-text-opacity));\n}\n.text-black {\n  --tw-text-opacity: 1;\n  color: rgb(0 0 0 / var(--tw-text-opacity));\n}\n.text-blue-200 {\n  --tw-text-opacity: 1;\n  color: rgb(191 219 254 / var(--tw-text-opacity));\n}\n.text-blue-400 {\n  --tw-text-opacity: 1;\n  color: rgb(96 165 250 / var(--tw-text-opacity));\n}\n.text-blue-500 {\n  --tw-text-opacity: 1;\n  color: rgb(59 130 246 / var(--tw-text-opacity));\n}\n.text-blue-600 {\n  --tw-text-opacity: 1;\n  color: rgb(37 99 235 / var(--tw-text-opacity));\n}\n.text-gray-200 {\n  --tw-text-opacity: 1;\n  color: rgb(229 231 235 / var(--tw-text-opacity));\n}\n.text-gray-300 {\n  --tw-text-opacity: 1;\n  color: rgb(209 213 219 / var(--tw-text-opacity));\n}\n.text-gray-400 {\n  --tw-text-opacity: 1;\n  color: rgb(156 163 175 / var(--tw-text-opacity));\n}\n.text-gray-500 {\n  --tw-text-opacity: 1;\n  color: rgb(107 114 128 / var(--tw-text-opacity));\n}\n.text-gray-600 {\n  --tw-text-opacity: 1;\n  color: rgb(75 85 99 / var(--tw-text-opacity));\n}\n.text-gray-700 {\n  --tw-text-opacity: 1;\n  color: rgb(55 65 81 / var(--tw-text-opacity));\n}\n.text-gray-800 {\n  --tw-text-opacity: 1;\n  color: rgb(31 41 55 / var(--tw-text-opacity));\n}\n.text-gray-900 {\n  --tw-text-opacity: 1;\n  color: rgb(17 24 39 / var(--tw-text-opacity));\n}\n.text-gray-950 {\n  --tw-text-opacity: 1;\n  color: rgb(3 7 18 / var(--tw-text-opacity));\n}\n.text-green-200 {\n  --tw-text-opacity: 1;\n  color: rgb(187 247 208 / var(--tw-text-opacity));\n}\n.text-green-300 {\n  --tw-text-opacity: 1;\n  color: rgb(134 239 172 / var(--tw-text-opacity));\n}\n.text-green-600 {\n  --tw-text-opacity: 1;\n  color: rgb(22 163 74 / var(--tw-text-opacity));\n}\n.text-green-700 {\n  --tw-text-opacity: 1;\n  color: rgb(21 128 61 / var(--tw-text-opacity));\n}\n.text-lime-500 {\n  --tw-text-opacity: 1;\n  color: rgb(132 204 22 / var(--tw-text-opacity));\n}\n.text-lime-600 {\n  --tw-text-opacity: 1;\n  color: rgb(101 163 13 / var(--tw-text-opacity));\n}\n.text-orange-400 {\n  --tw-text-opacity: 1;\n  color: rgb(251 146 60 / var(--tw-text-opacity));\n}\n.text-premium {\n  --tw-text-opacity: 1;\n  color: rgb(235 186 55 / var(--tw-text-opacity));\n}\n.text-purple-500 {\n  --tw-text-opacity: 1;\n  color: rgb(168 85 247 / var(--tw-text-opacity));\n}\n.text-red-400 {\n  --tw-text-opacity: 1;\n  color: rgb(248 113 113 / var(--tw-text-opacity));\n}\n.text-red-500 {\n  --tw-text-opacity: 1;\n  color: rgb(239 68 68 / var(--tw-text-opacity));\n}\n.text-red-900 {\n  --tw-text-opacity: 1;\n  color: rgb(127 29 29 / var(--tw-text-opacity));\n}\n.text-sky-950 {\n  --tw-text-opacity: 1;\n  color: rgb(8 47 73 / var(--tw-text-opacity));\n}\n.text-white {\n  --tw-text-opacity: 1;\n  color: rgb(255 255 255 / var(--tw-text-opacity));\n}\n.text-yellow-400 {\n  --tw-text-opacity: 1;\n  color: rgb(250 204 21 / var(--tw-text-opacity));\n}\n.text-zinc-400 {\n  --tw-text-opacity: 1;\n  color: rgb(161 161 170 / var(--tw-text-opacity));\n}\n.underline {\n  text-decoration-line: underline;\n}\n.opacity-0 {\n  opacity: 0;\n}\n.opacity-30 {\n  opacity: 0.3;\n}\n.opacity-40 {\n  opacity: 0.4;\n}\n.opacity-45 {\n  opacity: 0.45;\n}\n.opacity-50 {\n  opacity: 0.5;\n}\n.opacity-60 {\n  opacity: 0.6;\n}\n.opacity-70 {\n  opacity: 0.7;\n}\n.opacity-75 {\n  opacity: 0.75;\n}\n.opacity-80 {\n  opacity: 0.8;\n}\n.shadow-sm {\n  --tw-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);\n  --tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);\n  box-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow);\n}\n.outline-none {\n  outline: 2px solid transparent;\n  outline-offset: 2px;\n}\n.drop-shadow {\n  --tw-drop-shadow: drop-shadow(0 1px 2px rgb(0 0 0 / 0.1)) drop-shadow(0 1px 1px rgb(0 0 0 / 0.06));\n  filter: var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow);\n}\n.drop-shadow-md {\n  --tw-drop-shadow: drop-shadow(0 4px 3px rgb(0 0 0 / 0.07)) drop-shadow(0 2px 2px rgb(0 0 0 / 0.06));\n  filter: var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow);\n}\n.drop-shadow-sm {\n  --tw-drop-shadow: drop-shadow(0 1px 1px rgb(0 0 0 / 0.05));\n  filter: var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow);\n}\n.\\!filter {\n  filter: var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow) !important;\n}\n.filter {\n  filter: var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow);\n}\n.transition {\n  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, -webkit-backdrop-filter;\n  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;\n  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter, -webkit-backdrop-filter;\n  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);\n  transition-duration: 150ms;\n}\n.transition-all {\n  transition-property: all;\n  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);\n  transition-duration: 150ms;\n}\n.animate-infinite {\n  --tw-animate-iteration: infinite;\n  animation-iteration-count: var(--tw-animate-iteration);\n}\n.animate-ease-in-out {\n  --tw-animate-easing: cubic-bezier(0.4, 0, 0.2, 1);\n  animation-timing-function: var(--tw-animate-easing);\n}\n.scrollbar::-webkit-scrollbar-track {\n  background-color: var(--scrollbar-track);\n  border-radius: var(--scrollbar-track-radius);\n}\n.scrollbar::-webkit-scrollbar-track:hover {\n  background-color: var(--scrollbar-track-hover, var(--scrollbar-track));\n}\n.scrollbar::-webkit-scrollbar-track:active {\n  background-color: var(--scrollbar-track-active, var(--scrollbar-track-hover, var(--scrollbar-track)));\n}\n.scrollbar::-webkit-scrollbar-thumb {\n  background-color: var(--scrollbar-thumb);\n  border-radius: var(--scrollbar-thumb-radius);\n}\n.scrollbar::-webkit-scrollbar-thumb:hover {\n  background-color: var(--scrollbar-thumb-hover, var(--scrollbar-thumb));\n}\n.scrollbar::-webkit-scrollbar-thumb:active {\n  background-color: var(--scrollbar-thumb-active, var(--scrollbar-thumb-hover, var(--scrollbar-thumb)));\n}\n.scrollbar::-webkit-scrollbar-corner {\n  background-color: var(--scrollbar-corner);\n  border-radius: var(--scrollbar-corner-radius);\n}\n.scrollbar::-webkit-scrollbar-corner:hover {\n  background-color: var(--scrollbar-corner-hover, var(--scrollbar-corner));\n}\n.scrollbar::-webkit-scrollbar-corner:active {\n  background-color: var(--scrollbar-corner-active, var(--scrollbar-corner-hover, var(--scrollbar-corner)));\n}\n.scrollbar {\n  scrollbar-width: auto;\n  scrollbar-color: var(--scrollbar-thumb, initial) var(--scrollbar-track, initial);\n}\n.scrollbar::-webkit-scrollbar {\n  display: block;\n  width: var(--scrollbar-width, 16px);\n  height: var(--scrollbar-height, 16px);\n}\n.scrollbar-track-gray-200 {\n  --scrollbar-track: #e5e7eb !important;\n}\n.scrollbar-thumb-gray-700 {\n  --scrollbar-thumb: #374151 !important;\n}\n.scrollbar-track-rounded-full {\n  --scrollbar-track-radius: 9999px;\n}\n.scrollbar-thumb-rounded-full {\n  --scrollbar-thumb-radius: 9999px;\n}\n\nhtml {\n  background-color: #2c3853;\n}\n\nbody {\n}\n\n#root {\n  width: calc(513px - 12px);\n  height: calc(612px - 12px);\n  background: linear-gradient(123deg, #2c3853 4.92%, #161e2d 86.03%);\n  padding: 12px;\n  position: relative;\n  font-family: Poppins !important;\n}\n\nh1 {\n  font-size: 2em;\n  margin: 0.67em 0;\n}\nh2 {\n  font-size: 1.5em;\n  margin: 0.75em 0;\n}\nh3 {\n  font-size: 1.17em;\n  margin: 0.83em 0;\n}\nh5 {\n  font-size: 0.83em;\n  margin: 1.5em 0;\n}\nh6 {\n  font-size: 0.75em;\n  margin: 1.67em 0;\n}\nh1,\nh2,\nh3,\nh4,\nh5,\nh6 {\n  font-weight: bolder;\n}\n.peer:checked ~ .peer-checked\\:bg-\\[\\#7bdfa4\\] {\n  --tw-bg-opacity: 1;\n  background-color: rgb(123 223 164 / var(--tw-bg-opacity));\n}\n.peer:hover ~ .peer-hover\\:z-\\[999\\] {\n  z-index: 999;\n}\n.peer:hover ~ .peer-hover\\:opacity-100 {\n  opacity: 1;\n}\n.hover\\:scale-100:hover {\n  --tw-scale-x: 1;\n  --tw-scale-y: 1;\n  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));\n}\n.hover\\:scale-105:hover {\n  --tw-scale-x: 1.05;\n  --tw-scale-y: 1.05;\n  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));\n}\n.hover\\:scale-\\[1\\.01\\]:hover {\n  --tw-scale-x: 1.01;\n  --tw-scale-y: 1.01;\n  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));\n}\n.hover\\:scale-\\[1\\.02\\]:hover {\n  --tw-scale-x: 1.02;\n  --tw-scale-y: 1.02;\n  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));\n}\n.hover\\:scale-\\[1\\.03\\]:hover {\n  --tw-scale-x: 1.03;\n  --tw-scale-y: 1.03;\n  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));\n}\n.hover\\:scale-\\[1\\.05\\]:hover {\n  --tw-scale-x: 1.05;\n  --tw-scale-y: 1.05;\n  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));\n}\n.hover\\:scale-\\[1\\]:hover {\n  --tw-scale-x: 1;\n  --tw-scale-y: 1;\n  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));\n}\n.hover\\:border-amber-500:hover {\n  --tw-border-opacity: 1;\n  border-color: rgb(245 158 11 / var(--tw-border-opacity));\n}\n.hover\\:border-blue-500:hover {\n  --tw-border-opacity: 1;\n  border-color: rgb(59 130 246 / var(--tw-border-opacity));\n}\n.hover\\:border-gray-600:hover {\n  --tw-border-opacity: 1;\n  border-color: rgb(75 85 99 / var(--tw-border-opacity));\n}\n.hover\\:bg-\\[\\#20618f\\]:hover {\n  --tw-bg-opacity: 1;\n  background-color: rgb(32 97 143 / var(--tw-bg-opacity));\n}\n.hover\\:bg-\\[\\#214967\\]:hover {\n  --tw-bg-opacity: 1;\n  background-color: rgb(33 73 103 / var(--tw-bg-opacity));\n}\n.hover\\:bg-amber-100:hover {\n  --tw-bg-opacity: 1;\n  background-color: rgb(254 243 199 / var(--tw-bg-opacity));\n}\n.hover\\:bg-amber-300:hover {\n  --tw-bg-opacity: 1;\n  background-color: rgb(252 211 77 / var(--tw-bg-opacity));\n}\n.hover\\:bg-amber-800:hover {\n  --tw-bg-opacity: 1;\n  background-color: rgb(146 64 14 / var(--tw-bg-opacity));\n}\n.hover\\:bg-blue-300:hover {\n  --tw-bg-opacity: 1;\n  background-color: rgb(147 197 253 / var(--tw-bg-opacity));\n}\n.hover\\:bg-blue-500:hover {\n  --tw-bg-opacity: 1;\n  background-color: rgb(59 130 246 / var(--tw-bg-opacity));\n}\n.hover\\:bg-blue-600:hover {\n  --tw-bg-opacity: 1;\n  background-color: rgb(37 99 235 / var(--tw-bg-opacity));\n}\n.hover\\:bg-blue-700:hover {\n  --tw-bg-opacity: 1;\n  background-color: rgb(29 78 216 / var(--tw-bg-opacity));\n}\n.hover\\:bg-blue-800:hover {\n  --tw-bg-opacity: 1;\n  background-color: rgb(30 64 175 / var(--tw-bg-opacity));\n}\n.hover\\:bg-cyan-800:hover {\n  --tw-bg-opacity: 1;\n  background-color: rgb(21 94 117 / var(--tw-bg-opacity));\n}\n.hover\\:bg-gray-100:hover {\n  --tw-bg-opacity: 1;\n  background-color: rgb(243 244 246 / var(--tw-bg-opacity));\n}\n.hover\\:bg-gray-200:hover {\n  --tw-bg-opacity: 1;\n  background-color: rgb(229 231 235 / var(--tw-bg-opacity));\n}\n.hover\\:bg-gray-300:hover {\n  --tw-bg-opacity: 1;\n  background-color: rgb(209 213 219 / var(--tw-bg-opacity));\n}\n.hover\\:bg-gray-400:hover {\n  --tw-bg-opacity: 1;\n  background-color: rgb(156 163 175 / var(--tw-bg-opacity));\n}\n.hover\\:bg-gray-500:hover {\n  --tw-bg-opacity: 1;\n  background-color: rgb(107 114 128 / var(--tw-bg-opacity));\n}\n.hover\\:bg-gray-700:hover {\n  --tw-bg-opacity: 1;\n  background-color: rgb(55 65 81 / var(--tw-bg-opacity));\n}\n.hover\\:bg-gray-800:hover {\n  --tw-bg-opacity: 1;\n  background-color: rgb(31 41 55 / var(--tw-bg-opacity));\n}\n.hover\\:bg-green-200:hover {\n  --tw-bg-opacity: 1;\n  background-color: rgb(187 247 208 / var(--tw-bg-opacity));\n}\n.hover\\:bg-orange-400:hover {\n  --tw-bg-opacity: 1;\n  background-color: rgb(251 146 60 / var(--tw-bg-opacity));\n}\n.hover\\:bg-orange-600:hover {\n  --tw-bg-opacity: 1;\n  background-color: rgb(234 88 12 / var(--tw-bg-opacity));\n}\n.hover\\:bg-premiumhover:hover {\n  --tw-bg-opacity: 1;\n  background-color: rgb(251 208 93 / var(--tw-bg-opacity));\n}\n.hover\\:bg-sky-800:hover {\n  --tw-bg-opacity: 1;\n  background-color: rgb(7 89 133 / var(--tw-bg-opacity));\n}\n.hover\\:bg-sky-900:hover {\n  --tw-bg-opacity: 1;\n  background-color: rgb(12 74 110 / var(--tw-bg-opacity));\n}\n.hover\\:bg-transparent:hover {\n  background-color: transparent;\n}\n.hover\\:bg-zinc-300:hover {\n  --tw-bg-opacity: 1;\n  background-color: rgb(212 212 216 / var(--tw-bg-opacity));\n}\n.hover\\:text-amber-600:hover {\n  --tw-text-opacity: 1;\n  color: rgb(217 119 6 / var(--tw-text-opacity));\n}\n.hover\\:text-amber-800:hover {\n  --tw-text-opacity: 1;\n  color: rgb(146 64 14 / var(--tw-text-opacity));\n}\n.hover\\:text-amber-900:hover {\n  --tw-text-opacity: 1;\n  color: rgb(120 53 15 / var(--tw-text-opacity));\n}\n.hover\\:text-black:hover {\n  --tw-text-opacity: 1;\n  color: rgb(0 0 0 / var(--tw-text-opacity));\n}\n.hover\\:text-blue-600:hover {\n  --tw-text-opacity: 1;\n  color: rgb(37 99 235 / var(--tw-text-opacity));\n}\n.hover\\:text-gray-200:hover {\n  --tw-text-opacity: 1;\n  color: rgb(229 231 235 / var(--tw-text-opacity));\n}\n.hover\\:text-gray-300:hover {\n  --tw-text-opacity: 1;\n  color: rgb(209 213 219 / var(--tw-text-opacity));\n}\n.hover\\:text-gray-400:hover {\n  --tw-text-opacity: 1;\n  color: rgb(156 163 175 / var(--tw-text-opacity));\n}\n.hover\\:text-gray-800:hover {\n  --tw-text-opacity: 1;\n  color: rgb(31 41 55 / var(--tw-text-opacity));\n}\n.hover\\:text-gray-900:hover {\n  --tw-text-opacity: 1;\n  color: rgb(17 24 39 / var(--tw-text-opacity));\n}\n.hover\\:text-gray-950:hover {\n  --tw-text-opacity: 1;\n  color: rgb(3 7 18 / var(--tw-text-opacity));\n}\n.hover\\:text-premiumhover:hover {\n  --tw-text-opacity: 1;\n  color: rgb(251 208 93 / var(--tw-text-opacity));\n}\n.hover\\:text-sky-600:hover {\n  --tw-text-opacity: 1;\n  color: rgb(2 132 199 / var(--tw-text-opacity));\n}\n.hover\\:text-sky-950:hover {\n  --tw-text-opacity: 1;\n  color: rgb(8 47 73 / var(--tw-text-opacity));\n}\n.hover\\:text-teal-400:hover {\n  --tw-text-opacity: 1;\n  color: rgb(45 212 191 / var(--tw-text-opacity));\n}\n.hover\\:text-white:hover {\n  --tw-text-opacity: 1;\n  color: rgb(255 255 255 / var(--tw-text-opacity));\n}\n.hover\\:text-zinc-400:hover {\n  --tw-text-opacity: 1;\n  color: rgb(161 161 170 / var(--tw-text-opacity));\n}\n.hover\\:underline:hover {\n  text-decoration-line: underline;\n}\n.hover\\:opacity-100:hover {\n  opacity: 1;\n}\n.hover\\:brightness-110:hover {\n  --tw-brightness: brightness(1.1);\n  filter: var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow);\n}\n.hover\\:brightness-125:hover {\n  --tw-brightness: brightness(1.25);\n  filter: var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow);\n}\n.hover\\:brightness-75:hover {\n  --tw-brightness: brightness(.75);\n  filter: var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow);\n}\n.hover\\:brightness-\\[1\\.02\\]:hover {\n  --tw-brightness: brightness(1.02);\n  filter: var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow);\n}\n.focus\\:ring-2:focus {\n  --tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);\n  --tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);\n  box-shadow: var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow, 0 0 #0000);\n}\n.focus\\:ring-blue-500:focus {\n  --tw-ring-opacity: 1;\n  --tw-ring-color: rgb(59 130 246 / var(--tw-ring-opacity));\n}\n@media (min-width: 640px) {\n\n  .sm\\:rounded-lg {\n    border-radius: 0.5rem;\n  }\n}\n.rtl\\:text-right:where([dir=\"rtl\"], [dir=\"rtl\"] *) {\n  text-align: right;\n}\n@media (prefers-color-scheme: dark) {\n\n  .dark\\:bg-gray-300 {\n    --tw-bg-opacity: 1;\n    background-color: rgb(209 213 219 / var(--tw-bg-opacity));\n  }\n\n  .dark\\:bg-gray-700 {\n    --tw-bg-opacity: 1;\n    background-color: rgb(55 65 81 / var(--tw-bg-opacity));\n  }\n\n  .dark\\:text-gray-400 {\n    --tw-text-opacity: 1;\n    color: rgb(156 163 175 / var(--tw-text-opacity));\n  }\n}\n", ""]);
                const c = i
            },
            8982: () => {},
            7790: () => {},
            3776: () => {},
            7965: () => {},
            6089: () => {},
            9368: () => {},
            4688: () => {},
            1069: () => {},
            5340: () => {},
            9838: () => {},
            3779: () => {},
            7199: () => {}
        },
        e = {};

    function r(t) {
        var o = e[t];
        if (void 0 !== o) return o.exports;
        var a = e[t] = {
            id: t,
            loaded: !1,
            exports: {}
        };
        return n[t].call(a.exports, a, a.exports, r), a.loaded = !0, a.exports
    }
    r.m = n, t = [], r.O = (n, e, o, a) => {
        if (!e) {
            var i = 1 / 0;
            for (u = 0; u < t.length; u++) {
                for (var [e, o, a] = t[u], c = !0, l = 0; l < e.length; l++)(!1 & a || i >= a) && Object.keys(r.O).every((t => r.O[t](e[l]))) ? e.splice(l--, 1) : (c = !1, a < i && (i = a));
                if (c) {
                    t.splice(u--, 1);
                    var s = o();
                    void 0 !== s && (n = s)
                }
            }
            return n
        }
        a = a || 0;
        for (var u = t.length; u > 0 && t[u - 1][2] > a; u--) t[u] = t[u - 1];
        t[u] = [e, o, a]
    }, r.n = t => {
        var n = t && t.__esModule ? () => t.default : () => t;
        return r.d(n, {
            a: n
        }), n
    }, r.d = (t, n) => {
        for (var e in n) r.o(n, e) && !r.o(t, e) && Object.defineProperty(t, e, {
            enumerable: !0,
            get: n[e]
        })
    }, r.g = function() {
        if ("object" == typeof globalThis) return globalThis;
        try {
            return this || new Function("return this")()
        } catch (t) {
            if ("object" == typeof window) return window
        }
    }(), r.o = (t, n) => Object.prototype.hasOwnProperty.call(t, n), r.nmd = t => (t.paths = [], t.children || (t.children = []), t), (() => {
        var t = {
            887: 0
        };
        r.O.j = n => 0 === t[n];
        var n = (n, e) => {
                var o, a, [i, c, l] = e,
                    s = 0;
                if (i.some((n => 0 !== t[n]))) {
                    for (o in c) r.o(c, o) && (r.m[o] = c[o]);
                    if (l) var u = l(r)
                }
                for (n && n(e); s < i.length; s++) a = i[s], r.o(t, a) && t[a] && t[a][0](), t[a] = 0;
                return r.O(u)
            },
            e = self.webpackChunkextension = self.webpackChunkextension || [];
        e.forEach(n.bind(null, 0)), e.push = n.bind(null, e.push.bind(e))
    })(), r.nc = void 0;
    var o = r.O(void 0, [955], (() => r(1987)));
    o = r.O(o)
})();