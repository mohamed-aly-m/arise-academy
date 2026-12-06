import React, { useState, useEffect, useCallback, useRef } from 'react';
import confetti from 'canvas-confetti';
import {
  Sparkles,
  MessageCircle,
  Layers,
  Puzzle,
  BookOpen,
  Music,
  Users,
  BarChart3,
  Volume2,
  X,
  CheckCircle2,
  RotateCcw,
  Download,
  Upload,
  Play,
  Square,
  Menu,
  VolumeX,
  Trophy,
  Heart,
  Target,
  RefreshCw,
  UserPlus,
  Bot,
  Send,
} from 'lucide-react';
import {
  STAGES,
  ROLEPLAY_SCENARIOS,
  FLASHCARDS,
  SENTENCE_BUILDERS,
  SHORT_STORIES,
  RHYTHM_SONGS,
  HOME_DUO_DIALOGUES,
} from './curriculumData';
import {
  speakText,
  speakSequence,
  stopSpeech,
  SPEECH_RATES,
  playCorrectSound,
  playWrongSound,
} from '../../core/speech';
import PronunciationTester from '../../core/PronunciationTester';

const DEFAULT_RP_COACH = 'اختر الرد الأنسب عشان تاخد تقييم فوري من المدرب الذكي.';
const SPEED_OPTIONS = [
  { id: 'slow', label: '🐢 بطيء' },
  { id: 'clear', label: '🎧 واضح' },
  { id: 'normal', label: '⚡ طبيعي' },
];
const TUTOR_STARTERS = [
  'اشرحلي الفرق بين in و on و at ببساطة',
  'صححلي الجملة دي: I go to work yesterday',
  'اعمل لي حوار قصير في مطعم',
];

function extractEnglishText(text = '') {
  const matches = text.match(/[A-Za-z][A-Za-z0-9\s',.!?-]{2,}/g);
  return matches ? matches.map((s) => s.trim()).join('. ') : '';
}

function scrambleWords(words) {
  const items = words.map((word, idx) => ({ id: `${idx}-${word}`, word }));
  if (items.length <= 1) return items;
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  if (copy.every((item, idx) => item.word === words[idx])) {
    [copy[0], copy[copy.length - 1]] = [copy[copy.length - 1], copy[0]];
  }
  return copy;
}

export default function EnglishTrack({ store }) {
  const {
    state,
    profiles,
    activeProfile,
    sheetSyncUrl,
    switchProfile,
    addProfile,
    setSheetSyncUrl,
    syncWithSheet,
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
    addMistake,
    resolveMistake,
    updateSettings,
    resetProgress,
    importState,
  } = store;

  const [tab, setTab] = useState('path');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activeLesson, setActiveLesson] = useState(null);
  const [lessonStep, setLessonStep] = useState(0); // 0..4 interactive steps, 5 = celebration
  const [soundMuted, setSoundMuted] = useState(false);
  const [lessonStats, setLessonStats] = useState({ correct: 0, attempts: 0 });
  const [listenChoice, setListenChoice] = useState(null);
  const [listenDone, setListenDone] = useState(false);
  const [lessonTilesPool, setLessonTilesPool] = useState([]);
  const [lessonTilesSelected, setLessonTilesSelected] = useState([]);
  const [lessonTileStatus, setLessonTileStatus] = useState('idle');
  const [lessonSpokenPassed, setLessonSpokenPassed] = useState(false);
  const [selectedQuizIdx, setSelectedQuizIdx] = useState(null);
  const [quizCorrect, setQuizCorrect] = useState(false);

  // Roleplay state
  const [rpIdx, setRpIdx] = useState(0);
  const [rpStep, setRpStep] = useState(0);
  const [rpCoach, setRpCoach] = useState(DEFAULT_RP_COACH);
  const [rpWrongIdx, setRpWrongIdx] = useState(null);

  // Flashcards state
  const [fcIdx, setFcIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Sentence Builder state
  const [sbIdx, setSbIdx] = useState(0);
  const [sbPool, setSbPool] = useState(() => scrambleWords(SENTENCE_BUILDERS[0].words));
  const [sbSelected, setSbSelected] = useState([]);
  const [sbStatus, setSbStatus] = useState('idle'); // 'idle' | 'correct' | 'wrong'

  // Stats / Backup state
  const [confirmReset, setConfirmReset] = useState(false);
  const [importMsg, setImportMsg] = useState(null);
  const [newProfileName, setNewProfileName] = useState('');
  const [syncBusy, setSyncBusy] = useState(false);
  const [syncStatus, setSyncStatus] = useState(null);

  // AI Tutor state
  const [tutorMessages, setTutorMessages] = useState([
    {
      role: 'assistant',
      content:
        'أهلاً بيك! أنا مرشدك الذكي في Arise Academy 🤖 اسألني عن أي قاعدة، نطق، تصحيح جملة، أو اطلب حوار عملي وهرد عليك فوراً!',
    },
  ]);
  const [tutorInput, setTutorInput] = useState('');
  const [tutorLoading, setTutorLoading] = useState(false);
  const [tutorError, setTutorError] = useState('');

  // Short Stories state
  const [storyIdx, setStoryIdx] = useState(0);
  const [storyPlaying, setStoryPlaying] = useState(false);
  const [activeStoryLine, setActiveStoryLine] = useState(-1);
  const [showStoryAr, setShowStoryAr] = useState(true);
  const [storyQuizIdx, setStoryQuizIdx] = useState(null);
  const [storyQuizCorrect, setStoryQuizCorrect] = useState(false);

  // Songs & Rhythm state
  const [songIdx, setSongIdx] = useState(0);
  const [songPlaying, setSongPlaying] = useState(false);
  const [activeSongLine, setActiveSongLine] = useState(-1);
  const [beatOn, setBeatOn] = useState(false);
  const beatRef = useRef({ ctx: null, timer: null, step: 0 });

  // Home Duo Practice state
  const [duoIdx, setDuoIdx] = useState(0);
  const [duoRole, setDuoRole] = useState('all'); // 'all' | 'A' | 'B'
  const [duoPlaying, setDuoPlaying] = useState(false);
  const [activeDuoLine, setActiveDuoLine] = useState(-1);
  const [showDuoAr, setShowDuoAr] = useState(true);

  const stopLofiBeat = useCallback(() => {
    const { timer, ctx } = beatRef.current;
    if (timer) clearInterval(timer);
    if (ctx && ctx.state !== 'closed') {
      try {
        ctx.close();
      } catch {}
    }
    beatRef.current = { ctx: null, timer: null, step: 0 };
    setBeatOn(false);
  }, []);

  const startLofiBeat = useCallback(() => {
    if (typeof window === 'undefined') return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    stopLofiBeat();
    const ctx = new AudioCtx();
    const chords = [261.63, 329.63, 392.0, 293.66];

    const playStep = () => {
      if (!ctx || ctx.state === 'closed') return;
      const now = ctx.currentTime;
      const step = beatRef.current.step % 4;
      beatRef.current.step += 1;

      // Kick on 0, soft snare on 2
      if (step === 0 || step === 2) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = step === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(step === 0 ? 115 : 190, now);
        osc.frequency.exponentialRampToValueAtTime(step === 0 ? 45 : 110, now + 0.12);
        gain.gain.setValueAtTime(step === 0 ? 0.14 : 0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.15);
      }

      // Soft chime on 0 & 2, gentle hi-hat on 1 & 3
      const chimeOsc = ctx.createOscillator();
      const chimeGain = ctx.createGain();
      if (step === 0 || step === 2) {
        chimeOsc.type = 'sine';
        const freq = chords[(beatRef.current.step >> 1) % chords.length];
        chimeOsc.frequency.setValueAtTime(freq, now);
        chimeGain.gain.setValueAtTime(0.035, now);
        chimeGain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        chimeOsc.connect(chimeGain);
        chimeGain.connect(ctx.destination);
        chimeOsc.start(now);
        chimeOsc.stop(now + 0.36);
      } else {
        chimeOsc.type = 'triangle';
        chimeOsc.frequency.setValueAtTime(3600, now);
        chimeGain.gain.setValueAtTime(0.015, now);
        chimeGain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
        chimeOsc.connect(chimeGain);
        chimeGain.connect(ctx.destination);
        chimeOsc.start(now);
        chimeOsc.stop(now + 0.04);
      }
    };

    playStep();
    const timer = setInterval(playStep, 460);
    beatRef.current = { ctx, timer, step: 1 };
    setBeatOn(true);
  }, [stopLofiBeat]);

  useEffect(() => {
    return () => {
      stopSpeech();
      stopLofiBeat();
    };
  }, [stopLofiBeat]);

  const totalLessons = STAGES.reduce((sum, s) => sum + s.lessons.length, 0);
  const pct = Math.round((state.completedLessons.length / totalLessons) * 100);
  const preferredRate = SPEECH_RATES[state.speechSpeed] || SPEECH_RATES.clear;

  useEffect(() => {
    if (!activeLesson) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveLesson(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeLesson]);

  const openLesson = (lesson) => {
    const buildTarget = lesson.phrases[1] || lesson.phrases[0];
    setActiveLesson(lesson);
    setLessonStep(0);
    setLessonStats({ correct: 0, attempts: 0 });
    setListenChoice(null);
    setListenDone(false);
    setLessonTilesPool(scrambleWords(buildTarget.en.split(/\s+/)));
    setLessonTilesSelected([]);
    setLessonTileStatus('idle');
    setLessonSpokenPassed(false);
    setSelectedQuizIdx(null);
    setQuizCorrect(false);
  };

  const recordLessonAttempt = (isCorrect) => {
    setLessonStats((prev) => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      attempts: prev.attempts + 1,
    }));
    if (isCorrect) {
      playCorrectSound(soundMuted);
    } else {
      playWrongSound(soundMuted);
      loseHeart();
    }
  };

  const finishLessonStep = () => {
    if (!activeLesson) return;
    completeLesson(activeLesson.id);
    confetti({ particleCount: 70, spread: 75, origin: { y: 0.6 } });
    setLessonStep(5);
  };

  const loadSentence = useCallback((index) => {
    const target = SENTENCE_BUILDERS[index];
    setSbIdx(index);
    setSbPool(scrambleWords(target.words));
    setSbSelected([]);
    setSbStatus('idle');
  }, []);

  const handleCheckSentence = () => {
    const sentence = SENTENCE_BUILDERS[sbIdx];
    const built = sbSelected.map((t) => t.word).join(' ');
    const target = sentence.words.join(' ');
    if (built === target) {
      setSbStatus('correct');
      speakText(target, state.accent, preferredRate);
      if (!state.completedSentences.includes(sentence.id)) {
        completeSentence(sentence.id);
        confetti({ particleCount: 45, spread: 60, origin: { y: 0.65 } });
      }
    } else {
      setSbStatus('wrong');
      addMistake({
        id: `sb-${sentence.id}`,
        en: target,
        ar: sentence.ar,
        source: 'تركيب الجمل',
      });
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'arise-academy-backup.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = importState(String(reader.result || ''));
      setImportMsg(
        res.ok
          ? { ok: true, text: 'تم استيراد التقدم بنجاح!' }
          : { ok: false, text: res.error || 'فشل الاستيراد.' }
      );
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const scenario = ROLEPLAY_SCENARIOS[rpIdx];
  const currentRpStep = scenario.steps[rpStep];
  const scenarioDone = state.completedScenarios.includes(scenario.id);
  const card = FLASHCARDS[fcIdx];
  const cardMastered = state.masteredCards.includes(card.en);
  const sentence = SENTENCE_BUILDERS[sbIdx];
  const sentenceDone = state.completedSentences.includes(sentence.id);
  const story = SHORT_STORIES[storyIdx];
  const storyDone = state.completedStories.includes(story.id);
  const song = RHYTHM_SONGS[songIdx];
  const songDone = state.completedSongs.includes(song.id);
  const dialogue = HOME_DUO_DIALOGUES[duoIdx];
  const duoDone = state.completedDuos.includes(dialogue.id);
  const allLessons = STAGES.flatMap((s) => s.lessons);
  const recommendedLesson =
    allLessons.find((l) => l.tag === state.goal && !state.completedLessons.includes(l.id)) ||
    allLessons.find((l) => !state.completedLessons.includes(l.id)) ||
    allLessons[0];

  const navItems = [
    { id: 'path', label: 'خطتي الذكية', icon: Sparkles, badge: `${state.completedLessons.length}/${totalLessons}` },
    { id: 'roleplay', label: 'محاكي المواقف', icon: MessageCircle, badge: `${state.completedScenarios.length}/${ROLEPLAY_SCENARIOS.length}` },
    { id: 'flashcards', label: 'البطاقات الذكية', icon: Layers, badge: `${state.masteredCards.length}/${FLASHCARDS.length}` },
    { id: 'builder', label: 'تركيب الجمل', icon: Puzzle, badge: `${state.completedSentences.length}/${SENTENCE_BUILDERS.length}` },
    { id: 'stories', label: 'القصص القصيرة', icon: BookOpen, badge: `${state.completedStories.length}/${SHORT_STORIES.length}` },
    { id: 'songs', label: 'الأغاني والكلمات', icon: Music, badge: `${state.completedSongs.length}/${RHYTHM_SONGS.length}` },
    { id: 'duo', label: 'تدريب البيت الثنائي', icon: Users, badge: `${state.completedDuos.length}/${HOME_DUO_DIALOGUES.length}` },
    { id: 'tutor', label: 'المرشد الذكي', icon: Bot },
    { id: 'mistakes', label: 'مراجعة الأخطاء', icon: Target, badge: `${(state.mistakes || []).length}` },
    { id: 'stats', label: 'الإحصائيات والنسخ', icon: BarChart3 },
  ];
  const activeNav = navItems.find((n) => n.id === tab) || navItems[0];
  const ActiveNavIcon = activeNav.icon;

  const sendTutorMessage = async (rawText) => {
    const text = String(rawText || '').trim();
    if (!text || tutorLoading) return;

    const historySnapshot = tutorMessages.slice(-8);
    setTutorMessages((prev) => [...prev, { role: 'user', content: text }]);
    setTutorInput('');
    setTutorError('');
    setTutorLoading(true);

    try {
      const res = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: historySnapshot,
          goal: state.goal,
          accent: state.accent,
        }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error('LOCAL_DEV_UNAVAILABLE');
      }
      const data = await res.json();
      if (!res.ok || !data?.reply) {
        throw new Error(data?.error || 'تعذر الحصول على رد من المرشد الذكي.');
      }
      setTutorMessages((prev) => [...prev, { role: 'assistant', content: data.reply }]);
    } catch (err) {
      if (err?.message === 'LOCAL_DEV_UNAVAILABLE' || err instanceof TypeError) {
        setTutorError(
          'خدمة /api/tutor غير متاحة في وضع vite dev العادي — تعمل مباشرة بعد النشر على Vercel أو محلياً باستخدام vercel dev.'
        );
      } else {
        setTutorError(err?.message || 'حدث خطأ أثناء الاتصال بالمرشد الذكي.');
      }
    } finally {
      setTutorLoading(false);
    }
  };

  const switchTab = (nextTab) => {
    if (tab !== nextTab) {
      stopSpeech();
      setStoryPlaying(false);
      setActiveStoryLine(-1);
      setSongPlaying(false);
      setActiveSongLine(-1);
      setDuoPlaying(false);
      setActiveDuoLine(-1);
      if (nextTab !== 'songs') stopLofiBeat();
    }
    setTab(nextTab);
    setMobileNavOpen(false);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 items-start" dir="rtl">
      {/* Desktop RTL Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 shrink-0 lg:sticky lg:top-20 glass-panel rounded-2xl p-3 space-y-1.5">
        <p className="px-3 py-1 text-[11px] font-bold text-slate-400">أقسام المسار</p>
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => switchTab(item.id)}
              className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-bold flex items-center justify-between gap-2 transition ${
                active
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                  : 'text-slate-300 hover:bg-arise-cardHover hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </span>
              {item.badge && (
                <span
                  className={`text-[11px] px-2 py-0.5 rounded-full en-text shrink-0 ${
                    active ? 'bg-white/20 text-white' : 'bg-arise-bg text-slate-400'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </aside>

      {/* Mobile Drawer Toggle & Dropdown */}
      <div className="lg:hidden w-full space-y-2">
        <div className="glass-panel rounded-2xl p-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="p-2 rounded-xl bg-indigo-600 text-white shrink-0">
              <ActiveNavIcon className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] text-slate-400 font-bold">القسم الحالي</p>
              <p className="text-sm font-extrabold text-white truncate">{activeNav.label}</p>
            </div>
          </div>
          <button
            onClick={() => setMobileNavOpen((o) => !o)}
            className="px-3.5 py-2 rounded-xl bg-arise-bg hover:bg-arise-cardHover border border-arise-border text-xs font-extrabold text-white flex items-center gap-1.5 shrink-0"
          >
            {mobileNavOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            <span>الأقسام</span>
          </button>
        </div>

        {mobileNavOpen && (
          <div className="glass-panel rounded-2xl p-2.5 space-y-1 shadow-xl">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => switchTab(item.id)}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-bold flex items-center justify-between gap-2 transition ${
                    active
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                      : 'text-slate-300 hover:bg-arise-cardHover'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </span>
                  {item.badge && (
                    <span
                      className={`text-[11px] px-2 py-0.5 rounded-full en-text ${
                        active ? 'bg-white/20 text-white' : 'bg-arise-bg text-slate-400'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 w-full space-y-6">

      {/* TAB: AI PATH */}
      {tab === 'path' && (
        <div className="space-y-6">
          <div className="space-y-5">
            <div className="w-full glass-panel rounded-2xl overflow-hidden">
              <div className="relative h-56 sm:h-72 w-full overflow-hidden">
                <img
                  src="/images/hero-desk.jpg"
                  alt="Arise Academy Study Desk"
                  className="w-full h-56 sm:h-72 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-arise-card via-arise-card/50 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 space-y-2">
                  <span className="inline-block text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 backdrop-blur-sm">
                    خطة AI غير تقليدية
                  </span>
                  <h1 className="text-xl sm:text-3xl font-extrabold text-white leading-snug">
                    اتكلم إنجليزي من أول يوم — من غير حفظ ممل
                  </h1>
                </div>
              </div>

              <div className="p-5 sm:p-6 space-y-4">
                <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
                  منهج عملي يركز على النطق الحقيقي ومواقف الحياة اليومية بدل الجداول النظرية المعقدة.
                </p>
                <div className="space-y-2 max-w-2xl">
                  <div className="w-full h-2.5 bg-arise-bg rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-l from-emerald-400 to-indigo-500 transition-all" style={{ width: `${pct}%` }} />
                  </div>
                  <p className="text-xs font-bold text-amber-300">{pct}% مكتمل ({state.completedLessons.length} / {totalLessons} دروس)</p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    onClick={() => recommendedLesson && openLesson(recommendedLesson)}
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-l from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs sm:text-sm font-extrabold shadow-lg shadow-indigo-500/25 transition"
                  >
                    ابدأ الدرس المقترح الآن
                  </button>
                  <button
                    onClick={() => setTab('roleplay')}
                    className="px-4 py-2.5 rounded-xl bg-arise-bg/80 hover:bg-arise-cardHover border border-arise-border text-slate-200 text-xs sm:text-sm font-bold transition"
                  >
                    جرب محاكي المحادثة
                  </button>
                </div>
              </div>
            </div>

            <div className="w-full glass-panel rounded-2xl p-5 space-y-4">
              <h2 className="font-extrabold text-sm text-white">مُصمم الخطة الذكي</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
                <div className="space-y-1.5">
                  <span className="text-xs font-bold text-slate-400">هدفك الحالي</span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { id: 'basics', label: 'تأسيس' },
                      { id: 'daily', label: 'حياة يومية' },
                      { id: 'work', label: 'عمل وسفر' },
                    ].map((g) => (
                      <button
                        key={g.id}
                        onClick={() => updateSettings({ goal: g.id })}
                        className={`py-2 rounded-lg text-xs font-bold border ${
                          state.goal === g.id
                            ? 'bg-indigo-600/30 border-indigo-400 text-white'
                            : 'bg-arise-card border-arise-border text-slate-300'
                        }`}
                      >
                        {g.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-400">الهدف اليومي</label>
                  <select
                    value={state.dailyTarget}
                    onChange={(e) => updateSettings({ dailyTarget: Number(e.target.value) })}
                    className="w-full bg-arise-card border border-arise-border rounded-lg px-2.5 py-2 text-xs font-bold text-white"
                  >
                    <option value={10}>10 دقائق / يوم</option>
                    <option value={20}>20 دقيقة / يوم</option>
                    <option value={35}>35 دقيقة / يوم</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-400">لهجة النطق</label>
                  <select
                    value={state.accent}
                    onChange={(e) => updateSettings({ accent: e.target.value })}
                    className="w-full bg-arise-card border border-arise-border rounded-lg px-2.5 py-2 text-xs font-bold text-white"
                  >
                    <option value="en-US">لهجة أمريكية (US)</option>
                    <option value="en-GB">لهجة بريطانية (UK)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <span className="block text-xs font-bold text-slate-400">سرعة النطق</span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {SPEED_OPTIONS.map((sp) => (
                      <button
                        key={sp.id}
                        onClick={() => updateSettings({ speechSpeed: sp.id })}
                        className={`py-2 rounded-lg text-xs font-bold border ${
                          state.speechSpeed === sp.id
                            ? 'bg-indigo-600/30 border-indigo-400 text-white'
                            : 'bg-arise-card border-arise-border text-slate-300'
                        }`}
                      >
                        {sp.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Daily Quests */}
          <div className="glass-panel rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-extrabold text-sm text-white">🎯 مهام اليوم (Daily Quests)</h2>
              <span className="text-[11px] font-bold text-slate-400">تتجدد يومياً</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                {
                  label: 'أتمم درساً واحداً',
                  current: state.dailyQuests?.lessonsToday || 0,
                  target: 1,
                  color: 'from-emerald-400 to-teal-500',
                },
                {
                  label: 'اجمع 30 نقطة XP',
                  current: state.dailyQuests?.xpToday || 0,
                  target: 30,
                  color: 'from-indigo-400 to-violet-500',
                },
                {
                  label: 'اجتز 2 تدريب نطق',
                  current: state.dailyQuests?.spokenToday || 0,
                  target: 2,
                  color: 'from-amber-400 to-orange-500',
                },
              ].map((q) => {
                const clamped = Math.min(q.current, q.target);
                const qPct = Math.round((clamped / q.target) * 100);
                const done = clamped >= q.target;
                return (
                  <div key={q.label} className="bg-arise-bg/80 border border-arise-border rounded-xl p-3 space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-slate-200">{q.label}</span>
                      <span className={done ? 'text-emerald-300' : 'text-amber-300'}>
                        {done ? '✅' : `${clamped}/${q.target}`}
                      </span>
                    </div>
                    <div className="w-full h-2 bg-arise-card rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-l ${q.color} transition-all`}
                        style={{ width: `${qPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {STAGES.map((stage) => (
            <div key={stage.id} className="glass-panel rounded-2xl p-5 space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-lg text-xs font-extrabold en-text bg-indigo-500/20 text-indigo-300">
                    {stage.badge}
                  </span>
                  <h3 className="font-extrabold text-base text-white">{stage.title}</h3>
                </div>
              </div>

              {/* Duolingo-style Winding Vertical Path */}
              <div className="relative flex flex-col items-center py-2 space-y-6">
                <div className="absolute inset-y-6 w-1 bg-indigo-500/20 rounded-full pointer-events-none" />
                {stage.lessons.map((lesson, idx) => {
                  const done = state.completedLessons.includes(lesson.id);
                  const priority = lesson.tag === state.goal;
                  const isNext = recommendedLesson?.id === lesson.id;
                  const offsets = ['translate-x-0', '-translate-x-8 sm:-translate-x-14', 'translate-x-8 sm:translate-x-14'];
                  const offsetClass = offsets[idx % offsets.length];

                  return (
                    <div key={lesson.id} className={`relative z-10 flex flex-col items-center ${offsetClass}`}>
                      {isNext && (
                        <span className="mb-1.5 px-2.5 py-0.5 rounded-full bg-indigo-500 text-white text-[11px] font-extrabold shadow-md animate-bounce">
                          ابدأ
                        </span>
                      )}
                      <button
                        onClick={() => openLesson(lesson)}
                        className={`group flex flex-col items-center gap-2 focus:outline-none`}
                      >
                        <div
                          className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center border-4 transition transform group-hover:scale-105 ${
                            done
                              ? 'bg-emerald-600/25 border-emerald-400 text-emerald-200 shadow-lg shadow-emerald-500/20'
                              : isNext
                              ? 'bg-indigo-600 border-indigo-300 text-white ring-4 ring-indigo-400/35 animate-pulse shadow-xl shadow-indigo-500/30'
                              : priority
                              ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                              : 'bg-arise-bg border-arise-border text-slate-300 hover:border-indigo-400/60'
                          }`}
                        >
                          <span className="text-xl sm:text-2xl font-extrabold">
                            {done ? '✅' : priority ? '⭐' : idx + 1}
                          </span>
                        </div>
                        <div className="bg-arise-bg/90 border border-arise-border rounded-xl px-3.5 py-2 text-center max-w-[220px] shadow-sm group-hover:border-indigo-400/50 transition">
                          <p className="font-extrabold text-xs sm:text-sm text-white">{lesson.title}</p>
                          <p className="text-[11px] text-slate-400 mt-0.5">{lesson.duration}</p>
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB: ROLEPLAY */}
      {tab === 'roleplay' && (
        <div className="bg-arise-card/90 border border-arise-border rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap gap-2">
            {ROLEPLAY_SCENARIOS.map((sc, i) => {
              const isDone = state.completedScenarios.includes(sc.id);
              return (
                <button
                  key={sc.id}
                  onClick={() => {
                    setRpIdx(i);
                    setRpStep(0);
                    setRpCoach(DEFAULT_RP_COACH);
                    setRpWrongIdx(null);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                    i === rpIdx ? 'bg-indigo-600 border-indigo-400 text-white' : 'bg-arise-bg border-arise-border text-slate-300'
                  }`}
                >
                  {sc.emoji} {sc.title} {isDone ? '✅' : ''}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-8 bg-arise-bg border border-arise-border rounded-xl p-4 space-y-4">
              {currentRpStep ? (
                <>
                  <div className="bg-arise-card border border-arise-border rounded-xl p-3 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-indigo-300">AI Partner</span>
                      <button
                        onClick={() => speakText(currentRpStep.aiEn, state.accent, preferredRate)}
                        className="text-xs px-2 py-0.5 rounded bg-indigo-600/30 text-indigo-200"
                      >
                        🔊 اسمع
                      </button>
                    </div>
                    <p className="font-bold text-white en-text">{currentRpStep.aiEn}</p>
                    <p className="text-xs text-slate-400">{currentRpStep.aiAr}</p>
                  </div>
                  <div className="space-y-2">
                    {currentRpStep.options.map((opt, idx) => {
                      const isWrong = rpWrongIdx === idx;
                      return (
                        <button
                          key={idx}
                          onClick={() => {
                            setRpCoach(opt.coach);
                            if (opt.good) {
                              setRpWrongIdx(null);
                              speakText(opt.en, state.accent, preferredRate);
                              if (rpStep + 1 >= scenario.steps.length && !scenarioDone) {
                                completeScenario(scenario.id);
                                confetti({ particleCount: 50, spread: 60 });
                              }
                              setRpStep((s) => s + 1);
                            } else {
                              setRpWrongIdx(idx);
                              addMistake({
                                id: `rp-${scenario.id}-${rpStep}`,
                                en: currentRpStep.aiEn,
                                ar: currentRpStep.aiAr,
                                source: 'محاكي المواقف',
                              });
                            }
                          }}
                          className={`w-full text-left en-text px-3.5 py-2.5 rounded-xl border text-sm font-semibold transition ${
                            isWrong
                              ? 'bg-rose-500/15 border-rose-500 text-rose-200'
                              : 'bg-arise-card hover:bg-arise-cardHover border-arise-border text-white'
                          }`}
                        >
                          {opt.en}
                        </button>
                      );
                    })}
                  </div>
                </>
              ) : (
                <div className="bg-emerald-500/15 border border-emerald-500/40 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-sm font-bold text-emerald-300">
                    🎉 أنهيت الموقف بنجاح! {scenarioDone ? '(مكتمل — تم احتساب النقاط)' : '(+15 XP)'}
                  </span>
                  <button
                    onClick={() => {
                      setRpStep(0);
                      setRpCoach(DEFAULT_RP_COACH);
                      setRpWrongIdx(null);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold"
                  >
                    إعادة
                  </button>
                </div>
              )}
            </div>
            <div className="lg:col-span-4 bg-arise-bg border border-arise-border rounded-xl p-4 space-y-2">
              <h3 className="text-sm font-bold text-amber-300">💡 ملاحظات المدرب الذكي</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{rpCoach}</p>
            </div>
          </div>
        </div>
      )}

      {/* TAB: FLASHCARDS */}
      {tab === 'flashcards' && (
        <div className="bg-arise-card/90 border border-arise-border rounded-2xl p-6 max-w-2xl mx-auto space-y-4 text-center">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400">
            <span>
              بطاقة {fcIdx + 1} / {FLASHCARDS.length}
            </span>
            {cardMastered && <span className="text-emerald-300">✅ محفوظة</span>}
          </div>
          <div
            onClick={() => setFlipped((f) => !f)}
            className="bg-arise-bg border border-indigo-400/30 rounded-2xl p-8 min-h-[210px] flex flex-col items-center justify-center space-y-3 cursor-pointer"
          >
            {!flipped ? (
              <>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300">{card.catAr}</span>
                <h3 className="text-2xl font-extrabold text-white en-text">{card.en}</h3>
                <p className="text-xs text-amber-300 en-text">{card.ph}</p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    speakText(card.en, state.accent, preferredRate);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-bold flex items-center gap-1"
                >
                  <Volume2 className="w-4 h-4" /> اسمع النطق
                </button>
                <PronunciationTester
                  targetText={card.en}
                  accent={state.accent}
                  rate={preferredRate}
                  onPass={recordSpokenPractice}
                  onFail={() =>
                    addMistake({
                      id: `pron-${card.en}`,
                      en: card.en,
                      ar: card.ar,
                      source: 'البطاقات الذكية',
                    })
                  }
                />
              </>
            ) : (
              <>
                <h3 className="text-xl font-extrabold text-emerald-300">{card.ar}</h3>
                <p className="text-sm text-white en-text">"{card.ex}"</p>
                <p className="text-xs text-slate-300">{card.tip}</p>
              </>
            )}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              onClick={() => {
                setFlipped(false);
                setFcIdx((i) => (i - 1 + FLASHCARDS.length) % FLASHCARDS.length);
              }}
              className="px-4 py-2 rounded-xl bg-arise-bg border border-arise-border text-xs font-bold"
            >
              السابق
            </button>
            <button
              onClick={() => {
                masterCard(card.en);
                setFlipped(false);
                setFcIdx((i) => (i + 1) % FLASHCARDS.length);
              }}
              className={`px-4 py-2 rounded-xl text-white text-xs font-bold ${
                cardMastered ? 'bg-emerald-700/70' : 'bg-emerald-600 hover:bg-emerald-500'
              }`}
            >
              {cardMastered ? '✅ تم الحفظ (التالي)' : 'حفظتها (+5 XP)'}
            </button>
            <button
              onClick={() => {
                setFlipped(false);
                setFcIdx((i) => (i + 1) % FLASHCARDS.length);
              }}
              className="px-4 py-2 rounded-xl bg-arise-bg border border-arise-border text-xs font-bold"
            >
              التالي
            </button>
          </div>
        </div>
      )}

      {/* TAB: SENTENCE BUILDER */}
      {tab === 'builder' && (
        <div className="bg-arise-card/90 border border-arise-border rounded-2xl p-6 max-w-2xl mx-auto space-y-5">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400">
            <span>
              جملة {sbIdx + 1} / {SENTENCE_BUILDERS.length}
            </span>
            {sentenceDone && <span className="text-emerald-300">✅ مكتملة (+10 XP)</span>}
          </div>

          <div className="space-y-1 text-center">
            <h2 className="text-lg sm:text-xl font-extrabold text-white">{sentence.ar}</h2>
            <p className="text-xs text-amber-300">💡 {sentence.hint}</p>
          </div>

          {/* Target sentence area */}
          <div
            dir="ltr"
            className={`min-h-[68px] p-3 rounded-xl bg-arise-bg border flex flex-wrap items-center gap-2 en-text ${
              sbStatus === 'correct'
                ? 'border-emerald-500'
                : sbStatus === 'wrong'
                ? 'border-rose-500'
                : 'border-arise-border'
            }`}
          >
            {sbSelected.length === 0 ? (
              <span className="text-xs text-slate-500 mx-auto">اضغط على الكلمات بالأسفل لترتيب الجملة...</span>
            ) : (
              sbSelected.map((tile) => (
                <button
                  key={tile.id}
                  onClick={() => {
                    setSbSelected((prev) => prev.filter((t) => t.id !== tile.id));
                    setSbPool((prev) => [...prev, tile]);
                    setSbStatus('idle');
                  }}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-sm font-bold shadow-sm hover:bg-indigo-500"
                >
                  {tile.word}
                </button>
              ))
            )}
          </div>

          {/* Word bank */}
          <div dir="ltr" className="flex flex-wrap justify-center gap-2 en-text">
            {sbPool.map((tile) => (
              <button
                key={tile.id}
                onClick={() => {
                  setSbPool((prev) => prev.filter((t) => t.id !== tile.id));
                  setSbSelected((prev) => [...prev, tile]);
                  setSbStatus('idle');
                }}
                className="px-3 py-1.5 rounded-lg bg-arise-bg hover:bg-arise-cardHover border border-arise-border text-slate-200 text-sm font-bold"
              >
                {tile.word}
              </button>
            ))}
          </div>

          {sbStatus === 'correct' && (
            <div className="bg-emerald-500/15 border border-emerald-500/40 rounded-xl p-3 text-center text-xs sm:text-sm font-bold text-emerald-300">
              🎉 ممتاز! جملة صحيحة {sentenceDone ? '' : '(+10 XP)'}
            </div>
          )}
          {sbStatus === 'wrong' && (
            <div className="bg-rose-500/15 border border-rose-500/40 rounded-xl p-3 text-center text-xs sm:text-sm font-bold text-rose-300">
              ❌ الترتيب غير دقيق، جرّب تعديل الكلمات أو إعادة المحاولة.
            </div>
          )}
          {sbStatus === 'revealed' && (
            <div className="bg-amber-500/15 border border-amber-400/40 rounded-xl p-3 text-center text-xs sm:text-sm font-bold text-amber-200">
              💡 تم ترتيب الجملة لتتعلمها — اسمعها وجرب التحدي التالي!
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
            <button
              onClick={() => loadSentence(sbIdx)}
              className="px-4 py-2 rounded-xl bg-arise-bg border border-arise-border text-xs font-bold flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" /> إعادة
            </button>
            <button
              onClick={() => {
                const targetWords = sentence.words.map((word, idx) => ({ id: `${idx}-${word}`, word }));
                setSbSelected(targetWords);
                setSbPool([]);
                setSbStatus('revealed');
                speakText(sentence.words.join(' '), state.accent, preferredRate);
              }}
              className="px-4 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/40 text-amber-200 text-xs font-bold"
            >
              أظهر الترتيب الصحيح 💡
            </button>
            <button
              disabled={sbSelected.length === 0 || sbStatus === 'revealed'}
              onClick={handleCheckSentence}
              className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white text-xs sm:text-sm font-bold"
            >
              تحقق من الجملة
            </button>
            <button
              onClick={() => loadSentence((sbIdx + 1) % SENTENCE_BUILDERS.length)}
              className={`px-4 py-2 rounded-xl text-xs font-bold border transition ${
                sbStatus === 'correct' || sbStatus === 'revealed'
                  ? 'bg-indigo-600 hover:bg-indigo-500 border-indigo-400 text-white'
                  : 'bg-arise-bg border-arise-border text-slate-200'
              }`}
            >
              التحدي التالي
            </button>
          </div>
        </div>
      )}

      {/* TAB: SHORT STORIES */}
      {tab === 'stories' && (
        <div className="glass-panel rounded-2xl p-5 sm:p-6 max-w-3xl mx-auto space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-2">
              {SHORT_STORIES.map((st, idx) => {
                const done = state.completedStories.includes(st.id);
                return (
                  <button
                    key={st.id}
                    onClick={() => {
                      stopSpeech();
                      setStoryPlaying(false);
                      setActiveStoryLine(-1);
                      setStoryIdx(idx);
                      setStoryQuizIdx(null);
                      setStoryQuizCorrect(done);
                    }}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition ${
                      idx === storyIdx
                        ? 'bg-indigo-600 border-indigo-400 text-white'
                        : 'bg-arise-bg border-arise-border text-slate-300 hover:bg-arise-cardHover'
                    }`}
                  >
                    {st.emoji} {st.title} {done ? '✅' : ''}
                  </button>
                );
              })}
            </div>
            <span className="px-2.5 py-1 rounded-lg text-xs font-extrabold en-text bg-indigo-500/20 text-indigo-300">
              {story.level}
            </span>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center gap-2 bg-arise-bg/80 border border-arise-border rounded-xl p-3">
            {!storyPlaying ? (
              <button
                onClick={() => {
                  setStoryPlaying(true);
                  speakSequence(story.lines, {
                    accent: state.accent,
                    rate: preferredRate,
                    onLineStart: (i) => setActiveStoryLine(i),
                    onComplete: () => {
                      setStoryPlaying(false);
                      setActiveStoryLine(-1);
                    },
                  });
                }}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold flex items-center gap-1.5"
              >
                <Play className="w-4 h-4" /> تشغيل القصة كاملة
              </button>
            ) : (
              <button
                onClick={() => {
                  stopSpeech();
                  setStoryPlaying(false);
                  setActiveStoryLine(-1);
                }}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-bold flex items-center gap-1.5"
              >
                <Square className="w-4 h-4" /> إيقاف
              </button>
            )}

            <div className="flex items-center gap-1 bg-arise-card border border-arise-border rounded-xl p-1">
              {SPEED_OPTIONS.map((sp) => (
                <button
                  key={sp.id}
                  onClick={() => updateSettings({ speechSpeed: sp.id })}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                    state.speechSpeed === sp.id ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {sp.label}
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowStoryAr((v) => !v)}
              className="px-3.5 py-2 rounded-xl bg-arise-card border border-arise-border text-xs font-bold text-slate-200 ms-auto"
            >
              {showStoryAr ? '👁️ إخفاء الترجمة' : '👁️ إظهار الترجمة'}
            </button>
          </div>

          {/* Story Lines */}
          <div className="space-y-2.5">
            {story.lines.map((line, idx) => {
              const isActive = activeStoryLine === idx;
              return (
                <button
                  key={idx}
                  onClick={() => {
                    setStoryPlaying(false);
                    setActiveStoryLine(idx);
                    speakText(line.en, state.accent, preferredRate);
                  }}
                  className={`w-full text-start rounded-xl p-3.5 border transition space-y-1 ${
                    isActive
                      ? 'bg-indigo-600/25 border-indigo-400 shadow-md shadow-indigo-500/15'
                      : 'bg-arise-bg/80 hover:bg-arise-cardHover border-arise-border'
                  }`}
                >
                  <p className="font-bold text-sm sm:text-base text-white en-text">{line.en}</p>
                  {showStoryAr && <p className="text-xs text-emerald-300">{line.ar}</p>}
                </button>
              );
            })}
          </div>

          {/* Comprehension Question */}
          <div className="bg-arise-bg border border-arise-border rounded-xl p-4 space-y-3">
            <p className="text-sm font-bold text-indigo-200">❓ {story.quiz.q}</p>
            <div className="space-y-2">
              {story.quiz.options.map((opt, idx) => {
                const isSelected = storyQuizIdx === idx;
                const isRight = idx === story.quiz.correct;
                let cls = 'bg-arise-card hover:bg-arise-cardHover border-arise-border text-slate-200';
                if (isSelected && isRight) cls = 'bg-emerald-500/15 border-emerald-500 text-emerald-200';
                else if (isSelected && !isRight) cls = 'bg-rose-500/15 border-rose-500 text-rose-200';
                return (
                  <button
                    key={idx}
                    dir="auto"
                    onClick={() => {
                      setStoryQuizIdx(idx);
                      setStoryQuizCorrect(isRight);
                    }}
                    className={`w-full text-start px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm font-bold transition ${cls}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            <div className="flex justify-end pt-1">
              <button
                disabled={!storyQuizCorrect && !storyDone}
                onClick={() => {
                  if (!storyDone) {
                    completeStory(story.id);
                    confetti({ particleCount: 55, spread: 65, origin: { y: 0.65 } });
                  }
                }}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white text-xs sm:text-sm font-bold flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{storyDone ? '✅ مكتملة' : 'إتمام القصة (+15 XP)'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB: SONGS & RHYTHM */}
      {tab === 'songs' && (
        <div className="glass-panel rounded-2xl p-5 sm:p-6 max-w-3xl mx-auto space-y-5">
          <div className="flex flex-wrap gap-2">
            {RHYTHM_SONGS.map((sg, idx) => {
              const done = state.completedSongs.includes(sg.id);
              return (
                <button
                  key={sg.id}
                  onClick={() => {
                    stopSpeech();
                    setSongPlaying(false);
                    setActiveSongLine(-1);
                    setSongIdx(idx);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition ${
                    idx === songIdx
                      ? 'bg-indigo-600 border-indigo-400 text-white'
                      : 'bg-arise-bg border-arise-border text-slate-300 hover:bg-arise-cardHover'
                  }`}
                >
                  {sg.emoji} {sg.title} {done ? '✅' : ''}
                </button>
              );
            })}
          </div>

          <div className="bg-amber-500/10 border border-amber-400/30 rounded-xl p-3 text-xs sm:text-sm text-amber-200">
            <strong>🎤 نصيحة الإيقاع: </strong>
            {song.tip}
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center gap-2 bg-arise-bg/80 border border-arise-border rounded-xl p-3">
            {!songPlaying ? (
              <button
                onClick={() => {
                  setSongPlaying(true);
                  speakSequence(song.lines, {
                    accent: state.accent,
                    rate: preferredRate,
                    onLineStart: (i) => setActiveSongLine(i),
                    onComplete: () => {
                      setSongPlaying(false);
                      setActiveSongLine(-1);
                    },
                  });
                }}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-bold flex items-center gap-1.5"
              >
                <Play className="w-4 h-4" /> تشغيل الأغنية
              </button>
            ) : (
              <button
                onClick={() => {
                  stopSpeech();
                  setSongPlaying(false);
                  setActiveSongLine(-1);
                }}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-bold flex items-center gap-1.5"
              >
                <Square className="w-4 h-4" /> إيقاف
              </button>
            )}

            <div className="flex items-center gap-1 bg-arise-card border border-arise-border rounded-xl p-1">
              {SPEED_OPTIONS.map((sp) => (
                <button
                  key={sp.id}
                  onClick={() => updateSettings({ speechSpeed: sp.id })}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                    state.speechSpeed === sp.id ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {sp.label}
                </button>
              ))}
            </div>

            <button
              onClick={() => (beatOn ? stopLofiBeat() : startLofiBeat())}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition ${
                beatOn
                  ? 'bg-emerald-600/25 border-emerald-400 text-emerald-200'
                  : 'bg-arise-card border-arise-border text-slate-200 hover:bg-arise-cardHover'
              }`}
            >
              {beatOn ? '🎵 إيقاع Lo-Fi: شغال' : '🎵 تشغيل إيقاع Lo-Fi'}
            </button>

            <button
              onClick={() => {
                if (!songDone) {
                  completeSong(song.id);
                  confetti({ particleCount: 50, spread: 60, origin: { y: 0.65 } });
                }
              }}
              className={`px-4 py-2 rounded-xl text-white text-xs sm:text-sm font-bold ms-auto ${
                songDone ? 'bg-emerald-700/70' : 'bg-emerald-600 hover:bg-emerald-500'
              }`}
            >
              {songDone ? '✅ محفوظة' : 'حفظت الأغنية (+10 XP)'}
            </button>
          </div>

          {/* Synced Lyrics */}
          <div className="space-y-2.5">
            {song.lines.map((line, idx) => {
              const isActive = activeSongLine === idx;
              return (
                <button
                  key={idx}
                  onClick={() => {
                    setSongPlaying(false);
                    setActiveSongLine(idx);
                    speakText(line.en, state.accent, preferredRate);
                  }}
                  className={`w-full text-start rounded-xl p-3.5 border transition space-y-1 ${
                    isActive
                      ? 'bg-indigo-600/25 border-indigo-400 shadow-md shadow-indigo-500/15'
                      : 'bg-arise-bg/80 hover:bg-arise-cardHover border-arise-border'
                  }`}
                >
                  <p className="font-bold text-sm sm:text-base text-white en-text">{line.en}</p>
                  <p className="text-xs text-emerald-300">{line.ar}</p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB: HOME DUO PRACTICE */}
      {tab === 'duo' && (
        <div className="glass-panel rounded-2xl p-5 sm:p-6 max-w-3xl mx-auto space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-white">🏡 تدريب البيت الثنائي</h2>
              <p className="text-xs text-slate-400">مواقف يومية في البيت يتدرب عليها شخصان معاً بتبادل الأدوار.</p>
            </div>
            <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-indigo-500/20 text-indigo-300 en-text">
              {dialogue.subtitle}
            </span>
          </div>

          {/* Scenario Picker */}
          <div className="flex flex-wrap gap-2">
            {HOME_DUO_DIALOGUES.map((d, idx) => {
              const done = state.completedDuos.includes(d.id);
              return (
                <button
                  key={d.id}
                  onClick={() => {
                    stopSpeech();
                    setDuoPlaying(false);
                    setActiveDuoLine(-1);
                    setDuoIdx(idx);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition ${
                    idx === duoIdx
                      ? 'bg-indigo-600 border-indigo-400 text-white'
                      : 'bg-arise-bg border-arise-border text-slate-300 hover:bg-arise-cardHover'
                  }`}
                >
                  {d.emoji} {d.title} {done ? '✅' : ''}
                </button>
              );
            })}
          </div>

          <div className="bg-amber-500/10 border border-amber-400/30 rounded-xl p-3 text-xs sm:text-sm text-amber-200">
            <strong>💡 نصيحة الحوار: </strong>
            {dialogue.tip}
          </div>

          {/* Controls: Play Full + Role Filter + Swap + Translation */}
          <div className="flex flex-wrap items-center gap-2 bg-arise-bg/80 border border-arise-border rounded-xl p-3">
            {!duoPlaying ? (
              <button
                onClick={() => {
                  setDuoPlaying(true);
                  speakSequence(dialogue.lines, {
                    accent: state.accent,
                    rate: preferredRate,
                    onLineStart: (i) => setActiveDuoLine(i),
                    onComplete: () => {
                      setDuoPlaying(false);
                      setActiveDuoLine(-1);
                    },
                  });
                }}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold flex items-center gap-1.5"
              >
                <Play className="w-4 h-4" /> اسمعوا الحوار كامل
              </button>
            ) : (
              <button
                onClick={() => {
                  stopSpeech();
                  setDuoPlaying(false);
                  setActiveDuoLine(-1);
                }}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-bold flex items-center gap-1.5"
              >
                <Square className="w-4 h-4" /> إيقاف
              </button>
            )}

            <div className="flex items-center gap-1 bg-arise-card border border-arise-border rounded-xl p-1">
              {[
                { id: 'all', label: 'عرض الكل' },
                { id: 'A', label: 'دور A' },
                { id: 'B', label: 'دور B' },
              ].map((r) => (
                <button
                  key={r.id}
                  onClick={() => setDuoRole(r.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                    duoRole === r.id ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>

            <button
              onClick={() => setDuoRole((r) => (r === 'A' ? 'B' : 'A'))}
              className="px-3 py-2 rounded-xl bg-arise-card hover:bg-arise-cardHover border border-arise-border text-xs font-bold text-slate-200"
            >
              🔄 تبديل الأدوار
            </button>

            <button
              onClick={() => setShowDuoAr((v) => !v)}
              className="px-3 py-2 rounded-xl bg-arise-card border border-arise-border text-xs font-bold text-slate-200 ms-auto"
            >
              {showDuoAr ? '👁️ إخفاء الترجمة' : '👁️ إظهار الترجمة'}
            </button>
          </div>

          {/* Dialogue Lines */}
          <div className="space-y-2.5">
            {dialogue.lines.map((line, idx) => {
              const isActive = activeDuoLine === idx;
              const isPartnerA = line.speaker === 'A';
              const isDimmed = duoRole !== 'all' && duoRole !== line.speaker;
              return (
                <div
                  key={idx}
                  className={`rounded-xl p-3.5 border transition flex items-start justify-between gap-3 ${
                    isActive
                      ? 'bg-indigo-600/25 border-indigo-400 shadow-md shadow-indigo-500/15'
                      : duoRole === line.speaker
                      ? 'bg-indigo-500/10 border-indigo-400/50'
                      : 'bg-arise-bg/80 border-arise-border'
                  } ${isDimmed ? 'opacity-45' : 'opacity-100'}`}
                >
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2 py-0.5 rounded-md text-[11px] font-extrabold ${
                          isPartnerA
                            ? 'bg-indigo-500/25 text-indigo-200'
                            : 'bg-amber-500/25 text-amber-200'
                        }`}
                      >
                        الشريك {line.speaker}
                      </span>
                      {duoRole === line.speaker && (
                        <span className="text-[11px] font-bold text-emerald-300">🎤 دورك</span>
                      )}
                    </div>
                    <p className="font-bold text-sm sm:text-base text-white en-text">{line.en}</p>
                    {line.ph && <p className="text-[11px] text-amber-300 en-text">{line.ph}</p>}
                    {showDuoAr && <p className="text-xs text-emerald-300">{line.ar}</p>}
                    <PronunciationTester
                      targetText={line.en}
                      accent={state.accent}
                      rate={preferredRate}
                      onPass={recordSpokenPractice}
                      onFail={() =>
                        addMistake({
                          id: `pron-${line.en}`,
                          en: line.en,
                          ar: line.ar,
                          source: 'تدريب البيت الثنائي',
                        })
                      }
                    />
                  </div>
                  <button
                    onClick={() => {
                      setDuoPlaying(false);
                      setActiveDuoLine(idx);
                      speakText(line.en, state.accent, preferredRate);
                    }}
                    className="px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shrink-0"
                    title="اسمع النطق"
                  >
                    🔊
                  </button>
                </div>
              );
            })}
          </div>

          {/* Complete Duo Practice */}
          <div className="flex justify-end pt-1">
            <button
              onClick={() => {
                if (!duoDone) {
                  completeDuo(dialogue.id);
                  confetti({ particleCount: 60, spread: 70, origin: { y: 0.65 } });
                }
              }}
              className={`px-5 py-2.5 rounded-xl text-white text-xs sm:text-sm font-extrabold flex items-center gap-2 transition ${
                duoDone ? 'bg-emerald-700/70' : 'bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-500/20'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{duoDone ? '✅ أنهيتم هذا التدريب' : 'أنهينا التدريب سوا! (+15 XP) 🎉'}</span>
            </button>
          </div>
        </div>
      )}

      {/* TAB: AI TUTOR */}
      {tab === 'tutor' && (
        <div className="glass-panel rounded-2xl p-5 sm:p-6 max-w-3xl mx-auto space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-extrabold text-white">🤖 المرشد الذكي (AI Tutor)</h2>
              <p className="text-xs text-slate-400">
                مدعوم بـ Llama 3.3 ومضبوط حسب هدفك ولهجتك المختارة.
              </p>
            </div>
            <button
              onClick={() => {
                setTutorMessages([
                  {
                    role: 'assistant',
                    content:
                      'أهلاً بيك! أنا مرشدك الذكي في Arise Academy 🤖 اسألني عن أي قاعدة، نطق، تصحيح جملة، أو اطلب حوار عملي وهرد عليك فوراً!',
                  },
                ]);
                setTutorError('');
              }}
              className="px-3 py-1.5 rounded-xl bg-arise-bg border border-arise-border text-xs font-bold text-slate-300 hover:text-white"
            >
              محادثة جديدة
            </button>
          </div>

          {/* Starter Chips */}
          <div className="flex flex-wrap gap-2">
            {TUTOR_STARTERS.map((starter) => (
              <button
                key={starter}
                disabled={tutorLoading}
                onClick={() => sendTutorMessage(starter)}
                className="px-3 py-1.5 rounded-xl bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-400/30 text-xs font-bold text-indigo-200 transition disabled:opacity-50"
              >
                ✨ {starter}
              </button>
            ))}
          </div>

          {/* Chat Thread */}
          <div className="bg-arise-bg/80 border border-arise-border rounded-2xl p-4 space-y-3 max-h-[420px] overflow-y-auto">
            {tutorMessages.map((msg, idx) => {
              const isUser = msg.role === 'user';
              const englishPart = !isUser ? extractEnglishText(msg.content) : '';
              return (
                <div
                  key={idx}
                  className={`flex flex-col ${isUser ? 'items-start' : 'items-end'}`}
                >
                  <div
                    className={`max-w-[90%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed space-y-2 whitespace-pre-line ${
                      isUser
                        ? 'bg-indigo-600 text-white'
                        : 'bg-arise-card border border-arise-border text-slate-100'
                    }`}
                  >
                    <p dir="auto">{msg.content}</p>
                    {!isUser && englishPart && (
                      <div className="flex justify-end pt-1">
                        <button
                          onClick={() => speakText(englishPart, state.accent, preferredRate)}
                          className="px-2.5 py-1 rounded-lg bg-indigo-600/30 hover:bg-indigo-600/50 border border-indigo-400/30 text-[11px] font-bold text-indigo-200"
                        >
                          🔊 اسمع
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            {tutorLoading && (
              <div className="flex justify-end">
                <div className="bg-arise-card border border-arise-border rounded-2xl px-4 py-2.5 text-xs font-bold text-indigo-300 animate-pulse">
                  🤖 المرشد بيكتب الرد...
                </div>
              </div>
            )}
          </div>

          {tutorError && (
            <div className="bg-amber-500/15 border border-amber-400/40 rounded-xl p-3 text-xs font-bold text-amber-200">
              ⚠️ {tutorError}
            </div>
          )}

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendTutorMessage(tutorInput);
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={tutorInput}
              onChange={(e) => setTutorInput(e.target.value)}
              placeholder="اكتب سؤالك أو جملتك هنا..."
              className="flex-1 bg-arise-bg border border-arise-border rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500"
            />
            <button
              type="submit"
              disabled={tutorLoading || !tutorInput.trim()}
              className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 shrink-0"
            >
              <Send className="w-4 h-4" />
              <span>إرسال</span>
            </button>
          </form>
        </div>
      )}

      {/* TAB: MISTAKES REVIEW */}
      {tab === 'mistakes' && (
        <div className="glass-panel rounded-2xl p-5 sm:p-6 max-w-3xl mx-auto space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-extrabold text-white">🎯 مراجعة الأخطاء الذكية</h2>
              <p className="text-xs text-slate-400">
                أي جملة غلطت فيها أو نطقها احتاج تحسين بتتحفظ هنا تلقائياً لحد ما تتقنها.
              </p>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-rose-500/15 border border-rose-500/30 text-rose-300">
              {(state.mistakes || []).length} جملة للمراجعة
            </span>
          </div>

          {(state.mistakes || []).length === 0 ? (
            <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-8 text-center space-y-2">
              <p className="text-3xl">🎉</p>
              <p className="text-sm sm:text-base font-extrabold text-emerald-300">
                ممتاز! مفيش أخطاء محفوظة حالياً — استمر في التدريب!
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {state.mistakes.map((m) => (
                <div
                  key={m.id}
                  className="bg-arise-bg/90 border border-arise-border rounded-xl p-4 space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-1 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 text-[11px] font-bold">
                          {m.source}
                        </span>
                        {m.count > 1 && (
                          <span className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 text-[11px] font-bold en-text">
                            ×{m.count}
                          </span>
                        )}
                      </div>
                      <p className="font-bold text-base text-white en-text">{m.en}</p>
                      {m.ar && <p className="text-xs text-emerald-300">{m.ar}</p>}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => speakText(m.en, state.accent, preferredRate)}
                        className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold"
                      >
                        🔊 اسمع
                      </button>
                      <button
                        onClick={() => {
                          resolveMistake(m.id);
                          playCorrectSound(soundMuted);
                          confetti({ particleCount: 40, spread: 55, origin: { y: 0.65 } });
                        }}
                        className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
                      >
                        تم الإتقان ✅ (+10 XP)
                      </button>
                    </div>
                  </div>

                  <PronunciationTester
                    targetText={m.en}
                    accent={state.accent}
                    rate={preferredRate}
                    onPass={recordSpokenPractice}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB: STATS & BACKUP */}
      {tab === 'stats' && (
        <div className="glass-panel rounded-2xl p-6 max-w-3xl mx-auto space-y-6">
          <div className="space-y-1">
            <h2 className="text-xl font-extrabold text-white">📊 إحصائياتك والنسخ الاحتياطي</h2>
            <p className="text-xs text-slate-400">
              ملف التعلم الحالي: <strong className="text-indigo-300">{activeProfile.name}</strong> — يمكنك التبديل أو المزامنة عبر الأجهزة.
            </p>
          </div>

          {/* Multi-Profile Manager */}
          <div className="bg-arise-bg/80 border border-arise-border rounded-xl p-4 space-y-3">
            <h3 className="text-sm font-extrabold text-white">👥 الملفات الشخصية على هذا الجهاز</h3>
            <div className="flex flex-wrap gap-2">
              {profiles.map((p) => {
                const isCurrent = p.id === activeProfile.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => switchProfile(p.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
                      isCurrent
                        ? 'bg-indigo-600 border-indigo-400 text-white'
                        : 'bg-arise-card border-arise-border text-slate-300 hover:bg-arise-cardHover'
                    }`}
                  >
                    👤 {p.name} ({p.xp} XP)
                  </button>
                );
              })}
            </div>
            <div className="flex flex-wrap gap-2">
              <input
                type="text"
                value={newProfileName}
                onChange={(e) => setNewProfileName(e.target.value)}
                placeholder="اسم متعلم جديد..."
                className="flex-1 min-w-[160px] bg-arise-card border border-arise-border rounded-lg px-3 py-2 text-xs text-white placeholder:text-slate-500"
              />
              <button
                onClick={() => {
                  const res = addProfile(newProfileName);
                  if (res.ok) {
                    setNewProfileName('');
                    setImportMsg({ ok: true, text: 'تم إنشاء الملف الشخصي وتفعيله!' });
                  } else {
                    setImportMsg({ ok: false, text: res.error });
                  }
                }}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5"
              >
                <UserPlus className="w-3.5 h-3.5" /> إضافة ملف
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              { label: 'إجمالي النقاط', value: `${state.xp} XP`, color: 'text-indigo-300' },
              { label: 'سلسلة الأيام', value: `${state.streak} يوم`, color: 'text-amber-300' },
              { label: 'دقائق اليوم', value: `${state.dailyMinutes} / ${state.dailyTarget} د`, color: 'text-emerald-300' },
              { label: 'الدروس المكتملة', value: `${state.completedLessons.length} / ${totalLessons}`, color: 'text-white' },
              { label: 'القصص والأغاني', value: `${state.completedStories.length + state.completedSongs.length} / ${SHORT_STORIES.length + RHYTHM_SONGS.length}`, color: 'text-white' },
              { label: 'الجمل والبطاقات', value: `${state.completedSentences.length + state.masteredCards.length}`, color: 'text-white' },
            ].map((stat) => (
              <div key={stat.label} className="bg-arise-bg border border-arise-border rounded-xl p-4 space-y-1">
                <p className="text-xs text-slate-400">{stat.label}</p>
                <p className={`text-lg font-extrabold ${stat.color}`}>{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Google Sheets Cloud Sync */}
          <div className="bg-arise-bg/80 border border-indigo-500/30 rounded-xl p-4 space-y-3">
            <div className="space-y-0.5">
              <h3 className="text-sm font-extrabold text-white">☁️ المزامنة السحابية عبر Google Sheets</h3>
              <p className="text-[11px] text-slate-400">
                أضف رابط Google Apps Script Web App لحفظ واسترجاع تقدم "{activeProfile.name}" سحابياً.
              </p>
            </div>
            <input
              type="url"
              dir="ltr"
              value={sheetSyncUrl}
              onChange={(e) => setSheetSyncUrl(e.target.value)}
              placeholder="https://script.google.com/macros/s/.../exec"
              className="w-full en-text bg-arise-card border border-arise-border rounded-lg px-3 py-2 text-xs text-white placeholder:text-slate-500"
            />
            <div className="flex flex-wrap gap-2">
              <button
                disabled={syncBusy}
                onClick={async () => {
                  setSyncBusy(true);
                  const res = await syncWithSheet('push');
                  setSyncStatus(res);
                  setSyncBusy(false);
                }}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-bold flex items-center gap-1.5"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${syncBusy ? 'animate-spin' : ''}`} />
                <span>مزامنة مع Google Sheet 🔄</span>
              </button>
              <button
                disabled={syncBusy}
                onClick={async () => {
                  setSyncBusy(true);
                  const res = await syncWithSheet('pull');
                  setSyncStatus(res);
                  setSyncBusy(false);
                }}
                className="px-4 py-2 rounded-xl bg-arise-card hover:bg-arise-cardHover border border-arise-border disabled:opacity-50 text-slate-200 text-xs font-bold"
              >
                استرجاع من Sheet ⬇️
              </button>
            </div>
            {syncStatus && (
              <p className={`text-xs font-bold ${syncStatus.ok ? 'text-emerald-300' : 'text-rose-300'}`}>
                {syncStatus.message}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-arise-border">
            <button
              onClick={handleExportJson}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5"
            >
              <Download className="w-4 h-4" /> تصدير التقدم (JSON)
            </button>

            <label className="px-4 py-2 rounded-xl bg-arise-bg hover:bg-arise-cardHover border border-arise-border text-slate-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer">
              <Upload className="w-4 h-4" /> استيراد ملف (JSON)
              <input type="file" accept=".json,application/json" onChange={handleImportFile} className="hidden" />
            </label>

            {!confirmReset ? (
              <button
                onClick={() => setConfirmReset(true)}
                className="px-4 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/40 text-rose-300 text-xs font-bold ms-auto"
              >
                إعادة ضبط التقدم
              </button>
            ) : (
              <div className="flex items-center gap-2 ms-auto">
                <span className="text-xs text-rose-300 font-bold">متأكد؟</span>
                <button
                  onClick={() => {
                    resetProgress();
                    setConfirmReset(false);
                    setImportMsg({ ok: true, text: 'تمت إعادة ضبط التقدم.' });
                  }}
                  className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold"
                >
                  نعم، امسح
                </button>
                <button
                  onClick={() => setConfirmReset(false)}
                  className="px-3 py-1.5 rounded-lg bg-arise-bg border border-arise-border text-xs font-bold"
                >
                  إلغاء
                </button>
              </div>
            )}
          </div>

          {importMsg && (
            <div
              className={`rounded-xl p-3 text-xs font-bold border ${
                importMsg.ok
                  ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                  : 'bg-rose-500/15 border-rose-500/40 text-rose-300'
              }`}
            >
              {importMsg.text}
            </div>
          )}
        </div>
      )}

      </div>

      {/* STEP-BY-STEP LESSON RUNNER MODAL */}
      {activeLesson && (() => {
        const totalSteps = 5;
        const listenTarget = activeLesson.phrases[0];
        const buildTarget = activeLesson.phrases[1] || activeLesson.phrases[0];
        const speakTarget = activeLesson.phrases[0];
        const accuracy =
          lessonStats.attempts > 0
            ? Math.round((lessonStats.correct / lessonStats.attempts) * 100)
            : 100;

        return (
          <div
            onClick={() => setActiveLesson(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-arise-card border border-indigo-500/40 rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
            >
              {/* Top Runner Bar */}
              <div className="px-5 py-3.5 border-b border-arise-border flex items-center justify-between gap-3">
                <button
                  onClick={() => setActiveLesson(null)}
                  className="p-1.5 rounded-lg bg-arise-bg text-slate-300 hover:text-white"
                  title="إغلاق"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-bold text-slate-400">
                    <span className="truncate">{activeLesson.title}</span>
                    <span>{Math.min(lessonStep + 1, totalSteps)} / {totalSteps}</span>
                  </div>
                  <div className="w-full h-2 bg-arise-bg rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-l from-emerald-400 to-indigo-500 transition-all"
                      style={{ width: `${Math.min(100, Math.round(((lessonStep + 1) / totalSteps) * 100))}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="px-2 py-1 rounded-lg bg-rose-500/15 border border-rose-500/30 text-xs font-extrabold text-rose-300 flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5 fill-rose-400 text-rose-400" />
                    {state.hearts}
                  </span>
                  <button
                    onClick={() => setSoundMuted((m) => !m)}
                    className="p-1.5 rounded-lg bg-arise-bg border border-arise-border text-slate-300 hover:text-white"
                    title={soundMuted ? 'تشغيل المؤثرات' : 'كتم المؤثرات'}
                  >
                    {soundMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Body */}
              <div className="p-5 overflow-y-auto space-y-4">
                {state.hearts === 0 && lessonStep < 5 ? (
                  <div className="bg-rose-500/10 border border-rose-500/40 rounded-2xl p-6 text-center space-y-4">
                    <div className="text-4xl">💔</div>
                    <h4 className="text-lg font-extrabold text-white">نفدت القلوب!</h4>
                    <p className="text-xs sm:text-sm text-slate-300">
                      مفيش مشكلة — الأخطاء جزء من التعلم. استعد قلوبك وكمل الدرس!
                    </p>
                    <button
                      onClick={refillHearts}
                      className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-extrabold"
                    >
                      ❤️ تدريب لاستعادة القلوب (5/5)
                    </button>
                  </div>
                ) : (
                  <>
                    {/* STEP 0: Introduce Phrases */}
                    {lessonStep === 0 && (
                      <div className="space-y-4">
                        <div className="bg-amber-500/10 border border-amber-400/30 rounded-xl p-3 text-xs sm:text-sm text-slate-200">
                          <strong className="text-amber-300">✨ فكرة الدرس الذكية: </strong>
                          {activeLesson.insight}
                        </div>
                        <div className="space-y-2">
                          {activeLesson.phrases.map((p, idx) => (
                            <div
                              key={idx}
                              className="bg-arise-bg border border-arise-border rounded-xl p-3 flex flex-wrap items-center justify-between gap-2"
                            >
                              <div className="space-y-0.5">
                                <p className="font-bold text-white en-text">{p.en}</p>
                                {p.ph && <p className="text-[11px] text-amber-300 en-text">{p.ph}</p>}
                                <p className="text-xs text-emerald-300">{p.ar}</p>
                              </div>
                              <div className="flex gap-1.5">
                                <button
                                  onClick={() => speakText(p.en, state.accent, preferredRate)}
                                  className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-xs font-bold"
                                >
                                  🔊 واضح
                                </button>
                                <button
                                  onClick={() => speakText(p.en, state.accent, SPEECH_RATES.slow)}
                                  className="px-2.5 py-1 rounded-lg bg-arise-card border border-arise-border text-slate-200 text-xs font-bold"
                                >
                                  🐢 بطيء
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* STEP 1: Listen & Pick Meaning */}
                    {lessonStep === 1 && (
                      <div className="space-y-4">
                        <h4 className="font-extrabold text-base text-white">🎧 اسمع الجملة واختر معناها الصحيح</h4>
                        <div className="bg-arise-bg border border-indigo-400/30 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
                          <p className="font-bold text-white en-text">{listenTarget.en}</p>
                          <button
                            onClick={() => speakText(listenTarget.en, state.accent, preferredRate)}
                            className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold"
                          >
                            🔊 اسمع الجملة
                          </button>
                        </div>
                        <div className="space-y-2">
                          {activeLesson.phrases.map((ph, idx) => {
                            const selected = listenChoice === idx;
                            const isRight = idx === 0;
                            let cls = 'bg-arise-bg hover:bg-arise-cardHover border-arise-border text-slate-200';
                            if (selected && isRight) cls = 'bg-emerald-500/15 border-emerald-500 text-emerald-200';
                            else if (selected && !isRight) cls = 'bg-rose-500/15 border-rose-500 text-rose-200';
                            return (
                              <button
                                key={idx}
                                onClick={() => {
                                  setListenChoice(idx);
                                  recordLessonAttempt(isRight);
                                  if (isRight) {
                                    setListenDone(true);
                                  } else {
                                    addMistake({
                                      id: `listen-${listenTarget.en}`,
                                      en: listenTarget.en,
                                      ar: listenTarget.ar,
                                      source: 'استماع الدرس',
                                    });
                                  }
                                }}
                                className={`w-full text-start px-4 py-3 rounded-xl border text-xs sm:text-sm font-bold transition ${cls}`}
                              >
                                {ph.ar}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* STEP 2: Word Tiles Builder */}
                    {lessonStep === 2 && (
                      <div className="space-y-4">
                        <div className="space-y-1">
                          <h4 className="font-extrabold text-base text-white">🧩 رتّب الكلمات لتكوين الجملة</h4>
                          <p className="text-xs text-emerald-300 font-bold">{buildTarget.ar}</p>
                        </div>

                        <div
                          dir="ltr"
                          className={`min-h-[60px] p-3 rounded-xl bg-arise-bg border flex flex-wrap items-center gap-2 en-text ${
                            lessonTileStatus === 'correct'
                              ? 'border-emerald-500'
                              : lessonTileStatus === 'wrong'
                              ? 'border-rose-500'
                              : 'border-arise-border'
                          }`}
                        >
                          {lessonTilesSelected.length === 0 ? (
                            <span className="text-xs text-slate-500 mx-auto">اضغط على الكلمات بالأسفل...</span>
                          ) : (
                            lessonTilesSelected.map((tile) => (
                              <button
                                key={tile.id}
                                onClick={() => {
                                  if (lessonTileStatus === 'correct') return;
                                  setLessonTilesSelected((prev) => prev.filter((t) => t.id !== tile.id));
                                  setLessonTilesPool((prev) => [...prev, tile]);
                                  setLessonTileStatus('idle');
                                }}
                                className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-sm font-bold"
                              >
                                {tile.word}
                              </button>
                            ))
                          )}
                        </div>

                        <div dir="ltr" className="flex flex-wrap justify-center gap-2 en-text">
                          {lessonTilesPool.map((tile) => (
                            <button
                              key={tile.id}
                              onClick={() => {
                                setLessonTilesPool((prev) => prev.filter((t) => t.id !== tile.id));
                                setLessonTilesSelected((prev) => [...prev, tile]);
                                setLessonTileStatus('idle');
                              }}
                              className="px-3 py-1.5 rounded-lg bg-arise-bg hover:bg-arise-cardHover border border-arise-border text-slate-200 text-sm font-bold"
                            >
                              {tile.word}
                            </button>
                          ))}
                        </div>

                        <div className="flex items-center justify-between gap-2">
                          <button
                            onClick={() => {
                              setLessonTilesPool(scrambleWords(buildTarget.en.split(/\s+/)));
                              setLessonTilesSelected([]);
                              setLessonTileStatus('idle');
                            }}
                            className="px-3.5 py-2 rounded-xl bg-arise-bg border border-arise-border text-xs font-bold"
                          >
                            إعادة
                          </button>
                          <button
                            disabled={lessonTilesSelected.length === 0 || lessonTileStatus === 'correct'}
                            onClick={() => {
                              const built = lessonTilesSelected.map((t) => t.word).join(' ');
                              const ok = built === buildTarget.en;
                              recordLessonAttempt(ok);
                              setLessonTileStatus(ok ? 'correct' : 'wrong');
                              if (ok) {
                                speakText(buildTarget.en, state.accent, preferredRate);
                              } else {
                                addMistake({
                                  id: `tiles-${buildTarget.en}`,
                                  en: buildTarget.en,
                                  ar: buildTarget.ar,
                                  source: 'ترتيب الكلمات',
                                });
                              }
                            }}
                            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white text-xs font-bold"
                          >
                            تحقق
                          </button>
                        </div>
                      </div>
                    )}

                    {/* STEP 3: Pronunciation Check */}
                    {lessonStep === 3 && (
                      <div className="space-y-4">
                        <h4 className="font-extrabold text-base text-white">🎤 جرّب نطق الجملة بصوتك</h4>
                        <div className="bg-arise-bg border border-arise-border rounded-xl p-4 space-y-2">
                          <p className="font-bold text-white en-text text-base">{speakTarget.en}</p>
                          {speakTarget.ph && <p className="text-xs text-amber-300 en-text">{speakTarget.ph}</p>}
                          <p className="text-xs text-emerald-300">{speakTarget.ar}</p>
                          <PronunciationTester
                            targetText={speakTarget.en}
                            accent={state.accent}
                            rate={preferredRate}
                            onPass={() => {
                              recordSpokenPractice();
                              setLessonSpokenPassed(true);
                              playCorrectSound(soundMuted);
                            }}
                            onFail={() =>
                              addMistake({
                                id: `pron-${speakTarget.en}`,
                                en: speakTarget.en,
                                ar: speakTarget.ar,
                                source: 'نطق الدرس',
                              })
                            }
                          />
                        </div>
                        {!lessonSpokenPassed && (
                          <button
                            onClick={() => setLessonStep(4)}
                            className="text-xs font-bold text-slate-400 hover:text-slate-200 underline"
                          >
                            لا أستطيع التحدث الآن (تخطي للاختبار النهائي)
                          </button>
                        )}
                      </div>
                    )}

                    {/* STEP 4: Final Quiz */}
                    {lessonStep === 4 && (
                      <div className="bg-arise-bg border border-arise-border rounded-xl p-4 space-y-3">
                        <h4 className="text-sm font-extrabold text-amber-300">🏁 الاختبار النهائي</h4>
                        <p className="text-sm font-bold text-indigo-200">{activeLesson.quiz.q}</p>
                        {activeLesson.quiz.options.map((opt, idx) => {
                          const isSelected = selectedQuizIdx === idx;
                          const isCorrectOpt = idx === activeLesson.quiz.correct;
                          let optStyle = 'bg-arise-card hover:bg-arise-cardHover border-arise-border text-slate-200';
                          if (isSelected && isCorrectOpt) {
                            optStyle = 'bg-emerald-500/15 border-emerald-500 text-emerald-200';
                          } else if (isSelected && !isCorrectOpt) {
                            optStyle = 'bg-rose-500/15 border-rose-500 text-rose-200';
                          }
                          return (
                            <button
                              key={idx}
                              dir="auto"
                              onClick={() => {
                                setSelectedQuizIdx(idx);
                                setQuizCorrect(isCorrectOpt);
                                recordLessonAttempt(isCorrectOpt);
                                if (!isCorrectOpt) {
                                  addMistake({
                                    id: `quiz-${activeLesson.id}`,
                                    en: activeLesson.phrases[0].en,
                                    ar: `${activeLesson.quiz.q} — الإجابة: ${activeLesson.quiz.options[activeLesson.quiz.correct]}`,
                                    source: 'اختبار الدرس',
                                  });
                                }
                              }}
                              className={`w-full text-start px-3 py-2.5 rounded-lg border text-xs sm:text-sm font-bold transition ${optStyle}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                        {selectedQuizIdx !== null && (
                          <p className={`text-xs font-bold pt-1 ${quizCorrect ? 'text-emerald-300' : 'text-rose-300'}`}>
                            {quizCorrect ? '✅ إجابة صحيحة!' : '❌ إجابة غير صحيحة، جرّب اختياراً آخر.'}
                          </p>
                        )}
                      </div>
                    )}

                    {/* STEP 5: Celebration Summary */}
                    {lessonStep === 5 && (
                      <div className="py-4 text-center space-y-4">
                        <div className="inline-flex p-4 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300">
                          <Trophy className="w-10 h-10" />
                        </div>
                        <h4 className="text-2xl font-extrabold text-white">أحسنت! أتممت الدرس بنجاح 🎉</h4>
                        <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto">
                          <div className="bg-arise-bg border border-indigo-400/30 rounded-xl p-3">
                            <p className="text-xs text-slate-400">النقاط المكتسبة</p>
                            <p className="text-lg font-extrabold text-indigo-300 en-text">+25 XP</p>
                          </div>
                          <div className="bg-arise-bg border border-emerald-400/30 rounded-xl p-3">
                            <p className="text-xs text-slate-400">دقة الإجابات</p>
                            <p className="text-lg font-extrabold text-emerald-300 en-text">{accuracy}%</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Footer */}
              <div className="px-5 py-3 border-t border-arise-border flex items-center justify-end gap-2">
                {lessonStep === 0 && (
                  <button
                    onClick={() => setLessonStep(1)}
                    className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-bold"
                  >
                    التالي: اختبار الاستماع
                  </button>
                )}
                {lessonStep === 1 && (
                  <button
                    disabled={!listenDone}
                    onClick={() => setLessonStep(2)}
                    className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white text-xs sm:text-sm font-bold"
                  >
                    التالي: ترتيب الكلمات
                  </button>
                )}
                {lessonStep === 2 && (
                  <button
                    disabled={lessonTileStatus !== 'correct'}
                    onClick={() => setLessonStep(3)}
                    className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white text-xs sm:text-sm font-bold"
                  >
                    التالي: تدريب النطق
                  </button>
                )}
                {lessonStep === 3 && (
                  <button
                    disabled={!lessonSpokenPassed}
                    onClick={() => setLessonStep(4)}
                    className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white text-xs sm:text-sm font-bold"
                  >
                    التالي: الاختبار النهائي
                  </button>
                )}
                {lessonStep === 4 && (
                  <button
                    disabled={!quizCorrect}
                    onClick={finishLessonStep}
                    className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold disabled:opacity-40 flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>إتمام الدرس (+25 XP)</span>
                  </button>
                )}
                {lessonStep === 5 && (
                  <button
                    onClick={() => setActiveLesson(null)}
                    className="px-6 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-extrabold"
                  >
                    العودة للخطة
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
