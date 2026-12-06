import React, { useState } from 'react';
import { useAcademyStore } from './core/useAcademyStore';
import EnglishTrack from './tracks/english/EnglishTrack';
import DrawingTrack from './tracks/drawing/DrawingTrack';

const AVATARS = [
  'silhouette-male',
  'silhouette-female',
  '🦉',
  '🦁',
  '🐼',
  '🦊',
  '🐱',
  '🐰',
  '🦖',
  '🦄',
  '🐉',
  '🤖',
  '🥷',
  '🦸',
  '🧚',
  '👑',
  '🚀',
  '🎨',
  '🌟',
  '⚽',
];

function AvatarBadge({ avatar, sizeClass = 'w-5 h-5', textClass = 'text-base' }) {
  if (avatar === 'silhouette-male') {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-full bg-indigo-500/20 text-indigo-200 ${sizeClass}`}
        aria-label="شاب / رجل"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-[78%] h-[78%]" aria-hidden="true">
          <circle cx="12" cy="7.5" r="3.8" />
          <path d="M5.2 20c0-3.5 3-5.8 6.8-5.8s6.8 2.3 6.8 5.8v.5H5.2V20z" />
        </svg>
      </span>
    );
  }
  if (avatar === 'silhouette-female') {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-full bg-rose-500/20 text-rose-200 ${sizeClass}`}
        aria-label="فتاة / سيدة"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-[78%] h-[78%]" aria-hidden="true">
          <path d="M12 3.2c-3 0-5 2.1-5 5.1 0 1.4.4 2.7 1.1 3.5l-.9 1.6c1 .4 2.1.6 3.2.6h3.2c1.1 0 2.2-.2 3.2-.6l-.9-1.6c.7-.8 1.1-2.1 1.1-3.5 0-3-2-5.1-5-5.1z" />
          <path d="M6.2 20c0-3.2 2.6-5.3 5.8-5.3s5.8 2.1 5.8 5.3v.5H6.2V20z" />
        </svg>
      </span>
    );
  }
  return <span className={`inline-flex items-center justify-center leading-none ${textClass}`}>{avatar || '🦉'}</span>;
}

export default function App() {
  const store = useAcademyStore();
  const [activeTrack, setActiveTrack] = useState('english');
  const [showHeartsMenu, setShowHeartsMenu] = useState(false);
  const [showLearnerMenu, setShowLearnerMenu] = useState(false);
  const [addingNewLearner, setAddingNewLearner] = useState(false);

  // Onboarding / New Learner form state
  const [obStep, setObStep] = useState(1);
  const [obName, setObName] = useState('');
  const [obAvatar, setObAvatar] = useState('🦉');
  const [obTrack, setObTrack] = useState('english');
  const [obGoal, setObGoal] = useState('basics');

  const showOnboarding = !store.state.hasOnboarded || addingNewLearner;

  const resetOnboardingForm = () => {
    setObStep(1);
    setObName('');
    setObAvatar('🦉');
    setObTrack('english');
    setObGoal('basics');
  };

  const finishOnboarding = (chosenGoal = obGoal, chosenTrack = obTrack) => {
    if (addingNewLearner) {
      const res = store.addProfile(obName.trim() || 'متعلم جديد', obAvatar, chosenGoal, 20);
      if (res.ok) {
        setAddingNewLearner(false);
        setActiveTrack(chosenTrack);
        resetOnboardingForm();
      }
    } else {
      store.completeOnboarding({
        name: obName,
        avatar: obAvatar,
        startTrack: chosenTrack,
        goal: chosenGoal,
        dailyTarget: 20,
      });
      setActiveTrack(chosenTrack);
      resetOnboardingForm();
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 glass-panel border-t-0 border-x-0">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src="/images/mentor-owl.jpg"
              alt="Arise Academy Mentor"
              className="w-10 h-10 rounded-xl object-cover border border-amber-400/50 shadow-lg shadow-indigo-500/20"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg text-white en-text">Arise Academy</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 en-text">
                  AI-Driven
                </span>
              </div>
              <p className="text-[11px] text-slate-400">أكاديمية أرياس التعليمية</p>
            </div>
          </div>

          <div className="flex items-center bg-arise-bg p-1 rounded-xl border border-arise-border">
            <button
              onClick={() => setActiveTrack('english')}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold ${
                activeTrack === 'english' ? 'bg-indigo-600 text-white' : 'text-slate-300'
              }`}
            >
              🇬🇧 الإنجليزية
            </button>
            <button
              onClick={() => setActiveTrack('drawing')}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold ${
                activeTrack === 'drawing' ? 'bg-amber-500 text-slate-950' : 'text-slate-300'
              }`}
            >
              🎨 الرسم والفنون
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 relative">
            {/* Learner Switcher Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setShowLearnerMenu((v) => !v);
                  setShowHeartsMenu(false);
                }}
                className="px-2.5 py-1 rounded-xl bg-arise-bg hover:bg-arise-cardHover border border-arise-border text-xs font-extrabold text-white flex items-center gap-1.5 transition"
              >
                <AvatarBadge avatar={store.activeProfile.avatar} sizeClass="w-5 h-5" textClass="text-sm" />
                <span className="max-w-[90px] truncate">{store.activeProfile.name}</span>
                <span className="text-[10px] text-slate-400">▾</span>
              </button>

              {showLearnerMenu && (
                <div className="absolute top-full left-0 mt-2 w-60 glass-panel rounded-xl p-2 shadow-xl z-50 space-y-1.5">
                  <p className="px-2 py-1 text-[11px] font-bold text-slate-400">تبديل المتعلم</p>
                  {store.profiles.map((p) => {
                    const active = p.id === store.activeProfile.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          store.switchProfile(p.id);
                          setShowLearnerMenu(false);
                        }}
                        className={`w-full px-2.5 py-2 rounded-lg text-xs font-bold flex items-center justify-between transition ${
                          active
                            ? 'bg-indigo-600 text-white'
                            : 'text-slate-200 hover:bg-arise-cardHover'
                        }`}
                      >
                        <span className="flex items-center gap-2 truncate">
                          <AvatarBadge avatar={p.avatar || '🦉'} sizeClass="w-5 h-5" textClass="text-sm" />
                          <span className="truncate">{p.name || 'متعلم'}</span>
                        </span>
                        <span className="text-[10px] en-text opacity-80">{p.xp} XP</span>
                      </button>
                    );
                  })}
                  <div className="border-t border-arise-border pt-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setShowLearnerMenu(false);
                        resetOnboardingForm();
                        setAddingNewLearner(true);
                      }}
                      className="w-full py-2 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/35 border border-emerald-500/40 text-emerald-300 text-xs font-extrabold"
                    >
                      + إضافة متعلم جديد
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                if (store.state.hearts < 5) {
                  setShowHeartsMenu((v) => !v);
                  setShowLearnerMenu(false);
                }
              }}
              title={store.state.hearts < 5 ? 'اضغط لاستعادة القلوب' : 'قلوبك مكتملة'}
              className={`px-2.5 py-1 rounded-xl border text-xs font-extrabold transition ${
                store.state.hearts <= 1
                  ? 'bg-rose-500/20 border-rose-500/50 text-rose-200 animate-pulse'
                  : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
              } ${store.state.hearts < 5 ? 'cursor-pointer hover:bg-rose-500/25' : 'cursor-default'}`}
            >
              ❤️ {store.state.hearts}
            </button>
            {showHeartsMenu && store.state.hearts < 5 && (
              <div className="absolute top-full left-0 mt-2 w-60 glass-panel rounded-xl p-3 shadow-xl z-50 space-y-2">
                <p className="text-xs text-slate-200 font-bold">
                  متبقي لديك {store.state.hearts} من 5 قلوب
                </p>
                <button
                  type="button"
                  onClick={() => {
                    store.refillHearts();
                    setShowHeartsMenu(false);
                  }}
                  className="w-full py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-extrabold"
                >
                  ❤️ استعادة القلوب (5/5)
                </button>
              </div>
            )}
            <span
              title="الهدف اليومي للدقائق"
              className="px-2.5 py-1 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs font-extrabold text-emerald-300"
            >
              ⏱️ {store.state.dailyMinutes}/{store.state.dailyTarget} د
            </span>
            <span className="px-2.5 py-1 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs font-extrabold text-amber-300">
              🔥 {store.state.streak} يوم
            </span>
            <span className="px-2.5 py-1 rounded-xl bg-indigo-500/15 border border-indigo-400/30 text-xs font-extrabold text-indigo-200 en-text">
              ⚡ {store.state.xp} XP
            </span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
        {activeTrack === 'english' ? <EnglishTrack store={store} /> : <DrawingTrack store={store} />}
      </main>

      {/* First-Time Onboarding / Add New Learner Modal */}
      {showOnboarding && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="glass-panel rounded-3xl max-w-lg w-full p-6 space-y-5 shadow-2xl border border-indigo-400/40">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-xs font-extrabold text-indigo-200">
                الخطوة {obStep} من {obTrack === 'english' ? 3 : 2}
              </span>
              {addingNewLearner && (
                <button
                  type="button"
                  onClick={() => setAddingNewLearner(false)}
                  className="text-xs font-bold text-slate-400 hover:text-white"
                >
                  إلغاء ✕
                </button>
              )}
            </div>

            {obStep === 1 && (
              <div className="space-y-4">
                <div className="text-center space-y-2">
                  <div className="flex justify-center">
                    <AvatarBadge avatar={obAvatar} sizeClass="w-12 h-12" textClass="text-4xl" />
                  </div>
                  <h2 className="text-xl font-extrabold text-white">
                    أهلاً بك في Arise Academy! تحب نناديك بإيه؟
                  </h2>
                  <p className="text-xs text-slate-400">
                    اختر شخصيتك واكتب اسمك لنحفظ نقاطك ورسوماتك.
                  </p>
                </div>

                <div className="grid grid-cols-5 sm:grid-cols-6 gap-2 max-w-sm mx-auto">
                  {AVATARS.map((av) => {
                    const label =
                      av === 'silhouette-male'
                        ? 'شاب'
                        : av === 'silhouette-female'
                        ? 'فتاة'
                        : undefined;
                    return (
                      <button
                        key={av}
                        type="button"
                        title={label}
                        onClick={() => setObAvatar(av)}
                        className={`h-12 rounded-2xl flex flex-col items-center justify-center border transition ${
                          obAvatar === av
                            ? 'bg-indigo-600/40 border-amber-400 ring-2 ring-indigo-400/70 shadow-lg shadow-indigo-500/30 scale-105'
                            : 'bg-arise-bg border-arise-border hover:bg-arise-cardHover'
                        }`}
                      >
                        <AvatarBadge avatar={av} sizeClass="w-7 h-7" textClass="text-2xl" />
                        {label && <span className="text-[9px] font-bold text-slate-300 leading-none mt-0.5">{label}</span>}
                      </button>
                    );
                  })}
                </div>

                <input
                  type="text"
                  value={obName}
                  onChange={(e) => setObName(e.target.value)}
                  placeholder="اكتب اسمك هنا..."
                  autoFocus
                  className="w-full bg-arise-bg border border-arise-border focus:border-indigo-400 rounded-xl px-4 py-3 text-sm font-bold text-white placeholder:text-slate-500 outline-none"
                />

                <button
                  type="button"
                  disabled={!obName.trim()}
                  onClick={() => setObStep(2)}
                  className="w-full py-3 rounded-xl bg-gradient-to-l from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 disabled:opacity-40 text-white text-sm font-extrabold"
                >
                  التالي ←
                </button>
              </div>
            )}

            {obStep === 2 && (
              <div className="space-y-4">
                <div className="text-center space-y-1">
                  <h2 className="text-xl font-extrabold text-white">
                    تحب تبدأ بأي مسار النهاردة يا {obName}؟
                  </h2>
                  <p className="text-xs text-slate-400">يمكنك التبديل بين المسارين في أي وقت.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setObTrack('english');
                      setObStep(3);
                    }}
                    className="p-4 rounded-2xl bg-indigo-600/20 hover:bg-indigo-600/35 border border-indigo-400/40 text-start space-y-1.5 transition"
                  >
                    <div className="text-2xl">🇬🇧</div>
                    <h3 className="font-extrabold text-sm text-white">تعلم الإنجليزية</h3>
                    <p className="text-[11px] text-slate-300">محادثات، قصص، ونطق ذكي بالذكاء الاصطناعي.</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => finishOnboarding('basics', 'drawing')}
                    className="p-4 rounded-2xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/40 text-start space-y-1.5 transition"
                  >
                    <div className="text-2xl">🎨</div>
                    <h3 className="font-extrabold text-sm text-white">أكاديمية الرسم والتلوين للأطفال</h3>
                    <p className="text-[11px] text-slate-300">قصص تلوين، سيارات، ديناصورات، وشخصيات أنمي!</p>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setObStep(1)}
                  className="text-xs font-bold text-slate-400 hover:text-white"
                >
                  → رجوع لتعديل الاسم
                </button>
              </div>
            )}

            {obStep === 3 && (
              <div className="space-y-4">
                <div className="text-center space-y-1">
                  <h2 className="text-xl font-extrabold text-white">ما هدفك الأساسي في الإنجليزية؟</h2>
                  <p className="text-xs text-slate-400">هنرتب لك الدروس المقترحة حسب اختيارك.</p>
                </div>

                <div className="space-y-2.5">
                  {[
                    { id: 'basics', emoji: '🌱', title: 'من الصفر', desc: 'كسر الحاجز والأساسيات والتحيات' },
                    { id: 'daily', emoji: '🏡', title: 'حياة يومية', desc: 'البيت، الكافيه، التسوق، والمواقف اليومية' },
                    { id: 'work', emoji: '💼', title: 'عمل وسفر', desc: 'التعارف المهني والمقابلات بثقة' },
                  ].map((lvl) => (
                    <button
                      key={lvl.id}
                      type="button"
                      onClick={() => finishOnboarding(lvl.id, 'english')}
                      className="w-full p-3.5 rounded-2xl bg-arise-bg hover:bg-arise-cardHover border border-arise-border hover:border-indigo-400 text-start flex items-center gap-3 transition"
                    >
                      <span className="text-2xl">{lvl.emoji}</span>
                      <div>
                        <p className="font-extrabold text-sm text-white">{lvl.title}</p>
                        <p className="text-[11px] text-slate-400">{lvl.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setObStep(2)}
                  className="text-xs font-bold text-slate-400 hover:text-white"
                >
                  → رجوع لاختيار المسار
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
