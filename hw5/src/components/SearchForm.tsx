import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

interface SearchFormProps {
  onSearch: (query: string) => void;
}

export function SearchForm({ onSearch }: SearchFormProps) {
  const [value, setValue] = useState("");
  const [formError, setFormError] = useState("");

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setValue(event.target.value);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedValue = value.trim();

    if (trimmedValue === "") {
      setFormError("Введите название товара");
      return;
    }

    if (trimmedValue.length === 1) {
      setFormError("Введите минимум 2 символа");
      return;
    }

    setFormError("");
    onSearch(trimmedValue);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3" noValidate>
      <div className="space-y-2">
        <label
          htmlFor="search-input"
          className="block text-sm font-medium text-stone-700"
        >
          Поиск по названию
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            id="search-input"
            name="search"
            type="text"
            value={value}
            onChange={handleChange}
            className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm text-stone-900 shadow-sm outline-none transition placeholder:text-stone-400 focus:border-stone-500 focus:ring-2 focus:ring-stone-200"
            aria-invalid={formError ? "true" : "false"}
            aria-describedby={formError ? "search-error" : undefined}
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-xl bg-stone-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-stone-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 focus-visible:ring-offset-2"
          >
            Найти
          </button>
        </div>
      </div>
      {formError ? (
        <p id="search-error" className="text-sm text-red-600" role="alert">
          {formError}
        </p>
      ) : null}
    </form>
  );
}
