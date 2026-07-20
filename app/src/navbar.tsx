"use client";

import Link from "next/link";
import { Search, ShoppingCart, Menu } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";

export function Navbar() {
  const { totalItems } = useCart();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    setSearchTerm(searchParams.get("q") || "");
  }, [searchParams]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    
    // Update URL with search term for filtering in the body/produtos component
    if (value.trim()) {
      router.push(`/?q=${encodeURIComponent(value)}`, { scroll: false });
    } else {
      router.push(`/`, { scroll: false });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          
          {/* Logo */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="text-2xl">🎂</span>
            <Link href="/" className="text-xl font-bold tracking-tight text-[#c06a54] hidden sm:block">
              docearte
            </Link>
          </div>

          {/* Barra de Busca Central */}
          <div className="flex-grow max-w-2xl px-2">
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                value={searchTerm}
                onChange={handleSearch}
                className="block w-full pl-10 pr-3 py-2 border-transparent rounded-lg leading-5 bg-[#2a2a2a] text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#c06a54] focus:bg-[#333333] sm:text-sm transition-colors"
                placeholder="Buscar bolo, torta, doce..."
              />
            </div>
          </div>

          {/* Carrinho e Menu Mobile */}
          <div className="flex items-center gap-4 flex-shrink-0">
            <Link
              href="/carrinho"
              className="flex items-center gap-2 text-gray-600 hover:text-[#c06a54] transition-colors"
              aria-label="Carrinho"
            >
              <ShoppingCart className="h-6 w-6" />
              <span className="text-sm font-semibold text-[#c06a54]">{totalItems}</span>
            </Link>

            <button className="sm:hidden p-2 text-gray-600 hover:text-[#c06a54]">
              <Menu className="h-6 w-6" />
            </button>
          </div>
          
        </div>
      </div>
    </header>
  );
}
