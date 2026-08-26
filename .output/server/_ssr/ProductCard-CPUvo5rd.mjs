import { n as __toESM } from "../_runtime.mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { n as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { t as motion } from "../_libs/motion.mjs";
import { n as formatPrice, o as useCart } from "./products-DW6AoPBn.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { b as Check, p as Heart, s as ShoppingBag } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ProductCard-CPUvo5rd.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/root/app/code/src/components/yei/ProductCard.tsx";
function ProductCard({ product }) {
	const { add } = useCart();
	const [added, setAdded] = (0, import_react.useState)(false);
	const [liked, setLiked] = (0, import_react.useState)(false);
	const [activeColor, setActiveColor] = (0, import_react.useState)(product.colors[0]?.name ?? "");
	const handleAdd = () => {
		add({
			slug: product.slug,
			name: product.name,
			image: product.images[0],
			price: product.price,
			size: product.sizes[1] ?? "M",
			color: activeColor || product.colors[0].name
		});
		setAdded(true);
		setTimeout(() => setAdded(false), 1800);
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("article", {
		className: "group flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
				to: "/producto/$slug",
				params: { slug: product.slug },
				className: "relative block overflow-hidden notch-frame bg-nude shadow-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
						src: product.images[0],
						alt: product.name,
						loading: "lazy",
						width: 900,
						height: 1200,
						className: "aspect-[3/4] w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:opacity-0"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 34,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
						src: product.images[1] ?? product.images[0],
						alt: "",
						"aria-hidden": "true",
						loading: "lazy",
						className: "absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:opacity-100"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 42,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "label-xs absolute bottom-0 left-0 right-0 translate-y-full bg-chocolate/90 py-3.5 text-center text-marfil backdrop-blur-sm transition-transform duration-500 ease-out group-hover:translate-y-0 text-xs tracking-[0.25em] font-semibold",
						children: "Ver prenda ✦"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 49,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.button, {
						type: "button",
						"aria-label": "Agregar a favoritos",
						whileHover: { scale: 1.15 },
						whileTap: { scale: .85 },
						onClick: (e) => {
							e.preventDefault();
							e.stopPropagation();
							setLiked(!liked);
						},
						className: `absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full backdrop-blur-md transition-all duration-300 ${liked ? "bg-terracota text-marfil opacity-100 shadow-md" : "bg-marfil/85 text-chocolate opacity-0 group-hover:opacity-100 hover:bg-marfil shadow-sm"}`,
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Heart, {
							className: `h-4.5 w-4.5 ${liked ? "fill-current" : ""}`,
							strokeWidth: 1.5
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 68,
							columnNumber: 11
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 52,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 29,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mt-5 flex items-start justify-between gap-4",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "flex-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
							className: "font-display text-2xl lg:text-3xl leading-tight text-chocolate font-medium",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
								to: "/producto/$slug",
								params: { slug: product.slug },
								className: "hover:text-terracota transition-colors",
								children: product.name
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 78,
								columnNumber: 13
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 77,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mt-1.5 text-base lg:text-lg font-semibold text-chocolate/85",
							children: formatPrice(product.price)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 86,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mt-3 flex items-center gap-2.5",
							children: [product.colors.map((c) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
								type: "button",
								title: c.name,
								onClick: () => setActiveColor(c.name),
								className: `h-4 w-4 rounded-full border transition-all ${activeColor === c.name ? "scale-125 border-chocolate ring-2 ring-chocolate/40 ring-offset-1" : "border-border/80 hover:scale-110"}`,
								style: { backgroundColor: c.hex }
							}, c.name, false, {
								fileName: _jsxFileName,
								lineNumber: 91,
								columnNumber: 15
							}, this)), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "text-xs lg:text-sm text-muted-foreground ml-1",
								children: activeColor
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 104,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 89,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 76,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 75,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.button, {
				whileHover: { scale: 1.01 },
				whileTap: { scale: .98 },
				onClick: handleAdd,
				className: `btn-yei notch-frame-sm mt-5 w-full text-xs lg:text-sm py-3.5 transition-all duration-300 font-semibold tracking-[0.22em] ${added ? "bg-terracota text-marfil shadow-md" : "bg-chocolate text-marfil hover:bg-chocolate/90 shadow-sm"}`,
				children: added ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Check, { className: "h-4 w-4" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 123,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: "¡Añadido a la bolsa!" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 124,
					columnNumber: 13
				}, this)] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 122,
					columnNumber: 11
				}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ShoppingBag, { className: "h-4 w-4 opacity-80" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 128,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: "Añadir al carrito" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 129,
					columnNumber: 13
				}, this)] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 127,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 111,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 28,
		columnNumber: 5
	}, this);
}
//#endregion
export { ProductCard as t };
