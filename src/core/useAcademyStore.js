import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'arise_academy_state_v1';

function getLocalDateStr(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayStr() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return getLocalDateStr(d);
}

const DEFAULT_QUESTS = {
  lessonsToday: 0,
  xpToday: 0,
  spokenToday: 0,
};

export const DEFAULT_ACADEMY_STATE = {
  xp: 50,
  streak: 1,
  hearts: 5,
  dailyMinutes: 0,
  dailyTarget: 20,
  dailyQuests: { ...DEFAULT_QUESTS },
  lastActiveDate: getLocalDateStr(),
  goal: 'basics',
  accent: 'en-US',
  speechSpeed: 'clear',
  completedLessons: [],
  completedScenarios: [],
  masteredCards: [],
  completedSentences: [],
  completedStories: [],
  completedSongs: [],
  completedDuos: [],
  drawingNotify: false,
};

function normalizeState(rawState) {
  const merged = { ...DEFAULT_ACADEMY_STATE, ...(rawState || {}) };
  const today = getLocalDateStr();
  const yesterday = getYesterdayStr();

  merged.completedLessons = Array.isArray(merged.completedLessons) ? merged.completedLessons : [];
  merged.completedScenarios = Array.isArray(merged.completedScenarios) ? merged.completedScenarios : [];
  merged.masteredCards = Array.isArray(merged.masteredCards) ? merged.masteredCards : [];
  merged.completedSentences = Array.isArray(merged.completedSentences) ? merged.completedSentences : [];
  merged.completedStories = Array.isArray(merged.completedStories) ? merged.completedStories : [];
  merged.completedSongs = Array.isArray(merged.completedSongs) ? merged.completedSongs : [];
  merged.completedDuos = Array.isArray(merged.completedDuos) ? merged.completedDuos : [];
  if (!['slow', 'clear', 'normal'].includes(merged.speechSpeed)) {
    merged.speechSpeed = 'clear';
  }

  merged.hearts =
    typeof merged.hearts === 'number' ? Math.max(0, Math.min(5, merged.hearts)) : 5;

  const q = merged.dailyQuests || {};
  merged.dailyQuests = {
    lessonsToday: Number(q.lessonsToday) || 0,
    xpToday: Number(q.xpToday) || 0,
    spokenToday: Number(q.spokenToday) || 0,
  };

  if (merged.lastActiveDate !== today) {
    merged.dailyMinutes = 0;
    merged.hearts = 5;
    merged.dailyQuests = { ...DEFAULT_QUESTS };
    if (merged.lastActiveDate !== yesterday) {
      merged.streak = 0;
    }
  }

  return merged;
}

function withTodayActivity(prev, xpDelta, minutesDelta, questDelta = {}) {
  const today = getLocalDateStr();
  const yesterday = getYesterdayStr();
  let nextStreak = prev.streak || 0;
  let baseMinutes = prev.dailyMinutes || 0;
  let baseHearts = typeof prev.hearts === 'number' ? prev.hearts : 5;
  let baseQuests = prev.dailyQuests || { ...DEFAULT_QUESTS };

  if (prev.lastActiveDate !== today) {
    baseMinutes = 0;
    baseHearts = 5;
    baseQuests = { ...DEFAULT_QUESTS };
    nextStreak = prev.lastActiveDate === yesterday ? nextStreak + 1 : 1;
  } else if (nextStreak === 0) {
    nextStreak = 1;
  }

  return {
    ...prev,
    xp: prev.xp + xpDelta,
    hearts: baseHearts,
    dailyMinutes: baseMinutes + minutesDelta,
    streak: nextStreak,
    lastActiveDate: today,
    dailyQuests: {
      lessonsToday: (baseQuests.lessonsToday || 0) + (questDelta.lessons || 0),
      xpToday: (baseQuests.xpToday || 0) + xpDelta,
      spokenToday: (baseQuests.spokenToday || 0) + (questDelta.spoken || 0),
    },
  };
}

export function useAcademyStore() {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return normalizeState(JSON.parse(raw));
    } catch {}
    return normalizeState(DEFAULT_ACADEMY_STATE);
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }, [state]);

  const addXp = useCallback((amount, minutes = 5) => {
    setState((prev) => withTodayActivity(prev, amount, minutes));
  }, []);

  const loseHeart = useCallback(() => {
    setState((prev) => ({
      ...prev,
      hearts: Math.max(0, (typeof prev.hearts === 'number' ? prev.hearts : 5) - 1),
    }));
  }, []);

  const refillHearts = useCallback(() => {
    setState((prev) => ({ ...prev, hearts: 5 }));
  }, []);

  const recordSpokenPractice = useCallback(() => {
    setState((prev) => withTodayActivity(prev, 0, 1, { spoken: 1 }));
  }, []);

  const completeLesson = useCallback((lessonId) => {
    setState((prev) => {
      const isNew = !prev.completedLessons.includes(lessonId);
      const updated = withTodayActivity(prev, isNew ? 25 : 0, isNew ? 10 : 2, { lessons: 1 });
      return {
        ...updated,
        completedLessons: isNew ? [...prev.completedLessons, lessonId] : prev.completedLessons,
      };
    });
  }, []);

  const completeScenario = useCallback((scenarioId) => {
    setState((prev) => {
      if (prev.completedScenarios.includes(scenarioId)) return prev;
      return {
        ...withTodayActivity(prev, 15, 5),
        completedScenarios: [...prev.completedScenarios, scenarioId],
      };
    });
  }, []);

  const masterCard = useCallback((cardKey) => {
    setState((prev) => {
      if (prev.masteredCards.includes(cardKey)) return prev;
      return {
        ...withTodayActivity(prev, 5, 2),
        masteredCards: [...prev.masteredCards, cardKey],
      };
    });
  }, []);

  const completeSentence = useCallback((sentenceId) => {
    setState((prev) => {
      if (prev.completedSentences.includes(sentenceId)) return prev;
      return {
        ...withTodayActivity(prev, 10, 3),
        completedSentences: [...prev.completedSentences, sentenceId],
      };
    });
  }, []);

  const completeStory = useCallback((storyId) => {
    setState((prev) => {
      if (prev.completedStories.includes(storyId)) return prev;
      return {
        ...withTodayActivity(prev, 15, 6),
        completedStories: [...prev.completedStories, storyId],
      };
    });
  }, []);

  const completeSong = useCallback((songId) => {
    setState((prev) => {
      if (prev.completedSongs.includes(songId)) return prev;
      return {
        ...withTodayActivity(prev, 10, 4),
        completedSongs: [...prev.completedSongs, songId],
      };
    });
  }, []);

  const completeDuo = useCallback((duoId) => {
    setState((prev) => {
      if (prev.completedDuos.includes(duoId)) return prev;
      return {
        ...withTodayActivity(prev, 15, 5),
        completedDuos: [...prev.completedDuos, duoId],
      };
    });
  }, []);

  const updateSettings = useCallback((patch) => {
    setState((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetProgress = useCallback(() => {
    setState(normalizeState({ ...DEFAULT_ACADEMY_STATE, lastActiveDate: getLocalDateStr() }));
  }, []);

  const importState = useCallback((jsonText) => {
    try {
      const parsed = JSON.parse(jsonText);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return { ok: false, error: 'صيغة الملف غير صالحة.' };
      }
      setState(normalizeState(parsed));
      return { ok: true };
    } catch {
      return { ok: false, error: 'تعذر قراءة بيانات JSON.' };
    }
  }, []);

  return {
    state,
    addXp,
    loseHeart,
    refillHearts,
    recordSpokenPractice,
    completeLesson,
    completeScenario,
    masterCard,
    completeSentence,
    completeStory,
    completeSong,
    completeDuo,
    updateSettings,
    resetProgress,
    importState,
  };
}
