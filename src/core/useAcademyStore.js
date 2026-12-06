import { useState, useEffect, useCallback } from 'react';

const LEGACY_STORAGE_KEY = 'arise_academy_state_v1';
const PROFILES_STORAGE_KEY = 'arise_academy_profiles_v1';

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
  hasOnboarded: false,
  avatar: '🦉',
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
  completedDrawings: [],
  artGallery: [],
  mistakes: [],
  drawingNotify: false,
};

function normalizeState(rawState) {
  const merged = { ...DEFAULT_ACADEMY_STATE, ...(rawState || {}) };
  const today = getLocalDateStr();
  const yesterday = getYesterdayStr();

  merged.hasOnboarded = Boolean(merged.hasOnboarded);
  merged.avatar = typeof merged.avatar === 'string' && merged.avatar ? merged.avatar : '🦉';
  merged.completedLessons = Array.isArray(merged.completedLessons) ? merged.completedLessons : [];
  merged.completedScenarios = Array.isArray(merged.completedScenarios) ? merged.completedScenarios : [];
  merged.masteredCards = Array.isArray(merged.masteredCards) ? merged.masteredCards : [];
  merged.completedSentences = Array.isArray(merged.completedSentences) ? merged.completedSentences : [];
  merged.completedStories = Array.isArray(merged.completedStories) ? merged.completedStories : [];
  merged.completedSongs = Array.isArray(merged.completedSongs) ? merged.completedSongs : [];
  merged.completedDuos = Array.isArray(merged.completedDuos) ? merged.completedDuos : [];
  merged.completedDrawings = Array.isArray(merged.completedDrawings) ? merged.completedDrawings : [];
  merged.artGallery = Array.isArray(merged.artGallery)
    ? merged.artGallery.filter((a) => a && a.id && a.dataUrl).slice(0, 6)
    : [];
  merged.mistakes = Array.isArray(merged.mistakes)
    ? merged.mistakes.filter((m) => m && m.id && m.en)
    : [];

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

function createInitialStore() {
  try {
    const saved = localStorage.getItem(PROFILES_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.profiles && typeof parsed.profiles === 'object') {
        const normalizedProfiles = {};
        for (const [id, prof] of Object.entries(parsed.profiles)) {
          normalizedProfiles[id] = {
            ...normalizeState(prof),
            id,
            name: typeof prof?.name === 'string' ? prof.name : '',
          };
        }
        const ids = Object.keys(normalizedProfiles);
        if (ids.length > 0) {
          const activeId = normalizedProfiles[parsed.activeProfileId]
            ? parsed.activeProfileId
            : ids[0];
          return {
            activeProfileId: activeId,
            sheetSyncUrl: typeof parsed.sheetSyncUrl === 'string' ? parsed.sheetSyncUrl : '',
            profiles: normalizedProfiles,
          };
        }
      }
    }
  } catch {}

  try {
    const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacyRaw) {
      const legacyParsed = JSON.parse(legacyRaw);
      return {
        activeProfileId: 'default',
        sheetSyncUrl: '',
        profiles: {
          default: {
            ...normalizeState({ ...legacyParsed, hasOnboarded: true }),
            id: 'default',
            name: 'متعلم أرياس',
          },
        },
      };
    }
  } catch {}

  return {
    activeProfileId: 'default',
    sheetSyncUrl: '',
    profiles: {
      default: {
        ...normalizeState(DEFAULT_ACADEMY_STATE),
        id: 'default',
        name: '',
      },
    },
  };
}

export function useAcademyStore() {
  const [storeData, setStoreData] = useState(createInitialStore);

  useEffect(() => {
    try {
      localStorage.setItem(PROFILES_STORAGE_KEY, JSON.stringify(storeData));
    } catch {}
  }, [storeData]);

  const activeProfile =
    storeData.profiles[storeData.activeProfileId] ||
    Object.values(storeData.profiles)[0];

  const updateActive = useCallback((updater) => {
    setStoreData((prev) => {
      const id = prev.activeProfileId;
      const current = prev.profiles[id];
      if (!current) return prev;
      const nextState = typeof updater === 'function' ? updater(current) : updater;
      if (nextState === current) return prev;
      return {
        ...prev,
        profiles: {
          ...prev.profiles,
          [id]: {
            ...nextState,
            id: current.id,
            name: typeof nextState.name === 'string' ? nextState.name : current.name,
          },
        },
      };
    });
  }, []);

  const completeOnboarding = useCallback(({ name, avatar = '🦉', goal = 'basics', dailyTarget = 20 }) => {
    const cleanName = String(name || '').trim() || 'بطل أرياس';
    updateActive((prev) => ({
      ...prev,
      name: cleanName,
      avatar: avatar || '🦉',
      goal: goal || 'basics',
      dailyTarget: Number(dailyTarget) || 20,
      hasOnboarded: true,
    }));
  }, [updateActive]);

  const addXp = useCallback((amount, minutes = 5) => {
    updateActive((prev) => withTodayActivity(prev, amount, minutes));
  }, [updateActive]);

  const loseHeart = useCallback(() => {
    updateActive((prev) => ({
      ...prev,
      hearts: Math.max(0, (typeof prev.hearts === 'number' ? prev.hearts : 5) - 1),
    }));
  }, [updateActive]);

  const refillHearts = useCallback(() => {
    updateActive((prev) => ({ ...prev, hearts: 5 }));
  }, [updateActive]);

  const recordSpokenPractice = useCallback(() => {
    updateActive((prev) => withTodayActivity(prev, 0, 1, { spoken: 1 }));
  }, [updateActive]);

  const completeLesson = useCallback((lessonId) => {
    updateActive((prev) => {
      const isNew = !prev.completedLessons.includes(lessonId);
      const updated = withTodayActivity(prev, isNew ? 25 : 0, isNew ? 10 : 2, { lessons: 1 });
      return {
        ...updated,
        completedLessons: isNew ? [...prev.completedLessons, lessonId] : prev.completedLessons,
      };
    });
  }, [updateActive]);

  const completeScenario = useCallback((scenarioId) => {
    updateActive((prev) => {
      if (prev.completedScenarios.includes(scenarioId)) return prev;
      return {
        ...withTodayActivity(prev, 15, 5),
        completedScenarios: [...prev.completedScenarios, scenarioId],
      };
    });
  }, [updateActive]);

  const masterCard = useCallback((cardKey) => {
    updateActive((prev) => {
      if (prev.masteredCards.includes(cardKey)) return prev;
      return {
        ...withTodayActivity(prev, 5, 2),
        masteredCards: [...prev.masteredCards, cardKey],
      };
    });
  }, [updateActive]);

  const completeSentence = useCallback((sentenceId) => {
    updateActive((prev) => {
      if (prev.completedSentences.includes(sentenceId)) return prev;
      return {
        ...withTodayActivity(prev, 10, 3),
        completedSentences: [...prev.completedSentences, sentenceId],
      };
    });
  }, [updateActive]);

  const completeStory = useCallback((storyId) => {
    updateActive((prev) => {
      if (prev.completedStories.includes(storyId)) return prev;
      return {
        ...withTodayActivity(prev, 15, 6),
        completedStories: [...prev.completedStories, storyId],
      };
    });
  }, [updateActive]);

  const completeSong = useCallback((songId) => {
    updateActive((prev) => {
      if (prev.completedSongs.includes(songId)) return prev;
      return {
        ...withTodayActivity(prev, 10, 4),
        completedSongs: [...prev.completedSongs, songId],
      };
    });
  }, [updateActive]);

  const completeDuo = useCallback((duoId) => {
    updateActive((prev) => {
      if (prev.completedDuos.includes(duoId)) return prev;
      return {
        ...withTodayActivity(prev, 15, 5),
        completedDuos: [...prev.completedDuos, duoId],
      };
    });
  }, [updateActive]);

  const completeDrawing = useCallback((drawingId) => {
    updateActive((prev) => {
      if (prev.completedDrawings.includes(drawingId)) return prev;
      return {
        ...withTodayActivity(prev, 20, 5),
        completedDrawings: [...prev.completedDrawings, drawingId],
      };
    });
  }, [updateActive]);

  const saveArtwork = useCallback(({ title, dataUrl }) => {
    if (!dataUrl) return;
    const entry = {
      id: `art-${Date.now()}`,
      title: title || 'رسمتي',
      dataUrl,
      createdAt: new Date().toISOString(),
    };
    updateActive((prev) => ({
      ...prev,
      artGallery: [entry, ...(prev.artGallery || [])].slice(0, 6),
    }));
  }, [updateActive]);

  const deleteArtwork = useCallback((id) => {
    updateActive((prev) => ({
      ...prev,
      artGallery: (prev.artGallery || []).filter((a) => a.id !== id),
    }));
  }, [updateActive]);

  const addMistake = useCallback((item) => {
    if (!item || !item.en) return;
    const mistakeId = item.id || item.en.toLowerCase().trim();
    updateActive((prev) => {
      const existing = prev.mistakes.find(
        (m) => m.id === mistakeId || m.en.toLowerCase().trim() === item.en.toLowerCase().trim()
      );
      if (existing) {
        return {
          ...prev,
          mistakes: prev.mistakes.map((m) =>
            m.id === existing.id
              ? { ...m, count: (m.count || 1) + 1, source: item.source || m.source }
              : m
          ),
        };
      }
      const nextMistake = {
        id: mistakeId,
        en: item.en,
        ar: item.ar || '',
        source: item.source || 'تدريب',
        count: 1,
      };
      return {
        ...prev,
        mistakes: [nextMistake, ...prev.mistakes].slice(0, 50),
      };
    });
  }, [updateActive]);

  const resolveMistake = useCallback((id) => {
    updateActive((prev) => {
      const exists = prev.mistakes.some((m) => m.id === id);
      if (!exists) return prev;
      return {
        ...withTodayActivity(prev, 10, 2),
        mistakes: prev.mistakes.filter((m) => m.id !== id),
      };
    });
  }, [updateActive]);

  const updateSettings = useCallback((patch) => {
    updateActive((prev) => ({ ...prev, ...patch }));
  }, [updateActive]);

  const resetProgress = useCallback(() => {
    updateActive((prev) => ({
      ...normalizeState({
        ...DEFAULT_ACADEMY_STATE,
        hasOnboarded: prev.hasOnboarded,
        avatar: prev.avatar,
        lastActiveDate: getLocalDateStr(),
      }),
      id: prev.id,
      name: prev.name,
    }));
  }, [updateActive]);

  const importState = useCallback((jsonText) => {
    try {
      const parsed = JSON.parse(jsonText);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return { ok: false, error: 'صيغة الملف غير صالحة.' };
      }
      updateActive((prev) => ({
        ...normalizeState({ ...parsed, hasOnboarded: true }),
        id: prev.id,
        name: prev.name || parsed.name || 'متعلم',
      }));
      return { ok: true };
    } catch {
      return { ok: false, error: 'تعذر قراءة بيانات JSON.' };
    }
  }, [updateActive]);

  const switchProfile = useCallback((profileId) => {
    setStoreData((prev) => {
      const target = prev.profiles[profileId];
      if (!target) return prev;
      return {
        ...prev,
        activeProfileId: profileId,
        profiles: {
          ...prev.profiles,
          [profileId]: { ...normalizeState(target), id: target.id, name: target.name },
        },
      };
    });
  }, []);

  const addProfile = useCallback((rawName, avatar = '🦉', goal = 'basics', dailyTarget = 20) => {
    const name = String(rawName || '').trim();
    if (!name) return { ok: false, error: 'اكتب اسم المتعلم أولاً.' };
    const id = `p-${Date.now()}`;
    setStoreData((prev) => ({
      ...prev,
      activeProfileId: id,
      profiles: {
        ...prev.profiles,
        [id]: {
          ...normalizeState({
            ...DEFAULT_ACADEMY_STATE,
            hasOnboarded: true,
            avatar: avatar || '🦉',
            goal: goal || 'basics',
            dailyTarget: Number(dailyTarget) || 20,
            lastActiveDate: getLocalDateStr(),
          }),
          id,
          name,
        },
      },
    }));
    return { ok: true, id };
  }, []);

  const setSheetSyncUrl = useCallback((url) => {
    setStoreData((prev) => ({ ...prev, sheetSyncUrl: url }));
  }, []);

  const syncWithSheet = useCallback(async (mode = 'push') => {
    const url = (storeData.sheetSyncUrl || '').trim();
    if (!/^https?:\/\//i.test(url)) {
      return { ok: false, message: 'أدخل رابط Google Apps Script Web App صحيحاً (يبدأ بـ https://).' };
    }

    const prof = storeData.profiles[storeData.activeProfileId];
    if (!prof) return { ok: false, message: 'لا يوجد ملف نشط للمزامنة.' };

    try {
      if (mode === 'pull') {
        const sep = url.includes('?') ? '&' : '?';
        const res = await fetch(`${url}${sep}action=load&profileId=${encodeURIComponent(prof.id)}`);
        if (!res.ok) return { ok: false, message: `خطأ من الخادم (${res.status}).` };
        const json = await res.json();
        const incoming = json?.data && typeof json.data === 'object' ? json.data : json;
        if (!incoming || typeof incoming !== 'object' || Array.isArray(incoming)) {
          return { ok: false, message: 'البيانات الواردة من Google Sheet غير صالحة.' };
        }
        updateActive((prev) => ({
          ...normalizeState({ ...incoming, hasOnboarded: true }),
          id: prev.id,
          name: prev.name,
        }));
        return { ok: true, message: `تم استرجاع تقدم "${prof.name}" من Google Sheet بنجاح!` };
      }

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'save',
          profileId: prof.id,
          profileName: prof.name,
          updatedAt: new Date().toISOString(),
          data: prof,
        }),
      });
      if (!res.ok) return { ok: false, message: `تعذر الإرسال (${res.status}).` };
      return { ok: true, message: `تمت مزامنة ملف "${prof.name}" مع Google Sheet بنجاح!` };
    } catch {
      return { ok: false, message: 'تعذر الاتصال بـ Google Sheet — تأكد من الرابط وإعدادات النشر.' };
    }
  }, [storeData.sheetSyncUrl, storeData.profiles, storeData.activeProfileId, updateActive]);

  return {
    state: activeProfile,
    profiles: Object.values(storeData.profiles),
    activeProfile: {
      id: activeProfile.id,
      name: activeProfile.name || 'متعلم جديد',
      avatar: activeProfile.avatar || '🦉',
    },
    sheetSyncUrl: storeData.sheetSyncUrl,
    completeOnboarding,
    switchProfile,
    addProfile,
    setSheetSyncUrl,
    syncWithSheet,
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
    completeDrawing,
    saveArtwork,
    deleteArtwork,
    addMistake,
    resolveMistake,
    updateSettings,
    resetProgress,
    importState,
  };
}
