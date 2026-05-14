import { Route, Routes } from "react-router-dom";
import Option6Header from "@/components/option6/Header";
import Option6Footer from "@/components/option6/Footer";
import { Option6CartProvider } from "@/components/option6/CartContext";
import Option6HomePage from "@/pages/option6/HomePage";
import Option6ProductsPage from "@/pages/option6/ProductsPage";
import Option6ProductDetailPage from "@/pages/option6/ProductDetailPage";
import Option6BlogPage from "@/pages/option6/BlogPage";
import Option6BlogArticlePage from "@/pages/option6/BlogArticlePage";
import Option6AboutPage from "@/pages/option6/AboutPage";
import Option6CartPage from "@/pages/option6/CartPage";
import Option6BundlePage from "@/pages/option6/BundlePage";
import Option6GoalQuizPage from "@/pages/option6/GoalQuizPage";
import Option6NotFoundPage from "@/pages/option6/NotFoundPage";

export default function Option6Layout() {
  return (
    <Option6CartProvider>
      <div className="flex min-h-screen flex-col bg-[#FBF9F4] text-[#0F1B30]">
        <Option6Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Option6HomePage />} />
            <Route path="/products" element={<Option6ProductsPage />} />
            <Route path="/products/:slug" element={<Option6ProductDetailPage />} />
            <Route path="/blog" element={<Option6BlogPage />} />
            <Route path="/blog/:slug" element={<Option6BlogArticlePage />} />
            <Route path="/about" element={<Option6AboutPage />} />
            <Route path="/cart" element={<Option6CartPage />} />
            <Route path="/bundle" element={<Option6BundlePage />} />
            <Route path="/quiz" element={<Option6GoalQuizPage />} />
            <Route path="*" element={<Option6NotFoundPage />} />
          </Routes>
        </main>
        <Option6Footer />
      </div>
    </Option6CartProvider>
  );
}
