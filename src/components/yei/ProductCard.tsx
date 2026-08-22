import { Link } from "@tanstack/react-router";
import { Heart, Check, ShoppingBag } from "lucide-react";
import { formatPrice, type Product } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { useState } from "react";
import { motion } from "motion/react";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const [liked, setLiked] = useState(false);
  const [activeColor, setActiveColor] = useState(product.colors[0]?.name ?? "");

  const handleAdd = () => {
    add({
      slug: product.slug,
      name: product.name,
      image: product.images[0]!,
      price: product.price,
      size: product.sizes[1] ?? "M",
      color: activeColor || product.colors[0]!.name,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <article className="group flex flex-col">
      <Link
        to="/producto/$slug"
        params={{ slug: product.slug }}
        className="relative block overflow-hidden notch-frame bg-nude shadow-sm"
      >
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          width={900}
          height={1200}
          className="aspect-[3/4] w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:opacity-0"
        />
        <img
          src={product.images[1] ?? product.images[0]}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:opacity-100"
        />
        <span className="label-xs absolute bottom-0 left-0 right-0 translate-y-full bg-chocolate/90 py-3.5 text-center text-marfil backdrop-blur-sm transition-transform duration-500 ease-out group-hover:translate-y-0 text-xs tracking-[0.25em] font-semibold">
          Ver prenda ✦
        </span>
        <motion.button
          type="button"
          aria-label="Agregar a favoritos"
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.85 }}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setLiked(!liked);
          }}
          className={`absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full backdrop-blur-md transition-all duration-300 ${
            liked
              ? "bg-terracota text-marfil opacity-100 shadow-md"
              : "bg-marfil/85 text-chocolate opacity-0 group-hover:opacity-100 hover:bg-marfil shadow-sm"
          }`}
        >
          <Heart
            className={`h-4.5 w-4.5 ${liked ? "fill-current" : ""}`}
            strokeWidth={1.5}
          />
        </motion.button>
      </Link>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div className="flex-1">
          <h3 className="font-display text-2xl lg:text-3xl leading-tight text-chocolate font-medium">
            <Link
              to="/producto/$slug"
              params={{ slug: product.slug }}
              className="hover:text-terracota transition-colors"
            >
              {product.name}
            </Link>
          </h3>
          <p className="mt-1.5 text-base lg:text-lg font-semibold text-chocolate/85">
            {formatPrice(product.price)}
          </p>
          <div className="mt-3 flex items-center gap-2.5">
            {product.colors.map((c) => (
              <button
                key={c.name}
                type="button"
                title={c.name}
                onClick={() => setActiveColor(c.name)}
                className={`h-4 w-4 rounded-full border transition-all ${
                  activeColor === c.name
                    ? "scale-125 border-chocolate ring-2 ring-chocolate/40 ring-offset-1"
                    : "border-border/80 hover:scale-110"
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
            <span className="text-xs lg:text-sm text-muted-foreground ml-1">
              {activeColor}
            </span>
          </div>
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleAdd}
        className={`btn-yei notch-frame-sm mt-5 w-full text-xs lg:text-sm py-3.5 transition-all duration-300 font-semibold tracking-[0.22em] ${
          added
            ? "bg-terracota text-marfil shadow-md"
            : "bg-chocolate text-marfil hover:bg-chocolate/90 shadow-sm"
        }`}
      >
        {added ? (
          <>
            <Check className="h-4 w-4" />
            <span>¡Añadido a la bolsa!</span>
          </>
        ) : (
          <>
            <ShoppingBag className="h-4 w-4 opacity-80" />
            <span>Añadir al carrito</span>
          </>
        )}
      </motion.button>
    </article>
  );
}
