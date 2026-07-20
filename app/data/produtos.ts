export type Categoria = "Mais pedidos" | "Bolos" | "Tortas" | "Doces finos" | "Cupcakes" | "Pudim";

export interface Produto {
  id: string;
  nome: string;
  descricao: string;
  preco: number;
  precoAntigo?: number;
  badge?: string;
  emoji: string;
  bgColor: string;
  categoria: Categoria;
}

export const categorias: { name: Categoria; emoji: string }[] = [
  { name: "Mais pedidos", emoji: "🔥" },
  { name: "Bolos", emoji: "🍰" },
  { name: "Tortas", emoji: "🥧" },
  { name: "Doces finos", emoji: "🍬" },
  { name: "Cupcakes", emoji: "🧁" },
  { name: "Pudim", emoji: "🍮" },
];

export const produtos: Produto[] = [
  {
    id: "p1",
    nome: "Bolo de Chocolate Belga",
    descricao: "Massa fofinha com ganache de chocolate belga e raspas. Serve 10-12 fatias.",
    preco: 85.00,
    badge: "MAIS PEDIDO",
    emoji: "🎂",
    bgColor: "bg-[#f3e5db]",
    categoria: "Mais pedidos",
  },
  {
    id: "p2",
    nome: "Torta de Limão Siciliano",
    descricao: "Creme azedinho com merengue maçaricado na hora. Serve 8-10 fatias.",
    preco: 72.00,
    badge: "NOVIDADE",
    emoji: "🥧",
    bgColor: "bg-[#fdf4c8]",
    categoria: "Tortas",
  },
  {
    id: "p3",
    nome: "Caixa de Brigadeiros (12un)",
    descricao: "Sabores: tradicional, pistache, maracujá e Oreo.",
    preco: 38.00,
    precoAntigo: 48.00,
    badge: "PROMOÇÃO",
    emoji: "🍬",
    bgColor: "bg-[#f8d7e3]",
    categoria: "Doces finos",
  },
  {
    id: "p4",
    nome: "Cupcake Red Velvet",
    descricao: "Massa vermelha aveludada com cobertura de cream cheese doce.",
    preco: 28.00,
    badge: "",
    emoji: "🧁",
    bgColor: "bg-[#e2eadc]",
    categoria: "Cupcakes",
  },
  {
    id: "p5",
    nome: "Bolo de Cenoura com Vulcão de Brigadeiro",
    descricao: "Clássico bolo de cenoura caseiro, coberto com muito brigadeiro cremoso.",
    preco: 45.00,
    emoji: "🍰",
    bgColor: "bg-[#f9e9d6]",
    categoria: "Bolos",
  },
  {
    id: "p6",
    nome: "Pudim de Leite Condensado",
    descricao: "Pudim clássico sem furinhos com calda de caramelo brilhante.",
    preco: 50.00,
    badge: "MAIS PEDIDO",
    emoji: "🍮",
    bgColor: "bg-[#fcf3d7]",
    categoria: "Pudim",
  }
];

// Helper to format currency
export function formatCurrency(value: number): string {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
