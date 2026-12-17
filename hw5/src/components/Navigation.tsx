import { NavLink } from "react-router-dom";

interface NavigationProps {
  favoritesCount: number;
}

export function Navigation({ favoritesCount }: NavigationProps) {
  return (
    <header className="border-b border-stone-200 bg-white/95">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="min-w-0">
          <NavLink
            to="/"
            className="inline-block text-lg font-semibold tracking-tight text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 focus-visible:ring-offset-2 rounded-sm"
          >
            Каталог товаров
          </NavLink>
          <p className="mt-1 text-sm text-stone-500">
            DummyJSON • поиск по названию
          </p>
        </div>

        <nav aria-label="Основная навигация">
          <ul className="flex flex-wrap items-center gap-2">
            <li>
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  isActive
                    ? "inline-flex items-center rounded-xl bg-stone-900 px-4 py-2 text-sm font-medium text-white transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 focus-visible:ring-offset-2"
                    : "inline-flex items-center rounded-xl px-4 py-2 text-sm font-medium text-stone-700 transition hover:bg-stone-100 hover:text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 focus-visible:ring-offset-2"
                }
              >
                Каталог
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/favorites"
                className={({ isActive }) =>
                  isActive
                    ? "inline-flex items-center gap-2 rounded-xl bg-stone-900 px-4 py-2 text-sm font-medium text-white transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 focus-visible:ring-offset-2"
                    : "inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-stone-700 transition hover:bg-stone-100 hover:text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 focus-visible:ring-offset-2"
                }
              >
                <span>Избранное</span>
                <span
                  className="inline-flex min-w-6 items-center justify-center rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800"
                  aria-label={`Количество избранных товаров: ${favoritesCount}`}
                >
                  {favoritesCount}
                </span>
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
