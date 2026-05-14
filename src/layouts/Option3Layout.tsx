import { Route, Routes } from "react-router-dom";
import Option3Header from "@/components/option3/Header";
import Option3Footer from "@/components/option3/Footer";
import Option3HomePage from "@/pages/option3/HomePage";
import Option3ProductsPage from "@/pages/option3/ProductsPage";
import Option3ProductDetailPage from "@/pages/option3/ProductDetailPage";

export default function Option3Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FBF9F4] text-[#27425C]">
      <Option3Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Option3HomePage />} />
          <Route path="/products" element={<Option3ProductsPage />} />
          <Route
            path="/products/:slug"
            element={<Option3ProductDetailPage />}
          />
        </Routes>
      </main>
      <Option3Footer />
    </div>
  );
}
