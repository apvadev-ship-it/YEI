import { createFileRoute } from "@tanstack/react-router";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/yei/ProductCard";
import { Reveal } from "@/components/yei/Reveal";
import { Marquee } from "@/components/yei/Marquee";

export const Route = createFileRoute("/tienda")({
  head: () => ({
    meta: [
      { title: "Catálogo YEI — Colección 2026 de moda femenina" },
      {
        name: "description",
        content:
          "Explora el catálogo completo de YEI: vestidos, tops y sastrería femenina de la colección 2026.",
      },
      { property: "og:title", content: "Catálogo YEI — Colección 2026" },
      {
        property: "og:description",
        content:
          "Vestidos, tops y sastrería femenina de elegancia contemporánea.",
      },
      { property: "og:url", content: "/tienda" },
    ],
    links: [{ rel: "canonical", href: "/tienda" }],
  }),
  component: Tienda,
});

function Tienda() {
  return (
    <div className="bg-marfil">
      <section className="px-5 pb-16 pt-36 lg:px-10 lg:pt-48">
        <div className="mx-auto max-w-[1500px]">
          <p className="eyebrow text-terracota text-xs lg:text-sm">
            ✦ Colección 2026 ✦
          </p>
          <h1 className="mt-4 font-display text-6xl leading-[0.95] lg:text-8xl xl:text-9xl text-chocolate font-medium">
            El catálogo <span className="italic text-terracota">completo</span>
          </h1>
          <p className="mt-6 max-w-lg text-base lg:text-xl leading-relaxed text-chocolate/80 font-light">
            Piezas producidas en series cortas, con telas nobles y patronaje
            propio. Confección contemporánea de alta costura.
          </p>
        </div>
      </section>

      <Marquee />

      <section className="px-5 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto grid max-w-[1500px] gap-x-10 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <Reveal key={p.slug} delay={i * 70}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
