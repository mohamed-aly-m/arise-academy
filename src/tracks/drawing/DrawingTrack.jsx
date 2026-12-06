import React, { useState } from 'react';

const PROMPTS = [
  'ارسم فنجان قهوة دافئ بجانب شباك ممطر مع إضاءة جانبية ناعمة.',
  'صمم شخصية بطل مصري بأسلوب المانهوا مع عباءة متطايرة.',
  'ارسم شارع قديم بمنظور نقطة تلاشي واحدة مع فوانيس مضيئة.',
];

export default function DrawingTrack({ store }) {
  const { state, updateSettings } = store;
  const [prompt, setPrompt] = useState(PROMPTS[0]);

  return (
    <div className="bg-arise-card/90 border border-arise-border rounded-2xl p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="inline-block text-xs font-bold px-3 py-1 rounded-full bg-amber-500/20 text-amber-300">
            قسم مستقبلي — بنية معيارية قابلة للتوسع
          </span>
          <h2 className="text-2xl font-extrabold text-white">🎨 مسار الرسم والفنون البصرية</h2>
          <p className="text-sm text-slate-300 max-w-2xl">
            وحدة مستقلة جاهزة للإطلاق بعد استقرار مسار الإنجليزية.
          </p>
        </div>
        <button
          onClick={() => updateSettings({ drawingNotify: !state.drawingNotify })}
          className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm"
        >
          {state.drawingNotify ? '✅ تم تسجيل اهتمامك' : '🔔 نبّهني عند الإطلاق'}
        </button>
      </div>

      <div className="bg-arise-bg border border-indigo-500/30 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold text-indigo-300">تحدي سكتش سريع:</span>
          <p className="text-sm font-bold text-white mt-0.5">{prompt}</p>
        </div>
        <button
          onClick={() => {
            const others = PROMPTS.filter((p) => p !== prompt);
            const next = others[Math.floor(Math.random() * others.length)] || PROMPTS[0];
            setPrompt(next);
          }}
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold"
        >
          فكرة جديدة 🎲
        </button>
      </div>
    </div>
  );
}
