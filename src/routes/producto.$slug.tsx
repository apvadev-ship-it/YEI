import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Heart, ArrowRight, Check } from "lucide-react";
import { formatPrice, getProductBySlug, products } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { ProductCard } from "@/components/yei/ProductCard";
import { Reveal } from "@/components/yei/Reveal";
import { motion } from "motion/react";

export const Route = createFileRoute("/producto/$slug")({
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
          content: `${p?.name}: ${p?.description ?? "Moda femenina contemporánea."}`,
        },
        { property: "og:title", content: `${p?.name} — YEI` },
        {
          property: "og:description",
          content: p?.description ?? "Moda femenina contemporánea.",
        },
        { property: "og:image", content: p?.images[0] },
      ],
      scripts: [
        {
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
              availability: "https://schema.org/InStock",
            },
          }),
        },
      ],
    };
  },
  component: ProductoDetalle,
});

function ProductoDetalle() {
  const { product } = Route.useLoaderData();
  const { add } = useCart();
  const [size, setSize] = useState(product.sizes[1] ?? product.sizes[0] ?? "M");
  const [color, setColor] = useState(product.colors[0]?.name ?? "Marfil");
  const [added, setAdded] = useState(false);

  const related = products.filter((p) => p.slug !== product.slug).slice(0, 3);

  const handleAddToCart = () => {
    add({
      slug: product.slug,
      name: product.name,
      image: product.images[0]!,
      price: product.price,
      size,
      color,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="bg-marfil">
      <div className="px-5 pb-24 pt-36 lg:px-10 lg:pt-48">
        <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
            {product.images.map((img, i) => (
              <div
                key={i}
                className="notch-frame bg-chocolate/10 p-[1px] shadow-sm"
              >
                <img
                  src={img}
                  alt={`${product.name} — vista ${i + 1}`}
                  loading={i === 0 ? "eager" : "lazy"}
                  width={900}
                  height={1200}
                  className="notch-frame w-full bg-nude object-cover"
                />
              </div>
            ))}
          </div>

          <div className="lg:sticky lg:top-28 lg:h-fit">
            <nav className="label-xs text-muted-foreground text-xs">
              <Link
                to="/tienda"
                className="link-underline text-chocolate font-medium"
              >
                Tienda
              </Link>{" "}
              / {product.category}
            </nav>
            <h1 className="mt-5 font-display text-5xl leading-[0.95] lg:text-7xl text-chocolate font-medium">
              {product.name}
            </h1>
            <p className="mt-4 font-display text-3xl lg:text-4xl text-terracota font-medium">
              {formatPrice(product.price)}
            </p>
            <p className="mt-6 max-w-lg text-base lg:text-lg leading-relaxed text-chocolate/80 font-light">
              {product.description}
            </p>

            <div className="mt-10">
              <p className="label-xs text-xs font-semibold text-chocolate">
                Talla seleccionada:{" "}
                <span className="text-terracota">{size}</span>
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`min-w-14 border px-5 py-2.5 text-xs lg:text-sm font-semibold tracking-[0.2em] transition-colors duration-300 notch-frame-sm cursor-pointer ${
                      size === s
                        ? "border-chocolate bg-chocolate text-marfil shadow-sm"
                        : "border-border hover:border-chocolate text-chocolate"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <p className="label-xs text-xs font-semibold text-chocolate">
                Color · <span className="text-terracota">{color}</span>
              </p>
              <div className="mt-3 flex gap-3.5 items-center">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    aria-label={c.name}
                    title={c.name}
                    onClick={() => setColor(c.name)}
                    className={`h-9 w-9 rounded-full border transition-all duration-300 cursor-pointer ${
                      color === c.name
                        ? "scale-110 ring-2 ring-chocolate ring-offset-2"
                        : "border-border hover:scale-105"
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleAddToCart}
              className={`btn-yei notch-frame-sm mt-10 w-full text-xs lg:text-sm py-4 active:scale-[0.99] shadow-lg transition-all font-semibold tracking-[0.22em] ${
                added
                  ? "bg-terracota text-marfil"
                  : "bg-chocolate text-marfil hover:bg-chocolate/90"
              }`}
            >
              {added ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>¡Añadido a tu bolsa!</span>
                </>
              ) : (
                <span>Añadir al carrito</span>
              )}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="label-xs mt-5 flex w-full items-center justify-center gap-2 text-muted-foreground hover:text-terracota transition-colors text-xs"
            >
              <Heart className="h-4 w-4" strokeWidth={1.4} /> Agregar a
              favoritos
            </motion.button>

            <dl className="mt-12 divide-y divide-border border-y border-border text-sm lg:text-base">
              {[
                [
                  "Envíos",
                  "Despacho prioritario en 24–48 h. Gratis desde $300.000.",
                ],
                [
                  "Cambios y devoluciones",
                  "30 días para cambios en tienda física y online con guía prepagada.",
                ],
                [
                  "Guía de tallas",
                  "Fit regular estilizado. Si dudas entre dos, elige tu talla habitual.",
                ],
                ["Disponibilidad", "En stock en Atelier · Serie limitada 2026"],
              ].map(([t, d]) => (
                <div key={t} className="py-4.5">
                  <dt className="label-xs text-xs font-semibold text-chocolate">
                    {t}
                  </dt>
                  <dd className="mt-1 text-chocolate/80 font-light">{d}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <section className="mx-auto mt-28 max-w-[1500px] border-t border-border pt-20">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-4xl lg:text-6xl text-chocolate font-medium">
              Completa el look
            </h2>
            <Link
              to="/tienda"
              className="link-underline text-xs lg:text-sm tracking-[0.22em] uppercase font-semibold text-terracota hover:text-chocolate transition-colors hidden sm:inline-flex items-center gap-1.5"
            >
              <span>Ver catálogo</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={i * 70}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
