// Готовая защитная механика. Не изменяйте эту функцию.
function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function selectAttempts(filter) {
  // TODO: верните все попытки, прошедшие или не прошедшие порог.
  const attempts = window.reportData.attempts;

  if (filter === "passed") {
    return attempts.filter((attempt) => attempt.passed === true);
  }

  if (filter === "failed") {
    return attempts.filter((attempt) => attempt.passed === false);
  }

  return attempts;
}

function renderAttempts(attempts) {
  // TODO: соберите строки списка через forEach и строковый аккумулятор.
  // Перед вставкой имени вызовите готовую escapeHtml().
  const list = document.querySelector("#result-list");
  const count = document.querySelector("#result-count");

  let html = "";

  attempts.forEach((attempt) => {
    html += `
      <li class="result-item">
        <span class="result-name">${escapeHtml(attempt.name)}</span> — 
        ${attempt.score} из ${attempt.questionCount} (${attempt.percentage}%)
      </li>
    `;
  });

  list.innerHTML = html;
  count.textContent = `Показано: ${attempts.length} из ${window.reportData.attempts.length}`;
}

function startFilter() {
  // TODO: найдите форму, select, счётчик и список через querySelector().
  // TODO: подпишитесь на submit через addEventListener().
  // В обработчике вызовите preventDefault(), прочитайте value,
  // выберите попытки и замените innerHTML счётчика и списка.
  const form = document.querySelector("#filter-form");
  const select = document.querySelector("#filter");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const filter = select.value;
    const attempts = selectAttempts(filter);

    renderAttempts(attempts);
  });
}

startFilter();
