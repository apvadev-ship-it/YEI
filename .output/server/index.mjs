globalThis.__nitro_main__ = import.meta.url;
import { i as HTTPError, n as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
import { r as FastResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a0-CKGXSIe7TSsqDTmGm/nY1t/o5d0\"",
		"mtime": "2026-08-26T13:26:27.681Z",
		"size": 160,
		"path": "../public/robots.txt"
	},
	"/assets/Marquee-BD_ZTw4l.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4e0-fh0Yg/kd/B6HHFfGxyBMHjHYdRQ\"",
		"mtime": "2026-08-26T13:26:26.701Z",
		"size": 1248,
		"path": "../public/assets/Marquee-BD_ZTw4l.js"
	},
	"/assets/arrow-right-DinqWoaw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9a-BLD35Ih6nDue1JycSecvTvFTTww\"",
		"mtime": "2026-08-26T13:26:26.701Z",
		"size": 154,
		"path": "../public/assets/arrow-right-DinqWoaw.js"
	},
	"/assets/ProductCard-ChdyFP47.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13ed-ehhD0FjackNXiPOEOKfrZwYxNS4\"",
		"mtime": "2026-08-26T13:26:26.701Z",
		"size": 5101,
		"path": "../public/assets/ProductCard-ChdyFP47.js"
	},
	"/assets/Reveal-BZTXJb9P.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b9-DVlxV0PriHDeqT+4OeXZOqjmMAo\"",
		"mtime": "2026-08-26T13:26:26.701Z",
		"size": 441,
		"path": "../public/assets/Reveal-BZTXJb9P.js"
	},
	"/assets/historia-Dokf5tbo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d30-w+BwR8B+CuEBzx1lkhAmgKc/zMk\"",
		"mtime": "2026-08-26T13:26:26.701Z",
		"size": 3376,
		"path": "../public/assets/historia-Dokf5tbo.js"
	},
	"/assets/look-1-wefnn_7m.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"33-9VjV0DI7yN0QyxSL+Wu04bEuhB0\"",
		"mtime": "2026-08-26T13:26:26.701Z",
		"size": 51,
		"path": "../public/assets/look-1-wefnn_7m.js"
	},
	"/assets/look-1-BtzlJXQk.jpg": {
		"type": "image/jpeg",
		"etag": "\"ae36-7kVf/2BeEcKgAW9Y6AbwAFLHE6I\"",
		"mtime": "2026-08-26T13:26:26.702Z",
		"size": 44598,
		"path": "../public/assets/look-1-BtzlJXQk.jpg"
	},
	"/assets/look-4-DfRd_Vjj.jpg": {
		"type": "image/jpeg",
		"etag": "\"ea64-/2UdH3O+SLldYtFo54HL79iwxyE\"",
		"mtime": "2026-08-26T13:26:26.702Z",
		"size": 60004,
		"path": "../public/assets/look-4-DfRd_Vjj.jpg"
	},
	"/assets/producto._slug-fT87whur.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f00-aLuf70OLNoiuHRFKbS3pt0E3KnQ\"",
		"mtime": "2026-08-26T13:26:26.701Z",
		"size": 7936,
		"path": "../public/assets/producto._slug-fT87whur.js"
	},
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"4203e-4RokKbj7O5/2Ja+lwBP4YzGyGe4\"",
		"mtime": "2026-08-26T13:26:27.681Z",
		"size": 270398,
		"path": "../public/favicon.ico"
	},
	"/assets/routes-Cd50is9V.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15e3f-fQeVVlKZLCFeRrm9EhLgseMdDwM\"",
		"mtime": "2026-08-26T13:26:26.702Z",
		"size": 89663,
		"path": "../public/assets/routes-Cd50is9V.js"
	},
	"/assets/react-DOnn4PxY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"25b96-Ds3ZhyCp0uMPDC5nfmrbgZpgejc\"",
		"mtime": "2026-08-26T13:26:26.701Z",
		"size": 154518,
		"path": "../public/assets/react-DOnn4PxY.js"
	},
	"/assets/tienda-BEwU4XqX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"822-tk4/u/SiWM//OhcOgTfn0nI2iWw\"",
		"mtime": "2026-08-26T13:26:26.702Z",
		"size": 2082,
		"path": "../public/assets/tienda-BEwU4XqX.js"
	},
	"/assets/story-1XO2BOHY.jpg": {
		"type": "image/jpeg",
		"etag": "\"fdbb-uytaKJIqyAwAbAMf8+S6zt4rRR4\"",
		"mtime": "2026-08-26T13:26:26.702Z",
		"size": 64955,
		"path": "../public/assets/story-1XO2BOHY.jpg"
	},
	"/assets/styles-B0SvU9Bc.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1c0b1-qQse+/8tS7CtZiSviDbRmf83oOs\"",
		"mtime": "2026-08-26T13:26:26.702Z",
		"size": 114865,
		"path": "../public/assets/styles-B0SvU9Bc.css"
	},
	"/assets/index-kJR-IrGM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8b8d1-zDjeCrPwW3MOap+GgFNUQrgNL84\"",
		"mtime": "2026-08-26T13:26:26.700Z",
		"size": 571601,
		"path": "../public/assets/index-kJR-IrGM.js"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_Ar20UJ = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_Ar20UJ
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
