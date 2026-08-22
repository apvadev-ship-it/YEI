import { Link } from "@tanstack/react-router";
import { GeometricDivider } from "@/components/yei/GeometricDivider";

const columns = [
  {
    title: "Shop",
    links: ["Nueva colección", "Vestidos", "Tops", "Pantalones", "Accesorios"],
  },
  {
    title: "Sobre YEI APPAREL",
    links: ["Nuestra historia", "Contacto", "Envíos", "Cambios y devoluciones"],
  },
  {
    title: "Ayuda",
    links: ["Preguntas frecuentes", "Guía de tallas", "Seguimiento de pedido"],
  },
  {
    title: "Social",
    links: [
      {
        label: "Instagram (@yei.apparel)",
        href: "https://instagram.com/yei.apparel",
        external: true,
      },
      { label: "TikTok", href: "#" },
      { label: "Pinterest", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative bg-chocolate px-5 pt-8 pb-20 text-nude lg:px-10 lg:pt-10 lg:pb-24 border-t border-marfil/10">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-16 lg:grid-cols-[1.3fr_2.4fr]">
          <div>
            <p className="font-display text-4xl lg:text-5xl tracking-[0.25em] text-marfil">
              YEI APPAREL
            </p>
            <p className="mt-6 max-w-sm text-base lg:text-lg leading-relaxed text-nude/80 font-light">
              Comodidad eterna. Piezas de sastrería femenina hechas para
              permanecer más allá de la temporada.
            </p>
            <form
              className="mt-10 flex max-w-sm items-center border-b border-nude/40"
              onSubmit={(e) => e.preventDefault()}
            >
              <label htmlFor="footer-email" className="sr-only">
                Correo electrónico
              </label>
              <input
                id="footer-email"
                type="email"
                placeholder="tu@correo.com"
                className="w-full bg-transparent py-3 text-sm lg:text-base outline-none placeholder:text-nude/50 text-marfil"
              />
              <button
                type="submit"
                className="label-xs shrink-0 py-3 pl-4 text-xs font-semibold text-terracota hover:text-marfil transition-colors cursor-pointer"
              >
                Enviar
              </button>
            </form>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 lg:grid-cols-4">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="label-xs font-sans text-terracota font-bold text-xs lg:text-sm">
                  {col.title}
                </h3>
                <ul className="mt-6 space-y-4 text-sm lg:text-base text-nude/80 font-light">
                  {col.links.map((l, idx) => {
                    if (typeof l === "string") {
                      return (
                        <li key={l}>
                          <Link
                            to={
                              l === "Nuestra historia" ? "/historia" : "/tienda"
                            }
                            className="link-underline hover:text-marfil transition-colors"
                          >
                            {l}
                          </Link>
                        </li>
                      );
                    }
                    return (
                      <li key={idx}>
                        <a
                          href={l.href}
                          target={l.external ? "_blank" : undefined}
                          rel={l.external ? "noopener noreferrer" : undefined}
                          className="link-underline hover:text-marfil transition-colors"
                        >
                          {l.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-nude/20 pt-8 text-xs lg:text-sm tracking-[0.2em] text-nude/60 sm:flex-row sm:items-center sm:justify-between font-mono">
          <span>
            © {new Date().getFullYear()} YEI APPAREL · ALL RIGHTS RESERVED
          </span>
          <span>POLO CLASSICS ✦ BOGOTÁ</span>
        </div>
      </div>
    </footer>
  );
}
