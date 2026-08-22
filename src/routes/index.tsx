import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Check,
  Copy,
  ArrowRight,
  Sparkles,
  Tag,
  Maximize2,
  X,
  Eye,
  ShoppingBag,
} from "lucide-react";
import { heroImage, products, formatPrice } from "@/lib/products";
import { Marquee } from "@/components/yei/Marquee";
import { Reveal } from "@/components/yei/Reveal";
import { InstagramSection } from "@/components/yei/InstagramSection";
import { ProductCard } from "@/components/yei/ProductCard";
import { GeometricDivider } from "@/components/yei/GeometricDivider";
import TextRevealBlur from "@/components/yei/TextRevealBlur";
import Smooth3DSlideshow from "@/components/yei/Smooth3DSlideshow";
import { CountdownCTA } from "@/components/yei/CountdownCTA";
import { motion, AnimatePresence } from "motion/react";
const look1 =
  "https://cdn.builder.io/api/v1/image/assets%2Fd593854069c14b2bb2cc8227c9adc563%2Ffda4d2ea1ec14fcf869a672d641d7312";
const look2 =
  "https://cdn.builder.io/api/v1/image/assets%2Fd593854069c14b2bb2cc8227c9adc563%2Fe971106feede496790aff380a0ade18e";
const look3 =
  "https://cdn.builder.io/api/v1/image/assets%2Fd593854069c14b2bb2cc8227c9adc563%2F5cb4c41d07f045f1a742af0faa6f0f67";
const look4 =
  "https://cdn.builder.io/api/v1/image/assets%2Fd593854069c14b2bb2cc8227c9adc563%2F7ef7a4c87fc04b579889504ee4b4704a";
const look5 =
  "https://cdn.builder.io/api/v1/image/assets%2Fd593854069c14b2bb2cc8227c9adc563%2F6d1252fd68ab4fbfb27fea53a4e493e9";
const story =
  "https://cdn.builder.io/api/v1/image/assets%2Fd593854069c14b2bb2cc8227c9adc563%2Fc2c432fe02094f5f8e37358b3e0bef51";
import { supabase } from "@/lib/supabase";

interface ExpandedImage {
  img: string;
  name: string;
  slug: string;
  price: string;
  category: string;
  description: string;
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "YEI APPAREL — Moda femenina de elegancia contemporánea" },
      {
        name: "description",
        content:
          "Descubre lo más destacado de la colección 2026 de YEI APPAREL. Sastrería y vestidos de satín diseñados con proporciones audaces y comodidad eterna.",
      },
      {
        property: "og:title",
        content: "YEI APPAREL — Moda femenina de elegancia contemporánea",
      },
      {
        property: "og:description",
        content:
          "Sastrería femenina y vestidos en series limitadas. Colección 2026 de YEI APPAREL.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  const carousel = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [expandedImage, setExpandedImage] = useState<ExpandedImage | null>(
    null,
  );

  const scrollBy = (dir: number) => {
    if (!carousel.current) return;
    const cardWidth = carousel.current.firstElementChild?.clientWidth ?? 320;
    carousel.current.scrollBy({
      left: dir * (cardWidth + 24),
      behavior: "smooth",
    });
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      if (supabase) {
        try {
          await supabase.from("newsletter").insert([{ email: email.trim() }]);
        } catch (error) {
          console.error("Error saving email to supabase", error);
        }
      }
      setSubscribed(true);
    }
  };

  const copyCoupon = () => {
    navigator.clipboard.writeText("YEI15");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      {/* ============================================================
          SECCIÓN 1: HERO PORTADA (Limpia sin textos no deseados)
          ============================================================ */}
      <section className="relative min-h-[92vh] overflow-hidden bg-nude">
        <motion.img
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          src={heroImage}
          alt="Campaña YEI New Collection 2026"
          width={1600}
          height={2000}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-marfil/10" />

        <div className="relative mx-auto flex min-h-[92vh] max-w-[1500px] flex-col justify-end items-center pb-16 pt-32 px-5 lg:pb-24 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-center"
          >
            <Link
              to="/tienda"
              className="btn-yei notch-frame-sm bg-chocolate text-marfil hover:bg-chocolate/90 shadow-2xl transition-all font-medium text-xs lg:text-sm px-9 py-4"
            >
              <span>Descubrir colección</span>
              <ArrowRight className="h-4 w-4 text-terracota" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* MARQUESINA DINÁMICA */}
      <Marquee />

      {/* TRANSICIÓN GEOMÉTRICA ELEGANTE */}
      <div className="bg-nude px-5">
        <GeometricDivider variant="diamonds" />
      </div>

      {/* ============================================================
          SECCIÓN 2: LO MÁS DESTACADO DE ESTA COLECCIÓN (Imágenes Grandes con Expansión al Click/Tap)
          ============================================================ */}
      <section className="relative overflow-hidden bg-nude px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        {/* Fondo con texturas geométricas sutiles */}
        <div className="pointer-events-none absolute -right-24 top-1/3 h-96 w-96 rotate-45 border border-chocolate/10 bg-chocolate/[0.02]" />

        <div className="mx-auto max-w-[1500px]">
          <Reveal className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 notch-frame-sm bg-chocolate/10 px-4 py-1.5 text-terracota mb-3">
              <Sparkles className="h-3.5 w-3.5" />
              <span className="eyebrow text-xs tracking-widest font-bold">
                ✦ Selección Emblemática ✦
              </span>
            </div>

            <h2 className="font-display text-4xl leading-[0.95] sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl text-chocolate font-medium">
              Lo más destacado de{" "}
              <span className="italic text-terracota font-normal block sm:inline">
                esta colección
              </span>
            </h2>

            <p className="mt-5 text-sm sm:text-base text-chocolate/80 font-light max-w-xl mx-auto">
              Toca o haz clic en cualquier fotografía para expandirla en alta
              resolución y explorar el patronaje anatómico y las fibras nobles.
            </p>
          </Reveal>

          {/* Grilla editorial con 3 columnas simétricas y centro destacado */}
          <div className="mt-14 sm:mt-16 grid gap-6 sm:gap-8 lg:grid-cols-[1fr_1.12fr_1fr] items-start">
            {/* Columna 1 (Izquierda) */}
            <div className="grid gap-6 sm:gap-8">
              <EditorialTile
                img={look1}
                name="Vestido Satín Eterno"
                slug="vestido-satin-eterno"
                price="$380.000 COP"
                category="Vestido de Noche"
                description="Confeccionado en satín de alto gramaje con caída líquida y escote geométrico."
                ratio="aspect-[3/4.2] sm:aspect-[3/4.4]"
                badge="Edición 01"
                tilt="left"
                onExpand={() =>
                  setExpandedImage({
                    img: look1,
                    name: "Vestido Satín Eterno",
                    slug: "vestido-satin-eterno",
                    price: "$380.000 COP",
                    category: "Vestido de Noche",
                    description:
                      "Confeccionado en satín de alto gramaje con caída líquida y escote geométrico. Silueta ajustada al bies.",
                  })
                }
              />
              <EditorialTile
                img={look4}
                name="Camisa Seda Marfil"
                slug="camisa-seda-marfil"
                price="$290.000 COP"
                category="Sastrería & Seda"
                description="Seda 100% natural en tono marfil con cuello estructurado y botones en tono a juego."
                ratio="aspect-[3/4.2] sm:aspect-[3/4.4]"
                delay={80}
                onExpand={() =>
                  setExpandedImage({
                    img: look4,
                    name: "Camisa Seda Marfil",
                    slug: "camisa-seda-marfil",
                    price: "$290.000 COP",
                    category: "Sastrería & Seda",
                    description:
                      "Seda 100% natural en tono marfil con cuello estructurado y botones en tono a juego.",
                  })
                }
              />
            </div>

            {/* Columna 2 (Central: Pieza ampliada + Pieza inferior para simetría perfecta) */}
            <div className="grid gap-6 sm:gap-8 lg:-translate-y-2">
              <EditorialTile
                img={look2}
                name="Top Tejido Terracota"
                slug="top-tejido-terracota"
                price="$220.000 COP"
                category="Prenda de Punto"
                description="Tejido fino en punto Milano en color terracota de textura envolvente y diseño de autor."
                ratio="aspect-[3/4.4] sm:aspect-[3/4.6]"
                badge="Pieza Icónica"
                delay={140}
                isCenter={true}
                onExpand={() =>
                  setExpandedImage({
                    img: look2,
                    name: "Top Tejido Terracota",
                    slug: "top-tejido-terracota",
                    price: "$220.000 COP",
                    category: "Prenda de Punto",
                    description:
                      "Tejido fino en punto Milano en color terracota de textura envolvente y diseño de autor.",
                  })
                }
              />
              <EditorialTile
                img={story}
                name="Drapeado Atelier Terracota"
                slug="top-tejido-terracota"
                price="$310.000 COP"
                category="Detalle de Confección"
                description="Acabados a mano en satín pesado y costuras anatómicas pulidas al milímetro."
                ratio="aspect-[3/4.4] sm:aspect-[3/4.6]"
                badge="Atelier Bogotá"
                delay={180}
                isCenter={true}
                onExpand={() =>
                  setExpandedImage({
                    img: story,
                    name: "Drapeado Atelier Terracota",
                    slug: "top-tejido-terracota",
                    price: "$310.000 COP",
                    category: "Detalle de Confección",
                    description:
                      "Acabados a mano en satín pesado y costuras anatómicas pulidas al milímetro.",
                  })
                }
              />
            </div>

            {/* Columna 3 (Derecha) */}
            <div className="grid gap-6 sm:gap-8">
              <EditorialTile
                img={look3}
                name="Blazer Chocolate Atelier"
                slug="blazer-chocolate-atelier"
                price="$460.000 COP"
                category="Sastrería de Autor"
                description="Estructura anatómica con hombreras suaves y forro en satín tono café tostado."
                ratio="aspect-[3/4.2] sm:aspect-[3/4.4]"
                delay={220}
                onExpand={() =>
                  setExpandedImage({
                    img: look3,
                    name: "Blazer Chocolate Atelier",
                    slug: "blazer-chocolate-atelier",
                    price: "$460.000 COP",
                    category: "Sastrería de Autor",
                    description:
                      "Estructura anatómica con hombreras suaves y forro en satín tono café tostado.",
                  })
                }
              />
              <EditorialTile
                img={look5}
                name="Vestido Noche Tinta"
                slug="vestido-noche-tinta"
                price="$390.000 COP"
                category="Alta Noche"
                description="Vestido midi en color tinta profunda con espalda descubierta y drapeado artesanal."
                ratio="aspect-[3/4.2] sm:aspect-[3/4.4]"
                badge="Serie Limitada"
                delay={280}
                tilt="right"
                onExpand={() =>
                  setExpandedImage({
                    img: look5,
                    name: "Vestido Noche Tinta",
                    slug: "vestido-noche-tinta",
                    price: "$390.000 COP",
                    category: "Alta Noche",
                    description:
                      "Vestido midi en color tinta profunda con espalda descubierta y drapeado artesanal.",
                  })
                }
              />
            </div>
          </div>
        </div>
      </section>

      {/* TRANSICIÓN GEOMÉTRICA ESCALONADA */}
      <div className="bg-marfil px-5">
        <GeometricDivider variant="stepped" />
      </div>

      {/* ============================================================
          SECCIÓN 3: LO MÁS COMPRADO (Carrusel y piezas favoritas)
          ============================================================ */}
      <section className="bg-marfil px-5 py-16 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[1500px]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <span className="eyebrow text-terracota font-bold">
                ✦ Piezas Favoritas ✦
              </span>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-chocolate font-medium overflow-hidden">
                <TextRevealBlur
                  prefix="LO MÁS"
                  texts={["BUSCADO", "COMPRADO", "VENDIDO"]}
                  color="var(--chocolate)"
                  prefixColor="var(--chocolate)"
                  revealColor="var(--marfil)"
                  revealBackground="#9b4f42"
                  wipeColor="var(--chocolate)"
                  wipeBackground="var(--marfil)"
                  blobSize={150}
                  blobPosition={-100}
                />
              </h2>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => scrollBy(-1)}
                aria-label="Anterior"
                className="grid h-12 w-12 place-items-center bg-nude/80 text-chocolate hover:bg-nude active:scale-95 transition-all notch-frame-sm cursor-pointer shadow-sm border border-chocolate/10"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={1.6} />
              </button>
              <button
                onClick={() => scrollBy(1)}
                aria-label="Siguiente"
                className="grid h-12 w-12 place-items-center bg-nude/80 text-chocolate hover:bg-nude active:scale-95 transition-all notch-frame-sm cursor-pointer shadow-sm border border-chocolate/10"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={1.6} />
              </button>
            </div>
          </div>

          <div
            ref={carousel}
            className="mt-14 flex snap-x snap-mandatory gap-8 overflow-x-auto pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {products.map((p, idx) => (
              <div
                key={p.slug}
                className="w-[80vw] shrink-0 snap-start sm:w-[46vw] lg:w-[calc((100%-6rem)/4)]"
              >
                <Reveal delay={idx * 100}>
                  <ProductCard product={p} />
                </Reveal>
              </div>
            ))}
          </div>

          <Reveal className="mt-20 text-center">
            <Link to="/tienda" className="group inline-block">
              <p className="eyebrow text-terracota">✦ ¿Quieres ver más? ✦</p>
              <p className="mt-3 font-display text-4xl italic transition-colors duration-500 group-hover:text-terracota lg:text-6xl text-chocolate">
                Ver el catálogo completo
              </p>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* TRANSICIÓN GEOMÉTRICA ASIMÉTRICA */}
      <div className="bg-nude/40 px-5">
        <GeometricDivider variant="asymmetric" />
      </div>

      {/* ============================================================
          SECCIÓN 4: INSTAGRAM Y REEL OFICIAL (@yei_atelier)
          ============================================================ */}
      <InstagramSection />

      {/* COUNTDOWN CTA SECTION */}
      <CountdownCTA />

      {/* TRANSICIÓN GEOMÉTRICA CON ROMBOS */}
      <div className="bg-nude px-5">
        <GeometricDivider variant="diamonds" />
      </div>

      {/* ============================================================
          SECCIÓN 5: CÍRCULO PRIVADO YEI (Fondo Claro/Nude #e8dad1 con marco geométrico)
          ============================================================ */}
      <section className="relative overflow-hidden bg-nude px-5 py-20 lg:px-10 lg:py-28 text-chocolate">
        <div className="mx-auto max-w-[1300px]">
          {/* Tarjeta con marco biselado geométrico y fondo claro refinado */}
          <div className="notch-frame bg-chocolate/15 p-[2px] shadow-xl">
            <div className="notch-frame bg-marfil p-8 lg:p-16 border border-chocolate/10">
              <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
                {/* Lado izquierdo */}
                <div className="lg:col-span-6">
                  <Reveal>
                    <div className="inline-flex items-center gap-2 notch-frame-sm bg-chocolate/10 px-4 py-1.5 text-terracota mb-3">
                      <Tag className="h-3.5 w-3.5" />
                      <span className="eyebrow text-xs tracking-[0.3em] font-bold">
                        ✦ CÍRCULO PRIVADO ATELIER ✦
                      </span>
                    </div>

                    <h2 className="mt-3 font-display text-4xl leading-[0.95] text-chocolate md:text-5xl lg:text-7xl xl:text-8xl font-medium">
                      Únete & recibe <br className="hidden sm:block" />
                      <span className="italic text-terracota font-normal">
                        15% de cortesía
                      </span>
                    </h2>

                    <p className="mt-5 text-base leading-relaxed text-chocolate/80 lg:text-lg font-light max-w-md">
                      Suscríbete a nuestra correspondencia privada para obtener
                      tu beneficio de bienvenida en tu primera compra,
                      invitaciones a preventas y lanzamientos exclusivos.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-4 text-xs lg:text-sm font-mono">
                      <span className="notch-frame-sm bg-chocolate/5 px-5 py-2.5 text-chocolate border border-chocolate/10 font-bold">
                        ✦ 15% OFF INMEDIATO
                      </span>
                      <span className="notch-frame-sm bg-chocolate/5 px-5 py-2.5 text-chocolate border border-chocolate/10 font-bold">
                        ✦ PREVENTAS PRIVÉ
                      </span>
                    </div>
                  </Reveal>
                </div>

                {/* Lado derecho */}
                <div className="lg:col-span-6 mt-10 lg:mt-0">
                  <Reveal delay={140}>
                    {!subscribed ? (
                      <div className="notch-frame-sm bg-nude/60 p-6 sm:p-10 border border-chocolate/15 shadow-sm">
                        <p className="label-xs text-chocolate/70 mb-4 tracking-widest uppercase text-xs font-semibold">
                          Ingresa tu correo para desbloquear el beneficio:
                        </p>
                        <form
                          onSubmit={handleSubscribe}
                          className="flex flex-col gap-3.5 sm:flex-row"
                        >
                          <label htmlFor="newsletter-email" className="sr-only">
                            Correo electrónico
                          </label>
                          <input
                            id="newsletter-email"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="tu.email@ejemplo.com"
                            className="w-full notch-frame-sm border border-chocolate/20 bg-marfil px-5 py-4 text-sm lg:text-base text-chocolate placeholder:text-chocolate/45 outline-none transition-all focus:border-terracota focus:bg-marfil sm:flex-1"
                          />
                          <button
                            type="submit"
                            className="btn-yei notch-frame-sm shrink-0 bg-chocolate text-marfil hover:bg-chocolate/90 shadow-lg px-8 py-4 font-semibold tracking-widest text-xs lg:text-sm cursor-pointer"
                          >
                            <span>Canjear</span>
                            <ArrowRight className="h-4 w-4 text-terracota" />
                          </button>
                        </form>
                        <p className="mt-4 text-xs text-chocolate/60 font-light">
                          Al suscribirte aceptas recibir novedades editoriales
                          de YEI. Puedes darte de baja en cualquier momento.
                        </p>
                      </div>
                    ) : (
                      <div className="notch-frame-sm bg-marfil p-6 sm:p-10 border-2 border-terracota/50 shadow-md">
                        <div className="flex items-center gap-3 text-chocolate">
                          <div className="grid h-9 w-9 place-items-center bg-terracota text-marfil notch-frame-sm">
                            <Check className="h-5 w-5 stroke-[2.5]" />
                          </div>
                          <div>
                            <p className="font-display text-2xl text-chocolate font-medium">
                              ¡Bienvenida al Círculo YEI!
                            </p>
                            <p className="text-sm text-chocolate/75">
                              Tu código de cortesía está listo para aplicarse:
                            </p>
                          </div>
                        </div>

                        <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 notch-frame-sm bg-nude/70 p-5 border border-dashed border-terracota">
                          <div>
                            <span className="eyebrow text-terracota text-xs font-bold">
                              CÓDIGO DE BIENVENIDA:
                            </span>
                            <p className="font-mono text-3xl font-bold tracking-widest text-chocolate mt-1">
                              YEI15
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={copyCoupon}
                            className="btn-yei notch-frame-sm bg-chocolate text-marfil hover:bg-chocolate/90 px-7 py-3 text-xs lg:text-sm font-bold cursor-pointer"
                          >
                            {copied ? (
                              <>
                                <Check className="h-4 w-4 text-terracota" />
                                <span>¡Copiado!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-4 w-4" />
                                <span>Copiar cupón</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    )}
                  </Reveal>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MODAL / LIGHTBOX DE IMAGEN EXPANDIDA EN ALTA RESOLUCIÓN */}
      <ImageLightboxModal
        item={expandedImage}
        onClose={() => setExpandedImage(null)}
      />
    </>
  );
}

function EditorialTile({
  img,
  name,
  slug,
  price,
  category,
  description,
  ratio,
  badge,
  delay = 0,
  tilt,
  isCenter = false,
  onExpand,
}: {
  img: string;
  name: string;
  slug: string;
  price?: string;
  category?: string;
  description?: string;
  ratio: string;
  badge?: string;
  delay?: number;
  tilt?: "left" | "right";
  isCenter?: boolean;
  onExpand: () => void;
}) {
  const tiltClass =
    tilt === "left"
      ? "sm:-rotate-1 hover:rotate-0"
      : tilt === "right"
        ? "sm:rotate-1 hover:rotate-0"
        : "";

  return (
    <Reveal delay={delay} className="h-full">
      <div
        onClick={onExpand}
        className={`group relative block h-full overflow-hidden notch-frame bg-marfil shadow-lg transition-all duration-500 hover:shadow-2xl cursor-pointer ${tiltClass}`}
      >
        {/* Badge flotante angular superior izquierdo */}
        {badge && (
          <div className="absolute top-3.5 left-3.5 z-20 notch-frame-sm bg-chocolate/90 backdrop-blur-md px-3.5 py-1 text-[10px] font-mono tracking-widest text-marfil border border-marfil/20 shadow-md">
            {badge}
          </div>
        )}

        {/* Botón flotante para expandir en esquina superior derecha */}
        <div className="absolute top-3.5 right-3.5 z-20 notch-frame-sm bg-marfil/90 backdrop-blur-md p-2 text-chocolate shadow-md transition-transform group-hover:scale-110">
          <Maximize2 className="h-4 w-4 text-terracota" />
        </div>

        {/* Imagen con renderizado nítido y zoom sutil en hover */}
        <img
          src={img}
          alt={name}
          loading="lazy"
          width={1000}
          height={1400}
          className={`${ratio} w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.04]`}
        />

        {/* Gradiente de fondo al pasar el cursor o en mobile */}
        <div className="absolute inset-0 bg-gradient-to-t from-chocolate/90 via-chocolate/30 to-transparent opacity-80 sm:opacity-0 transition-opacity duration-500 sm:group-hover:opacity-100" />

        {/* Overlay con información y llamada a expandir */}
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 text-marfil sm:translate-y-2 sm:opacity-0 transition-all duration-500 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 flex flex-col justify-end">
          {category && (
            <span className="eyebrow text-terracota text-[11px] font-bold">
              {category}
            </span>
          )}
          <p
            className={`font-display font-medium leading-tight ${
              isCenter ? "text-2xl sm:text-4xl" : "text-xl sm:text-3xl"
            }`}
          >
            {name}
          </p>
          {price && (
            <span className="font-mono text-xs sm:text-sm font-semibold text-nude/90 mt-1">
              {price}
            </span>
          )}

          <div className="mt-3 flex items-center justify-between border-t border-marfil/20 pt-3">
            <span className="label-xs inline-flex items-center gap-1.5 text-terracota text-xs tracking-widest font-bold">
              <Eye className="h-3.5 w-3.5" />
              <span>Tocar para expandir</span>
            </span>
            <Link
              to="/producto/$slug"
              params={{ slug }}
              onClick={(e) => e.stopPropagation()}
              className="notch-frame-sm bg-terracota text-marfil px-3 py-1 text-[11px] font-mono tracking-wider hover:bg-terracota/90 transition-colors"
            >
              Ver ficha
            </Link>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

function ImageLightboxModal({
  item,
  onClose,
}: {
  item: ExpandedImage | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {item && (
        <>
          {/* Fondo oscuro con desenfoque de alta gama */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-chocolate/85 backdrop-blur-lg"
            aria-hidden="true"
          />

          {/* Contenedor modal centrado */}
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-3 sm:p-6 lg:p-8 pointer-events-none">
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-auto relative w-full max-w-5xl max-h-[92vh] overflow-y-auto notch-frame bg-marfil text-chocolate shadow-2xl border border-chocolate/20"
            >
              {/* Header del Lightbox */}
              <div className="sticky top-0 z-20 flex items-center justify-between px-5 py-3.5 bg-marfil/95 backdrop-blur-md border-b border-chocolate/15">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rotate-45 bg-terracota" />
                  <span className="font-mono text-xs tracking-widest text-chocolate font-bold uppercase">
                    {item.category} · YEI COLECCIÓN
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Cerrar vista expandida"
                  className="grid h-9 w-9 place-items-center notch-frame-sm bg-chocolate/10 text-chocolate hover:bg-chocolate hover:text-marfil transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Contenido principal del modal: Imagen a gran escala + Ficha */}
              <div className="grid lg:grid-cols-12 gap-6 p-4 sm:p-8 items-center">
                {/* Visualizador de imagen a pantalla completa / zoom */}
                <div className="lg:col-span-7 flex justify-center">
                  <div className="relative notch-frame bg-chocolate/10 p-[2px] w-full max-w-md lg:max-w-none shadow-xl">
                    <div className="notch-frame overflow-hidden bg-nude">
                      <img
                        src={item.img}
                        alt={item.name}
                        className="w-full max-h-[65vh] object-cover sm:object-contain object-center"
                      />
                    </div>
                  </div>
                </div>

                {/* Detalle y acceso a producto */}
                <div className="lg:col-span-5 flex flex-col justify-between h-full">
                  <div>
                    <span className="eyebrow text-terracota text-xs font-bold tracking-[0.25em]">
                      ✦ ALTA COSTURA YEI ✦
                    </span>
                    <h3 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-chocolate leading-tight">
                      {item.name}
                    </h3>
                    <p className="mt-3 font-mono text-xl sm:text-2xl font-bold text-terracota">
                      {item.price}
                    </p>

                    <p className="mt-5 text-sm sm:text-base text-chocolate/85 font-light leading-relaxed">
                      {item.description}
                    </p>

                    {/* Especificaciones de confección */}
                    <div className="mt-6 space-y-2.5 border-t border-b border-chocolate/15 py-4 font-mono text-xs text-chocolate/80">
                      <div className="flex justify-between">
                        <span>✦ DISPONIBILIDAD:</span>
                        <span className="font-bold text-chocolate">
                          Serie Limitada
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>✦ TALLAS:</span>
                        <span className="font-bold text-chocolate">
                          XS · S · M · L
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>✦ ENVÍO:</span>
                        <span className="font-bold text-terracota">
                          Gratuito a todo el país
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Botones de acción */}
                  <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
                    <Link
                      to="/producto/$slug"
                      params={{ slug: item.slug }}
                      onClick={onClose}
                      className="btn-yei notch-frame-sm bg-chocolate text-marfil hover:bg-chocolate/90 flex-1 py-4 text-xs font-bold tracking-widest text-center justify-center cursor-pointer shadow-md"
                    >
                      <ShoppingBag className="h-4 w-4 text-terracota" />
                      <span>Ver Ficha y Comprar</span>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
