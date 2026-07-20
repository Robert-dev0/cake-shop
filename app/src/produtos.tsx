"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { produtos, Produto, formatCurrency, categorias } from "../data/produtos";
import { useCart } from "../context/CartContext";
import { X, Plus, Minus, Check } from "lucide-react";

export function Produtos() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { addItem } = useCart();
  
  const activeCat = searchParams.get("cat") || "Mais pedidos";
  const searchTerm = searchParams.get("q")?.toLowerCase() || "";

  // Modal State
  const [selectedProduct, setSelectedProduct] = useState<Produto | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [observation, setObservation] = useState("");
  
  // Toast State
  const [showToast, setShowToast] = useState(false);

  // Filter products based on active category and search term
  const filteredProducts = produtos.filter((p) => {
    const matchesSearch = p.nome.toLowerCase().includes(searchTerm) || p.descricao.toLowerCase().includes(searchTerm);
    if (searchTerm) return matchesSearch; // If searching, ignore category tab
    return p.categoria === activeCat;
  });

  const getCategoryEmoji = (catName: string) => {
    return categorias.find((c) => c.name === catName)?.emoji || "🔥";
  };

  const openModal = (produto: Produto) => {
    setSelectedProduct(produto);
    setQuantity(1);
    setObservation("");
  };

  const handleAddToCart = (buyNow: boolean = false) => {
    if (!selectedProduct) return;
    addItem(selectedProduct, quantity, observation);
    setSelectedProduct(null);
    
    if (buyNow) {
      router.push("/carrinho");
    } else {
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
  };

  return (
    <section id="produtos-section" className="w-full bg-[#faf8f5] py-8 min-h-[50vh]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl relative">
        
        {/* Cabeçalho da Seção */}
        <div className="mb-6 flex items-center gap-2 text-gray-900">
          <span className="text-xl">{searchTerm ? "🔍" : getCategoryEmoji(activeCat)}</span>
          <h2 className="text-xl font-bold tracking-tight">
            {searchTerm ? `Resultados para "${searchTerm}"` : activeCat}
          </h2>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center text-gray-500 py-12">
            Nenhum produto encontrado.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredProducts.map((produto) => (
              <div 
                key={produto.id} 
                onClick={() => openModal(produto)}
                className="flex bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md hover:border-[#c06a54]/30 transition-all cursor-pointer group"
              >
                {/* Conteúdo (Esquerda) */}
                <div className="flex flex-col flex-grow pr-4 justify-between">
                  <div>
                    {produto.badge && (
                      <span className="inline-block px-2 py-0.5 mb-2 bg-[#fdf2ee] text-[#c06a54] text-[10px] font-bold rounded uppercase tracking-wider">
                        {produto.badge}
                      </span>
                    )}
                    <h3 className="text-[15px] font-bold text-gray-900 mb-1 leading-tight group-hover:text-[#c06a54] transition-colors">
                      {produto.nome}
                    </h3>
                    <p className="text-[13px] text-gray-500 line-clamp-2 mb-2 leading-snug">
                      {produto.descricao}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-2 mt-2">
                    {produto.precoAntigo && (
                      <span className="text-[13px] text-gray-400 line-through">
                        {formatCurrency(produto.precoAntigo)}
                      </span>
                    )}
                    <span className="text-[15px] font-bold text-gray-900">
                      {formatCurrency(produto.preco)}
                    </span>
                  </div>
                </div>

                {/* Imagem/Emoji (Direita) */}
                <div className={`w-28 h-28 rounded-xl flex-shrink-0 flex items-center justify-center ${produto.bgColor} group-hover:scale-105 transition-transform`}>
                  <span className="text-5xl drop-shadow-sm">{produto.emoji}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal de Detalhes do Produto */}
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-3xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
              
              {/* Imagem Cover Modal */}
              <div className={`w-full h-48 flex items-center justify-center relative ${selectedProduct.bgColor}`}>
                <button 
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-4 right-4 p-2 bg-white/50 hover:bg-white rounded-full transition-colors text-gray-700"
                >
                  <X className="w-5 h-5" />
                </button>
                <span className="text-8xl drop-shadow-md">{selectedProduct.emoji}</span>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{selectedProduct.nome}</h3>
                <p className="text-gray-500 text-sm mb-6">{selectedProduct.descricao}</p>
                
                {/* Observação */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-900 mb-2 flex items-center gap-2">
                    <span className="text-purple-500">💬</span> Alguma observação?
                  </label>
                  <textarea
                    value={observation}
                    onChange={(e) => setObservation(e.target.value)}
                    className="w-full bg-[#2a2a2a] text-gray-100 placeholder-gray-500 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c06a54]"
                    placeholder="Ex: sem açúcar, alergia a nozes, capricha no laço..."
                    rows={2}
                  />
                </div>

                {/* Controles Base Modal */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center bg-gray-100 rounded-full">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-3 text-gray-600 hover:text-gray-900 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center font-semibold text-gray-900">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-3 text-gray-600 hover:text-gray-900 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="text-xl font-bold text-gray-900">
                    {formatCurrency(selectedProduct.preco * quantity)}
                  </div>
                </div>

                {/* Botões Ação */}
                <div className="flex gap-3">
                  <button 
                    onClick={() => handleAddToCart(false)}
                    className="flex-1 bg-[#fdf2ee] text-[#c06a54] font-semibold py-3 rounded-xl hover:bg-[#fae6de] transition-colors"
                  >
                    Adicionar
                  </button>
                  <button 
                    onClick={() => handleAddToCart(true)}
                    className="flex-1 bg-[#c06a54] text-white font-semibold py-3 rounded-xl hover:bg-[#a95b47] transition-colors shadow-sm"
                  >
                    Comprar
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Toast Notificação */}
        {showToast && (
          <div className="fixed bottom-24 left-1/2 transform -translate-x-1/2 bg-green-600 text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-2 z-50 animate-in slide-in-from-bottom-5 fade-in duration-300">
            <Check className="w-5 h-5" />
            <span className="font-medium text-sm">Adicionado ao carrinho!</span>
          </div>
        )}

        {/* Mobile Floating Cart Button */}
        {useCart().totalItems > 0 && (
          <div className="fixed bottom-4 left-4 right-4 z-40 sm:hidden">
            <button 
              onClick={() => router.push("/carrinho")}
              className="w-full bg-[#c06a54] text-white p-4 rounded-2xl shadow-xl flex items-center justify-between font-medium"
            >
              <div className="flex items-center gap-3">
                <div className="bg-white/20 px-3 py-1 rounded-lg">
                  {useCart().totalItems}
                </div>
                <span>Ver carrinho</span>
              </div>
              <div className="font-bold">
                {formatCurrency(useCart().total)}
              </div>
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
