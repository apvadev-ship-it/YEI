import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ShoppingBag, Sparkles, ChevronDown } from "lucide-react";
import { useCart } from "@/lib/cart";
import { motion, AnimatePresence } from "motion/react";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const { count, setOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const isScrolledNow = currentScrollY > 35;
      setScrolled(isScrolledNow);
      if (!isScrolledNow) {
        setIsExpanded(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Determinar si la barra se muestra completa (arriba del todo O expandida al interactuar)
  const isFullBarVisible = !scrolled || isExpanded;

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-3.5 lg:pt-5"
    >
      {/* Contenedor biselado notch-frame compacto y elegante */}
      <motion.div
        layout
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        onMouseEnter={() => {
          if (scrolled) setIsExpanded(true);
        }}
        onMouseLeave={() => {
          if (scrolled) setIsExpanded(false);
        }}
        className={`pointer-events-auto relative transition-all duration-500 ease-out ${
          !isFullBarVisible
            ? "notch-frame-sm w-auto min-w-[150px] max-w-[210px] bg-chocolate/35 p-[1.5px] shadow-[0_14px_36px_-8px_rgba(53,34,31,0.4)] cursor-pointer"
            : "notch-frame w-full max-w-[660px] lg:max-w-[760px] bg-chocolate/20 p-[1.5px] shadow-[0_12px_32px_-10px_rgba(53,34,31,0.2)]"
        }`}
      >
        {/* Contenedor interior */}
        <div
          className={`relative flex items-center justify-between bg-marfil/95 text-chocolate backdrop-blur-xl transition-all duration-500 ease-out ${
            !isFullBarVisible
              ? "notch-frame-sm justify-center px-4 py-2 hover:bg-marfil"
              : "notch-frame gap-3 px-5 py-3 lg:px-7 lg:py-3.5"
          }`}
        >
          <AnimatePresence mode="wait">
            {isFullBarVisible ? (
              <motion.div
                key="full-bar"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="flex w-full items-center justify-between"
              >
                {/* Lado Izquierdo: NUEVA COLECCIÓN */}
                <div className="flex flex-1 items-center justify-start">
                  <Link
                    to="/tienda"
                    className="group flex items-center gap-1.5 link-underline text-xs lg:text-sm tracking-[0.2em] uppercase font-semibold text-terracota hover:text-chocolate transition-colors"
                  >
                    <Sparkles className="h-4 w-4 text-terracota transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
                    <span>Colección</span>
                  </Link>
                </div>

                {/* Centro: LOGO YEI */}
                <div className="flex shrink-0 items-center justify-center px-3">
                  <Link
                    to="/"
                    aria-label="YEI inicio"
                    className="group font-display text-2xl lg:text-3xl tracking-[0.45em] transition-all duration-300 hover:text-terracota font-medium"
                  >
                    <span>YEI</span>
                  </Link>
                </div>

                {/* Lado Derecho: VER TODO y CARRITO */}
                <div className="flex flex-1 items-center justify-end gap-3 lg:gap-5">
                  <Link
                    to="/tienda"
                    className="link-underline text-xs lg:text-sm tracking-[0.2em] uppercase font-medium text-chocolate/85 hover:text-terracota transition-colors hidden sm:inline-block"
                  >
                    Tienda
                  </Link>

                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setOpen(true)}
                    aria-label="Abrir carrito de compras"
                    className="notch-frame-sm inline-flex items-center gap-2 bg-chocolate text-marfil px-3.5 py-1.5 lg:px-4 lg:py-2 text-xs font-semibold tracking-[0.2em] uppercase shadow-sm hover:bg-chocolate/90 transition-all cursor-pointer"
                  >
                    <ShoppingBag
                      className="h-3.5 w-3.5 text-marfil"
                      strokeWidth={1.8}
                    />
                    <span className="hidden sm:inline">Carrito</span>
                    <span
                      className={`grid h-5 min-w-[20px] place-items-center rounded-full px-1 text-[11px] font-bold ${
                        count > 0
                          ? "bg-terracota text-marfil"
                          : "bg-marfil/20 text-marfil/80"
                      }`}
                    >
                      {count}
                    </span>
                  </motion.button>
                </div>
              </motion.div>
            ) : (
              /* AL BAJAR: BOTÓN YEI INTERACTIVO QUE AL TOCAR/PASAR EL CURSOR SE ABRE POR COMPLETO */
              <motion.button
                key="logo-only"
                type="button"
                onClick={() => setIsExpanded(true)}
                aria-label="Expandir menú de navegación"
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.85, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="flex items-center justify-center gap-2 py-0.5 w-full cursor-pointer group"
              >
                <span className="font-display text-xl lg:text-2xl tracking-[0.35em] text-chocolate group-hover:text-terracota transition-colors font-medium pl-1">
                  YEI
                </span>
                <ChevronDown className="h-3.5 w-3.5 text-terracota group-hover:translate-y-0.5 transition-transform" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.header>
  );
}
