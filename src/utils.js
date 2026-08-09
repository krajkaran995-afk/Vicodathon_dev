const USERS_KEY = "abtalksUsers";
const SESSION_KEY = "abtalksSession";

export function readUsers() {
  try { return JSON.parse(localStorage.getItem(USERS_KEY) || "{}"); } catch { return {}; }
}
export function saveUsers(users) { localStorage.setItem(USERS_KEY, JSON.stringify(users)); }
export function normalizeEmail(email) { return email.trim().toLowerCase(); }

function dateOnly(value) {
  const d = value instanceof Date ? new Date(value) : new Date(value);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}
export function isoDate(value = new Date()) {
  const d = dateOnly(value);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
export function daysBetween(a, b) {
  return Math.max(0, Math.floor((dateOnly(b) - dateOnly(a)) / 86400000));
}
function sortedUnique(numbers) { return [...new Set(numbers.map(Number))].filter(Boolean).sort((a,b) => a-b); }

export function createProfile({ name, email }) {
  const startDate = isoDate();
  return {
    name: name.trim() || "Student",
    email: normalizeEmail(email),
    startDate,
    lastActiveDate: startDate,
    completedDays: [],
    missedDays: [],
    recoveredDays: [],
    dayProgress: {},
    completedAt: {},
    streak: 0,
    bestStreak: 0,
    lastCompletionDate: null
  };
}

// A streak is earned only by completing real challenge days on consecutive
// calendar dates. Logging in, opening a day, or recovering an old day does not
// create a streak.
export function calculateStreak(profile) {
  const completionDates = Object.values(profile.completedAt || {})
    .filter(Boolean)
    .map(isoDate);
  const uniqueDates = [...new Set(completionDates)].sort();
  if (!uniqueDates.length) return { streak: 0, bestStreak: Number(profile.bestStreak || 0) };

  let best = 1;
  let run = 1;
  for (let i = 1; i < uniqueDates.length; i += 1) {
    if (daysBetween(uniqueDates[i - 1], uniqueDates[i]) === 1) run += 1;
    else run = 1;
    best = Math.max(best, run);
  }

  const today = isoDate();
  const latest = uniqueDates[uniqueDates.length - 1];
  let current = 0;
  if (latest === today) {
    current = 1;
    for (let i = uniqueDates.length - 1; i > 0; i -= 1) {
      if (daysBetween(uniqueDates[i - 1], uniqueDates[i]) === 1) current += 1;
      else break;
    }
  }
  return { streak: current, bestStreak: Math.max(Number(profile.bestStreak || 0), best) };
}

export function syncProfile(profile) {
  const todayDate = dateOnly(new Date());
  const start = dateOnly(profile.startDate);
  const availableDay = Math.min(60, daysBetween(start, todayDate) + 1);
  const completed = sortedUnique(profile.completedDays || []);
  const recovered = sortedUnique(profile.recoveredDays || []);
  const missed = sortedUnique(profile.missedDays || []);

  for (let day = 1; day < availableDay; day += 1) {
    if (!completed.includes(day) && !missed.includes(day)) missed.push(day);
  }

  const streakInfo = calculateStreak(profile);
  // The next challenge unlocks with the next calendar day, not immediately
  // when the current day is completed.
  const currentDay = availableDay;

  return {
    ...profile,
    completedDays: completed,
    missedDays: sortedUnique(missed.filter(d => !completed.includes(d))),
    recoveredDays: recovered,
    currentDay,
    streak: streakInfo.streak,
    bestStreak: streakInfo.bestStreak,
    lastActiveDate: isoDate(todayDate)
  };
}

export function getCurrentProfile() {
  const session = localStorage.getItem(SESSION_KEY);
  if (!session) return null;
  const users = readUsers();
  const profile = users[session];
  if (!profile) return null;
  const synced = syncProfile(profile);
  if (JSON.stringify(synced) !== JSON.stringify(profile)) { users[session] = synced; saveUsers(users); }
  return synced;
}
export function saveProfile(profile) {
  const users = readUsers();
  const key = normalizeEmail(profile.email);
  users[key] = syncProfile(profile);
  saveUsers(users);
  localStorage.setItem(SESSION_KEY, key);
}
export function loginProfile(email) {
  const key = normalizeEmail(email);
  const users = readUsers();
  if (!users[key]) return { error: "No profile found for this email. Please create a profile first." };
  const profile = syncProfile(users[key]);
  users[key] = profile;
  saveUsers(users);
  localStorage.setItem(SESSION_KEY, key);
  return { profile };
}
export function signupProfile(name, email) {
  const key = normalizeEmail(email);
  const users = readUsers();
  if (users[key]) return { error: "A profile already exists with this email. Log in instead." };
  const profile = createProfile({ name, email: key });
  users[key] = profile;
  saveUsers(users);
  localStorage.setItem(SESSION_KEY, key);
  return { profile };
}
export function logoutProfile() { localStorage.removeItem(SESSION_KEY); }

export function dayStorageKey(email, day) { return `abtalks:${normalizeEmail(email)}:day:${day}`; }
export function getDayState(email, day) {
  try {
    return JSON.parse(localStorage.getItem(dayStorageKey(email, day)) || "null") || {
      stepData: {}, done: false
    };
  } catch { return { stepData: {}, done: false }; }
}
export function saveDayState(email, day, state) {
  localStorage.setItem(dayStorageKey(email, day), JSON.stringify(state));
}

export function isValidHttpUrl(value) {
  try { return /^https?:$/.test(new URL(value).protocol); } catch { return false; }
}
export function validateStep(step, value) {
  const text = String(value || "").trim();
  if (step.type === "about" || step.type === "interaction") return text.length >= step.minLength;
  if (["responsive", "github", "deploy", "linkedin"].includes(step.type)) {
    if (!isValidHttpUrl(text)) return false;
    if (step.type === "github" && !new URL(text).hostname.includes("github.com")) return false;
    if (step.type === "linkedin" && !new URL(text).hostname.includes("linkedin.com")) return false;
    return text.length >= step.minLength;
  }
  return false;
}
