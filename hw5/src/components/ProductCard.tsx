import { Link } from "react-router-dom";
import type { Product } from "../types";

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
}

export function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
}: ProductCardProps) {
  const favoriteButtonLabel = isFavorite
    ? "Убрать из избранного"
    : "В избранное";
  const favoriteButtonClassName = isFavorite
    ? "inline-flex items-center justify-center rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-medium text-rose-700 transition hover:bg-rose-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 focus-visible:ring-offset-2"
    : "inline-flex items-center justify-center rounded-xl border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 transition hover:border-stone-400 hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-300 focus-visible:ring-offset-2";

  return (
    <article className="flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex-1 space-y-3">
        <p className="inline-flex w-fit rounded-full bg-stone-100 px-3 py-1 text-xs font-medium tracking-wide text-stone-600">
          {product.category}
        </p>
        <h2 className="text-lg font-semibold leading-snug text-stone-900">
          <Link
            to={`/products/${product.id}`}
            className="transition hover:text-stone-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 focus-visible:ring-offset-2 rounded-sm"
          >
            {product.title}
          </Link>
        </h2>
        <p className="text-base text-stone-700">
          <span className="text-sm text-stone-500">Цена: </span>
          <span className="font-semibold text-stone-900">{product.price}</span>
        </p>
      </div>

      <div className="mt-5 flex flex-col gap-3 border-t border-stone-100 pt-4">
        <Link
          to={`/products/${product.id}`}
          className="text-sm font-medium text-stone-700 underline decoration-stone-300 underline-offset-4 transition hover:text-stone-900 hover:decoration-stone-500"
        >
          Открыть товар
        </Link>
        <button
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          className={favoriteButtonClassName}
          aria-pressed={isFavorite}
          aria-label={`${favoriteButtonLabel}: ${product.title}`}
        >
          {favoriteButtonLabel}
        </button>
      </div>
    </article>
  );
}
