import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-[#faf8f5] flex flex-col items-center">
      
      {/* Banner Superior do Footer */}
      <div className="w-full max-w-5xl px-4 sm:px-6 lg:px-8 pb-12 pt-8">
        <div className="bg-[#463124] rounded-3xl p-8 sm:p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-lg">
          
          {/* Decoração de Fundo Opcional */}
          <div className="absolute right-10 bottom-0 opacity-20 pointer-events-none transform translate-y-1/4 hidden md:block">
            <span className="text-9xl">🎂</span>
          </div>

          <div className="relative z-10 text-center md:text-left max-w-lg">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              Encomende com antecedência
            </h3>
            <p className="text-[#d8cdbd] text-sm sm:text-base leading-relaxed">
              Bolos personalizados para aniversários, casamentos e eventos. Consulte disponibilidade pelo WhatsApp.
            </p>
          </div>

          <div className="relative z-10 w-full md:w-auto">
            <Link 
              href="/encomenda"
              className="flex items-center justify-center gap-2 bg-[#d7ad66] text-[#463124] font-semibold px-6 py-3 rounded-xl hover:bg-[#c69a53] transition-colors shadow-sm w-full md:w-auto whitespace-nowrap"
            >
              Encomendar agora <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Faixa Inferior Escura */}
      <div className="w-full bg-[#27150c] py-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Logo Rodapé */}
            <div className="text-xl font-bold italic font-serif text-white opacity-90">
              Doce Arte
            </div>

            {/* Links */}
            <div className="flex flex-wrap justify-center gap-4 sm:gap-8 text-sm text-[#b5a59a]">
              <Link href="/politica-entrega" className="hover:text-white transition-colors">
                Política de entrega
              </Link>
              <Link href="/trocas-devolucoes" className="hover:text-white transition-colors">
                Trocas e devoluções
              </Link>
              <Link href="/contato" className="hover:text-white transition-colors">
                Contato
              </Link>
            </div>

            {/* Botão WhatsApp */}
            <a 
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#25d366] text-white font-medium px-4 py-2 rounded-full hover:bg-[#20b858] transition-colors shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
            
          </div>
        </div>
      </div>

    </footer>
  );
}
