import { n as __toESM } from "../_runtime.mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { n as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { t as motion } from "../_libs/motion.mjs";
import { t as Reveal } from "./Reveal-Bqu7TVky.mjs";
import { a as products, n as formatPrice, o as useCart } from "./products-CK0XnWVa.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Route } from "./producto._slug-D1WutQY9.mjs";
import { b as Check, p as Heart, x as ArrowRight } from "../_libs/lucide-react.mjs";
import { t as ProductCard } from "./ProductCard-BK1J5cg1.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/producto._slug-jy30tTBF.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/root/app/code/src/routes/producto.$slug.tsx?tsr-split=component";
function ProductoDetalle() {
	const { product } = Route.useLoaderData();
	const { add } = useCart();
	const [size, setSize] = (0, import_react.useState)(product.sizes[1] ?? product.sizes[0] ?? "M");
	const [color, setColor] = (0, import_react.useState)(product.colors[0]?.name ?? "Marfil");
	const [added, setAdded] = (0, import_react.useState)(false);
	const related = products.filter((p) => p.slug !== product.slug).slice(0, 3);
	const handleAddToCart = () => {
		add({
			slug: product.slug,
			name: product.name,
			image: product.images[0],
			price: product.price,
			size,
			color
		});
		setAdded(true);
		setTimeout(() => setAdded(false), 2e3);
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "bg-marfil",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "px-5 pb-24 pt-36 lg:px-10 lg:pt-48",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-1",
					children: product.images.map((img, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "notch-frame bg-chocolate/10 p-[1px] shadow-sm",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
							src: img,
							alt: `${product.name} — vista ${i + 1}`,
							loading: i === 0 ? "eager" : "lazy",
							width: 900,
							height: 1200,
							className: "notch-frame w-full bg-nude object-cover"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 38,
							columnNumber: 17
						}, this)
					}, i, false, {
						fileName: _jsxFileName,
						lineNumber: 37,
						columnNumber: 45
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 36,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "lg:sticky lg:top-28 lg:h-fit",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("nav", {
							className: "label-xs text-muted-foreground text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
									to: "/tienda",
									className: "link-underline text-chocolate font-medium",
									children: "Tienda"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 44,
									columnNumber: 15
								}, this),
								" ",
								"/ ",
								product.category
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 43,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
							className: "mt-5 font-display text-5xl leading-[0.95] lg:text-7xl text-chocolate font-medium",
							children: product.name
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 49,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mt-4 font-display text-3xl lg:text-4xl text-terracota font-medium",
							children: formatPrice(product.price)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 52,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mt-6 max-w-lg text-base lg:text-lg leading-relaxed text-chocolate/80 font-light",
							children: product.description
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 55,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mt-10",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "label-xs text-xs font-semibold text-chocolate",
								children: [
									"Talla seleccionada:",
									" ",
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										className: "text-terracota",
										children: size
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 62,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 60,
								columnNumber: 15
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "mt-3 flex flex-wrap gap-2.5",
								children: product.sizes.map((s) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
									onClick: () => setSize(s),
									className: `min-w-14 border px-5 py-2.5 text-xs lg:text-sm font-semibold tracking-[0.2em] transition-colors duration-300 notch-frame-sm cursor-pointer ${size === s ? "border-chocolate bg-chocolate text-marfil shadow-sm" : "border-border hover:border-chocolate text-chocolate"}`,
									children: s
								}, s, false, {
									fileName: _jsxFileName,
									lineNumber: 65,
									columnNumber: 41
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 64,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 59,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mt-8",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "label-xs text-xs font-semibold text-chocolate",
								children: ["Color · ", /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "text-terracota",
									children: color
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 73,
									columnNumber: 25
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 72,
								columnNumber: 15
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "mt-3 flex gap-3.5 items-center",
								children: product.colors.map((c) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
									"aria-label": c.name,
									title: c.name,
									onClick: () => setColor(c.name),
									className: `h-9 w-9 rounded-full border transition-all duration-300 cursor-pointer ${color === c.name ? "scale-110 ring-2 ring-chocolate ring-offset-2" : "border-border hover:scale-105"}`,
									style: { backgroundColor: c.hex }
								}, c.name, false, {
									fileName: _jsxFileName,
									lineNumber: 76,
									columnNumber: 42
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 75,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 71,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.button, {
							whileHover: { scale: 1.01 },
							whileTap: { scale: .98 },
							onClick: handleAddToCart,
							className: `btn-yei notch-frame-sm mt-10 w-full text-xs lg:text-sm py-4 active:scale-[0.99] shadow-lg transition-all font-semibold tracking-[0.22em] ${added ? "bg-terracota text-marfil" : "bg-chocolate text-marfil hover:bg-chocolate/90"}`,
							children: added ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Check, { className: "h-4 w-4" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 88,
								columnNumber: 19
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: "¡Añadido a tu bolsa!" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 89,
								columnNumber: 19
							}, this)] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 87,
								columnNumber: 24
							}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: "Añadir al carrito" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 90,
								columnNumber: 23
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 82,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.button, {
							whileHover: { scale: 1.02 },
							whileTap: { scale: .97 },
							className: "label-xs mt-5 flex w-full items-center justify-center gap-2 text-muted-foreground hover:text-terracota transition-colors text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Heart, {
								className: "h-4 w-4",
								strokeWidth: 1.4
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 97,
								columnNumber: 15
							}, this), " Agregar a favoritos"]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 92,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dl", {
							className: "mt-12 divide-y divide-border border-y border-border text-sm lg:text-base",
							children: [
								["Envíos", "Despacho prioritario en 24–48 h. Gratis desde $300.000."],
								["Cambios y devoluciones", "30 días para cambios en tienda física y online con guía prepagada."],
								["Guía de tallas", "Fit regular estilizado. Si dudas entre dos, elige tu talla habitual."],
								["Disponibilidad", "En stock en Atelier · Serie limitada 2026"]
							].map(([t, d]) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "py-4.5",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dt", {
									className: "label-xs text-xs font-semibold text-chocolate",
									children: t
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 103,
									columnNumber: 19
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dd", {
									className: "mt-1 text-chocolate/80 font-light",
									children: d
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 106,
									columnNumber: 19
								}, this)]
							}, t, true, {
								fileName: _jsxFileName,
								lineNumber: 102,
								columnNumber: 359
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 101,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 42,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 35,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
				className: "mx-auto mt-28 max-w-[1500px] border-t border-border pt-20",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
						className: "font-display text-4xl lg:text-6xl text-chocolate font-medium",
						children: "Completa el look"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 114,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
						to: "/tienda",
						className: "link-underline text-xs lg:text-sm tracking-[0.22em] uppercase font-semibold text-terracota hover:text-chocolate transition-colors hidden sm:inline-flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: "Ver catálogo" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 118,
							columnNumber: 15
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ArrowRight, { className: "h-3.5 w-3.5" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 119,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 117,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 113,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3",
					children: related.map((p, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Reveal, {
						delay: i * 70,
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ProductCard, { product: p }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 124,
							columnNumber: 17
						}, this)
					}, p.slug, false, {
						fileName: _jsxFileName,
						lineNumber: 123,
						columnNumber: 36
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 122,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 112,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 34,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 33,
		columnNumber: 10
	}, this);
}
//#endregion
export { ProductoDetalle as component };
