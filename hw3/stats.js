const PASSING_PERCENTAGE = 67;

function isArray(value) {
  return Array.isArray(value);
}

function isPlainObject(value) {
  return typeof value === "object" && value !== null && !isArray(value);
}

export function validateQuizData(data) {
  // TODO: проверьте корень, quizTitle, correctAnswers и attempts.
  // Для массивов вызывайте готовую функцию isArray(value).
  // У каждой попытки должны быть непустое имя и массив answers нужной длины.

  if (!isPlainObject(data)) {
    return false;
  }

  if (typeof data.quizTitle !== "string" || data.quizTitle.trim() === "") {
    return false;
  }

  if (!isArray(data.correctAnswers) || data.correctAnswers.length === 0) {
    return false;
  }

  if (!isArray(data.attempts) || data.attempts.length === 0) {
    return false;
  }

  for (const attempt of data.attempts) {
    if (!isPlainObject(attempt)) {
      return false;
    }

    if (typeof attempt.name !== "string" || attempt.name.trim() === "") {
      return false;
    }

    if (
      !isArray(attempt.answers) ||
      attempt.answers.length !== data.correctAnswers.length
    ) {
      return false;
    }
  }

  return true;
}

export function calculateAttempt(attempt, correctAnswers) {
  // TODO: посчитайте score, percentage и passed для одной попытки.
  // Процент округлите через Math.round(); порог хранится в PASSING_PERCENTAGE.
  let score = 0;

  for (let i = 0; i < correctAnswers.length; i++) {
    if (attempt.answers[i] === correctAnswers[i]) {
      score++;
    }
  }

  const percentage = Math.round((score / correctAnswers.length) * 100);

  return {
    name: attempt.name.trim(),
    score,
    percentage,
    passed: percentage >= PASSING_PERCENTAGE,
  };
}

export function calculateReport(data) {
  // TODO: рассчитайте все попытки и сводку.
  // При равном score оставьте первого лучшего участника.
  const attempts = data.attempts.map((attempt) =>
    calculateAttempt(attempt, data.correctAnswers),
  );

  const participantCount = attempts.length;

  const totalPercentage = attempts.reduce(
    (sum, attempt) => sum + attempt.percentage,
    0,
  );

  const averagePercentage = Math.round(totalPercentage / participantCount);

  const passedCount = attempts.filter((attempt) => attempt.passed).length;

  let best = attempts[0];
  for (const attempt of attempts) {
    if (attempt.score > best.score) {
      best = attempt;
    }
  }

  return {
    quizTitle: data.quizTitle.trim(),
    questionCount: data.correctAnswers.length,
    participantCount,
    averagePercentage,
    passedCount,
    threshold: PASSING_PERCENTAGE,
    best,
    attempts,
  };
}
