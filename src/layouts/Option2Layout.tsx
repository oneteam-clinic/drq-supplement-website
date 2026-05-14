import { Route, Routes } from "react-router-dom";
import Option2Header from "@/components/option2/Header";
import Option2Footer from "@/components/option2/Footer";
import Option2HomePage from "@/pages/option2/HomePage";
import Option2ProductsPage from "@/pages/option2/ProductsPage";
import Option2ProductDetailPage from "@/pages/option2/ProductDetailPage";

export default function Option2Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0E1E36]">
      <Option2Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Option2HomePage />} />
          <Route path="/products" element={<Option2ProductsPage />} />
          <Route
            path="/products/:slug"
            element={<Option2ProductDetailPage />}
          />
        </Routes>
      </main>
      <Option2Footer />
    </div>
  );
}
