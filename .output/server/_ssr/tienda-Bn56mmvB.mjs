import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { t as Reveal } from "./Reveal-Bqu7TVky.mjs";
import { a as products } from "./products-Ceh5nIT1.mjs";
import { t as ProductCard } from "./ProductCard-DDECvQps.mjs";
import { t as Marquee } from "./Marquee-CqDuBXM9.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/tienda-Bn56mmvB.js
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/root/app/code/src/routes/tienda.tsx?tsr-split=component";
function Tienda() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "bg-marfil",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
				className: "px-5 pb-16 pt-36 lg:px-10 lg:pt-48",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mx-auto max-w-[1500px]",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "eyebrow text-terracota text-xs lg:text-sm",
							children: "✦ Colección 2026 ✦"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 9,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
							className: "mt-4 font-display text-6xl leading-[0.95] lg:text-8xl xl:text-9xl text-chocolate font-medium",
							children: ["El catálogo ", /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "italic text-terracota",
								children: "completo"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 13,
								columnNumber: 25
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 12,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mt-6 max-w-lg text-base lg:text-xl leading-relaxed text-chocolate/80 font-light",
							children: "Piezas producidas en series cortas, con telas nobles y patronaje propio. Confección contemporánea de alta costura."
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 15,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 8,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 7,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Marquee, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 22,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
				className: "px-5 py-24 lg:px-10 lg:py-32",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mx-auto grid max-w-[1500px] gap-x-10 gap-y-20 sm:grid-cols-2 lg:grid-cols-3",
					children: products.map((p, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Reveal, {
						delay: i * 70,
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ProductCard, { product: p }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 27,
							columnNumber: 15
						}, this)
					}, p.slug, false, {
						fileName: _jsxFileName,
						lineNumber: 26,
						columnNumber: 35
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 25,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 24,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 6,
		columnNumber: 10
	}, this);
}
//#endregion
export { Tienda as component };
