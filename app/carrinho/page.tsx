"use client";

import { useCart } from "../context/CartContext";
import { formatCurrency } from "../data/produtos";
import { Navbar } from "../src/navbar";
import { Footer } from "../src/footer";
import Link from "next/link";
import { ArrowLeft, Trash2, Plus, Minus, Bike, Store, CreditCard, Wallet } from "lucide-react";
import { useState, Suspense } from "react";

export default function CarrinhoPage() {
  const {
    items, removeItem, updateQuantity, totalItems,
    deliveryMethod, setDeliveryMethod,
    address, setAddress,
    generalObservation, setGeneralObservation,
    discountCode, setDiscountCode, applyDiscount,
    paymentMethod, setPaymentMethod,
    subtotal, taxaEntrega, desconto, total, clearCart
  } = useCart();

  const [localDiscount, setLocalDiscount] = useState(discountCode);

  const handleConfirmarPedido = () => {
    if (items.length === 0) return alert("Seu carrinho está vazio!");
    if (!paymentMethod) return alert("Selecione a forma de pagamento!");
    if (deliveryMethod === "entrega" && (!address.ruaNumero || !address.bairro)) {
      return alert("Preencha o endereço de entrega corretamente.");
    }

    // Format WhatsApp message
    let message = `*NOVO PEDIDO - DOCE ARTE* 🎂\n\n`;
    message += `*ITENS:*\n`;
    items.forEach(item => {
      message += `${item.quantidade}x ${item.nome} - ${formatCurrency(item.preco * item.quantidade)}\n`;
      if (item.observacao) message += `   _Obs: ${item.observacao}_\n`;
    });
    
    message += `\n*RESUMO:*\n`;
    message += `Subtotal: ${formatCurrency(subtotal)}\n`;
    if (desconto > 0) message += `Desconto (DOCE10): -${formatCurrency(desconto)}\n`;
    message += `Taxa de entrega: ${formatCurrency(taxaEntrega)}\n`;
    message += `*Total: ${formatCurrency(total)}*\n\n`;

    message += `*MÉTODO DE PAGAMENTO:*\n`;
    message += `${paymentMethod === "pix" ? "Pix Instantâneo" : paymentMethod === "credito" ? "Cartão de Crédito" : "Cartão de Débito"}\n\n`;

    message += `*ENTREGA:*\n`;
    if (deliveryMethod === "entrega") {
      message += `Entrega\nEndereço: ${address.ruaNumero}, Bairro: ${address.bairro}`;
      if (address.complemento) message += `, Comp: ${address.complemento}`;
      message += `\n`;
    } else {
      message += `Retirada na loja\n`;
    }

    if (generalObservation) {
      message += `\n*OBSERVAÇÃO GERAL:*\n${generalObservation}\n`;
    }

    const whatsappNumber = "5511999999999";
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, "_blank");
    clearCart();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f5]">
      <Suspense fallback={<div className="h-16 bg-white w-full border-b"></div>}>
        <Navbar />
      </Suspense>
      
      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-5xl">
        <Link href="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Continuar comprando
        </Link>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl shadow-sm border border-gray-100 text-center">
            <span className="text-8xl mb-6 grayscale opacity-20">🛒</span>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Seu carrinho está vazio</h2>
            <p className="text-gray-500 mb-8 max-w-md">Parece que você ainda não escolheu suas delícias. Dê uma olhada no nosso cardápio!</p>
            <Link href="/" className="bg-[#c06a54] text-white font-semibold px-8 py-3 rounded-xl hover:bg-[#a95b47] transition-colors shadow-sm">
              Ver cardápio
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative">
            
            {/* Esquerda: Itens e Endereço */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-1">Meu carrinho</h1>
                <p className="text-gray-500 text-sm mb-4">{totalItems} {totalItems === 1 ? 'item' : 'itens'}</p>
                
                {/* Lista de Itens */}
                <div className="flex flex-col gap-4">
                  {items.map((item) => (
                    <div key={item.cartItemId} className="flex bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                      <div className={`w-20 h-20 sm:w-24 sm:h-24 rounded-xl flex-shrink-0 flex items-center justify-center ${item.bgColor}`}>
                        <span className="text-4xl sm:text-5xl drop-shadow-sm">{item.emoji}</span>
                      </div>
                      
                      <div className="flex flex-col flex-grow ml-4 justify-between">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-[15px] font-bold text-gray-900 leading-tight">{item.nome}</h3>
                            <p className="text-xs text-gray-500 mt-1 line-clamp-1">{item.observacao || "Sem observações"}</p>
                          </div>
                          <button onClick={() => removeItem(item.cartItemId)} className="text-gray-400 hover:text-red-500 transition-colors p-1">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        
                        <div className="flex items-center justify-between mt-3">
                          <div className="text-[15px] font-bold text-gray-900">
                            {formatCurrency(item.preco * item.quantidade)}
                          </div>
                          
                          <div className="flex items-center bg-gray-100 rounded-full border border-gray-200">
                            <button onClick={() => updateQuantity(item.cartItemId, -1)} className="p-1.5 text-gray-600 hover:text-gray-900">
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-6 text-center text-sm font-semibold text-gray-900">{item.quantidade}</span>
                            <button onClick={() => updateQuantity(item.cartItemId, 1)} className="p-1.5 text-gray-600 hover:text-gray-900">
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Endereço de Entrega */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="text-pink-500">📍</span> Endereço de entrega
                </h3>
                
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <button 
                    onClick={() => setDeliveryMethod("entrega")}
                    className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${deliveryMethod === "entrega" ? "border-[#c06a54] bg-[#fdf2ee]" : "border-gray-200 hover:border-gray-300"}`}
                  >
                    <Bike className={`w-6 h-6 mb-2 ${deliveryMethod === "entrega" ? "text-[#c06a54]" : "text-gray-400"}`} />
                    <span className={`font-semibold text-sm ${deliveryMethod === "entrega" ? "text-[#c06a54]" : "text-gray-700"}`}>Entrega</span>
                    <span className="text-xs text-gray-500 mt-1">30–50 min · R$ 8,00</span>
                  </button>
                  <button 
                    onClick={() => setDeliveryMethod("retirada")}
                    className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${deliveryMethod === "retirada" ? "border-[#c06a54] bg-[#fdf2ee]" : "border-gray-200 hover:border-gray-300"}`}
                  >
                    <Store className={`w-6 h-6 mb-2 ${deliveryMethod === "retirada" ? "text-[#c06a54]" : "text-gray-400"}`} />
                    <span className={`font-semibold text-sm ${deliveryMethod === "retirada" ? "text-[#c06a54]" : "text-gray-700"}`}>Retirar na loja</span>
                    <span className="text-xs text-gray-500 mt-1">Grátis · ~15 min</span>
                  </button>
                </div>

                {deliveryMethod === "entrega" && (
                  <div className="flex flex-col gap-3 animate-in fade-in duration-300">
                    <input 
                      type="text" 
                      placeholder="Rua e número" 
                      value={address.ruaNumero}
                      onChange={(e) => setAddress({...address, ruaNumero: e.target.value})}
                      className="w-full bg-[#2a2a2a] text-gray-100 placeholder-gray-500 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#c06a54] text-sm"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input 
                        type="text" 
                        placeholder="Bairro" 
                        value={address.bairro}
                        onChange={(e) => setAddress({...address, bairro: e.target.value})}
                        className="w-full bg-[#2a2a2a] text-gray-100 placeholder-gray-500 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#c06a54] text-sm"
                      />
                      <input 
                        type="text" 
                        placeholder="Complemento" 
                        value={address.complemento}
                        onChange={(e) => setAddress({...address, complemento: e.target.value})}
                        className="w-full bg-[#2a2a2a] text-gray-100 placeholder-gray-500 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#c06a54] text-sm"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Observação Geral */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="text-purple-500">💬</span> Alguma observação?
                </h3>
                <textarea
                  value={generalObservation}
                  onChange={(e) => setGeneralObservation(e.target.value)}
                  className="w-full bg-[#2a2a2a] text-gray-100 placeholder-gray-500 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c06a54]"
                  placeholder="Ex: interfone quebrado, trazer troco para 50..."
                  rows={2}
                />
              </div>

            </div>

            {/* Direita: Resumo */}
            <div className="lg:col-span-5 relative">
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 sticky top-24 flex flex-col gap-6">
                
                {/* Lista miniatura resumo */}
                <div className="flex flex-col gap-2">
                  {items.map(item => (
                    <div key={item.cartItemId} className="flex justify-between text-sm">
                      <span className="text-gray-600"><span className="font-semibold text-gray-900">{item.quantidade}x</span> {item.nome}</span>
                      <span className="font-medium text-gray-900">{formatCurrency(item.preco * item.quantidade)}</span>
                    </div>
                  ))}
                </div>

                {/* Cupom */}
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Código de desconto" 
                    value={localDiscount}
                    onChange={(e) => setLocalDiscount(e.target.value)}
                    className="flex-1 bg-[#2a2a2a] text-gray-100 placeholder-gray-500 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#c06a54] uppercase"
                  />
                  <button 
                    onClick={() => applyDiscount(localDiscount)}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded-xl text-sm font-semibold transition-colors"
                  >
                    Aplicar
                  </button>
                </div>

                <div className="border-t border-gray-100 pt-4 flex flex-col gap-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Subtotal</span>
                    <span className="text-gray-900 font-medium">{formatCurrency(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Taxa de entrega</span>
                    <span className="text-gray-900 font-medium">{formatCurrency(taxaEntrega)}</span>
                  </div>
                  {desconto > 0 && (
                    <div className="flex justify-between text-green-600 font-medium">
                      <span>Desconto</span>
                      <span>— {formatCurrency(desconto)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-xl font-bold text-gray-900 pt-2 border-t border-gray-100 mt-2">
                    <span>Total</span>
                    <span>{formatCurrency(total)}</span>
                  </div>
                </div>

                {/* Forma de Pagamento */}
                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Forma de pagamento</h4>
                  <div className="flex flex-col gap-2">
                    <label className={`flex items-center justify-between p-3 border rounded-xl cursor-pointer transition-all ${paymentMethod === 'pix' ? 'border-[#c06a54] bg-[#fdf2ee]' : 'border-gray-200 hover:border-gray-300'}`}>
                      <div className="flex items-center gap-3">
                        <Wallet className={`w-5 h-5 ${paymentMethod === 'pix' ? 'text-[#c06a54]' : 'text-gray-500'}`} />
                        <span className="font-medium text-gray-900 text-sm">Pix</span>
                        <span className="text-xs text-gray-500">Instantâneo</span>
                      </div>
                      <input type="radio" name="payment" checked={paymentMethod === 'pix'} onChange={() => setPaymentMethod('pix')} className="accent-[#c06a54] w-4 h-4" />
                    </label>
                    <label className={`flex items-center justify-between p-3 border rounded-xl cursor-pointer transition-all ${paymentMethod === 'credito' ? 'border-[#c06a54] bg-[#fdf2ee]' : 'border-gray-200 hover:border-gray-300'}`}>
                      <div className="flex items-center gap-3">
                        <CreditCard className={`w-5 h-5 ${paymentMethod === 'credito' ? 'text-[#c06a54]' : 'text-gray-500'}`} />
                        <span className="font-medium text-gray-900 text-sm">Cartão de crédito</span>
                        <span className="text-xs text-gray-500">até 3x s/ juros</span>
                      </div>
                      <input type="radio" name="payment" checked={paymentMethod === 'credito'} onChange={() => setPaymentMethod('credito')} className="accent-[#c06a54] w-4 h-4" />
                    </label>
                    <label className={`flex items-center justify-between p-3 border rounded-xl cursor-pointer transition-all ${paymentMethod === 'debito' ? 'border-[#c06a54] bg-[#fdf2ee]' : 'border-gray-200 hover:border-gray-300'}`}>
                      <div className="flex items-center gap-3">
                        <CreditCard className={`w-5 h-5 ${paymentMethod === 'debito' ? 'text-[#c06a54]' : 'text-gray-500'}`} />
                        <span className="font-medium text-gray-900 text-sm">Cartão de débito</span>
                      </div>
                      <input type="radio" name="payment" checked={paymentMethod === 'debito'} onChange={() => setPaymentMethod('debito')} className="accent-[#c06a54] w-4 h-4" />
                    </label>
                  </div>
                </div>

                <div className="mt-2 text-center text-xs text-gray-400 flex items-center justify-center gap-1">
                  🔒 Pagamento seguro no final
                </div>

                <button 
                  onClick={handleConfirmarPedido}
                  className="w-full bg-[#c06a54] text-white font-semibold py-4 rounded-xl hover:bg-[#a95b47] transition-all shadow-md hover:shadow-lg active:scale-[0.98] flex items-center justify-center gap-2 text-lg"
                >
                  Confirmar pedido · {formatCurrency(total)}
                </button>
              </div>
            </div>

          </div>
        )}
      </main>

      {/* Footer minimalista sem o banner caso não queira, ou use o normal. Vamos usar o normal. */}
      <Footer />
    </div>
  );
}
