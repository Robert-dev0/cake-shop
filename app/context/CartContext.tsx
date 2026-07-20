"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Produto } from "../data/produtos";

export interface CartItem extends Produto {
  cartItemId: string; // Unique ID for the cart item (in case same product added multiple times with different obs)
  quantidade: number;
  observacao?: string;
}

export type DeliveryMethod = "entrega" | "retirada";
export type PaymentMethod = "pix" | "credito" | "debito";

interface Address {
  ruaNumero: string;
  bairro: string;
  complemento: string;
}

interface CartContextData {
  items: CartItem[];
  addItem: (produto: Produto, quantidade: number, observacao?: string) => void;
  removeItem: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, amount: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  taxaEntrega: number;
  desconto: number;
  total: number;

  deliveryMethod: DeliveryMethod;
  setDeliveryMethod: (method: DeliveryMethod) => void;
  
  address: Address;
  setAddress: (address: Address) => void;

  generalObservation: string;
  setGeneralObservation: (obs: string) => void;

  discountCode: string;
  setDiscountCode: (code: string) => void;
  applyDiscount: (code: string) => void;

  paymentMethod: PaymentMethod | null;
  setPaymentMethod: (method: PaymentMethod | null) => void;
}

const CartContext = createContext<CartContextData | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>("entrega");
  const [address, setAddress] = useState<Address>({ ruaNumero: "", bairro: "", complemento: "" });
  const [generalObservation, setGeneralObservation] = useState("");
  const [discountCode, setDiscountCode] = useState("");
  const [descontoAplicado, setDescontoAplicado] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(null);

  // Persistence
  useEffect(() => {
    const savedCart = localStorage.getItem("docearte_cart");
    if (savedCart) {
      try {
        const parsed = JSON.parse(savedCart);
        setItems(parsed.items || []);
        setDeliveryMethod(parsed.deliveryMethod || "entrega");
        setAddress(parsed.address || { ruaNumero: "", bairro: "", complemento: "" });
        setGeneralObservation(parsed.generalObservation || "");
        setDiscountCode(parsed.discountCode || "");
        setDescontoAplicado(parsed.descontoAplicado || false);
        setPaymentMethod(parsed.paymentMethod || null);
      } catch (e) {
        console.error("Error loading cart", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("docearte_cart", JSON.stringify({
      items,
      deliveryMethod,
      address,
      generalObservation,
      discountCode,
      descontoAplicado,
      paymentMethod
    }));
  }, [items, deliveryMethod, address, generalObservation, discountCode, descontoAplicado, paymentMethod]);

  const addItem = (produto: Produto, quantidade: number, observacao?: string) => {
    setItems((prev) => {
      // Check if item with same ID and same observation already exists
      const existingItemIndex = prev.findIndex(
        (i) => i.id === produto.id && i.observacao === observacao
      );

      if (existingItemIndex >= 0) {
        const newItems = [...prev];
        newItems[existingItemIndex].quantidade += quantidade;
        return newItems;
      } else {
        return [
          ...prev,
          {
            ...produto,
            cartItemId: `${produto.id}-${Date.now()}`,
            quantidade,
            observacao,
          },
        ];
      }
    });
  };

  const removeItem = (cartItemId: string) => {
    setItems((prev) => prev.filter((i) => i.cartItemId !== cartItemId));
  };

  const updateQuantity = (cartItemId: string, amount: number) => {
    setItems((prev) =>
      prev.map((i) => {
        if (i.cartItemId === cartItemId) {
          const newQuantity = i.quantidade + amount;
          return { ...i, quantidade: Math.max(0, newQuantity) };
        }
        return i;
      }).filter((i) => i.quantidade > 0)
    );
  };

  const clearCart = () => {
    setItems([]);
    setDiscountCode("");
    setDescontoAplicado(false);
    setPaymentMethod(null);
  };

  const applyDiscount = (code: string) => {
    if (code.toUpperCase() === "DOCE10") {
      setDescontoAplicado(true);
      setDiscountCode(code.toUpperCase());
    } else {
      setDescontoAplicado(false);
      setDiscountCode(code);
    }
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantidade, 0);
  const subtotal = items.reduce((sum, item) => sum + item.preco * item.quantidade, 0);
  const taxaEntrega = deliveryMethod === "entrega" ? 8.00 : 0;
  const desconto = descontoAplicado ? subtotal * 0.10 : 0;
  const total = subtotal + taxaEntrega - desconto;

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
        taxaEntrega,
        desconto,
        total,
        deliveryMethod,
        setDeliveryMethod,
        address,
        setAddress,
        generalObservation,
        setGeneralObservation,
        discountCode,
        setDiscountCode,
        applyDiscount,
        paymentMethod,
        setPaymentMethod,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
