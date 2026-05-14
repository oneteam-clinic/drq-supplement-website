import { Route, Routes } from "react-router-dom";
import Option5Header from "@/components/option5/Header";
import Option5Footer from "@/components/option5/Footer";
import Option5HomePage from "@/pages/option5/HomePage";
import Option5ProductsPage from "@/pages/option5/ProductsPage";
import Option5ProductDetailPage from "@/pages/option5/ProductDetailPage";
import Option5BlogPage from "@/pages/option5/BlogPage";
import Option5BlogArticlePage from "@/pages/option5/BlogArticlePage";
import Option5AboutPage from "@/pages/option5/AboutPage";

export default function Option5Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAF7] text-[#0F1B30]">
      <Option5Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Option5HomePage />} />
          <Route path="/products" element={<Option5ProductsPage />} />
          <Route path="/products/:slug" element={<Option5ProductDetailPage />} />
          <Route path="/blog" element={<Option5BlogPage />} />
          <Route path="/blog/:slug" element={<Option5BlogArticlePage />} />
          <Route path="/about" element={<Option5AboutPage />} />
        </Routes>
      </main>
      <Option5Footer />
    </div>
  );
}
