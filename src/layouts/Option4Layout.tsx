import { Route, Routes } from "react-router-dom";
import Option4Header from "@/components/option4/Header";
import Option4Footer from "@/components/option4/Footer";
import Option4HomePage from "@/pages/option4/HomePage";
import Option4ProductsPage from "@/pages/option4/ProductsPage";
import Option4ProductDetailPage from "@/pages/option4/ProductDetailPage";

export default function Option4Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F5F1E8] text-[#0F1410]">
      <Option4Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Option4HomePage />} />
          <Route path="/products" element={<Option4ProductsPage />} />
          <Route
            path="/products/:slug"
            element={<Option4ProductDetailPage />}
          />
        </Routes>
      </main>
      <Option4Footer />
    </div>
  );
}
