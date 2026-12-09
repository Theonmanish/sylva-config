export type ProductCategory = "glass" | "driftwood" | "rocks" | "gravel" | "detailing";

export interface ConfiguratorProduct {
  id: string;
  name: string;
  category: ProductCategory;
  image: string;
  cartImage: string;
  description: string;
}


export const configuratorProducts: ConfiguratorProduct[] = [
  // GLASS
  {
    id: "bowl",
    name: "Bowl",
    category: "glass",
    image: "/images/Bowl.png",
    cartImage: "/images/Bowl_cart.png",
    description: "A wide, open glass form that creates an expansive view of the miniature landscape.",
  },
  {
    id: "jar",
    name: "Jar",
    category: "glass",
    image: "/images/Jar.png",
    cartImage: "/images/Jar_cart.png",
    description: "A classic enclosed vessel suited to layered compositions and dense forest-floor arrangements.",
  },
  {
    id: "dome",
    name: "Dome",
    category: "glass",
    image: "/images/Dome.png",
    cartImage: "/images/Dome_cart.png",
    description: "A distinctive glass silhouette that gives the composition a refined, sculptural presence.",
  },

  // DRAINAGE LAYER
  {
    id: "leca",
    name: "LECA",
    category: "gravel",
    image: "/images/Leca.png",
    cartImage: "/images/Leca_cart.png",
    description: "Lightweight expanded clay pellets that create a porous drainage layer beneath the substrate.",
  },
  {
    id: "crushed-lava",
    name: "Crushed Lava",
    category: "gravel",
    image: "/images/Crushed_Lava.png",
    cartImage: "/images/Crushed_Lava_cart.png",
    description: "Porous volcanic fragments that provide an open, textured foundation for the drainage layer.",
  },
  {
    id: "gravel",
    name: "Gravel",
    category: "gravel",
    image: "/images/Gravel.png",
    cartImage: "/images/Gravel_cart.png",
    description: "Small natural stones that introduce a compact, mineral-rich layer beneath the planting substrate.",
  },
  {
    id: "pumice",
    name: "Pumice",
    category: "gravel",
    image: "/images/Pumice.png",
    cartImage: "/images/Pumice_cart.png",
    description: "Lightweight, porous volcanic stone that adds structure and air spaces to the drainage layer.",
  },

  // DRIFTWOOD
  {
    id: "manzanita",
    name: "Manzanita Driftwood",
    category: "driftwood",
    image: "/images/Manzanita.png",
    cartImage: "/images/Manzanita_cart.png",
    description: "Elegant, branching wood with a refined silhouette and delicate natural structure.",
  },
  {
    id: "mopani",
    name: "Mopani Driftwood",
    category: "driftwood",
    image: "/images/Mopani.png",
    cartImage: "/images/Mopani_cart.png",
    description: "Dense, sculptural wood with distinctive weathered contours and rich natural tones.",
  },
  {
    id: "malaysian",
    name: "Malaysian Driftwood",
    category: "driftwood",
    image: "/images/Malaysian.png",
    cartImage: "/images/Malaysian_cart.png",
    description: "Characterful root formations with organic curves and a naturally aged appearance.",
  },
  {
    id: "red-moor",
    name: "Red Moor Wood",
    category: "driftwood",
    image: "/images/Red.png",
    cartImage: "/images/Red_cart.png",
    description: "Fine, branching roots that introduce intricate detail and natural movement.",
  },
  {
    id: "spider",
    name: "Spider Wood",
    category: "driftwood",
    image: "/images/Spider.png",
    cartImage: "/images/Spider_cart.png",
    description: "An expressive branching structure that creates depth and visual complexity.",
  },
  {
    id: "bonsai",
    name: "Bonsai Wood",
    category: "driftwood",
    image: "/images/Bonsai.png",
    cartImage: "/images/Bonsai_cart.png",
    description: "Intricate branching structures that create the impression of a miniature tree.",
  },

  // ROCKS
  {
    id: "seiryu",
    name: "Seiryu Stones",
    category: "rocks",
    image: "/images/Seiryu.png",
    cartImage: "/images/Seiryu_cart.png",
    description: "Structured grey stone with dramatic contours and contrasting mineral veins.",
  },
  {
    id: "ohko",
    name: "Ohko Stones",
    category: "rocks",
    image: "/images/Ohko.png",
    cartImage: "/images/Ohko_cart.png",
    description: "Distinctive earthy stone with irregular formations and warm natural tones.",
  },
  {
    id: "river",
    name: "River Stones",
    category: "rocks",
    image: "/images/River.png",
    cartImage: "/images/River_cart.png",
    description: "Smooth, naturally rounded stones that introduce a softer geological contrast.",
  },
  {
    id: "lava",
    name: "Lava Rocks",
    category: "rocks",
    image: "/images/Lava.png",
    cartImage: "/images/Lava_cart.png",
    description: "Porous volcanic stone with a rugged texture and naturally dark character.",
  },
  {
    id: "frodo",
    name: "Frodo Stones",
    category: "rocks",
    image: "/images/Frodo.png",
    cartImage: "/images/Frodo_cart.png",
    description: "Weathered stone with rugged formations, intricate cracks and naturally layered textures.",
  },

  // DETAILING
  {
    id: "twigs",
    name: "Twigs",
    category: "detailing",
    image: "/images/Twigs.png",
    cartImage: "/images/Twigs_cart.png",
    description: "Fine, naturally branching twigs that introduce delicate forest-floor details.",
  },
  {
    id: "leaf",
    name: "Leaf Litter",
    category: "detailing",
    image: "/images/Leaf.png",
    cartImage: "/images/Leaf_cart.png",
    description: "Natural fallen leaves that recreate the layered textures of a forest floor.",
  },
  {
    id: "bark",
    name: "Wood Bark",
    category: "detailing",
    image: "/images/Bark.png",
    cartImage: "/images/Bark_cart.png",
    description: "Coarse, weathered bark pieces that add organic texture and natural variation.",
  },
];


