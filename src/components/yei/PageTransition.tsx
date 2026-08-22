import { useLocation } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";

export function PageTransition() {
  const location = useLocation();
  const [isChanging, setIsChanging] = useState(false);

  useEffect(() => {
    // Activar la animación en cada cambio de ruta
    setIsChanging(true);
    const timer = setTimeout(() => {
      setIsChanging(false);
    }, 550);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <AnimatePresence>
      {isChanging && (
        <motion.div
          key="page-loader"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: "easeInOut" }}
          className="pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center bg-marfil/90 backdrop-blur-md"
        >
          {/* Logo YEI en el centro con animación de escala y brillo */}
          <motion.div
            initial={{ scale: 0.88, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 1.05, opacity: 0, y: -8 }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center"
          >
            <div className="relative mb-2">
              <motion.div
                animate={{ rotate: 180, scale: [1, 1.2, 1] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
                className="text-terracota"
              >
                <Sparkles className="h-5 w-5" />
              </motion.div>
            </div>

            <span className="font-display text-4xl lg:text-5xl font-medium tracking-[0.45em] text-chocolate">
              YEI
            </span>

            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "60px" }}
              transition={{ delay: 0.1, duration: 0.3 }}
              className="my-2 h-[1px] bg-terracota/60"
            />

            <span className="text-[11px] lg:text-xs font-sans uppercase tracking-[0.35em] text-terracota font-medium">
              Atelier · 2026
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
