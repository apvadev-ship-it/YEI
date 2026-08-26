import { n as __toESM } from "../_runtime.mjs";
import { a as AnimatePresence, i as motion, n as useTransform, o as performance_default, r as useMotionValue, t as animate } from "../_libs/framer-motion+[...].mjs";
import { t as look_1_default } from "./look-1-J4B8WW2L.mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { n as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { t as motion$1 } from "../_libs/motion.mjs";
import { t as Reveal } from "./Reveal-Bqu7TVky.mjs";
import { a as products, i as heroImage } from "./products-Ceh5nIT1.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as ChevronRight, a as Tag, b as Check, c as Play, d as Maximize2, f as Instagram, g as Copy, h as ExternalLink, l as Pause, m as Eye, n as VolumeX, o as Sparkles, p as Heart, r as Volume2, s as ShoppingBag, t as X, u as MessageCircle, v as ChevronLeft, x as ArrowRight } from "../_libs/lucide-react.mjs";
import { t as ProductCard } from "./ProductCard-DDECvQps.mjs";
import { t as Marquee } from "./Marquee-CqDuBXM9.mjs";
import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CfgowgjB.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var supabaseUrl = "";
var supabaseAnonKey = "";
var isSupabaseConfigured = Boolean(supabaseUrl);
var supabase = isSupabaseConfigured ? createClient(supabaseUrl, supabaseAnonKey, { global: { fetch: (...args) => fetch(...args) } }) : null;
var _jsxFileName$5 = "/root/app/code/src/components/yei/InstagramSection.tsx";
var DEFAULT_POSTS = [
	{
		id: "post-1",
		image_url: "https://cdn.builder.io/api/v1/image/assets%2Fd593854069c14b2bb2cc8227c9adc563%2F774d5a280d224cc380f3acde7780b20d?format=webp&width=800&height=1200",
		caption: "Siluetas arquitectónicas esculpidas en satín de alto gramaje. La caída líquida que redefine la elegancia nocturna. #YEIApparel #AltaModa",
		likes_count: 1420,
		comments_count: 86,
		permalink: "https://instagram.com/yei.apparel",
		tag: "@yei.apparel",
		created_at: "Hace 2 horas"
	},
	{
		id: "post-2",
		image_url: "https://cdn.builder.io/api/v1/image/assets%2Fd593854069c14b2bb2cc8227c9adc563%2Fe9212970421845c792f32d40841a0d12",
		caption: "Tejido fino en punto Milano en color terracota. Textura envolvente y diseño de autor. #Colección2026",
		likes_count: 2150,
		comments_count: 124,
		permalink: "https://instagram.com/yei.apparel",
		tag: "Pieza Icónica",
		created_at: "Hace 4 horas"
	},
	{
		id: "post-3",
		image_url: "https://cdn.builder.io/api/v1/image/assets%2Fd593854069c14b2bb2cc8227c9adc563%2F7b7a06362b12447ba772e08ad3cfb09c?format=webp&width=800&height=1200",
		caption: "Sastrería de autor en tono chocolate tostado. Detalles de solapa biselada en el atelier. #SastreríaFemenina",
		likes_count: 1250,
		comments_count: 63,
		permalink: "https://instagram.com/yei.apparel",
		tag: "Atelier Bogotá",
		created_at: "Ayer"
	},
	{
		id: "post-4",
		image_url: "https://cdn.builder.io/api/v1/image/assets%2Fd593854069c14b2bb2cc8227c9adc563%2F6e3f81d8228343219a6dc754b0745d25?format=webp&width=800&height=1200",
		caption: "Patronaje anatómico y seda pura marfil. Cada costura respira equilibrio y carácter contemporáneo. #YEI2026",
		likes_count: 980,
		comments_count: 42,
		permalink: "https://instagram.com/yei.apparel",
		tag: "Serie Limitada",
		created_at: "Hace 2 días"
	},
	{
		id: "post-5",
		image_url: "https://cdn.builder.io/o/assets%2Fd593854069c14b2bb2cc8227c9adc563%2F485f034e67904eeea6db75ca861e11d1%2Fcompressed?apiKey=d593854069c14b2bb2cc8227c9adc563&token=485f034e67904eeea6db75ca861e11d1&alt=media&optimized=true",
		media_type: "VIDEO",
		caption: "Vestido midi en color tinta profunda con espalda descubierta y drapeado artesanal. Minimalismo absoluto.",
		likes_count: 3420,
		comments_count: 210,
		permalink: "https://instagram.com/yei.apparel",
		tag: "@yei.apparel",
		created_at: "Hace 3 días"
	},
	{
		id: "post-6",
		image_url: "https://cdn.builder.io/o/assets%2Fd593854069c14b2bb2cc8227c9adc563%2F6fb5c12ea55b4e7ead3395f96446df75%2Fcompressed?apiKey=d593854069c14b2bb2cc8227c9adc563&token=6fb5c12ea55b4e7ead3395f96446df75&alt=media&optimized=true",
		media_type: "VIDEO",
		caption: "Nueva Colección 2026. Elevando los estándares de la moda con piezas diseñadas para la eternidad.",
		likes_count: 4500,
		comments_count: 312,
		permalink: "https://instagram.com/yei.apparel",
		tag: "Lanzamiento",
		created_at: "Hace 4 días"
	},
	{
		id: "post-7",
		image_url: "https://cdn.builder.io/o/assets%2Fd593854069c14b2bb2cc8227c9adc563%2F458fa129df9c4412bfccf5e32787ae77?alt=media&token=cdae13d7-97c7-4555-a3e3-3df0746e2d2f&apiKey=d593854069c14b2bb2cc8227c9adc563",
		media_type: "VIDEO",
		caption: "Acabados a mano en satín pesado y costuras anatómicas pulidas al milímetro en nuestro atelier.",
		likes_count: 890,
		comments_count: 34,
		permalink: "https://instagram.com/yei.apparel",
		tag: "Detalles",
		created_at: "Hace 5 días"
	},
	{
		id: "post-8",
		image_url: "https://cdn.builder.io/o/assets%2Fd593854069c14b2bb2cc8227c9adc563%2F1f1fd0fd75c04ccf9a9079592a0f464a?alt=media&token=3db62401-9d73-4966-ade7-48b38ced2cc4&apiKey=d593854069c14b2bb2cc8227c9adc563",
		media_type: "VIDEO",
		caption: "Únete a nuestro universo. Suscríbete para acceso anticipado a nuestras piezas de sastrería de autor.",
		likes_count: 1120,
		comments_count: 45,
		permalink: "https://instagram.com/yei.apparel",
		tag: "Comunidad",
		created_at: "Hace 1 semana"
	}
];
var DEFAULT_REEL = {
	id: "reel-main",
	video_title: "Detrás de cámaras · Atelier YEI APPAREL 2026",
	video_subtitle: "Proceso artesanal, patronaje y texturas en movimiento",
	video_description: "Descubre la precisión detrás de cada pieza: desde la selección del satín hasta el drapeado manual en nuestro taller.",
	cover_url: look_1_default,
	reel_url: "https://instagram.com/yei.apparel",
	duration: "0:45",
	likes_count: 3420,
	comments_count: 154
};
function InstagramSection() {
	const [isReelOpen, setIsReelOpen] = (0, import_react.useState)(false);
	const [posts, setPosts] = (0, import_react.useState)(DEFAULT_POSTS);
	const [reelData, setReelData] = (0, import_react.useState)(DEFAULT_REEL);
	const [likedPosts, setLikedPosts] = (0, import_react.useState)({});
	const [likeCounts, setLikeCounts] = (0, import_react.useState)({});
	(0, import_react.useEffect)(() => {
		async function loadSupabaseData() {
			if (!supabase || !isSupabaseConfigured) return;
			try {
				const { data: postsData, error: postsError } = await supabase.from("instagram_posts").select("*").order("created_at", { ascending: false }).limit(6);
				if (!postsError && postsData && postsData.length > 0) setPosts(postsData);
				const { data: reelQuery, error: reelError } = await supabase.from("instagram_reels").select("*").limit(1).single();
				if (!reelError && reelQuery) setReelData(reelQuery);
			} catch (err) {
				console.warn("Consulta Supabase:", err);
			}
		}
		loadSupabaseData();
	}, []);
	const toggleLike = (postId, currentLikes) => {
		const isLiked = likedPosts[postId];
		const initialCount = likeCounts[postId] ?? currentLikes;
		const newCount = isLiked ? initialCount - 1 : initialCount + 1;
		setLikedPosts((prev) => ({
			...prev,
			[postId]: !isLiked
		}));
		setLikeCounts((prev) => ({
			...prev,
			[postId]: newCount
		}));
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
		id: "instagram",
		className: "relative overflow-hidden bg-nude/50 px-4 py-16 sm:px-6 lg:px-10 lg:py-24",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "pointer-events-none absolute -left-20 top-20 h-96 w-96 rotate-12 rounded-3xl border border-terracota/15 bg-terracota/5 blur-2xl" }, void 0, false, {
				fileName: _jsxFileName$5,
				lineNumber: 205,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "pointer-events-none absolute -right-20 bottom-10 h-96 w-96 -rotate-12 border border-chocolate/10 bg-chocolate/5 blur-2xl" }, void 0, false, {
				fileName: _jsxFileName$5,
				lineNumber: 206,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "relative mx-auto max-w-[1500px]",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mx-auto max-w-4xl text-center mb-10 sm:mb-14",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Reveal, { children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "inline-flex items-center gap-2 notch-frame-sm bg-chocolate/10 px-5 py-2 text-terracota",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Instagram, { className: "h-4 w-4" }, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 213,
								columnNumber: 17
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "eyebrow text-xs tracking-[0.3em] font-bold",
								children: "✦ COMUNIDAD OFICIAL ✦"
							}, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 214,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$5,
							lineNumber: 212,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
							className: "mt-4 font-display text-4xl leading-[0.95] text-chocolate md:text-5xl lg:text-7xl xl:text-8xl font-medium",
							children: [
								"Instagram",
								" ",
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "italic text-terracota font-normal block sm:inline mt-1 sm:mt-0",
									children: "@yei.apparel"
								}, void 0, false, {
									fileName: _jsxFileName$5,
									lineNumber: 221,
									columnNumber: 17
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$5,
							lineNumber: 219,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mt-4 text-base leading-relaxed text-chocolate/85 sm:text-lg font-light max-w-2xl mx-auto",
							children: "Conéctate con nuestro universo visual: lanzamientos en vivo, sastrería de autor y el proceso creativo en tiempo real."
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 226,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mt-6 flex justify-center",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
								href: "https://instagram.com/yei.apparel",
								target: "_blank",
								rel: "noopener noreferrer",
								className: "btn-yei notch-frame-sm bg-chocolate text-marfil hover:bg-chocolate/90 shadow-md px-7 py-3 text-xs font-bold tracking-widest inline-flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Instagram, { className: "h-4 w-4 text-terracota" }, void 0, false, {
										fileName: _jsxFileName$5,
										lineNumber: 238,
										columnNumber: 19
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: "Seguir @yei.apparel" }, void 0, false, {
										fileName: _jsxFileName$5,
										lineNumber: 239,
										columnNumber: 19
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ExternalLink, { className: "h-3.5 w-3.5 opacity-70" }, void 0, false, {
										fileName: _jsxFileName$5,
										lineNumber: 240,
										columnNumber: 19
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName$5,
								lineNumber: 232,
								columnNumber: 17
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 231,
							columnNumber: 15
						}, this)
					] }, void 0, true, {
						fileName: _jsxFileName$5,
						lineNumber: 211,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$5,
					lineNumber: 210,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "grid gap-4 sm:gap-6 grid-cols-2 md:grid-cols-3 lg:grid-cols-4 items-stretch",
					children: [posts.slice(0, 4).map((post, index) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Reveal, {
						delay: index * 40,
						className: "h-full",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(InstagramImageCard, {
							post,
							isLiked: likedPosts[post.id],
							likeCount: likeCounts[post.id] ?? post.likes_count,
							onToggleLike: () => toggleLike(post.id, post.likes_count)
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 250,
							columnNumber: 17
						}, this)
					}, post.id, false, {
						fileName: _jsxFileName$5,
						lineNumber: 249,
						columnNumber: 15
					}, this)), posts.slice(4).map((post, index) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Reveal, {
						delay: (index + 4) * 40,
						className: "h-full",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(InstagramImageCard, {
							post,
							isLiked: likedPosts[post.id],
							likeCount: likeCounts[post.id] ?? post.likes_count,
							onToggleLike: () => toggleLike(post.id, post.likes_count)
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 261,
							columnNumber: 17
						}, this)
					}, post.id, false, {
						fileName: _jsxFileName$5,
						lineNumber: 260,
						columnNumber: 15
					}, this))]
				}, void 0, true, {
					fileName: _jsxFileName$5,
					lineNumber: 247,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$5,
				lineNumber: 208,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$5,
		lineNumber: 200,
		columnNumber: 7
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(InstagramReelModal, {
		isOpen: isReelOpen,
		reel: reelData,
		onClose: () => setIsReelOpen(false)
	}, void 0, false, {
		fileName: _jsxFileName$5,
		lineNumber: 274,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName$5,
		lineNumber: 199,
		columnNumber: 5
	}, this);
}
function InstagramImageCard({ post, isBig = false, isLiked, likeCount, onToggleLike }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "notch-frame bg-chocolate/15 p-[2px] shadow-xl h-full",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "group relative notch-frame overflow-hidden bg-marfil h-full aspect-square",
			children: [
				post.media_type === "VIDEO" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("video", {
					src: post.image_url,
					"aria-label": post.caption,
					autoPlay: true,
					muted: true,
					loop: true,
					playsInline: true,
					className: "h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
				}, void 0, false, {
					fileName: _jsxFileName$5,
					lineNumber: 300,
					columnNumber: 11
				}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
					src: post.image_url,
					alt: post.caption,
					loading: "lazy",
					className: "h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
				}, void 0, false, {
					fileName: _jsxFileName$5,
					lineNumber: 310,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "absolute inset-0 bg-gradient-to-t from-chocolate/95 via-chocolate/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col justify-between p-5 text-marfil" }, void 0, false, {
					fileName: _jsxFileName$5,
					lineNumber: 319,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "absolute top-3.5 left-3.5 z-10 flex items-center gap-2",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "notch-frame-sm bg-chocolate/90 backdrop-blur-md px-3 py-1 text-[10px] font-mono tracking-widest text-marfil border border-marfil/20 shadow-md",
						children: post.tag || "@yei.apparel"
					}, void 0, false, {
						fileName: _jsxFileName$5,
						lineNumber: 323,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$5,
					lineNumber: 322,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
					type: "button",
					onClick: (e) => {
						e.stopPropagation();
						onToggleLike();
					},
					className: `absolute top-3.5 right-3.5 z-20 grid h-8 w-8 place-items-center rounded-full backdrop-blur-md transition-transform active:scale-125 cursor-pointer ${isLiked ? "bg-terracota text-marfil" : "bg-marfil/90 text-chocolate hover:bg-marfil"}`,
					"aria-label": "Dar me gusta",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Heart, { className: `h-4 w-4 ${isLiked ? "fill-marfil" : "text-chocolate"}` }, void 0, false, {
						fileName: _jsxFileName$5,
						lineNumber: 342,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$5,
					lineNumber: 329,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "absolute inset-x-0 bottom-0 z-10 p-5 text-marfil opacity-0 transition-all duration-300 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "text-xs text-nude/95 font-light line-clamp-3 leading-relaxed",
						children: post.caption
					}, void 0, false, {
						fileName: _jsxFileName$5,
						lineNumber: 349,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "mt-3 flex items-center justify-between border-t border-marfil/20 pt-3 text-[11px] font-mono",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex items-center gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "inline-flex items-center gap-1 text-terracota font-bold",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Heart, { className: "h-3.5 w-3.5 fill-terracota" }, void 0, false, {
									fileName: _jsxFileName$5,
									lineNumber: 356,
									columnNumber: 17
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: likeCount.toLocaleString("es-CO") }, void 0, false, {
									fileName: _jsxFileName$5,
									lineNumber: 357,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$5,
								lineNumber: 355,
								columnNumber: 15
							}, this), post.comments_count && /* @__PURE__ */ (void 0)("span", {
								className: "inline-flex items-center gap-1 text-nude/80",
								children: [/* @__PURE__ */ (void 0)(MessageCircle, { className: "h-3.5 w-3.5" }, void 0, false, {
									fileName: _jsxFileName$5,
									lineNumber: 361,
									columnNumber: 19
								}, this), /* @__PURE__ */ (void 0)("span", { children: post.comments_count }, void 0, false, {
									fileName: _jsxFileName$5,
									lineNumber: 362,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$5,
								lineNumber: 360,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$5,
							lineNumber: 354,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
							href: "https://instagram.com/yei.apparel",
							target: "_blank",
							rel: "noopener noreferrer",
							className: "notch-frame-sm bg-terracota text-marfil px-2.5 py-1 text-[10px] tracking-wider hover:bg-terracota/90 transition-colors inline-flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: "Ver en IG" }, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 373,
								columnNumber: 15
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ExternalLink, { className: "h-3 w-3" }, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 374,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$5,
							lineNumber: 367,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$5,
						lineNumber: 353,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$5,
					lineNumber: 348,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName$5,
			lineNumber: 298,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$5,
		lineNumber: 297,
		columnNumber: 5
	}, this);
}
function InstagramReelModal({ isOpen, reel, onClose }) {
	const [isPlaying, setIsPlaying] = (0, import_react.useState)(true);
	const [isMuted, setIsMuted] = (0, import_react.useState)(false);
	const [progress, setProgress] = (0, import_react.useState)(35);
	const [activeTab, setActiveTab] = (0, import_react.useState)("look");
	(0, import_react.useEffect)(() => {
		if (!isOpen) return;
		const interval = setInterval(() => {
			setProgress((prev) => {
				if (!isPlaying) return prev;
				if (prev >= 100) return 0;
				return prev + 1.5;
			});
		}, 200);
		return () => clearInterval(interval);
	}, [isOpen, isPlaying]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AnimatePresence, { children: isOpen && /* @__PURE__ */ (void 0)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (void 0)(motion$1.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		onClick: onClose,
		className: "fixed inset-0 z-[80] bg-chocolate/85 backdrop-blur-md",
		"aria-hidden": "true"
	}, void 0, false, {
		fileName: _jsxFileName$5,
		lineNumber: 415,
		columnNumber: 11
	}, this), /* @__PURE__ */ (void 0)("div", {
		className: "fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6 pointer-events-none",
		children: /* @__PURE__ */ (void 0)(motion$1.div, {
			initial: {
				scale: .9,
				opacity: 0,
				y: 20
			},
			animate: {
				scale: 1,
				opacity: 1,
				y: 0
			},
			exit: {
				scale: .9,
				opacity: 0,
				y: 20
			},
			transition: {
				duration: .35,
				ease: [
					.16,
					1,
					.3,
					1
				]
			},
			className: "pointer-events-auto relative w-full max-w-md overflow-hidden notch-frame bg-chocolate text-marfil shadow-2xl border border-marfil/20",
			children: [/* @__PURE__ */ (void 0)("div", {
				className: "relative z-10 flex items-center justify-between px-5 py-4 border-b border-marfil/10 bg-chocolate/90 backdrop-blur-sm",
				children: [/* @__PURE__ */ (void 0)("div", {
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (void 0)(Instagram, { className: "h-4 w-4 text-terracota" }, void 0, false, {
						fileName: _jsxFileName$5,
						lineNumber: 435,
						columnNumber: 19
					}, this), /* @__PURE__ */ (void 0)("span", {
						className: "font-mono text-xs tracking-widest text-marfil font-bold",
						children: "REEL DE INSTAGRAM · YEI APPAREL"
					}, void 0, false, {
						fileName: _jsxFileName$5,
						lineNumber: 436,
						columnNumber: 19
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$5,
					lineNumber: 434,
					columnNumber: 17
				}, this), /* @__PURE__ */ (void 0)("button", {
					type: "button",
					onClick: onClose,
					"aria-label": "Cerrar reproductor",
					className: "grid h-8 w-8 place-items-center rounded-full text-marfil hover:bg-marfil/15 transition-colors cursor-pointer",
					children: /* @__PURE__ */ (void 0)(X, { className: "h-5 w-5" }, void 0, false, {
						fileName: _jsxFileName$5,
						lineNumber: 446,
						columnNumber: 19
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$5,
					lineNumber: 440,
					columnNumber: 17
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$5,
				lineNumber: 433,
				columnNumber: 15
			}, this), /* @__PURE__ */ (void 0)("div", {
				className: "relative aspect-[9/13] w-full overflow-hidden bg-black",
				children: [
					/* @__PURE__ */ (void 0)("img", {
						src: activeTab === "look" ? "/assets/look-1-BtzlJXQk.jpg" : "/assets/look-4-DfRd_Vjj.jpg",
						alt: reel.video_title,
						className: "h-full w-full object-cover transition-all duration-700"
					}, void 0, false, {
						fileName: _jsxFileName$5,
						lineNumber: 452,
						columnNumber: 17
					}, this),
					/* @__PURE__ */ (void 0)("div", { className: "absolute inset-0 bg-gradient-to-t from-chocolate via-transparent to-black/40 pointer-events-none" }, void 0, false, {
						fileName: _jsxFileName$5,
						lineNumber: 458,
						columnNumber: 17
					}, this),
					/* @__PURE__ */ (void 0)("div", {
						className: "absolute top-4 right-4 flex flex-col gap-2.5 z-20",
						children: [/* @__PURE__ */ (void 0)("button", {
							type: "button",
							onClick: () => setIsMuted(!isMuted),
							"aria-label": isMuted ? "Activar audio" : "Silenciar",
							className: "grid h-10 w-10 place-items-center rounded-full bg-chocolate/70 backdrop-blur-md text-marfil hover:bg-chocolate transition-colors border border-marfil/20 cursor-pointer",
							children: isMuted ? /* @__PURE__ */ (void 0)(VolumeX, { className: "h-4 w-4" }, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 469,
								columnNumber: 23
							}, this) : /* @__PURE__ */ (void 0)(Volume2, { className: "h-4 w-4 text-terracota" }, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 471,
								columnNumber: 23
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 462,
							columnNumber: 19
						}, this), /* @__PURE__ */ (void 0)("button", {
							type: "button",
							onClick: () => setIsPlaying(!isPlaying),
							"aria-label": isPlaying ? "Pausar" : "Reproducir",
							className: "grid h-10 w-10 place-items-center rounded-full bg-chocolate/70 backdrop-blur-md text-marfil hover:bg-chocolate transition-colors border border-marfil/20 cursor-pointer",
							children: isPlaying ? /* @__PURE__ */ (void 0)(Pause, { className: "h-4 w-4" }, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 482,
								columnNumber: 23
							}, this) : /* @__PURE__ */ (void 0)(Play, { className: "h-4 w-4 fill-marfil" }, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 484,
								columnNumber: 23
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 475,
							columnNumber: 19
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$5,
						lineNumber: 461,
						columnNumber: 17
					}, this),
					/* @__PURE__ */ (void 0)("div", {
						className: "absolute top-4 left-4 z-20 flex gap-2",
						children: [/* @__PURE__ */ (void 0)("button", {
							type: "button",
							onClick: () => setActiveTab("look"),
							className: `notch-frame-sm px-3 py-1 text-xs font-semibold tracking-wider transition-all cursor-pointer ${activeTab === "look" ? "bg-terracota text-marfil" : "bg-chocolate/80 text-nude border border-marfil/20"}`,
							children: "Silueta"
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 491,
							columnNumber: 19
						}, this), /* @__PURE__ */ (void 0)("button", {
							type: "button",
							onClick: () => setActiveTab("detalles"),
							className: `notch-frame-sm px-3 py-1 text-xs font-semibold tracking-wider transition-all cursor-pointer ${activeTab === "detalles" ? "bg-terracota text-marfil" : "bg-chocolate/80 text-nude border border-marfil/20"}`,
							children: "Textura"
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 502,
							columnNumber: 19
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$5,
						lineNumber: 490,
						columnNumber: 17
					}, this),
					/* @__PURE__ */ (void 0)("div", {
						className: "absolute inset-x-0 bottom-0 p-5 z-20",
						children: [
							/* @__PURE__ */ (void 0)("div", {
								className: "h-1 w-full bg-marfil/25 rounded-full overflow-hidden mb-4",
								children: /* @__PURE__ */ (void 0)("div", {
									className: "h-full bg-terracota transition-all duration-200",
									style: { width: `${progress}%` }
								}, void 0, false, {
									fileName: _jsxFileName$5,
									lineNumber: 518,
									columnNumber: 21
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 517,
								columnNumber: 19
							}, this),
							/* @__PURE__ */ (void 0)("div", {
								className: "flex items-start justify-between gap-4",
								children: /* @__PURE__ */ (void 0)("div", { children: [
									/* @__PURE__ */ (void 0)("p", {
										className: "eyebrow text-terracota text-[11px] font-bold",
										children: "✦ INSTAGRAM REEL · 2026 ✦"
									}, void 0, false, {
										fileName: _jsxFileName$5,
										lineNumber: 526,
										columnNumber: 23
									}, this),
									/* @__PURE__ */ (void 0)("h4", {
										className: "font-display text-2xl font-medium text-marfil mt-1",
										children: reel.video_title
									}, void 0, false, {
										fileName: _jsxFileName$5,
										lineNumber: 529,
										columnNumber: 23
									}, this),
									/* @__PURE__ */ (void 0)("p", {
										className: "text-xs text-nude/80 font-light mt-1 max-w-[280px]",
										children: reel.video_description
									}, void 0, false, {
										fileName: _jsxFileName$5,
										lineNumber: 532,
										columnNumber: 23
									}, this)
								] }, void 0, true, {
									fileName: _jsxFileName$5,
									lineNumber: 525,
									columnNumber: 21
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 524,
								columnNumber: 19
							}, this),
							/* @__PURE__ */ (void 0)("div", {
								className: "mt-4 pt-3 border-t border-marfil/15 flex items-center justify-between",
								children: [/* @__PURE__ */ (void 0)("a", {
									href: "https://instagram.com/yei.apparel",
									target: "_blank",
									rel: "noopener noreferrer",
									className: "font-mono text-xs text-terracota hover:text-marfil transition-colors inline-flex items-center gap-1",
									children: [/* @__PURE__ */ (void 0)(Instagram, { className: "h-3.5 w-3.5" }, void 0, false, {
										fileName: _jsxFileName$5,
										lineNumber: 545,
										columnNumber: 23
									}, this), /* @__PURE__ */ (void 0)("span", { children: "@yei.apparel" }, void 0, false, {
										fileName: _jsxFileName$5,
										lineNumber: 546,
										columnNumber: 23
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$5,
									lineNumber: 539,
									columnNumber: 21
								}, this), /* @__PURE__ */ (void 0)(Link, {
									to: "/tienda",
									onClick: onClose,
									className: "btn-yei notch-frame-sm bg-terracota text-marfil hover:bg-terracota/90 text-xs px-4 py-2 font-semibold tracking-wider inline-flex items-center gap-1.5",
									children: [/* @__PURE__ */ (void 0)("span", { children: "Ver tienda" }, void 0, false, {
										fileName: _jsxFileName$5,
										lineNumber: 554,
										columnNumber: 23
									}, this), /* @__PURE__ */ (void 0)(ArrowRight, { className: "h-3 w-3" }, void 0, false, {
										fileName: _jsxFileName$5,
										lineNumber: 555,
										columnNumber: 23
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$5,
									lineNumber: 549,
									columnNumber: 21
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$5,
								lineNumber: 538,
								columnNumber: 19
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$5,
						lineNumber: 516,
						columnNumber: 17
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$5,
				lineNumber: 451,
				columnNumber: 15
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName$5,
			lineNumber: 425,
			columnNumber: 13
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$5,
		lineNumber: 424,
		columnNumber: 11
	}, this)] }, void 0, true, {
		fileName: _jsxFileName$5,
		lineNumber: 414,
		columnNumber: 9
	}, this) }, void 0, false, {
		fileName: _jsxFileName$5,
		lineNumber: 412,
		columnNumber: 5
	}, this);
}
var _jsxFileName$4 = "/root/app/code/src/components/yei/GeometricDivider.tsx";
function GeometricDivider({ variant = "diamonds", className = "" }) {
	if (variant === "diamonds") return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: `relative flex items-center justify-center py-6 overflow-hidden ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "h-[1.5px] flex-1 bg-gradient-to-r from-transparent via-chocolate/20 to-chocolate/40" }, void 0, false, {
				fileName: _jsxFileName$4,
				lineNumber: 18,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mx-4 flex items-center gap-2 text-terracota",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "h-1 w-1 rotate-45 bg-chocolate/30" }, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 22,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "h-2 w-2 rotate-45 border border-chocolate/40 bg-marfil" }, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 23,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "relative flex items-center justify-center",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "h-3.5 w-3.5 rotate-45 bg-terracota shadow-sm" }, void 0, false, {
							fileName: _jsxFileName$4,
							lineNumber: 25,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute h-1.5 w-1.5 rotate-45 bg-marfil" }, void 0, false, {
							fileName: _jsxFileName$4,
							lineNumber: 26,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$4,
						lineNumber: 24,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "h-2 w-2 rotate-45 border border-chocolate/40 bg-marfil" }, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 28,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "h-1 w-1 rotate-45 bg-chocolate/30" }, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 29,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$4,
				lineNumber: 21,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "h-[1.5px] flex-1 bg-gradient-to-l from-transparent via-chocolate/20 to-chocolate/40" }, void 0, false, {
				fileName: _jsxFileName$4,
				lineNumber: 33,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$4,
		lineNumber: 14,
		columnNumber: 7
	}, this);
	if (variant === "stepped") return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: `relative flex items-center justify-center py-8 overflow-hidden ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "h-[1px] flex-1 bg-chocolate/15" }, void 0, false, {
				fileName: _jsxFileName$4,
				lineNumber: 43,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mx-5 flex items-center gap-1.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "h-2 w-2 border-t-2 border-l-2 border-chocolate/40" }, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 45,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "h-3.5 w-3.5 border border-terracota rotate-45 bg-marfil flex items-center justify-center",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "h-1.5 w-1.5 bg-terracota" }, void 0, false, {
							fileName: _jsxFileName$4,
							lineNumber: 47,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 46,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex flex-col gap-0.5 items-center px-1",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "h-1 w-5 bg-chocolate/30" }, void 0, false, {
							fileName: _jsxFileName$4,
							lineNumber: 50,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "h-1 w-2.5 bg-terracota" }, void 0, false, {
							fileName: _jsxFileName$4,
							lineNumber: 51,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$4,
						lineNumber: 49,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "h-3.5 w-3.5 border border-terracota rotate-45 bg-marfil flex items-center justify-center",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "h-1.5 w-1.5 bg-terracota" }, void 0, false, {
							fileName: _jsxFileName$4,
							lineNumber: 54,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 53,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "h-2 w-2 border-b-2 border-r-2 border-chocolate/40" }, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 56,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$4,
				lineNumber: 44,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "h-[1px] flex-1 bg-chocolate/15" }, void 0, false, {
				fileName: _jsxFileName$4,
				lineNumber: 58,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$4,
		lineNumber: 40,
		columnNumber: 7
	}, this);
	if (variant === "asymmetric") return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: `relative w-full py-8 flex items-center justify-between px-4 sm:px-10 ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "h-2.5 w-2.5 rotate-45 bg-chocolate" }, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 69,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "h-1.5 w-10 bg-chocolate/30" }, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 70,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "h-1 w-3 bg-terracota" }, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 71,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$4,
				lineNumber: 68,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex items-center gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "h-1 w-8 sm:w-24 bg-gradient-to-r from-transparent to-chocolate/30" }, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 75,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex items-center gap-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "h-1.5 w-1.5 rotate-45 bg-terracota" }, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 77,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "h-3 w-3 rotate-45 border-2 border-chocolate bg-marfil" }, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 78,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "h-1.5 w-1.5 rotate-45 bg-terracota" }, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 79,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$4,
						lineNumber: 76,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "h-1 w-8 sm:w-24 bg-gradient-to-l from-transparent to-chocolate/30" }, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 81,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$4,
				lineNumber: 74,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "h-1 w-3 bg-terracota" }, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 85,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "h-1.5 w-10 bg-chocolate/30" }, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 86,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "h-2.5 w-2.5 rotate-45 bg-chocolate" }, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 87,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$4,
				lineNumber: 84,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$4,
		lineNumber: 65,
		columnNumber: 7
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: `relative flex items-center justify-center py-7 overflow-hidden ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "h-[1px] flex-1 bg-gradient-to-r from-transparent to-chocolate/25" }, void 0, false, {
				fileName: _jsxFileName$4,
				lineNumber: 98,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mx-4 flex items-center gap-2 text-chocolate",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "font-mono text-[10px] tracking-[0.3em] text-terracota font-bold",
					children: "✦ YEI · ATELIER ✦"
				}, void 0, false, {
					fileName: _jsxFileName$4,
					lineNumber: 100,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$4,
				lineNumber: 99,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "h-[1px] flex-1 bg-gradient-to-l from-transparent to-chocolate/25" }, void 0, false, {
				fileName: _jsxFileName$4,
				lineNumber: 104,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$4,
		lineNumber: 95,
		columnNumber: 5
	}, this);
}
var _jsxFileName$3 = "/root/app/code/src/components/yei/TextRevealBlur.tsx";
var CharComponent = ({ char, index, progress, charMetrics, totalWidth, blur }) => {
	const filter = useTransform(progress, (p) => {
		if (charMetrics.length === 0 || !charMetrics[index]) return `blur(${blur}px)`;
		const currentX = p * totalWidth;
		const charCenter = (charMetrics[index].left + charMetrics[index].right) / 2;
		const distance = Math.abs(currentX - charCenter);
		const maxDistance = totalWidth / 2;
		return `blur(${Math.max(0, blur * (1 - distance / maxDistance))}px)`;
	});
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.span, {
		style: {
			display: "inline-block",
			filter
		},
		children: char
	}, void 0, false, {
		fileName: _jsxFileName$3,
		lineNumber: 88,
		columnNumber: 5
	}, void 0);
};
var TextRevealBlur = ({ prefix = "Text Reveal", texts = [
	"First Text",
	"Second Text",
	"Third Text"
], font, color, prefixColor, wipeColor = "white", wipeBackground = "transparent", revealColor = "white", revealBackground = "transparent", blobSize = 600, blobPosition = -600, blur = 6, transition = {
	duration: 1.5,
	delay: 0,
	ease: "easeInOut"
}, style, className }) => {
	const [currentTextIndex, setCurrentTextIndex] = (0, import_react.useState)(0);
	const progress = useMotionValue(0);
	const containerRef = (0, import_react.useRef)(null);
	const textRef = (0, import_react.useRef)(null);
	const [charMetrics, setCharMetrics] = (0, import_react.useState)([]);
	const [totalWidth, setTotalWidth] = (0, import_react.useState)(0);
	const animationRef = (0, import_react.useRef)(null);
	(0, import_react.useLayoutEffect)(() => {
		if (textRef.current) {
			const chars = textRef.current.children;
			let width = 0;
			const metrics = [];
			for (let i = 0; i < chars.length; i++) {
				const rect = chars[i].getBoundingClientRect();
				metrics.push({
					left: width,
					right: width + rect.width
				});
				width += rect.width;
			}
			setCharMetrics(metrics);
			setTotalWidth(width);
		}
	}, [currentTextIndex, texts]);
	const xPosition = useTransform(progress, [0, 1], [blobPosition - blobSize / 2, totalWidth + Math.abs(blobPosition) - blobSize / 2]);
	const startAnimation = (0, import_react.useCallback)(() => {
		progress.set(0);
		if (animationRef.current) animationRef.current.stop();
		animationRef.current = animate(progress, 1, {
			duration: transition.duration,
			delay: transition.delay,
			ease: transition.ease,
			onComplete: () => {
				setTimeout(() => {
					setCurrentTextIndex((prev) => (prev + 1) % texts.length);
				}, 1e3);
			}
		});
	}, [
		progress,
		transition,
		texts.length
	]);
	(0, import_react.useEffect)(() => {
		startAnimation();
		return () => {
			if (animationRef.current) animationRef.current.stop();
		};
	}, [startAnimation, currentTextIndex]);
	const currentTextChars = (0, import_react.useMemo)(() => {
		return texts[currentTextIndex].split("");
	}, [texts, currentTextIndex]);
	const maskImage = useTransform(xPosition, (x) => `radial-gradient(circle ${blobSize / 2}px at ${x}px 50%, transparent 20%, black 100%)`);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: containerRef,
		className,
		style: {
			display: "inline-flex",
			alignItems: "center",
			color,
			...font,
			...style
		},
		children: [prefix && /* @__PURE__ */ (void 0)("span", {
			style: {
				marginRight: "0.25em",
				color: prefixColor || color
			},
			children: prefix
		}, void 0, false, {
			fileName: _jsxFileName$3,
			lineNumber: 207,
			columnNumber: 9
		}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			style: { position: "relative" },
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				ref: textRef,
				style: {
					display: "inline-block",
					whiteSpace: "pre",
					color: revealColor,
					backgroundColor: revealBackground,
					padding: "0 0.1em"
				},
				children: currentTextChars.map((char, index) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CharComponent, {
					char,
					index,
					progress,
					charMetrics,
					totalWidth,
					blur
				}, `${currentTextIndex}-${index}`, false, {
					fileName: _jsxFileName$3,
					lineNumber: 228,
					columnNumber: 13
				}, void 0))
			}, void 0, false, {
				fileName: _jsxFileName$3,
				lineNumber: 217,
				columnNumber: 9
			}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.span, {
				style: {
					position: "absolute",
					left: 0,
					top: 0,
					display: "inline-block",
					whiteSpace: "pre",
					color: wipeColor,
					backgroundColor: wipeBackground,
					padding: "0 0.1em",
					WebkitMaskImage: maskImage,
					maskImage,
					pointerEvents: "none"
				},
				"aria-hidden": "true",
				children: currentTextChars.map((char, index) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					style: { display: "inline-block" },
					children: char
				}, `wipe-${index}`, false, {
					fileName: _jsxFileName$3,
					lineNumber: 256,
					columnNumber: 13
				}, void 0))
			}, void 0, false, {
				fileName: _jsxFileName$3,
				lineNumber: 239,
				columnNumber: 9
			}, void 0)]
		}, void 0, true, {
			fileName: _jsxFileName$3,
			lineNumber: 216,
			columnNumber: 7
		}, void 0)]
	}, void 0, true, {
		fileName: _jsxFileName$3,
		lineNumber: 195,
		columnNumber: 5
	}, void 0);
};
var _jsxFileName$2 = "/root/app/code/src/components/yei/CurvedMarquee.tsx";
var MAX_SPEED = 800;
function CurvedLoop({ text = "Originkit", font = {
	fontFamily: "Inter",
	fontWeight: 400,
	fontSize: 64,
	lineHeight: "1.5em",
	letterSpacing: "1px",
	textAlign: "left"
}, color = "#FFFFFF", direction = "right", baseVelocity = 35, curveAmount = -400, gap = 12, draggable = true, dragIntensity = 10, fade = true, fadePercent = 12, style, className }) {
	const measureRef = (0, import_react.useRef)(null);
	const tspansRef = (0, import_react.useRef)([]);
	const pathRef = (0, import_react.useRef)(null);
	const [pathLength, setPathLength] = (0, import_react.useState)(0);
	const [textWidth, setTextWidth] = (0, import_react.useState)(0);
	const staticId = (0, import_react.useMemo)(() => {
		const propsString = `${text}-${curveAmount}-${direction}-${baseVelocity}`;
		let hash = 0;
		for (let i = 0; i < propsString.length; i++) {
			const char = propsString.charCodeAt(i);
			hash = (hash << 5) - hash + char;
			hash = hash & hash;
		}
		return Math.abs(hash).toString(36);
	}, [
		text,
		curveAmount,
		direction,
		baseVelocity
	]);
	const pathId = `curve-${staticId}`;
	const fadeGradientId = `fadeGradient-${staticId}`;
	const fadeMaskId = `fadeMask-${staticId}`;
	const pathD = `M-100,400 Q720,${400 + curveAmount} 1540,400`;
	const isDragging = (0, import_react.useRef)(false);
	const dragVelocity = (0, import_react.useRef)(0);
	const effectiveVelocity = baseVelocity / 100 * MAX_SPEED;
	const actualBaseVelocity = direction === "left" ? -effectiveVelocity : effectiveVelocity;
	const dragFactor = dragIntensity * .1;
	const gapPx = (gap + 1) * 10;
	const processedText = (0, import_react.useMemo)(() => {
		return text.trim();
	}, [text]);
	const spacing = textWidth + gapPx;
	(0, import_react.useEffect)(() => {
		if (measureRef.current) setTextWidth(measureRef.current.getComputedTextLength());
	}, [
		text,
		font,
		color,
		direction,
		baseVelocity,
		curveAmount,
		gap,
		draggable,
		dragIntensity,
		fade,
		fadePercent
	]);
	(0, import_react.useEffect)(() => {
		if (pathRef.current) setPathLength(pathRef.current.getTotalLength());
	}, [curveAmount]);
	const calculatedRepeats = spacing > 0 ? Math.ceil(pathLength / spacing) + 2 : 0;
	const ready = pathLength > 0 && spacing > 0;
	(0, import_react.useEffect)(() => {
		if (!ready) return;
		let raf = 0;
		let last = performance_default.now();
		const tick = (now) => {
			const delta = now - last;
			last = now;
			const spans = tspansRef.current;
			if (spans.length > 0) {
				const maxX = (spans.length - 1) * spacing;
				if (isDragging.current) {
					for (const tspan of spans) {
						if (!tspan) continue;
						let x = parseFloat(tspan.getAttribute("x") || "0");
						x += dragVelocity.current;
						if (x < -spacing) x = maxX;
						if (x > maxX) x = -spacing;
						tspan.setAttribute("x", x.toString());
					}
					dragVelocity.current *= .9;
					if (Math.abs(dragVelocity.current) < .01) dragVelocity.current = 0;
				} else {
					let moveBy = actualBaseVelocity * (delta / 1e3);
					moveBy += dragVelocity.current;
					if (Math.abs(dragVelocity.current) > .01) dragVelocity.current *= .96;
					else dragVelocity.current = 0;
					for (const tspan of spans) {
						if (!tspan) continue;
						let x = parseFloat(tspan.getAttribute("x") || "0");
						x += moveBy;
						if (x < -spacing) x = maxX;
						if (x > maxX) x = -spacing;
						tspan.setAttribute("x", x.toString());
					}
				}
			}
			raf = requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(raf);
	}, [
		ready,
		spacing,
		actualBaseVelocity
	]);
	const lastPointerPosition = (0, import_react.useRef)({
		x: 0,
		y: 0
	});
	const handlePointerDown = (e) => {
		if (!draggable) return;
		e.currentTarget.setPointerCapture(e.pointerId);
		e.currentTarget.style.cursor = "grabbing";
		isDragging.current = true;
		lastPointerPosition.current = {
			x: e.clientX,
			y: e.clientY
		};
		dragVelocity.current = 0;
	};
	const handlePointerMove = (e) => {
		if (!draggable) return;
		if (!isDragging.current) return;
		const currentPosition = {
			x: e.clientX,
			y: e.clientY
		};
		const deltaX = currentPosition.x - lastPointerPosition.current.x;
		dragVelocity.current = deltaX * dragFactor;
		lastPointerPosition.current = currentPosition;
	};
	const handlePointerUp = (e) => {
		if (!draggable) return;
		e.currentTarget.releasePointerCapture(e.pointerId);
		e.currentTarget.style.cursor = "grab";
		isDragging.current = false;
	};
	const cursorStyle = draggable ? isDragging.current ? "grabbing" : "grab" : "default";
	const fadeStart = `${fadePercent}%`;
	const fadeEnd = `${100 - fadePercent}%`;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className,
		style: {
			visibility: ready ? "visible" : "hidden",
			width: "100%",
			display: "flex",
			alignItems: "center",
			justifyContent: "center",
			...style
		},
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
			viewBox: "0 0 1440 800",
			style: {
				userSelect: "none",
				width: "100%",
				aspectRatio: "1440 / 800",
				overflow: "visible",
				display: "block",
				fill: color,
				fontFamily: font.fontFamily,
				fontSize: font.fontSize,
				letterSpacing: font.letterSpacing,
				lineHeight: font.lineHeight
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("text", {
					ref: measureRef,
					xmlSpace: "preserve",
					style: {
						visibility: "hidden",
						opacity: 0,
						pointerEvents: "none",
						cursor: cursorStyle
					},
					children: processedText
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 235,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("defs", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
					ref: pathRef,
					id: pathId,
					d: pathD,
					fill: "none",
					stroke: "transparent"
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 248,
					columnNumber: 11
				}, this), fade && /* @__PURE__ */ (void 0)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (void 0)("linearGradient", {
					id: fadeGradientId,
					x1: "0%",
					y1: "0%",
					x2: "100%",
					y2: "0%",
					children: [
						/* @__PURE__ */ (void 0)("stop", {
							offset: "0%",
							stopColor: "white",
							stopOpacity: "0"
						}, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 264,
							columnNumber: 17
						}, this),
						/* @__PURE__ */ (void 0)("stop", {
							offset: fadeStart,
							stopColor: "white",
							stopOpacity: "1"
						}, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 265,
							columnNumber: 17
						}, this),
						/* @__PURE__ */ (void 0)("stop", {
							offset: fadeEnd,
							stopColor: "white",
							stopOpacity: "1"
						}, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 266,
							columnNumber: 17
						}, this),
						/* @__PURE__ */ (void 0)("stop", {
							offset: "100%",
							stopColor: "white",
							stopOpacity: "0"
						}, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 267,
							columnNumber: 17
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$2,
					lineNumber: 257,
					columnNumber: 15
				}, this), /* @__PURE__ */ (void 0)("mask", {
					id: fadeMaskId,
					children: /* @__PURE__ */ (void 0)("rect", {
						width: "100%",
						height: "100%",
						fill: `url(#${fadeGradientId})`
					}, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 270,
						columnNumber: 17
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 269,
					columnNumber: 15
				}, this)] }, void 0, true, {
					fileName: _jsxFileName$2,
					lineNumber: 256,
					columnNumber: 13
				}, this)] }, void 0, true, {
					fileName: _jsxFileName$2,
					lineNumber: 247,
					columnNumber: 9
				}, this),
				ready && /* @__PURE__ */ (void 0)("text", {
					fontWeight: font.fontWeight,
					xmlSpace: "preserve",
					mask: fade ? `url(#${fadeMaskId})` : void 0,
					onPointerDown: handlePointerDown,
					onPointerMove: handlePointerMove,
					onPointerUp: handlePointerUp,
					onPointerCancel: handlePointerUp,
					children: /* @__PURE__ */ (void 0)("textPath", {
						href: `#${pathId}`,
						xmlSpace: "preserve",
						children: Array.from({ length: calculatedRepeats }).map((_, i) => /* @__PURE__ */ (void 0)("tspan", {
							x: i * spacing,
							ref: (el) => {
								if (el) tspansRef.current[i] = el;
							},
							children: processedText
						}, i, false, {
							fileName: _jsxFileName$2,
							lineNumber: 291,
							columnNumber: 17
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 289,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 280,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName$2,
			lineNumber: 220,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$2,
		lineNumber: 209,
		columnNumber: 5
	}, this);
}
var _jsxFileName$1 = "/root/app/code/src/components/yei/CountdownCTA.tsx";
var CountdownCTA = () => {
	const [timeLeft, setTimeLeft] = (0, import_react.useState)({
		days: 14,
		hours: 0,
		minutes: 0,
		seconds: 0
	});
	(0, import_react.useEffect)(() => {
		const targetDate = /* @__PURE__ */ new Date();
		targetDate.setDate(targetDate.getDate() + 14);
		const interval = setInterval(() => {
			const now = /* @__PURE__ */ new Date();
			const difference = targetDate.getTime() - now.getTime();
			if (difference <= 0) {
				clearInterval(interval);
				setTimeLeft({
					days: 0,
					hours: 0,
					minutes: 0,
					seconds: 0
				});
				return;
			}
			setTimeLeft({
				days: Math.floor(difference / 864e5),
				hours: Math.floor(difference / 36e5 % 24),
				minutes: Math.floor(difference / 1e3 / 60 % 60),
				seconds: Math.floor(difference / 1e3 % 60)
			});
		}, 1e3);
		return () => clearInterval(interval);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
		className: "bg-chocolate text-nude pt-12 pb-24 lg:pb-32 relative overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "absolute inset-0 opacity-5 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay pointer-events-none" }, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 45,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "absolute inset-0 z-0 opacity-40 pointer-events-none flex items-start justify-center pt-10 overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CurvedLoop, {
					text: "YEI APPAREL",
					font: {
						fontFamily: "var(--font-display)",
						fontWeight: 500,
						fontSize: 140,
						lineHeight: "1em",
						letterSpacing: "4px",
						textAlign: "center"
					},
					color: "var(--terracota)",
					baseVelocity: 15,
					curveAmount: -200,
					gap: 15,
					style: {
						height: "500px",
						minHeight: "auto",
						maxWidth: "1500px",
						width: "100%",
						margin: "0 auto"
					}
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 49,
					columnNumber: 9
				}, void 0)
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 48,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mx-auto max-w-[1500px] px-5 relative z-10 flex flex-col items-center text-center",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Reveal, {
					className: "flex flex-col items-center text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "eyebrow text-terracota font-bold tracking-[0.2em] mb-4",
							children: "✦ PRÓXIMO LANZAMIENTO ✦"
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 75,
							columnNumber: 11
						}, void 0),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
							className: "font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl text-marfil mb-12 max-w-5xl uppercase leading-[0.9]",
							children: [
								"Nueva ",
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("br", {}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 80,
									columnNumber: 19
								}, void 0),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "italic text-terracota",
									children: "Colección"
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 81,
									columnNumber: 13
								}, void 0)
							]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 79,
							columnNumber: 11
						}, void 0),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex gap-2 sm:gap-4 md:gap-8 lg:gap-12 text-marfil mb-16",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "flex flex-col items-center",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										className: "font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl tabular-nums",
										children: String(timeLeft.days).padStart(2, "0")
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 86,
										columnNumber: 15
									}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										className: "text-[10px] sm:text-xs md:text-sm tracking-[0.2em] uppercase mt-2 text-nude/70",
										children: "Días"
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 89,
										columnNumber: 15
									}, void 0)]
								}, void 0, true, {
									fileName: _jsxFileName$1,
									lineNumber: 85,
									columnNumber: 13
								}, void 0),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-terracota opacity-50",
									children: ":"
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 93,
									columnNumber: 13
								}, void 0),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "flex flex-col items-center",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										className: "font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl tabular-nums",
										children: String(timeLeft.hours).padStart(2, "0")
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 97,
										columnNumber: 15
									}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										className: "text-[10px] sm:text-xs md:text-sm tracking-[0.2em] uppercase mt-2 text-nude/70",
										children: "Horas"
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 100,
										columnNumber: 15
									}, void 0)]
								}, void 0, true, {
									fileName: _jsxFileName$1,
									lineNumber: 96,
									columnNumber: 13
								}, void 0),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-terracota opacity-50",
									children: ":"
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 104,
									columnNumber: 13
								}, void 0),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "flex flex-col items-center",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										className: "font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl tabular-nums",
										children: String(timeLeft.minutes).padStart(2, "0")
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 108,
										columnNumber: 15
									}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										className: "text-[10px] sm:text-xs md:text-sm tracking-[0.2em] uppercase mt-2 text-nude/70",
										children: "Minutos"
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 111,
										columnNumber: 15
									}, void 0)]
								}, void 0, true, {
									fileName: _jsxFileName$1,
									lineNumber: 107,
									columnNumber: 13
								}, void 0),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-terracota opacity-50 hidden sm:block",
									children: ":"
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 115,
									columnNumber: 13
								}, void 0),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "flex-col items-center hidden sm:flex",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										className: "font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl tabular-nums",
										children: String(timeLeft.seconds).padStart(2, "0")
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 119,
										columnNumber: 15
									}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										className: "text-[10px] sm:text-xs md:text-sm tracking-[0.2em] uppercase mt-2 text-nude/70",
										children: "Segundos"
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 122,
										columnNumber: 15
									}, void 0)]
								}, void 0, true, {
									fileName: _jsxFileName$1,
									lineNumber: 118,
									columnNumber: 13
								}, void 0)
							]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 84,
							columnNumber: 11
						}, void 0),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
							className: "group relative overflow-hidden bg-marfil text-chocolate px-8 py-5 flex items-center gap-3 transition-transform hover:scale-105 active:scale-95 notch-frame",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "relative z-10 font-medium tracking-wide uppercase text-sm",
									children: "Notificarme"
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 129,
									columnNumber: 13
								}, void 0),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ArrowRight, { className: "relative z-10 w-4 h-4 transition-transform group-hover:translate-x-1" }, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 132,
									columnNumber: 13
								}, void 0),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "absolute inset-0 bg-terracota translate-y-full transition-transform duration-300 group-hover:translate-y-0" }, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 133,
									columnNumber: 13
								}, void 0)
							]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 128,
							columnNumber: 11
						}, void 0)
					]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 74,
					columnNumber: 9
				}, void 0)
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 73,
				columnNumber: 7
			}, void 0)
		]
	}, void 0, true, {
		fileName: _jsxFileName$1,
		lineNumber: 43,
		columnNumber: 5
	}, void 0);
};
var _jsxFileName = "/root/app/code/src/routes/index.tsx?tsr-split=component";
var look1 = "https://cdn.builder.io/api/v1/image/assets%2Fd593854069c14b2bb2cc8227c9adc563%2Ffda4d2ea1ec14fcf869a672d641d7312";
var look2 = "https://cdn.builder.io/api/v1/image/assets%2Fd593854069c14b2bb2cc8227c9adc563%2Fe971106feede496790aff380a0ade18e";
var look3 = "https://cdn.builder.io/api/v1/image/assets%2Fd593854069c14b2bb2cc8227c9adc563%2F5cb4c41d07f045f1a742af0faa6f0f67";
var look4 = "https://cdn.builder.io/api/v1/image/assets%2Fd593854069c14b2bb2cc8227c9adc563%2F7ef7a4c87fc04b579889504ee4b4704a";
var look5 = "https://cdn.builder.io/api/v1/image/assets%2Fd593854069c14b2bb2cc8227c9adc563%2F6d1252fd68ab4fbfb27fea53a4e493e9";
var story = "https://cdn.builder.io/api/v1/image/assets%2Fd593854069c14b2bb2cc8227c9adc563%2Fc2c432fe02094f5f8e37358b3e0bef51";
function Home() {
	const carousel = (0, import_react.useRef)(null);
	const [email, setEmail] = (0, import_react.useState)("");
	const [subscribed, setSubscribed] = (0, import_react.useState)(false);
	const [copied, setCopied] = (0, import_react.useState)(false);
	const [expandedImage, setExpandedImage] = (0, import_react.useState)(null);
	const scrollBy = (dir) => {
		if (!carousel.current) return;
		const cardWidth = carousel.current.firstElementChild?.clientWidth ?? 320;
		carousel.current.scrollBy({
			left: dir * (cardWidth + 24),
			behavior: "smooth"
		});
	};
	const handleSubscribe = async (e) => {
		e.preventDefault();
		if (email.trim()) {
			if (supabase) try {
				await supabase.from("newsletter").insert([{ email: email.trim() }]);
			} catch (error) {
				console.error("Error saving email to supabase", error);
			}
			setSubscribed(true);
		}
	};
	const copyCoupon = () => {
		navigator.clipboard.writeText("YEI15");
		setCopied(true);
		setTimeout(() => setCopied(false), 2e3);
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
			className: "relative min-h-[92vh] overflow-hidden bg-nude",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion$1.img, {
					initial: { scale: 1.05 },
					animate: { scale: 1 },
					transition: {
						duration: 1.6,
						ease: [
							.16,
							1,
							.3,
							1
						]
					},
					src: heroImage,
					alt: "Campaña YEI New Collection 2026",
					width: 1600,
					height: 2e3,
					className: "absolute inset-0 h-full w-full object-cover object-center"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 68,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "absolute inset-0 bg-marfil/10" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 76,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "relative mx-auto flex min-h-[92vh] max-w-[1500px] flex-col justify-end items-center pb-16 pt-32 px-5 lg:pb-24 lg:px-10",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion$1.div, {
						initial: {
							opacity: 0,
							y: 30
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							duration: .9,
							delay: .2,
							ease: [
								.16,
								1,
								.3,
								1
							]
						},
						className: "text-center",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
							to: "/tienda",
							className: "btn-yei notch-frame-sm bg-chocolate text-marfil hover:bg-chocolate/90 shadow-2xl transition-all font-medium text-xs lg:text-sm px-9 py-4",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: "Descubrir colección" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 91,
								columnNumber: 15
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ArrowRight, { className: "h-4 w-4 text-terracota" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 92,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 90,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 79,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 78,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 67,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Marquee, {}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 99,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "bg-nude px-5",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GeometricDivider, { variant: "diamonds" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 103,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 102,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
			className: "relative overflow-hidden bg-nude px-4 py-16 sm:px-6 lg:px-10 lg:py-24",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "pointer-events-none absolute -right-24 top-1/3 h-96 w-96 rotate-45 border border-chocolate/10 bg-chocolate/[0.02]" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 111,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mx-auto max-w-[1500px]",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Reveal, {
					className: "text-center max-w-3xl mx-auto",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "inline-flex items-center gap-2 notch-frame-sm bg-chocolate/10 px-4 py-1.5 text-terracota mb-3",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Sparkles, { className: "h-3.5 w-3.5" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 116,
								columnNumber: 15
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "eyebrow text-xs tracking-widest font-bold",
								children: "✦ Selección Emblemática ✦"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 117,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 115,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
							className: "font-display text-4xl leading-[0.95] sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl text-chocolate font-medium",
							children: [
								"Lo más destacado de",
								" ",
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "italic text-terracota font-normal block sm:inline",
									children: "esta colección"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 124,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 122,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mt-5 text-sm sm:text-base text-chocolate/80 font-light max-w-xl mx-auto",
							children: "Toca o haz clic en cualquier fotografía para expandirla en alta resolución y explorar el patronaje anatómico y las fibras nobles."
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 129,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 114,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mt-14 sm:mt-16 grid gap-6 sm:gap-8 lg:grid-cols-[1fr_1.12fr_1fr] items-start",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "grid gap-6 sm:gap-8",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(EditorialTile, {
								img: look1,
								name: "Vestido Satín Eterno",
								slug: "vestido-satin-eterno",
								price: "$380.000 COP",
								category: "Vestido de Noche",
								description: "Confeccionado en satín de alto gramaje con caída líquida y escote geométrico.",
								ratio: "aspect-[3/4.2] sm:aspect-[3/4.4]",
								badge: "Edición 01",
								tilt: "left",
								onExpand: () => setExpandedImage({
									img: look1,
									name: "Vestido Satín Eterno",
									slug: "vestido-satin-eterno",
									price: "$380.000 COP",
									category: "Vestido de Noche",
									description: "Confeccionado en satín de alto gramaje con caída líquida y escote geométrico. Silueta ajustada al bies."
								})
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 139,
								columnNumber: 15
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(EditorialTile, {
								img: look4,
								name: "Camisa Seda Marfil",
								slug: "camisa-seda-marfil",
								price: "$290.000 COP",
								category: "Sastrería & Seda",
								description: "Seda 100% natural en tono marfil con cuello estructurado y botones en tono a juego.",
								ratio: "aspect-[3/4.2] sm:aspect-[3/4.4]",
								delay: 80,
								onExpand: () => setExpandedImage({
									img: look4,
									name: "Camisa Seda Marfil",
									slug: "camisa-seda-marfil",
									price: "$290.000 COP",
									category: "Sastrería & Seda",
									description: "Seda 100% natural en tono marfil con cuello estructurado y botones en tono a juego."
								})
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 147,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 138,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "grid gap-6 sm:gap-8 lg:-translate-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(EditorialTile, {
								img: look2,
								name: "Top Tejido Terracota",
								slug: "top-tejido-terracota",
								price: "$220.000 COP",
								category: "Prenda de Punto",
								description: "Tejido fino en punto Milano en color terracota de textura envolvente y diseño de autor.",
								ratio: "aspect-[3/4.4] sm:aspect-[3/4.6]",
								badge: "Pieza Icónica",
								delay: 140,
								isCenter: true,
								onExpand: () => setExpandedImage({
									img: look2,
									name: "Top Tejido Terracota",
									slug: "top-tejido-terracota",
									price: "$220.000 COP",
									category: "Prenda de Punto",
									description: "Tejido fino en punto Milano en color terracota de textura envolvente y diseño de autor."
								})
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 159,
								columnNumber: 15
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(EditorialTile, {
								img: story,
								name: "Drapeado Atelier Terracota",
								slug: "top-tejido-terracota",
								price: "$310.000 COP",
								category: "Detalle de Confección",
								description: "Acabados a mano en satín pesado y costuras anatómicas pulidas al milímetro.",
								ratio: "aspect-[3/4.4] sm:aspect-[3/4.6]",
								badge: "Atelier Bogotá",
								delay: 180,
								isCenter: true,
								onExpand: () => setExpandedImage({
									img: story,
									name: "Drapeado Atelier Terracota",
									slug: "top-tejido-terracota",
									price: "$310.000 COP",
									category: "Detalle de Confección",
									description: "Acabados a mano en satín pesado y costuras anatómicas pulidas al milímetro."
								})
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 167,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 158,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "grid gap-6 sm:gap-8",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(EditorialTile, {
								img: look3,
								name: "Madrileño",
								slug: "blazer-chocolate-atelier",
								price: "$150.000 COP",
								category: "Sastrería de Autor",
								description: "Estructura anatómica con hombreras suaves y forro en satín tono café tostado.",
								ratio: "aspect-[3/4.2] sm:aspect-[3/4.4]",
								delay: 220,
								onExpand: () => setExpandedImage({
									img: look3,
									name: "Madrileño",
									slug: "blazer-chocolate-atelier",
									price: "$150.000 COP",
									category: "Sastrería de Autor",
									description: "Estructura anatómica con hombreras suaves y forro en satín tono café tostado."
								})
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 179,
								columnNumber: 15
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(EditorialTile, {
								img: look5,
								name: "Vestido Noche Tinta",
								slug: "vestido-noche-tinta",
								price: "$390.000 COP",
								category: "Alta Noche",
								description: "Vestido midi en color tinta profunda con espalda descubierta y drapeado artesanal.",
								ratio: "aspect-[3/4.2] sm:aspect-[3/4.4]",
								badge: "Serie Limitada",
								delay: 280,
								tilt: "right",
								onExpand: () => setExpandedImage({
									img: look5,
									name: "Vestido Noche Tinta",
									slug: "vestido-noche-tinta",
									price: "$390.000 COP",
									category: "Alta Noche",
									description: "Vestido midi en color tinta profunda con espalda descubierta y drapeado artesanal."
								})
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 187,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 178,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 136,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 113,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 109,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "bg-marfil px-5",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GeometricDivider, { variant: "stepped" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 202,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 201,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
			className: "bg-marfil px-5 py-16 lg:px-10 lg:py-24",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mx-auto max-w-[1500px]",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex flex-col sm:flex-row sm:items-end justify-between gap-6",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "eyebrow text-terracota font-bold",
							children: "✦ Piezas Favoritas ✦"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 212,
							columnNumber: 15
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
							className: "mt-2 font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-chocolate font-medium overflow-hidden",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TextRevealBlur, {
								prefix: "LO MÁS",
								texts: [
									"BUSCADO",
									"COMPRADO",
									"VENDIDO"
								],
								color: "var(--chocolate)",
								prefixColor: "var(--chocolate)",
								revealColor: "var(--marfil)",
								revealBackground: "#9b4f42",
								wipeColor: "var(--chocolate)",
								wipeBackground: "var(--marfil)",
								blobSize: 150,
								blobPosition: -100
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 216,
								columnNumber: 17
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 215,
							columnNumber: 15
						}, this)] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 211,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
								onClick: () => scrollBy(-1),
								"aria-label": "Anterior",
								className: "grid h-12 w-12 place-items-center bg-nude/80 text-chocolate hover:bg-nude active:scale-95 transition-all notch-frame-sm cursor-pointer shadow-sm border border-chocolate/10",
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ChevronLeft, {
									className: "h-5 w-5",
									strokeWidth: 1.6
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 221,
									columnNumber: 17
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 220,
								columnNumber: 15
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
								onClick: () => scrollBy(1),
								"aria-label": "Siguiente",
								className: "grid h-12 w-12 place-items-center bg-nude/80 text-chocolate hover:bg-nude active:scale-95 transition-all notch-frame-sm cursor-pointer shadow-sm border border-chocolate/10",
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ChevronRight, {
									className: "h-5 w-5",
									strokeWidth: 1.6
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 224,
									columnNumber: 17
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 223,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 219,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 210,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						ref: carousel,
						className: "mt-14 flex snap-x snap-mandatory gap-8 overflow-x-auto pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
						children: products.map((p, idx) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "w-[80vw] shrink-0 snap-start sm:w-[46vw] lg:w-[calc((100%-6rem)/4)]",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Reveal, {
								delay: idx * 100,
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ProductCard, { product: p }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 232,
									columnNumber: 19
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 231,
								columnNumber: 17
							}, this)
						}, p.slug, false, {
							fileName: _jsxFileName,
							lineNumber: 230,
							columnNumber: 39
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 229,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Reveal, {
						className: "mt-20 text-center",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
							to: "/tienda",
							className: "group inline-block",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "eyebrow text-terracota",
								children: "✦ ¿Quieres ver más? ✦"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 239,
								columnNumber: 15
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "mt-3 font-display text-4xl italic transition-colors duration-500 group-hover:text-terracota lg:text-6xl text-chocolate",
								children: "Ver el catálogo completo"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 240,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 238,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 237,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 209,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 208,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "bg-nude/40 px-5",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GeometricDivider, { variant: "asymmetric" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 250,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 249,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(InstagramSection, {}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 256,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CountdownCTA, {}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 259,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "bg-nude px-5",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GeometricDivider, { variant: "diamonds" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 263,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 262,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
			className: "relative overflow-hidden bg-nude px-5 py-20 lg:px-10 lg:py-28 text-chocolate",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mx-auto max-w-[1300px]",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "notch-frame bg-chocolate/15 p-[2px] shadow-xl",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "notch-frame bg-marfil p-8 lg:p-16 border border-chocolate/10",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "grid items-center gap-12 lg:grid-cols-12 lg:gap-16",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "lg:col-span-6",
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Reveal, { children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "inline-flex items-center gap-2 notch-frame-sm bg-chocolate/10 px-4 py-1.5 text-terracota mb-3",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Tag, { className: "h-3.5 w-3.5" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 279,
											columnNumber: 23
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "eyebrow text-xs tracking-[0.3em] font-bold",
											children: "✦ CÍRCULO PRIVADO ATELIER ✦"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 280,
											columnNumber: 23
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 278,
										columnNumber: 21
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
										className: "mt-3 font-display text-4xl leading-[0.95] text-chocolate md:text-5xl lg:text-7xl xl:text-8xl font-medium",
										children: [
											"Únete & recibe ",
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("br", { className: "hidden sm:block" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 286,
												columnNumber: 38
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
												className: "italic text-terracota font-normal",
												children: "15% de cortesía"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 287,
												columnNumber: 23
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 285,
										columnNumber: 21
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "mt-5 text-base leading-relaxed text-chocolate/80 lg:text-lg font-light max-w-md",
										children: "Suscríbete a nuestra correspondencia privada para obtener tu beneficio de bienvenida en tu primera compra, invitaciones a preventas y lanzamientos exclusivos."
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 292,
										columnNumber: 21
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "mt-8 flex flex-wrap gap-4 text-xs lg:text-sm font-mono",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "notch-frame-sm bg-chocolate/5 px-5 py-2.5 text-chocolate border border-chocolate/10 font-bold",
											children: "✦ 15% OFF INMEDIATO"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 299,
											columnNumber: 23
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "notch-frame-sm bg-chocolate/5 px-5 py-2.5 text-chocolate border border-chocolate/10 font-bold",
											children: "✦ PREVENTAS PRIVÉ"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 302,
											columnNumber: 23
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 298,
										columnNumber: 21
									}, this)
								] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 277,
									columnNumber: 19
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 276,
								columnNumber: 17
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "lg:col-span-6 mt-10 lg:mt-0",
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Reveal, {
									delay: 140,
									children: !subscribed ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "notch-frame-sm bg-nude/60 p-6 sm:p-10 border border-chocolate/15 shadow-sm",
										children: [
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
												className: "label-xs text-chocolate/70 mb-4 tracking-widest uppercase text-xs font-semibold",
												children: "Ingresa tu correo para desbloquear el beneficio:"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 313,
												columnNumber: 25
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("form", {
												onSubmit: handleSubscribe,
												className: "flex flex-col gap-3.5 sm:flex-row",
												children: [
													/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("label", {
														htmlFor: "newsletter-email",
														className: "sr-only",
														children: "Correo electrónico"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 317,
														columnNumber: 27
													}, this),
													/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", {
														id: "newsletter-email",
														type: "email",
														required: true,
														value: email,
														onChange: (e) => setEmail(e.target.value),
														placeholder: "tu.email@ejemplo.com",
														className: "w-full notch-frame-sm border border-chocolate/20 bg-marfil px-5 py-4 text-sm lg:text-base text-chocolate placeholder:text-chocolate/45 outline-none transition-all focus:border-terracota focus:bg-marfil sm:flex-1"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 320,
														columnNumber: 27
													}, this),
													/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
														type: "submit",
														className: "btn-yei notch-frame-sm shrink-0 bg-chocolate text-marfil hover:bg-chocolate/90 shadow-lg px-8 py-4 font-semibold tracking-widest text-xs lg:text-sm cursor-pointer",
														children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: "Canjear" }, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 322,
															columnNumber: 29
														}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ArrowRight, { className: "h-4 w-4 text-terracota" }, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 323,
															columnNumber: 29
														}, this)]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 321,
														columnNumber: 27
													}, this)
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 316,
												columnNumber: 25
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
												className: "mt-4 text-xs text-chocolate/60 font-light",
												children: "Al suscribirte aceptas recibir novedades editoriales de YEI. Puedes darte de baja en cualquier momento."
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 326,
												columnNumber: 25
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 312,
										columnNumber: 36
									}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "notch-frame-sm bg-marfil p-6 sm:p-10 border-2 border-terracota/50 shadow-md",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
											className: "flex items-center gap-3 text-chocolate",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
												className: "grid h-9 w-9 place-items-center bg-terracota text-marfil notch-frame-sm",
												children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Check, { className: "h-5 w-5 stroke-[2.5]" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 333,
													columnNumber: 29
												}, this)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 332,
												columnNumber: 27
											}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
												className: "font-display text-2xl text-chocolate font-medium",
												children: "¡Bienvenida al Círculo YEI!"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 336,
												columnNumber: 29
											}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
												className: "text-sm text-chocolate/75",
												children: "Tu código de cortesía está listo para aplicarse:"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 339,
												columnNumber: 29
											}, this)] }, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 335,
												columnNumber: 27
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 331,
											columnNumber: 25
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
											className: "mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 notch-frame-sm bg-nude/70 p-5 border border-dashed border-terracota",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
												className: "eyebrow text-terracota text-xs font-bold",
												children: "CÓDIGO DE BIENVENIDA:"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 347,
												columnNumber: 29
											}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
												className: "font-mono text-3xl font-bold tracking-widest text-chocolate mt-1",
												children: "YEI15"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 350,
												columnNumber: 29
											}, this)] }, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 346,
												columnNumber: 27
											}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
												type: "button",
												onClick: copyCoupon,
												className: "btn-yei notch-frame-sm bg-chocolate text-marfil hover:bg-chocolate/90 px-7 py-3 text-xs lg:text-sm font-bold cursor-pointer",
												children: copied ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Check, { className: "h-4 w-4 text-terracota" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 356,
													columnNumber: 33
												}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: "¡Copiado!" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 357,
													columnNumber: 33
												}, this)] }, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 355,
													columnNumber: 39
												}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Copy, { className: "h-4 w-4" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 359,
													columnNumber: 33
												}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: "Copiar cupón" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 360,
													columnNumber: 33
												}, this)] }, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 358,
													columnNumber: 37
												}, this)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 354,
												columnNumber: 27
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 345,
											columnNumber: 25
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 330,
										columnNumber: 32
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 311,
									columnNumber: 19
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 310,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 274,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 273,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 272,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 270,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 269,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ImageLightboxModal, {
			item: expandedImage,
			onClose: () => setExpandedImage(null)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 374,
			columnNumber: 7
		}, this)
	] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 63,
		columnNumber: 10
	}, this);
}
function EditorialTile({ img, name, slug, price, category, description, ratio, badge, delay = 0, tilt, isCenter = false, onExpand }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Reveal, {
		delay,
		className: "h-full",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			onClick: onExpand,
			className: `group relative block h-full overflow-hidden notch-frame bg-marfil shadow-lg transition-all duration-500 hover:shadow-2xl cursor-pointer ${tilt === "left" ? "sm:-rotate-1 hover:rotate-0" : tilt === "right" ? "sm:rotate-1 hover:rotate-0" : ""}`,
			children: [
				badge && /* @__PURE__ */ (void 0)("div", {
					className: "absolute top-3.5 left-3.5 z-20 notch-frame-sm bg-chocolate/90 backdrop-blur-md px-3.5 py-1 text-[10px] font-mono tracking-widest text-marfil border border-marfil/20 shadow-md",
					children: badge
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 408,
					columnNumber: 19
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "absolute top-3.5 right-3.5 z-20 notch-frame-sm bg-marfil/90 backdrop-blur-md p-2 text-chocolate shadow-md transition-transform group-hover:scale-110",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Maximize2, { className: "h-4 w-4 text-terracota" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 414,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 413,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
					src: img,
					alt: name,
					loading: "lazy",
					width: 1e3,
					height: 1400,
					className: `${ratio} w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.04]`
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 418,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "absolute inset-0 bg-gradient-to-t from-chocolate/90 via-chocolate/30 to-transparent opacity-80 sm:opacity-0 transition-opacity duration-500 sm:group-hover:opacity-100" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 421,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "absolute inset-x-0 bottom-0 p-5 sm:p-7 text-marfil sm:translate-y-2 sm:opacity-0 transition-all duration-500 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 flex flex-col justify-end",
					children: [
						category && /* @__PURE__ */ (void 0)("span", {
							className: "eyebrow text-terracota text-[11px] font-bold",
							children: category
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 425,
							columnNumber: 24
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: `font-display font-medium leading-tight ${isCenter ? "text-2xl sm:text-4xl" : "text-xl sm:text-3xl"}`,
							children: name
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 428,
							columnNumber: 11
						}, this),
						price && /* @__PURE__ */ (void 0)("span", {
							className: "font-mono text-xs sm:text-sm font-semibold text-nude/90 mt-1",
							children: price
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 431,
							columnNumber: 21
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mt-3 flex items-center justify-between border-t border-marfil/20 pt-3",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "label-xs inline-flex items-center gap-1.5 text-terracota text-xs tracking-widest font-bold",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Eye, { className: "h-3.5 w-3.5" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 437,
									columnNumber: 15
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: "Tocar para expandir" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 438,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 436,
								columnNumber: 13
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
								to: "/producto/$slug",
								params: { slug },
								onClick: (e) => e.stopPropagation(),
								className: "notch-frame-sm bg-terracota text-marfil px-3 py-1 text-[11px] font-mono tracking-wider hover:bg-terracota/90 transition-colors",
								children: "Ver ficha"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 440,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 435,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 424,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 406,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 405,
		columnNumber: 10
	}, this);
}
function ImageLightboxModal({ item, onClose }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AnimatePresence, { children: item && /* @__PURE__ */ (void 0)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (void 0)(motion$1.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		onClick: onClose,
		className: "fixed inset-0 z-[100] bg-chocolate/85 backdrop-blur-lg",
		"aria-hidden": "true"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 460,
		columnNumber: 11
	}, this), /* @__PURE__ */ (void 0)("div", {
		className: "fixed inset-0 z-[110] flex items-center justify-center p-3 sm:p-6 lg:p-8 pointer-events-none",
		children: /* @__PURE__ */ (void 0)(motion$1.div, {
			initial: {
				scale: .92,
				opacity: 0,
				y: 20
			},
			animate: {
				scale: 1,
				opacity: 1,
				y: 0
			},
			exit: {
				scale: .92,
				opacity: 0,
				y: 20
			},
			transition: {
				duration: .35,
				ease: [
					.16,
					1,
					.3,
					1
				]
			},
			className: "pointer-events-auto relative w-full max-w-5xl max-h-[92vh] overflow-y-auto notch-frame bg-marfil text-chocolate shadow-2xl border border-chocolate/20",
			children: [/* @__PURE__ */ (void 0)("div", {
				className: "sticky top-0 z-20 flex items-center justify-between px-5 py-3.5 bg-marfil/95 backdrop-blur-md border-b border-chocolate/15",
				children: [/* @__PURE__ */ (void 0)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (void 0)("span", { className: "h-2 w-2 rotate-45 bg-terracota" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 489,
						columnNumber: 19
					}, this), /* @__PURE__ */ (void 0)("span", {
						className: "font-mono text-xs tracking-widest text-chocolate font-bold uppercase",
						children: [item.category, " · YEI COLECCIÓN"]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 490,
						columnNumber: 19
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 488,
					columnNumber: 17
				}, this), /* @__PURE__ */ (void 0)("button", {
					type: "button",
					onClick: onClose,
					"aria-label": "Cerrar vista expandida",
					className: "grid h-9 w-9 place-items-center notch-frame-sm bg-chocolate/10 text-chocolate hover:bg-chocolate hover:text-marfil transition-colors cursor-pointer",
					children: /* @__PURE__ */ (void 0)(X, { className: "h-5 w-5" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 495,
						columnNumber: 19
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 494,
					columnNumber: 17
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 487,
				columnNumber: 15
			}, this), /* @__PURE__ */ (void 0)("div", {
				className: "grid lg:grid-cols-12 gap-6 p-4 sm:p-8 items-center",
				children: [/* @__PURE__ */ (void 0)("div", {
					className: "lg:col-span-7 flex justify-center",
					children: /* @__PURE__ */ (void 0)("div", {
						className: "relative notch-frame bg-chocolate/10 p-[2px] w-full max-w-md lg:max-w-none shadow-xl",
						children: /* @__PURE__ */ (void 0)("div", {
							className: "notch-frame overflow-hidden bg-nude",
							children: /* @__PURE__ */ (void 0)("img", {
								src: item.img,
								alt: item.name,
								className: "w-full max-h-[65vh] object-cover sm:object-contain object-center"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 505,
								columnNumber: 23
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 504,
							columnNumber: 21
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 503,
						columnNumber: 19
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 502,
					columnNumber: 17
				}, this), /* @__PURE__ */ (void 0)("div", {
					className: "lg:col-span-5 flex flex-col justify-between h-full",
					children: [/* @__PURE__ */ (void 0)("div", { children: [
						/* @__PURE__ */ (void 0)("span", {
							className: "eyebrow text-terracota text-xs font-bold tracking-[0.25em]",
							children: "✦ ALTA COSTURA YEI ✦"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 513,
							columnNumber: 21
						}, this),
						/* @__PURE__ */ (void 0)("h3", {
							className: "mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-chocolate leading-tight",
							children: item.name
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 516,
							columnNumber: 21
						}, this),
						/* @__PURE__ */ (void 0)("p", {
							className: "mt-3 font-mono text-xl sm:text-2xl font-bold text-terracota",
							children: item.price
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 519,
							columnNumber: 21
						}, this),
						/* @__PURE__ */ (void 0)("p", {
							className: "mt-5 text-sm sm:text-base text-chocolate/85 font-light leading-relaxed",
							children: item.description
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 523,
							columnNumber: 21
						}, this),
						/* @__PURE__ */ (void 0)("div", {
							className: "mt-6 space-y-2.5 border-t border-b border-chocolate/15 py-4 font-mono text-xs text-chocolate/80",
							children: [
								/* @__PURE__ */ (void 0)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (void 0)("span", { children: "✦ DISPONIBILIDAD:" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 530,
										columnNumber: 25
									}, this), /* @__PURE__ */ (void 0)("span", {
										className: "font-bold text-chocolate",
										children: "Serie Limitada"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 531,
										columnNumber: 25
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 529,
									columnNumber: 23
								}, this),
								/* @__PURE__ */ (void 0)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (void 0)("span", { children: "✦ TALLAS:" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 536,
										columnNumber: 25
									}, this), /* @__PURE__ */ (void 0)("span", {
										className: "font-bold text-chocolate",
										children: "XS · S · M · L"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 537,
										columnNumber: 25
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 535,
									columnNumber: 23
								}, this),
								/* @__PURE__ */ (void 0)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (void 0)("span", { children: "✦ ENVÍO:" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 542,
										columnNumber: 25
									}, this), /* @__PURE__ */ (void 0)("span", {
										className: "font-bold text-terracota",
										children: "Gratuito a todo el país"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 543,
										columnNumber: 25
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 541,
									columnNumber: 23
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 528,
							columnNumber: 21
						}, this)
					] }, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 512,
						columnNumber: 19
					}, this), /* @__PURE__ */ (void 0)("div", {
						className: "mt-8 flex flex-col sm:flex-row gap-3.5",
						children: /* @__PURE__ */ (void 0)(Link, {
							to: "/producto/$slug",
							params: { slug: item.slug },
							onClick: onClose,
							className: "btn-yei notch-frame-sm bg-chocolate text-marfil hover:bg-chocolate/90 flex-1 py-4 text-xs font-bold tracking-widest text-center justify-center cursor-pointer shadow-md",
							children: [/* @__PURE__ */ (void 0)(ShoppingBag, { className: "h-4 w-4 text-terracota" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 555,
								columnNumber: 23
							}, this), /* @__PURE__ */ (void 0)("span", { children: "Ver Ficha y Comprar" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 556,
								columnNumber: 23
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 552,
							columnNumber: 21
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 551,
						columnNumber: 19
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 511,
					columnNumber: 17
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 500,
				columnNumber: 15
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 470,
			columnNumber: 13
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 469,
		columnNumber: 11
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 458,
		columnNumber: 16
	}, this) }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 457,
		columnNumber: 10
	}, this);
}
//#endregion
export { Home as component };
