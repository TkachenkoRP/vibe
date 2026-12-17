interface RequestStateProps {
  isLoading: boolean;
  error: string;
}

export function RequestState({ isLoading, error }: RequestStateProps) {
  if (isLoading) {
    return (
      <p className="rounded-2xl border border-stone-200 bg-white px-5 py-4 text-sm text-stone-600 shadow-sm">
        Загрузка товаров…
      </p>
    );
  }

  if (error) {
    return (
      <p
        className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700"
        role="alert"
      >
        {error}
      </p>
    );
  }

  return null;
}
