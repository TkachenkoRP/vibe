import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import { CatalogPage } from "./pages/CatalogPage";
import type { Product } from "./types";
import type { ProductsResponse } from "./types";
import { Navigation } from "./components/Navigation";
import { FavoritesPage } from "./pages/FavoritesPage";
import { ProductPage } from "./pages/ProductPage";
import { NotFoundPage } from "./pages/NotFoundPage";

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch("https://dummyjson.com/products?limit=30");

        if (!response.ok) {
          throw new Error("Request failed");
        }

        const data: ProductsResponse = await response.json();
        setProducts(data.products);
      } catch {
        setError("Не удалось загрузить товары");
      } finally {
        setIsLoading(false);
      }
    }

    loadProducts();
  }, []);

  function handleToggleFavorite(productId: number) {
    setFavoriteIds((currentFavoriteIds) => {
      if (currentFavoriteIds.includes(productId)) {
        return currentFavoriteIds.filter(
          (favoriteId) => favoriteId !== productId,
        );
      }

      return [...currentFavoriteIds, productId];
    });
  }

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <Navigation favoritesCount={favoriteIds.length} />

      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <Routes>
          <Route
            path="/"
            element={
              <CatalogPage
                products={products}
                isLoading={isLoading}
                error={error}
                favoriteIds={favoriteIds}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />
          <Route
            path="/favorites"
            element={
              <FavoritesPage
                products={products}
                isLoading={isLoading}
                error={error}
                favoriteIds={favoriteIds}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />
          <Route
            path="/products/:id"
            element={
              <ProductPage
                products={products}
                isLoading={isLoading}
                error={error}
              />
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <footer className="border-t border-stone-200 bg-white">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-5 text-sm text-stone-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>Учебный проект: каталог товаров на React + TypeScript.</p>
          <p>Источник данных: DummyJSON.</p>
        </div>
      </footer>
    </div>
  );
}
