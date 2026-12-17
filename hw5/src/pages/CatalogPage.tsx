import { useState } from "react";
import type { Product } from "../types";
import { ProductList } from "../components/ProductList";
import { RequestState } from "../components/RequestState";
import { SearchForm } from "../components/SearchForm";

interface CatalogPageProps {
  products: Product[];
  isLoading: boolean;
  error: string;
  favoriteIds: number[];
  onToggleFavorite: (id: number) => void;
}

export function CatalogPage({
  products,
  isLoading,
  error,
  favoriteIds,
  onToggleFavorite,
}: CatalogPageProps) {
  const [appliedQuery, setAppliedQuery] = useState("");

  function handleSearch(query: string) {
    setAppliedQuery(query);
  }

  const normalizedQuery = appliedQuery.trim().toLowerCase();
  const filteredProducts = normalizedQuery
    ? products.filter((product) =>
        product.title.toLowerCase().includes(normalizedQuery),
      )
    : products;

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-stone-500">
          Главная страница
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
          Каталог товаров
        </h1>
        <p className="max-w-2xl text-sm leading-6 text-stone-600 sm:text-base">
          Список товаров из DummyJSON с поиском по названию и возможностью
          добавить понравившиеся позиции в избранное.
        </p>
      </div>

      {isLoading ? <RequestState isLoading={isLoading} error={error} /> : null}

      {!isLoading && error ? (
        <RequestState isLoading={isLoading} error={error} />
      ) : null}

      {!isLoading && !error ? (
        <>
          <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-5">
            <SearchForm onSearch={handleSearch} />
          </div>

          <div className="space-y-4">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-stone-600">
                Показано товаров:{" "}
                <span className="font-semibold text-stone-900">
                  {filteredProducts.length}
                </span>
              </p>
              {normalizedQuery ? (
                <p className="text-sm text-stone-500">
                  Поиск по запросу:{" "}
                  <span className="font-medium text-stone-700">
                    «{appliedQuery.trim()}»
                  </span>
                </p>
              ) : null}
            </div>

            {filteredProducts.length > 0 ? (
              <ProductList
                products={filteredProducts}
                favoriteIds={favoriteIds}
                onToggleFavorite={onToggleFavorite}
              />
            ) : (
              <p className="rounded-2xl border border-stone-200 bg-white px-5 py-6 text-sm text-stone-600 shadow-sm">
                Ничего не найдено
              </p>
            )}
          </div>
        </>
      ) : null}
    </section>
  );
}
