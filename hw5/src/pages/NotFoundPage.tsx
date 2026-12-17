import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-stone-500">
          Ошибка 404
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
          Маршрут не найден
        </h1>
        <p className="max-w-2xl text-sm leading-6 text-stone-600 sm:text-base">
          Такой страницы в приложении нет. Возможно, адрес введён с ошибкой или
          страница была перемещена.
        </p>
      </div>

      <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
        <p className="text-sm text-stone-700">
          Перейдите в каталог, чтобы продолжить работу с товарами.
        </p>
        <div className="mt-4">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-xl bg-stone-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-stone-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 focus-visible:ring-offset-2"
          >
            Перейти в каталог
          </Link>
        </div>
      </div>
    </section>
  );
}
