import React, { useState } from 'react';
import { useAcademyStore } from './core/useAcademyStore';
import EnglishTrack from './tracks/english/EnglishTrack';
import DrawingTrack from './tracks/drawing/DrawingTrack';

export default function App() {
  const store = useAcademyStore();
  const [activeTrack, setActiveTrack] = useState('english');
  const [showHeartsMenu, setShowHeartsMenu] = useState(false);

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
            <select
              aria-label="الملف الشخصي"
              value={store.activeProfile.id}
              onChange={(e) => store.switchProfile(e.target.value)}
              className="px-2.5 py-1 rounded-xl bg-arise-bg border border-arise-border text-xs font-extrabold text-white cursor-pointer"
            >
              {store.profiles.map((p) => (
                <option key={p.id} value={p.id}>
                  👤 {p.name}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => {
                if (store.state.hearts < 5) setShowHeartsMenu((v) => !v);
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
    </div>
  );
}
