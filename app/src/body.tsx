"use client";

import { Star, Bike } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { categorias } from "../data/produtos";

export function Body() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeCat = searchParams.get("cat") || "Mais pedidos";

  const handleCategoryClick = (catName: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("cat", catName);
    router.push(`/?${params.toString()}`, { scroll: false });
    
    // Scroll smoothly to products section
    const productsSection = document.getElementById("produtos-section");
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="w-full bg-[#faf8f5] pt-8 pb-4">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        
        {/* Info da Loja */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-8">
          {/* Logo da Loja */}
          <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-[#e0bba8] to-[#c69a84] flex items-center justify-center flex-shrink-0 shadow-sm">
            <span className="text-5xl">🎂</span>
          </div>

          {/* Textos */}
          <div className="flex flex-col gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
              Confeitaria Doce Arte
            </h1>
            
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-600">
              {/* Avaliação */}
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="font-semibold text-gray-900">4.9</span>
                <span>(312 avaliações)</span>
              </div>
              
              <span className="hidden sm:inline text-gray-300">•</span>
              
              {/* Entrega */}
              <div className="flex items-center gap-1 text-[#c06a54]">
                <Bike className="w-4 h-4" />
                <span>Entrega <span className="font-semibold">30–50 min</span></span>
              </div>

              <span className="hidden sm:inline text-gray-300">•</span>

              {/* Taxa */}
              <div>
                Taxa <span className="font-semibold text-gray-900">R$ 8,00</span>
              </div>

              <span className="hidden sm:inline text-gray-300">•</span>

              {/* Status */}
              <div className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                Aberto agora
              </div>
            </div>
          </div>
        </div>

        {/* Abas de Categorias */}
        <div className="w-full overflow-x-auto no-scrollbar border-b border-gray-200">
          <div className="flex gap-8 min-w-max pb-px">
            {categorias.map((cat, idx) => {
              const isActive = cat.name === activeCat;
              return (
                <button
                  key={idx}
                  onClick={() => handleCategoryClick(cat.name)}
                  className={`flex items-center gap-2 pb-4 text-sm font-medium transition-colors border-b-2 ${
                    isActive 
                      ? "border-[#c06a54] text-[#c06a54]" 
                      : "border-transparent text-gray-500 hover:text-gray-900"
                  }`}
                >
                  <span>{cat.emoji}</span>
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>
        
      </div>
    </section>
  );
}
