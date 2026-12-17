import { Link } from "react-router-dom";
import type { Product } from "../types";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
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
    </article>
  );
}
