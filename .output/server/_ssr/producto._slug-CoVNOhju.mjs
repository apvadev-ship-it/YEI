import { r as getProductBySlug } from "./products-DiVwB7vp.mjs";
import { j as notFound, m as createFileRoute, p as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/producto._slug-CoVNOhju.js
var $$splitComponentImporter = () => import("./producto._slug-C_crWAtM.mjs");
var Route = createFileRoute("/producto/$slug")({
	loader: ({ params }) => {
		const product = getProductBySlug(params.slug);
		if (!product) throw notFound();
		return { product };
	},
	head: ({ loaderData }) => {
		const p = loaderData?.product;
		return {
			meta: [
				{ title: `${p?.name ?? "Producto"} — YEI` },
				{
					name: "description",
					content: `${p?.name}: ${p?.description ?? "Moda femenina contemporánea."}`
				},
				{
					property: "og:title",
					content: `${p?.name} — YEI`
				},
				{
					property: "og:description",
					content: p?.description ?? "Moda femenina contemporánea."
				},
				{
					property: "og:image",
					content: p?.images[0]
				}
			],
			scripts: [{
				type: "application/ld+json",
				children: JSON.stringify({
					"@context": "https://schema.org/",
					"@type": "Product",
					name: p?.name,
					image: p?.images,
					description: p?.description,
					offers: {
						"@type": "Offer",
						priceCurrency: "COP",
						price: p?.price,
						availability: "https://schema.org/InStock"
					}
				})
			}]
		};
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
