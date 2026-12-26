const TEAMBOOK_KEY = "pokedex-team-6";
const QUIZBOOK_KEY = "pokedex-quiz-10";
const MAX_TEAM_SIZE = 6;
const MAX_QUIZ_ITEMS = 10;

const THEME_KEY = "pokedex-theme";

function hasLocalStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function readJson(key, fallback) {
  if (!hasLocalStorage()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (err) {
    console.error(`Failed to read localStorage key "${key}":`, err);
    return fallback;
  }
}

function writeJson(key, value) {
  if (!hasLocalStorage()) return false;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (err) {
    console.error(`Failed to write localStorage key "${key}":`, err);
    return false;
  }
}

export function readSavedTeam() {
  const parsed = readJson(TEAMBOOK_KEY, null);
  if (!parsed || typeof parsed !== "object") {
    return { teamIds: [] };
  }

  const rawIds = Array.isArray(parsed.teamIds) ? parsed.teamIds : [];
  const teamIds = [...new Set(rawIds)]
    .map((id) => Number(id))
    .filter((id) => Number.isInteger(id) && id > 0)
    .slice(0, MAX_TEAM_SIZE);

  return { teamIds };
}

export function writeSavedTeam(team) {
  const current = readSavedTeam();
  const nextIds = Array.isArray(team?.teamIds)
    ? [...new Set(team.teamIds)]
        .map((id) => Number(id))
        .filter((id) => Number.isInteger(id) && id > 0)
        .slice(0, MAX_TEAM_SIZE)
    : current.teamIds;


  const payload = { teamIds: nextIds };
  writeJson(TEAMBOOK_KEY, payload);
  return payload;
}

export function updateSavedTeam(updater) {
  const current = readSavedTeam();
  const next = typeof updater === "function" ? updater(current) : { ...current, ...updater };
  return writeSavedTeam(next);
}

export function toggleTeamMember(pokemonId) {
  const id = Number(pokemonId);
  return updateSavedTeam((current) => {
    const exists = current.teamIds.includes(id);
    if (exists) {
      const teamIds = current.teamIds.filter((item) => item !== id);
      return { teamIds };
    }
    if (current.teamIds.length >= MAX_TEAM_SIZE) {
      return current;
    }
    return { ...current, teamIds: [...current.teamIds, id] };
  });
}

export function clearSavedTeam() {
  if (hasLocalStorage()) {
    window.localStorage.removeItem(TEAMBOOK_KEY);
  }
  return { teamIds: [] };
}

export function readSavedQuiz() {
  const parsed = readJson(QUIZBOOK_KEY, null);
  if (!parsed || typeof parsed !== "object") {
    return { items: [], score: 0, updatedAt: null };
  }

  return {
    items: Array.isArray(parsed.items) ? parsed.items.slice(0, MAX_QUIZ_ITEMS) : [],
    score: Number.isFinite(Number(parsed.score)) ? Number(parsed.score) : 0,
    updatedAt: parsed.updatedAt ?? null,
  };
}

export function writeSavedQuiz(quiz) {
  const payload = {
    items: Array.isArray(quiz?.items) ? quiz.items.slice(0, MAX_QUIZ_ITEMS) : [],
    score: Number.isFinite(Number(quiz?.score)) ? Number(quiz.score) : 0,
    updatedAt: new Date().toISOString(),
  };
  writeJson(QUIZBOOK_KEY, payload);
  return payload;
}

export function updateSavedQuiz(updater) {
  const current = readSavedQuiz();
  const next = typeof updater === "function" ? updater(current) : { ...current, ...updater };
  return writeSavedQuiz(next);
}

export function clearSavedQuiz() {
  if (hasLocalStorage()) {
    window.localStorage.removeItem(QUIZBOOK_KEY);
  }
  return { items: [], score: 0, updatedAt: null };
}


export function readSavedTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "dark" || saved === "light") return saved;
  } catch {
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function applyTheme(theme) {
  const root = document.documentElement;
  if (theme === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
  }
}
