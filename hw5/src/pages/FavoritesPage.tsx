import type { Product } from "../types";
import { ProductList } from "../components/ProductList";
import { RequestState } from "../components/RequestState";

interface FavoritesPageProps {
  products: Product[];
  isLoading: boolean;
  error: string;
  favoriteIds: number[];
  onToggleFavorite: (id: number) => void;
}

export function FavoritesPage({
  products,
  isLoading,
  error,
  favoriteIds,
  onToggleFavorite,
}: FavoritesPageProps) {
  const favoriteProducts = products.filter((product) =>
    favoriteIds.includes(product.id),
  );

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-stone-500">
          Избранное
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
          Избранные товары
        </h1>
        <p className="max-w-2xl text-sm leading-6 text-stone-600 sm:text-base">
          Здесь собраны товары, которые вы отметили в каталоге. Список хранится
          только в текущей сессии.
        </p>
      </div>

      {isLoading ? <RequestState isLoading={isLoading} error={error} /> : null}

      {!isLoading && error ? (
        <RequestState isLoading={isLoading} error={error} />
      ) : null}

      {!isLoading && !error ? (
        <>
          <p className="text-sm text-stone-600">
            В избранном:{" "}
            <span className="font-semibold text-stone-900">
              {favoriteProducts.length}
            </span>
          </p>

          {favoriteProducts.length > 0 ? (
            <ProductList
              products={favoriteProducts}
              favoriteIds={favoriteIds}
              onToggleFavorite={onToggleFavorite}
            />
          ) : (
            <p className="rounded-2xl border border-stone-200 bg-white px-5 py-6 text-sm text-stone-600 shadow-sm">
              В избранном пока ничего нет
            </p>
          )}
        </>
      ) : null}
    </section>
  );
}
