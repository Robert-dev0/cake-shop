import { Suspense } from "react";
import { Navbar } from "./src/navbar";
import { Body } from "./src/body";
import { Produtos } from "./src/produtos";
import { Footer } from "./src/footer";

export default function Home() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Carregando...</div>}>
      <Navbar />
      <main className="flex-1">
        <Body />
        <Produtos />
      </main>
      <Footer />
    </Suspense>
  );
}
