import { Route, Routes } from "react-router-dom";
import Option7Header from "@/components/option7/Header";
import Option7Footer from "@/components/option7/Footer";
import Option7HomePage from "@/pages/option7/HomePage";
import Option7ProductsPage from "@/pages/option7/ProductsPage";
import Option7ProductDetailPage from "@/pages/option7/ProductDetailPage";
import Option7AboutPage from "@/pages/option7/AboutPage";
import Option7IngredientsPage from "@/pages/option7/IngredientsPage";

export default function Option7Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0C1B33]">
      <Option7Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Option7HomePage />} />
          <Route path="/products" element={<Option7ProductsPage />} />
          <Route path="/products/:slug" element={<Option7ProductDetailPage />} />
          <Route path="/ingredients" element={<Option7IngredientsPage />} />
          <Route path="/about" element={<Option7AboutPage />} />
        </Routes>
      </main>
      <Option7Footer />
    </div>
  );
}
