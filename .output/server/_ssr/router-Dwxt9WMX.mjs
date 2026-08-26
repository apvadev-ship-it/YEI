import { n as __toESM } from "../_runtime.mjs";
import { a as AnimatePresence } from "../_libs/framer-motion+[...].mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { n as require_react, t as QueryClientProvider } from "../_libs/react+tanstack__react-query.mjs";
import { t as motion } from "../_libs/motion.mjs";
import { n as formatPrice, o as useCart, t as CartProvider } from "./products-uK0D2UAj.mjs";
import { _ as useRouter, c as HeadContent, d as createRouter, f as Outlet, g as Link, h as createRootRouteWithContext, l as useLocation, m as createFileRoute, p as lazyRouteComponent, s as Scripts } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Route$4 } from "./producto._slug-D_qIhQjk.mjs";
import { i as Trash2, o as Sparkles, s as ShoppingBag, t as X, y as ChevronDown } from "../_libs/lucide-react.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-Dwxt9WMX.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var styles_default = "/assets/styles-B-R8VyAu.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message,
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
var _jsxFileName$5 = "/root/app/code/src/components/yei/Header.tsx";
function Header() {
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	const [isExpanded, setIsExpanded] = (0, import_react.useState)(false);
	const { count, setOpen } = useCart();
	(0, import_react.useEffect)(() => {
		const handleScroll = () => {
			const isScrolledNow = window.scrollY > 35;
			setScrolled(isScrolledNow);
			if (!isScrolledNow) setIsExpanded(false);
		};
		window.addEventListener("scroll", handleScroll, { passive: true });
		handleScroll();
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);
	const isFullBarVisible = !scrolled || isExpanded;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.header, {
		initial: {
			y: -60,
			opacity: 0
		},
		animate: {
			y: 0,
			opacity: 1
		},
		transition: {
			duration: .7,
			ease: [
				.16,
				1,
				.3,
				1
			]
		},
		className: "pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-3.5 lg:pt-5",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.div, {
			layout: true,
			transition: {
				duration: .4,
				ease: [
					.16,
					1,
					.3,
					1
				]
			},
			onMouseEnter: () => {
				if (scrolled) setIsExpanded(true);
			},
			onMouseLeave: () => {
				if (scrolled) setIsExpanded(false);
			},
			className: `pointer-events-auto relative transition-all duration-500 ease-out ${!isFullBarVisible ? "notch-frame-sm w-auto min-w-[150px] max-w-[210px] bg-chocolate/35 p-[1.5px] shadow-[0_14px_36px_-8px_rgba(53,34,31,0.4)] cursor-pointer" : "notch-frame w-full max-w-[660px] lg:max-w-[760px] bg-chocolate/20 p-[1.5px] shadow-[0_12px_32px_-10px_rgba(53,34,31,0.2)]"}`,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: `relative flex items-center justify-between bg-marfil/95 text-chocolate backdrop-blur-xl transition-all duration-500 ease-out ${!isFullBarVisible ? "notch-frame-sm justify-center px-4 py-2 hover:bg-marfil" : "notch-frame gap-3 px-5 py-3 lg:px-7 lg:py-3.5"}`,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AnimatePresence, {
					mode: "wait",
					children: isFullBarVisible ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.div, {
						initial: {
							opacity: 0,
							scale: .96
						},
						animate: {
							opacity: 1,
							scale: 1
						},
						exit: {
							opacity: 0,
							scale: .96
						},
						transition: { duration: .25 },
						className: "flex w-full items-center justify-between",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "flex flex-1 items-center justify-start",
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
									to: "/tienda",
									className: "group flex items-center gap-1.5 link-underline text-xs lg:text-sm tracking-[0.2em] uppercase font-semibold text-terracota hover:text-chocolate transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Sparkles, { className: "h-4 w-4 text-terracota transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" }, void 0, false, {
										fileName: _jsxFileName$5,
										lineNumber: 78,
										columnNumber: 21
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: "Colección" }, void 0, false, {
										fileName: _jsxFileName$5,
										lineNumber: 79,
										columnNumber: 21
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$5,
									lineNumber: 74,
									columnNumber: 19
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 73,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "flex shrink-0 items-center justify-center px-3",
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
									to: "/",
									"aria-label": "YEI inicio",
									className: "group font-display text-2xl lg:text-3xl tracking-[0.45em] transition-all duration-300 hover:text-terracota font-medium",
									children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: "YEI" }, void 0, false, {
										fileName: _jsxFileName$5,
										lineNumber: 90,
										columnNumber: 21
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName$5,
									lineNumber: 85,
									columnNumber: 19
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 84,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "flex flex-1 items-center justify-end gap-3 lg:gap-5",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
									to: "/tienda",
									className: "link-underline text-xs lg:text-sm tracking-[0.2em] uppercase font-medium text-chocolate/85 hover:text-terracota transition-colors hidden sm:inline-block",
									children: "Tienda"
								}, void 0, false, {
									fileName: _jsxFileName$5,
									lineNumber: 96,
									columnNumber: 19
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.button, {
									whileHover: { scale: 1.04 },
									whileTap: { scale: .96 },
									onClick: () => setOpen(true),
									"aria-label": "Abrir carrito de compras",
									className: "notch-frame-sm inline-flex items-center gap-2 bg-chocolate text-marfil px-3.5 py-1.5 lg:px-4 lg:py-2 text-xs font-semibold tracking-[0.2em] uppercase shadow-sm hover:bg-chocolate/90 transition-all cursor-pointer",
									children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ShoppingBag, {
											className: "h-3.5 w-3.5 text-marfil",
											strokeWidth: 1.8
										}, void 0, false, {
											fileName: _jsxFileName$5,
											lineNumber: 110,
											columnNumber: 21
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "hidden sm:inline",
											children: "Carrito"
										}, void 0, false, {
											fileName: _jsxFileName$5,
											lineNumber: 114,
											columnNumber: 21
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: `grid h-5 min-w-[20px] place-items-center rounded-full px-1 text-[11px] font-bold ${count > 0 ? "bg-terracota text-marfil" : "bg-marfil/20 text-marfil/80"}`,
											children: count
										}, void 0, false, {
											fileName: _jsxFileName$5,
											lineNumber: 115,
											columnNumber: 21
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName$5,
									lineNumber: 103,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$5,
								lineNumber: 95,
								columnNumber: 17
							}, this)
						]
					}, "full-bar", true, {
						fileName: _jsxFileName$5,
						lineNumber: 64,
						columnNumber: 15
					}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.button, {
						type: "button",
						onClick: () => setIsExpanded(true),
						"aria-label": "Expandir menú de navegación",
						initial: {
							scale: .85,
							opacity: 0
						},
						animate: {
							scale: 1,
							opacity: 1
						},
						exit: {
							scale: .85,
							opacity: 0
						},
						transition: { duration: .25 },
						className: "flex items-center justify-center gap-2 py-0.5 w-full cursor-pointer group",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "font-display text-xl lg:text-2xl tracking-[0.35em] text-chocolate group-hover:text-terracota transition-colors font-medium pl-1",
							children: "YEI"
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 140,
							columnNumber: 17
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ChevronDown, { className: "h-3.5 w-3.5 text-terracota group-hover:translate-y-0.5 transition-transform" }, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 143,
							columnNumber: 17
						}, this)]
					}, "logo-only", true, {
						fileName: _jsxFileName$5,
						lineNumber: 129,
						columnNumber: 15
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$5,
					lineNumber: 62,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$5,
				lineNumber: 55,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName$5,
			lineNumber: 39,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$5,
		lineNumber: 32,
		columnNumber: 5
	}, this);
}
var _jsxFileName$4 = "/root/app/code/src/components/yei/Footer.tsx";
var columns = [
	{
		title: "Shop",
		links: [
			"Nueva colección",
			"Vestidos",
			"Tops",
			"Pantalones",
			"Accesorios"
		]
	},
	{
		title: "Sobre YEI APPAREL",
		links: [
			"Nuestra historia",
			"Contacto",
			"Envíos",
			"Cambios y devoluciones"
		]
	},
	{
		title: "Ayuda",
		links: [
			"Preguntas frecuentes",
			"Guía de tallas",
			"Seguimiento de pedido"
		]
	},
	{
		title: "Social",
		links: [
			{
				label: "Instagram (@yei.apparel)",
				href: "https://instagram.com/yei.apparel",
				external: true
			},
			{
				label: "TikTok",
				href: "#"
			},
			{
				label: "Pinterest",
				href: "#"
			}
		]
	}
];
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("footer", {
		className: "relative bg-chocolate px-5 pt-8 pb-20 text-nude lg:px-10 lg:pt-10 lg:pb-24 border-t border-marfil/10",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "mx-auto max-w-[1500px]",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "grid gap-16 lg:grid-cols-[1.3fr_2.4fr]",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "font-display text-4xl lg:text-5xl tracking-[0.25em] text-marfil",
						children: "YEI APPAREL"
					}, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 37,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "mt-6 max-w-sm text-base lg:text-lg leading-relaxed text-nude/80 font-light",
						children: "Comodidad eterna. Piezas de sastrería femenina hechas para permanecer más allá de la temporada."
					}, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 40,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("form", {
						className: "mt-10 flex max-w-sm items-center border-b border-nude/40",
						onSubmit: (e) => e.preventDefault(),
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("label", {
								htmlFor: "footer-email",
								className: "sr-only",
								children: "Correo electrónico"
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 48,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", {
								id: "footer-email",
								type: "email",
								placeholder: "tu@correo.com",
								className: "w-full bg-transparent py-3 text-sm lg:text-base outline-none placeholder:text-nude/50 text-marfil"
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 51,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
								type: "submit",
								className: "label-xs shrink-0 py-3 pl-4 text-xs font-semibold text-terracota hover:text-marfil transition-colors cursor-pointer",
								children: "Enviar"
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 57,
								columnNumber: 15
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$4,
						lineNumber: 44,
						columnNumber: 13
					}, this)
				] }, void 0, true, {
					fileName: _jsxFileName$4,
					lineNumber: 36,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 gap-10 lg:grid-cols-4",
					children: columns.map((col) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
						className: "label-xs font-sans text-terracota font-bold text-xs lg:text-sm",
						children: col.title
					}, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 69,
						columnNumber: 17
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
						className: "mt-6 space-y-4 text-sm lg:text-base text-nude/80 font-light",
						children: col.links.map((l, idx) => {
							if (typeof l === "string") return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
								to: l === "Nuestra historia" ? "/historia" : "/tienda",
								className: "link-underline hover:text-marfil transition-colors",
								children: l
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 77,
								columnNumber: 27
							}, this) }, l, false, {
								fileName: _jsxFileName$4,
								lineNumber: 76,
								columnNumber: 25
							}, this);
							return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
								href: l.href,
								target: l.external ? "_blank" : void 0,
								rel: l.external ? "noopener noreferrer" : void 0,
								className: "link-underline hover:text-marfil transition-colors",
								children: l.label
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 90,
								columnNumber: 25
							}, this) }, idx, false, {
								fileName: _jsxFileName$4,
								lineNumber: 89,
								columnNumber: 23
							}, this);
						})
					}, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 72,
						columnNumber: 17
					}, this)] }, col.title, true, {
						fileName: _jsxFileName$4,
						lineNumber: 68,
						columnNumber: 15
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName$4,
					lineNumber: 66,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$4,
				lineNumber: 35,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mt-20 flex flex-col gap-4 border-t border-nude/20 pt-8 text-xs lg:text-sm tracking-[0.2em] text-nude/60 sm:flex-row sm:items-center sm:justify-between font-mono",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" YEI APPAREL · ALL RIGHTS RESERVED"
				] }, void 0, true, {
					fileName: _jsxFileName$4,
					lineNumber: 108,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: "POLO CLASSICS ✦ BOGOTÁ" }, void 0, false, {
					fileName: _jsxFileName$4,
					lineNumber: 111,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$4,
				lineNumber: 107,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName$4,
			lineNumber: 34,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$4,
		lineNumber: 33,
		columnNumber: 5
	}, this);
}
var _jsxFileName$3 = "/root/app/code/src/components/yei/CartDrawer.tsx";
function CartDrawer() {
	const { open, setOpen, lines, remove, setQty, subtotal } = useCart();
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AnimatePresence, { children: open && /* @__PURE__ */ (void 0)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (void 0)(motion.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		transition: { duration: .35 },
		onClick: () => setOpen(false),
		className: "fixed inset-0 z-[60] bg-tinta/45 backdrop-blur-[2px]",
		"aria-hidden": "true"
	}, void 0, false, {
		fileName: _jsxFileName$3,
		lineNumber: 15,
		columnNumber: 11
	}, this), /* @__PURE__ */ (void 0)(motion.aside, {
		"aria-label": "Carrito de compras",
		initial: { x: "100%" },
		animate: { x: 0 },
		exit: { x: "100%" },
		transition: {
			duration: .45,
			ease: [
				.16,
				1,
				.3,
				1
			]
		},
		className: "fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-marfil shadow-2xl",
		children: [
			/* @__PURE__ */ (void 0)("div", {
				className: "flex items-center justify-between border-b border-border/70 px-6 py-5",
				children: [/* @__PURE__ */ (void 0)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (void 0)(ShoppingBag, { className: "h-5 w-5 text-terracota" }, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 37,
						columnNumber: 17
					}, this), /* @__PURE__ */ (void 0)("h2", {
						className: "label-xs font-sans font-bold tracking-widest text-chocolate text-xs lg:text-sm",
						children: [
							"Tu Bolsa (",
							lines.reduce((acc, l) => acc + l.qty, 0),
							")"
						]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 38,
						columnNumber: 17
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 36,
					columnNumber: 15
				}, this), /* @__PURE__ */ (void 0)(motion.button, {
					whileHover: {
						scale: 1.1,
						rotate: 90
					},
					whileTap: { scale: .9 },
					transition: { duration: .2 },
					onClick: () => setOpen(false),
					"aria-label": "Cerrar carrito",
					className: "grid h-9 w-9 place-items-center rounded-full text-chocolate hover:bg-nude/70 transition-colors cursor-pointer",
					children: /* @__PURE__ */ (void 0)(X, {
						className: "h-5 w-5",
						strokeWidth: 1.5
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 50,
						columnNumber: 17
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$3,
					lineNumber: 42,
					columnNumber: 15
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$3,
				lineNumber: 35,
				columnNumber: 13
			}, this),
			/* @__PURE__ */ (void 0)("div", {
				className: "flex-1 overflow-y-auto px-6 py-2",
				children: lines.length === 0 ? /* @__PURE__ */ (void 0)("div", {
					className: "flex h-full flex-col items-center justify-center text-center py-16",
					children: [
						/* @__PURE__ */ (void 0)("div", {
							className: "grid h-16 w-16 place-items-center rounded-full bg-nude/60 text-chocolate/50 mb-4",
							children: /* @__PURE__ */ (void 0)(ShoppingBag, {
								className: "h-7 w-7",
								strokeWidth: 1.2
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 59,
								columnNumber: 21
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 58,
							columnNumber: 19
						}, this),
						/* @__PURE__ */ (void 0)("p", {
							className: "font-display text-2xl text-chocolate font-medium",
							children: "Tu bolsa está vacía"
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 61,
							columnNumber: 19
						}, this),
						/* @__PURE__ */ (void 0)("p", {
							className: "mt-2 text-sm text-muted-foreground max-w-[220px]",
							children: "Descubre nuestras piezas de la nueva colección 2026."
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 64,
							columnNumber: 19
						}, this),
						/* @__PURE__ */ (void 0)("button", {
							onClick: () => setOpen(false),
							className: "btn-yei notch-frame-sm mt-6 bg-chocolate text-marfil text-xs px-7 py-3.5",
							children: "Explorar tienda"
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 67,
							columnNumber: 19
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 57,
					columnNumber: 17
				}, this) : /* @__PURE__ */ (void 0)("ul", {
					className: "divide-y divide-border/60",
					children: /* @__PURE__ */ (void 0)(AnimatePresence, {
						initial: false,
						children: lines.map((l) => /* @__PURE__ */ (void 0)(motion.li, {
							layout: true,
							initial: {
								opacity: 0,
								y: 12
							},
							animate: {
								opacity: 1,
								y: 0
							},
							exit: {
								opacity: 0,
								x: 20,
								height: 0,
								overflow: "hidden"
							},
							transition: { duration: .3 },
							className: "grid grid-cols-[88px_minmax(0,1fr)] gap-4 py-6",
							children: [/* @__PURE__ */ (void 0)("img", {
								src: l.image,
								alt: l.name,
								loading: "lazy",
								className: "h-28 w-[88px] notch-frame-sm object-cover bg-nude shadow-sm"
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 92,
								columnNumber: 25
							}, this), /* @__PURE__ */ (void 0)("div", {
								className: "min-w-0 flex flex-col justify-between",
								children: [
									/* @__PURE__ */ (void 0)("div", { children: [/* @__PURE__ */ (void 0)("p", {
										className: "font-display text-xl leading-tight text-chocolate font-medium",
										children: l.name
									}, void 0, false, {
										fileName: _jsxFileName$3,
										lineNumber: 100,
										columnNumber: 29
									}, this), /* @__PURE__ */ (void 0)("p", {
										className: "label-xs mt-1 text-muted-foreground text-xs",
										children: [
											l.size,
											" · ",
											l.color
										]
									}, void 0, true, {
										fileName: _jsxFileName$3,
										lineNumber: 103,
										columnNumber: 29
									}, this)] }, void 0, true, {
										fileName: _jsxFileName$3,
										lineNumber: 99,
										columnNumber: 27
									}, this),
									/* @__PURE__ */ (void 0)("div", {
										className: "mt-3 flex items-center justify-between",
										children: [/* @__PURE__ */ (void 0)("div", {
											className: "flex items-center notch-frame-sm bg-nude/60 border border-border/80",
											children: [
												/* @__PURE__ */ (void 0)("button", {
													className: "px-3 py-1.5 text-xs font-bold text-chocolate hover:bg-nude transition-colors",
													"aria-label": "Restar una unidad",
													onClick: () => setQty(l.id, l.qty - 1),
													children: "−"
												}, void 0, false, {
													fileName: _jsxFileName$3,
													lineNumber: 110,
													columnNumber: 31
												}, this),
												/* @__PURE__ */ (void 0)("span", {
													className: "px-2 text-xs font-semibold text-chocolate",
													children: l.qty
												}, void 0, false, {
													fileName: _jsxFileName$3,
													lineNumber: 117,
													columnNumber: 31
												}, this),
												/* @__PURE__ */ (void 0)("button", {
													className: "px-3 py-1.5 text-xs font-bold text-chocolate hover:bg-nude transition-colors",
													"aria-label": "Sumar una unidad",
													onClick: () => setQty(l.id, l.qty + 1),
													children: "+"
												}, void 0, false, {
													fileName: _jsxFileName$3,
													lineNumber: 120,
													columnNumber: 31
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName$3,
											lineNumber: 109,
											columnNumber: 29
										}, this), /* @__PURE__ */ (void 0)("span", {
											className: "text-base font-semibold text-chocolate",
											children: formatPrice(l.price * l.qty)
										}, void 0, false, {
											fileName: _jsxFileName$3,
											lineNumber: 128,
											columnNumber: 29
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$3,
										lineNumber: 108,
										columnNumber: 27
									}, this),
									/* @__PURE__ */ (void 0)("div", {
										className: "mt-2 flex justify-end",
										children: /* @__PURE__ */ (void 0)("button", {
											onClick: () => remove(l.id),
											className: "inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-terracota transition-colors cursor-pointer",
											children: [/* @__PURE__ */ (void 0)(Trash2, { className: "h-3.5 w-3.5" }, void 0, false, {
												fileName: _jsxFileName$3,
												lineNumber: 138,
												columnNumber: 31
											}, this), /* @__PURE__ */ (void 0)("span", { children: "Eliminar" }, void 0, false, {
												fileName: _jsxFileName$3,
												lineNumber: 139,
												columnNumber: 31
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName$3,
											lineNumber: 134,
											columnNumber: 29
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName$3,
										lineNumber: 133,
										columnNumber: 27
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName$3,
								lineNumber: 98,
								columnNumber: 25
							}, this)]
						}, l.id, true, {
							fileName: _jsxFileName$3,
							lineNumber: 78,
							columnNumber: 23
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 76,
						columnNumber: 19
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$3,
					lineNumber: 75,
					columnNumber: 17
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$3,
				lineNumber: 55,
				columnNumber: 13
			}, this),
			lines.length > 0 && /* @__PURE__ */ (void 0)("div", {
				className: "border-t border-border/70 bg-nude/20 px-6 py-6",
				children: [
					/* @__PURE__ */ (void 0)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (void 0)("span", {
							className: "label-xs font-bold text-chocolate text-xs lg:text-sm",
							children: "Subtotal"
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 154,
							columnNumber: 19
						}, this), /* @__PURE__ */ (void 0)("span", {
							className: "font-display text-2xl lg:text-3xl text-chocolate font-medium",
							children: formatPrice(subtotal)
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 157,
							columnNumber: 19
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 153,
						columnNumber: 17
					}, this),
					/* @__PURE__ */ (void 0)("button", {
						disabled: lines.length === 0,
						className: "btn-yei notch-frame-sm mt-4 w-full bg-chocolate text-marfil hover:bg-chocolate/90 active:scale-[0.99] shadow-md transition-all disabled:opacity-40 font-semibold tracking-[0.22em] text-xs lg:text-sm py-4 cursor-pointer",
						children: "Finalizar compra"
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 161,
						columnNumber: 17
					}, this),
					/* @__PURE__ */ (void 0)("p", {
						className: "mt-3 text-center text-xs text-muted-foreground",
						children: "Envío estándar prioritario ✦ Pagos 100% seguros"
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 167,
						columnNumber: 17
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$3,
				lineNumber: 152,
				columnNumber: 15
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$3,
		lineNumber: 26,
		columnNumber: 11
	}, this)] }, void 0, true, {
		fileName: _jsxFileName$3,
		lineNumber: 13,
		columnNumber: 9
	}, this) }, void 0, false, {
		fileName: _jsxFileName$3,
		lineNumber: 11,
		columnNumber: 5
	}, this);
}
var _jsxFileName$2 = "/root/app/code/src/components/yei/PageTransition.tsx";
function PageTransition() {
	const location = useLocation();
	const [isChanging, setIsChanging] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setIsChanging(true);
		const timer = setTimeout(() => {
			setIsChanging(false);
		}, 550);
		return () => clearTimeout(timer);
	}, [location.pathname]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AnimatePresence, { children: isChanging && /* @__PURE__ */ (void 0)(motion.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		transition: {
			duration: .28,
			ease: "easeInOut"
		},
		className: "pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center bg-marfil/90 backdrop-blur-md",
		children: /* @__PURE__ */ (void 0)(motion.div, {
			initial: {
				scale: .88,
				opacity: 0,
				y: 10
			},
			animate: {
				scale: 1,
				opacity: 1,
				y: 0
			},
			exit: {
				scale: 1.05,
				opacity: 0,
				y: -8
			},
			transition: {
				duration: .38,
				ease: [
					.16,
					1,
					.3,
					1
				]
			},
			className: "flex flex-col items-center text-center",
			children: [
				/* @__PURE__ */ (void 0)("div", {
					className: "relative mb-2",
					children: /* @__PURE__ */ (void 0)(motion.div, {
						animate: {
							rotate: 180,
							scale: [
								1,
								1.2,
								1
							]
						},
						transition: {
							duration: 1.2,
							repeat: Infinity,
							ease: "linear"
						},
						className: "text-terracota",
						children: /* @__PURE__ */ (void 0)(Sparkles, { className: "h-5 w-5" }, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 45,
							columnNumber: 17
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 40,
						columnNumber: 15
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 39,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ (void 0)("span", {
					className: "font-display text-4xl lg:text-5xl font-medium tracking-[0.45em] text-chocolate",
					children: "YEI"
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 49,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ (void 0)(motion.div, {
					initial: {
						opacity: 0,
						width: 0
					},
					animate: {
						opacity: 1,
						width: "60px"
					},
					transition: {
						delay: .1,
						duration: .3
					},
					className: "my-2 h-[1px] bg-terracota/60"
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 53,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ (void 0)("span", {
					className: "text-[11px] lg:text-xs font-sans uppercase tracking-[0.35em] text-terracota font-medium",
					children: "Atelier · 2026"
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 60,
					columnNumber: 13
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName$2,
			lineNumber: 32,
			columnNumber: 11
		}, this)
	}, "page-loader", false, {
		fileName: _jsxFileName$2,
		lineNumber: 23,
		columnNumber: 9
	}, this) }, void 0, false, {
		fileName: _jsxFileName$2,
		lineNumber: 21,
		columnNumber: 5
	}, this);
}
var _jsxFileName$1 = "/root/app/code/src/components/yei/WhatsAppButton.tsx";
var WhatsappIcon = ({ className }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	viewBox: "0 0 24 24",
	fill: "currentColor",
	className,
	children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" }, void 0, false, {
		fileName: _jsxFileName$1,
		lineNumber: 10,
		columnNumber: 5
	}, void 0)
}, void 0, false, {
	fileName: _jsxFileName$1,
	lineNumber: 4,
	columnNumber: 3
}, void 0);
function WhatsAppButton() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "fixed bottom-5 right-5 z-40",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.a, {
			href: "https://wa.me/message/Y5R3E6W5QJ6FE1",
			target: "_blank",
			rel: "noopener noreferrer",
			initial: {
				scale: 0,
				opacity: 0
			},
			animate: {
				scale: 1,
				opacity: 1
			},
			whileHover: { scale: 1.1 },
			whileTap: { scale: .9 },
			transition: {
				type: "spring",
				stiffness: 260,
				damping: 20
			},
			className: "flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:shadow-xl transition-shadow",
			"aria-label": "Contactar por WhatsApp",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(WhatsappIcon, { className: "h-7 w-7" }, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 29,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName$1,
			lineNumber: 17,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$1,
		lineNumber: 16,
		columnNumber: 5
	}, this);
}
var _jsxFileName = "/root/app/code/src/routes/__root.tsx";
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
					className: "font-display text-7xl",
					children: "404"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 25,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
					className: "mt-4 font-display text-2xl",
					children: "Página no encontrada"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 26,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "La página que buscas no existe o fue movida."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 27,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mt-8",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
						to: "/",
						className: "btn-yei border-chocolate hover:bg-chocolate hover:text-marfil",
						children: "Volver al inicio"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 31,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 30,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 24,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 23,
		columnNumber: 5
	}, this);
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
					className: "font-display text-3xl",
					children: "Esta página no cargó"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 53,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Algo salió mal. Puedes intentar de nuevo o volver al inicio."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 54,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mt-8 flex flex-wrap justify-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "btn-yei border-chocolate bg-chocolate text-marfil",
						children: "Intentar de nuevo"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 58,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
						href: "/",
						className: "btn-yei border-chocolate",
						children: "Ir al inicio"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 67,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 57,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 52,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 51,
		columnNumber: 5
	}, this);
}
var Route$3 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "YEI APPAREL — Moda femenina de elegancia contemporánea" },
			{
				name: "description",
				content: "YEI APPAREL: sastrería y vestidos de mujer con estética editorial. Comodidad eterna, colección 2026."
			},
			{
				property: "og:site_name",
				content: "YEI APPAREL"
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300&family=Jost:wght@300;400;500;600&display=swap"
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				type: "image/x-icon"
			}
		],
		scripts: [{ dangerouslySetInnerHTML: { __html: `
            window.addEventListener('error', function(e) {
              if (e.message && e.message.includes('fetch of #<Window>')) {
                document.body.innerHTML = "<pre style='color:red; font-size:16px; padding:20px; z-index:99999; position:fixed; inset:0; background:white; overflow:auto;'>" + 
                  "ERROR CAUGHT:<br/>" + 
                  (e.error ? e.error.stack : e.message) + 
                  "</pre>";
              }
            });
          ` } }, {
			type: "application/ld+json",
			children: JSON.stringify({
				"@context": "https://schema.org",
				"@type": "Organization",
				name: "YEI",
				description: "Marca de moda femenina de elegancia contemporánea."
			})
		}]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("html", {
		lang: "es",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("head", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HeadContent, {}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 143,
			columnNumber: 9
		}, this) }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 142,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("body", {
			suppressHydrationWarning: true,
			children: [children, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Scripts, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 147,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 145,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 141,
		columnNumber: 5
	}, this);
}
function RootComponent() {
	const { queryClient } = Route$3.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CartProvider, { children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PageTransition, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 159,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Header, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 160,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("main", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Outlet, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 163,
				columnNumber: 11
			}, this) }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 161,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Footer, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 165,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CartDrawer, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 166,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(WhatsAppButton, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 167,
				columnNumber: 9
			}, this)
		] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 158,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 157,
		columnNumber: 5
	}, this);
}
var $$splitComponentImporter$2 = () => import("./routes-BT9aAjWy.mjs");
var Route$2 = createFileRoute("/")({
	head: () => ({
		meta: [
			{ title: "YEI APPAREL — Moda femenina de elegancia contemporánea" },
			{
				name: "description",
				content: "Descubre lo más destacado de la colección 2026 de YEI APPAREL. Sastrería y vestidos de satín diseñados con proporciones audaces y comodidad eterna."
			},
			{
				property: "og:title",
				content: "YEI APPAREL — Moda femenina de elegancia contemporánea"
			},
			{
				property: "og:description",
				content: "Sastrería femenina y vestidos en series limitadas. Colección 2026 de YEI APPAREL."
			},
			{
				property: "og:url",
				content: "/"
			}
		],
		links: [{
			rel: "canonical",
			href: "/"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./historia-CzIkQQW1.mjs");
var Route$1 = createFileRoute("/historia")({
	head: () => ({
		meta: [
			{ title: "Nuestra historia — YEI Apparel" },
			{
				name: "description",
				content: "El origen de YEI: una casa de moda femenina latinoamericana que hace de la elegancia un oficio."
			},
			{
				property: "og:title",
				content: "Nuestra historia — YEI"
			},
			{
				property: "og:description",
				content: "El origen de YEI, casa de moda femenina latinoamericana."
			},
			{
				property: "og:url",
				content: "/historia"
			}
		],
		links: [{
			rel: "canonical",
			href: "/historia"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./tienda-Crc3nBgI.mjs");
var Route = createFileRoute("/tienda")({
	head: () => ({
		meta: [
			{ title: "Catálogo YEI — Colección 2026 de moda femenina" },
			{
				name: "description",
				content: "Explora el catálogo completo de YEI: vestidos, tops y sastrería femenina de la colección 2026."
			},
			{
				property: "og:title",
				content: "Catálogo YEI — Colección 2026"
			},
			{
				property: "og:description",
				content: "Vestidos, tops y sastrería femenina de elegancia contemporánea."
			},
			{
				property: "og:url",
				content: "/tienda"
			}
		],
		links: [{
			rel: "canonical",
			href: "/tienda"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var rootRouteChildren = {
	IndexRoute: Route$2.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$3
	}),
	HistoriaRoute: Route$1.update({
		id: "/historia",
		path: "/historia",
		getParentRoute: () => Route$3
	}),
	TiendaRoute: Route.update({
		id: "/tienda",
		path: "/tienda",
		getParentRoute: () => Route$3
	}),
	ProductoSlugRoute: Route$4.update({
		id: "/producto/$slug",
		path: "/producto/$slug",
		getParentRoute: () => Route$3
	})
};
var routeTree = Route$3._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
