import look1 from "@/assets/look-1.jpg";
import look2 from "@/assets/look-2.jpg";
import look3 from "@/assets/look-3.jpg";
import look4 from "@/assets/look-4.jpg";
import look5 from "@/assets/look-5.jpg";

export type Product = {
  slug: string;
  name: string;
  category: string;
  price: number;
  images: string[];
  alt: string;
  description: string;
  sizes: string[];
  colors: { name: string; hex: string }[];
};

export const products: Product[] = [
  {
    slug: "vestido-satin-eterno",
    name: "Vestido Satín Eterno",
    category: "Vestidos",
    price: 389000,
    images: [
      "https://cdn.builder.io/api/v1/image/assets%2Fd593854069c14b2bb2cc8227c9adc563%2F8144cff4382c4b919f879a081bcda7f7",
      "https://cdn.builder.io/api/v1/image/assets%2Fd593854069c14b2bb2cc8227c9adc563%2F044c6240a1f84213b55d7ae91f4e6fde",
    ],
    alt: "Modelo con vestido largo de satín marfil de la colección YEI",
    description:
      "Vestido largo en satín de caída fluida, corte al bies y espalda descubierta. Una silueta pensada para durar más que una temporada.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Marfil", hex: "#e8dad1" },
      { name: "Chocolate", hex: "#35221f" },
    ],
  },
  {
    slug: "top-tejido-terracota",
    name: "Top Tejido Terracota",
    category: "Tops",
    price: 179000,
    images: [
      "https://cdn.builder.io/api/v1/image/assets%2Fd593854069c14b2bb2cc8227c9adc563%2Fb11348411e2c4d1b9a7aa9020eacd481",
      "https://cdn.builder.io/api/v1/image/assets%2Fd593854069c14b2bb2cc8227c9adc563%2Fe89a723bf4df4b8d9f86470de4d2e9e1",
    ],
    alt: "Modelo con top tejido terracota y pantalón amplio marfil YEI",
    description:
      "Tejido de canalé fino con manga tres cuartos. Un básico de carácter que eleva cualquier pantalón sastre.",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Terracota", hex: "#9b4f42" },
      { name: "Nude", hex: "#e8dad1" },
    ],
  },
  {
    slug: "blazer-chocolate-atelier",
    name: "Blazer Chocolate Atelier",
    category: "Nueva colección",
    price: 459000,
    images: [
      "https://cdn.builder.io/api/v1/image/assets%2Fd593854069c14b2bb2cc8227c9adc563%2Ff74a63c8b5744d5fadfa0faa01148b54",
      "https://cdn.builder.io/api/v1/image/assets%2Fd593854069c14b2bb2cc8227c9adc563%2F1c9dcd6f0fee4986b31c69c7ad56d4c9",
    ],
    alt: "Detalle de blazer sastre en color chocolate profundo YEI",
    description:
      "Sastrería estructurada en lana fría, hombro suave y solapa clásica. La pieza institucional de la casa.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Chocolate", hex: "#35221f" },
      { name: "Terracota", hex: "#9b4f42" },
    ],
  },
  {
    slug: "camisa-seda-marfil",
    name: "Camisa Seda Marfil",
    category: "Tops",
    price: 229000,
    images: [
      "https://cdn.builder.io/api/v1/image/assets%2Fd593854069c14b2bb2cc8227c9adc563%2Ffda4d2ea1ec14fcf869a672d641d7312",
      "https://cdn.builder.io/api/v1/image/assets%2Fd593854069c14b2bb2cc8227c9adc563%2F37d99a14b43d4a969f449943b0c7b836",
    ],
    alt: "Modelo con camisa de seda marfil y falda midi beige YEI",
    description:
      "Camisa amplia en seda lavada, puño alto y caída perfecta. Se lleva dentro, fuera y de todas las formas posibles.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Marfil", hex: "#e8dad1" },
      { name: "Chocolate", hex: "#35221f" },
    ],
  },
  {
    slug: "vestido-noche-tinta",
    name: "Vestido Noche Tinta",
    category: "Vestidos",
    price: 419000,
    images: [
      "https://cdn.builder.io/api/v1/image/assets%2Fd593854069c14b2bb2cc8227c9adc563%2F17c8553838664916a71146ec888c3612",
      "https://cdn.builder.io/api/v1/image/assets%2Fd593854069c14b2bb2cc8227c9adc563%2F7e0677a2a07347f299b57ecf142f0d67",
    ],
    alt: "Modelo con vestido negro palabra de honor y joyería dorada YEI",
    description:
      "Escote corazón, cuerpo entallado y crepé de alta densidad. Pensado para las noches que se recuerdan.",
    sizes: ["XS", "M", "L"],
    colors: [
      { name: "Chocolate", hex: "#35221f" },
      { name: "Terracota", hex: "#9b4f42" },
    ],
  },
  {
    slug: "pantalon-amplio-marfil",
    name: "Pantalón Amplio Marfil",
    category: "Pantalones",
    price: 249000,
    images: [
      "https://cdn.builder.io/api/v1/image/assets%2Fd593854069c14b2bb2cc8227c9adc563%2Fc2c432fe02094f5f8e37358b3e0bef51",
      "https://cdn.builder.io/api/v1/image/assets%2Fd593854069c14b2bb2cc8227c9adc563%2Fb55fd6af93f94bdea580e8630ad62e80",
    ],
    alt: "Pantalón sastre amplio en marfil de la colección YEI",
    description:
      "Tiro alto, pinzas marcadas y pierna ancha. Sastrería femenina con aire de archivo.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Marfil", hex: "#e8dad1" },
      { name: "Chocolate", hex: "#35221f" },
    ],
  },
];

export const heroImage =
  "https://cdn.builder.io/api/v1/image/assets%2Fd593854069c14b2bb2cc8227c9adc563%2F511db63247684159857362359fec7616";

export const getProduct = (slug: string) =>
  products.find((p) => p.slug === slug);

export const getProductBySlug = getProduct;

export const formatPrice = (value: number) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(value);
