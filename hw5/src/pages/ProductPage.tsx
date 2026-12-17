import { Link, useParams } from "react-router-dom";
import type { Product } from "../types";
import { RequestState } from "../components/RequestState";

interface ProductPageProps {
  products: Product[];
  isLoading: boolean;
  error: string;
}

export function ProductPage({ products, isLoading, error }: ProductPageProps) {
  const { id } = useParams<{ id: string }>();
  const productId = Number(id);
  const product: Product | undefined = products.find(
    (item) => item.id === productId,
  );

  if (isLoading) {
    return (
      <section className="space-y-6">
        <div className="space-y-2">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-stone-500">
            Страница товара
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
            Карточка товара
          </h1>
        </div>
        <RequestState isLoading={isLoading} error={error} />
      </section>
    );
  }

  if (error) {
    return (
      <section className="space-y-6">
        <div className="space-y-2">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-stone-500">
            Страница товара
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
            Карточка товара
          </h1>
        </div>
        <RequestState isLoading={isLoading} error={error} />
        <Link
          to="/"
          className="inline-flex items-center justify-center rounded-xl border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 transition hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-300 focus-visible:ring-offset-2"
        >
          Вернуться в каталог
        </Link>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="space-y-6">
        <div className="space-y-2">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-stone-500">
            Страница товара
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
            Товар не найден
          </h1>
          <p className="max-w-2xl text-sm leading-6 text-stone-600 sm:text-base">
            Товара с таким идентификатором нет в загруженном каталоге.
          </p>
        </div>

        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-stone-700">
            Проверьте ссылку или вернитесь в каталог.
          </p>
          <div className="mt-4">
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-xl bg-stone-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-stone-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 focus-visible:ring-offset-2"
            >
              Вернуться в каталог
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-stone-500">
          Страница товара
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
          {product.title}
        </h1>
        <p className="max-w-2xl text-sm leading-6 text-stone-600 sm:text-base">
          Информация о товаре из общего списка, загруженного из DummyJSON.
        </p>
      </div>

      <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
        <dl className="grid gap-5 sm:grid-cols-3">
          <div className="space-y-1">
            <dt className="text-sm font-medium text-stone-500">Название</dt>
            <dd className="text-base font-semibold text-stone-900">
              {product.title}
            </dd>
          </div>
          <div className="space-y-1">
            <dt className="text-sm font-medium text-stone-500">Категория</dt>
            <dd className="text-base text-stone-900">{product.category}</dd>
          </div>
          <div className="space-y-1">
            <dt className="text-sm font-medium text-stone-500">Цена</dt>
            <dd className="text-base font-semibold text-stone-900">
              {product.price}
            </dd>
          </div>
        </dl>

        <div className="mt-6 border-t border-stone-100 pt-5">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-xl border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 transition hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-300 focus-visible:ring-offset-2"
          >
            ← Назад в каталог
          </Link>
        </div>
      </div>
    </section>
  );
}
