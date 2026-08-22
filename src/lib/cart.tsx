import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type CartLine = {
  id: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  size: string;
  color: string;
  qty: number;
};

type CartContext = {
  lines: CartLine[];
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (line: Omit<CartLine, "id" | "qty">) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  subtotal: number;
  count: number;
};

const Ctx = createContext<CartContext | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);

  const value = useMemo<CartContext>(() => {
    return {
      lines,
      open,
      setOpen,
      add: (line) => {
        const id = `${line.slug}-${line.size}-${line.color}`;
        setLines((prev) => {
          const found = prev.find((l) => l.id === id);
          if (found) {
            return prev.map((l) =>
              l.id === id ? { ...l, qty: l.qty + 1 } : l,
            );
          }
          return [...prev, { ...line, id, qty: 1 }];
        });
        setOpen(true);
      },
      remove: (id) => setLines((prev) => prev.filter((l) => l.id !== id)),
      setQty: (id, qty) =>
        setLines((prev) =>
          qty <= 0
            ? prev.filter((l) => l.id !== id)
            : prev.map((l) => (l.id === id ? { ...l, qty } : l)),
        ),
      subtotal: lines.reduce((acc, l) => acc + l.price * l.qty, 0),
      count: lines.reduce((acc, l) => acc + l.qty, 0),
    };
  }, [lines, open]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart debe usarse dentro de CartProvider");
  return ctx;
}
