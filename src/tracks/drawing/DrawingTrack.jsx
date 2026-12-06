import React, { useState, useRef, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import {
  Eraser,
  Undo2,
  Trash2,
  Download,
  Eye,
  EyeOff,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  CheckCircle2,
  Palette,
} from 'lucide-react';
import { CARTOON_MISSIONS } from './drawingData';
import { playCorrectSound } from '../../core/speech';

const CANVAS_W = 800;
const CANVAS_H = 640;
const PAPER_BG = '#fffdf7';

const COLOR_SWATCHES = [
  { id: 'ink', hex: '#1e293b', label: 'أسود' },
  { id: 'red', hex: '#ef4444', label: 'أحمر' },
  { id: 'orange', hex: '#f97316', label: 'برتقالي' },
  { id: 'yellow', hex: '#eab308', label: 'أصفر' },
  { id: 'green', hex: '#10b981', label: 'أخضر' },
  { id: 'blue', hex: '#0ea5e9', label: 'أزرق' },
  { id: 'purple', hex: '#8b5cf6', label: 'بنفسجي' },
  { id: 'pink', hex: '#ec4899', label: 'وردي' },
];

const BRUSH_SIZES = [
  { id: 'thin', label: 'رفيع', size: 5 },
  { id: 'medium', label: 'وسط', size: 12 },
  { id: 'thick', label: 'تخين', size: 24 },
];

function renderGuidePrimitive(el, key, strokeColor, strokeWidth, dashArray) {
  const common = {
    fill: 'none',
    stroke: strokeColor,
    strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    strokeDasharray: dashArray,
  };
  if (el.type === 'circle') return <circle key={key} {...el.props} {...common} />;
  if (el.type === 'ellipse') return <ellipse key={key} {...el.props} {...common} />;
  if (el.type === 'rect') return <rect key={key} {...el.props} {...common} />;
  if (el.type === 'path') return <path key={key} {...el.props} {...common} />;
  return null;
}

export default function DrawingTrack({ store }) {
  const { state, completeDrawing } = store;
  const completedDrawings = state.completedDrawings || [];

  const [missionId, setMissionId] = useState(CARTOON_MISSIONS[0].id);
  const [stepIdx, setStepIdx] = useState(0);
  const [showGuide, setShowGuide] = useState(true);
  const [celebrated, setCelebrated] = useState(false);

  // Brush state
  const [color, setColor] = useState(COLOR_SWATCHES[0].hex);
  const [brushSize, setBrushSize] = useState(BRUSH_SIZES[1].size);
  const [isEraser, setIsEraser] = useState(false);
  const [undoCount, setUndoCount] = useState(0);

  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const undoStackRef = useRef([]);

  const isFreeMode = missionId === 'free';
  const mission = CARTOON_MISSIONS.find((m) => m.id === missionId) || CARTOON_MISSIONS[0];
  const missionDone = !isFreeMode && completedDrawings.includes(mission.id);
  const currentStep = !isFreeMode ? mission.steps[stepIdx] : null;

  const paintPaperBackground = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = PAPER_BG;
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
  }, []);

  useEffect(() => {
    paintPaperBackground();
  }, [paintPaperBackground]);

  const pushUndoSnapshot = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const snap = ctx.getImageData(0, 0, CANVAS_W, CANVAS_H);
    const nextStack = [...undoStackRef.current, snap].slice(-25);
    undoStackRef.current = nextStack;
    setUndoCount(nextStack.length);
  };

  const handleUndo = () => {
    const canvas = canvasRef.current;
    if (!canvas || undoStackRef.current.length === 0) return;
    const ctx = canvas.getContext('2d');
    const prev = undoStackRef.current[undoStackRef.current.length - 1];
    undoStackRef.current = undoStackRef.current.slice(0, -1);
    setUndoCount(undoStackRef.current.length);
    ctx.putImageData(prev, 0, 0);
  };

  const handleClear = () => {
    pushUndoSnapshot();
    paintPaperBackground();
  };

  const handleSelectMission = (nextId) => {
    setMissionId(nextId);
    setStepIdx(0);
    setCelebrated(false);
    undoStackRef.current = [];
    setUndoCount(0);
    paintPaperBackground();
  };

  const getCanvasCoords = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * CANVAS_W,
      y: ((e.clientY - rect.top) / rect.height) * CANVAS_H,
    };
  };

  const handlePointerDown = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    e.preventDefault();
    canvas.setPointerCapture?.(e.pointerId);
    pushUndoSnapshot();

    const pt = getCanvasCoords(e);
    drawingRef.current = true;
    lastPointRef.current = pt;

    const ctx = canvas.getContext('2d');
    ctx.beginPath();
    ctx.fillStyle = isEraser ? PAPER_BG : color;
    const radius = (isEraser ? brushSize * 1.6 : brushSize) / 2;
    ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
    ctx.fill();
  };

  const handlePointerMove = (e) => {
    if (!drawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    e.preventDefault();

    const pt = getCanvasCoords(e);
    const prev = lastPointRef.current || pt;
    const ctx = canvas.getContext('2d');
    ctx.beginPath();
    ctx.strokeStyle = isEraser ? PAPER_BG : color;
    ctx.lineWidth = isEraser ? brushSize * 1.6 : brushSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.moveTo(prev.x, prev.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();

    lastPointRef.current = pt;
  };

  const handlePointerUp = (e) => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    lastPointRef.current = null;
    try {
      canvasRef.current?.releasePointerCapture?.(e.pointerId);
    } catch {}
  };

  const handleSavePng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `arise-drawing-${missionId}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handleCompleteMission = () => {
    if (isFreeMode) return;
    if (!missionDone) {
      completeDrawing(mission.id);
    }
    setCelebrated(true);
    playCorrectSound(false);
    confetti({ particleCount: 75, spread: 75, origin: { y: 0.6 } });
  };

  return (
    <div className="space-y-5">
      {/* Header & Mission Picker */}
      <div className="glass-panel rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300">
              <Sparkles className="w-3.5 h-3.5" /> أسلوب التشيبي والأشكال البسيطة
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white">
              🎨 أكاديمية رسم الأنمي والكرتون
            </h1>
            <p className="text-xs sm:text-sm text-slate-300">
              اتعلم رسم شخصيات الأنمي اللطيفة خطوة بخطوة بأسرار الرسامين، أو أبدع في الرسم الحر!
            </p>
          </div>
          <div className="px-3.5 py-2 rounded-xl bg-arise-bg/80 border border-arise-border text-xs font-extrabold text-emerald-300">
            🏆 شخصيات مكتملة: {completedDrawings.length} / {CARTOON_MISSIONS.length}
          </div>
        </div>

        {/* Mission Picker Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {CARTOON_MISSIONS.map((m) => {
            const active = missionId === m.id;
            const done = completedDrawings.includes(m.id);
            return (
              <button
                key={m.id}
                onClick={() => handleSelectMission(m.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border whitespace-nowrap transition flex items-center gap-1.5 ${
                  active
                    ? 'bg-amber-500 border-amber-300 text-slate-950 shadow-md shadow-amber-500/20'
                    : 'bg-arise-bg hover:bg-arise-cardHover border-arise-border text-slate-200'
                }`}
              >
                <span>{m.emoji}</span>
                <span>{m.title}</span>
                {done && <span>✅</span>}
              </button>
            );
          })}
          <button
            onClick={() => handleSelectMission('free')}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border whitespace-nowrap transition flex items-center gap-1.5 ${
              isFreeMode
                ? 'bg-indigo-600 border-indigo-400 text-white shadow-md shadow-indigo-500/20'
                : 'bg-arise-bg hover:bg-arise-cardHover border-arise-border text-slate-200'
            }`}
          >
            <Palette className="w-4 h-4" />
            <span>رسم حر</span>
          </button>
        </div>
      </div>

      {/* Studio Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left/Right Main Canvas Column */}
        <div className="lg:col-span-8 glass-panel rounded-2xl p-4 sm:p-5 space-y-4">
          {/* Guided Step Banner */}
          {!isFreeMode && currentStep && (
            <div className="bg-arise-bg/90 border border-indigo-400/30 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1.5 flex-1 min-w-[200px]">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 text-[11px] font-extrabold">
                    الخطوة {stepIdx + 1} / {mission.steps.length}
                  </span>
                  <h2 className="font-extrabold text-sm sm:text-base text-white">
                    {mission.emoji} {currentStep.titleAr}
                  </h2>
                </div>
                <p className="text-xs text-amber-200 bg-amber-500/10 border border-amber-400/25 rounded-lg px-2.5 py-1.5">
                  <strong className="text-amber-300">🧠 سر رسم الأنمي: </strong>
                  {currentStep.scienceTipAr}
                </p>
              </div>
              <button
                onClick={() => setShowGuide((g) => !g)}
                className="px-3 py-1.5 rounded-lg bg-arise-card hover:bg-arise-cardHover border border-arise-border text-xs font-bold text-slate-200 flex items-center gap-1.5 shrink-0"
              >
                {showGuide ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{showGuide ? 'إخفاء الخطوط الإرشادية' : 'إظهار الخطوط الإرشادية'}</span>
              </button>
            </div>
          )}

          {isFreeMode && (
            <div className="bg-arise-bg/90 border border-indigo-400/30 rounded-xl p-3.5 flex items-center justify-between">
              <p className="text-xs sm:text-sm font-bold text-indigo-200">
                🎨 وضع الرسم الحر — اختار ألوانك وأطلق العنان لخيالك!
              </p>
            </div>
          )}

          {/* Interactive Canvas + Ghost Guide */}
          <div className="relative w-full aspect-[5/4] max-w-2xl mx-auto rounded-2xl overflow-hidden border-2 border-indigo-400/40 bg-[#fffdf7] shadow-xl">
            <canvas
              ref={canvasRef}
              width={CANVAS_W}
              height={CANVAS_H}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="w-full h-full block touch-none cursor-crosshair"
            />

            {!isFreeMode && showGuide && (
              <svg
                viewBox="0 0 400 320"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                {mission.steps.slice(0, stepIdx).map((st, sIdx) =>
                  st.elements.map((el, eIdx) =>
                    renderGuidePrimitive(el, `prev-${sIdx}-${eIdx}`, 'rgba(99, 102, 241, 0.24)', 2.5)
                  )
                )}
                {currentStep?.elements.map((el, eIdx) =>
                  renderGuidePrimitive(el, `curr-${eIdx}`, 'rgba(245, 158, 11, 0.78)', 3.2, '7 5')
                )}
              </svg>
            )}
          </div>

          {/* Step Navigation & Reward */}
          {!isFreeMode && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  disabled={stepIdx === 0}
                  onClick={() => setStepIdx((s) => Math.max(0, s - 1))}
                  className="px-4 py-2 rounded-xl bg-arise-bg border border-arise-border text-xs sm:text-sm font-bold text-slate-200 disabled:opacity-40 flex items-center gap-1"
                >
                  <ChevronRight className="w-4 h-4" />
                  <span>الخطوة السابقة</span>
                </button>

                {stepIdx < mission.steps.length - 1 ? (
                  <button
                    onClick={() => {
                      playCorrectSound(false);
                      setStepIdx((s) => Math.min(mission.steps.length - 1, s + 1));
                    }}
                    className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-extrabold flex items-center gap-1 shadow-md shadow-indigo-500/20"
                  >
                    <span>الخطوة التالية</span>
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={handleCompleteMission}
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-extrabold flex items-center gap-1.5 shadow-lg shadow-emerald-500/25"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{missionDone ? '🎉 أحسنت! (تم إكمال المهمة)' : '🎉 خلصت رسمتي! (+20 XP)'}</span>
                  </button>
                )}
              </div>

              {celebrated && (
                <div className="bg-emerald-500/15 border border-emerald-500/40 rounded-xl p-3 text-center text-xs sm:text-sm font-extrabold text-emerald-300">
                  🌟 رسمة رائعة! تقدر تحفظها كصورة PNG أو تجرب شخصية جديدة من الأعلى!
                </div>
              )}
            </div>
          )}
        </div>

        {/* Kid-Friendly Toolbar */}
        <div className="lg:col-span-4 glass-panel rounded-2xl p-4 sm:p-5 space-y-5">
          <div className="space-y-2.5">
            <h3 className="text-xs font-extrabold text-slate-300">🎨 الألوان</h3>
            <div className="grid grid-cols-4 gap-2.5">
              {COLOR_SWATCHES.map((sw) => {
                const active = !isEraser && color === sw.hex;
                return (
                  <button
                    key={sw.id}
                    type="button"
                    title={sw.label}
                    aria-label={sw.label}
                    onClick={() => {
                      setIsEraser(false);
                      setColor(sw.hex);
                    }}
                    style={{ backgroundColor: sw.hex }}
                    className={`h-10 rounded-xl border-2 transition transform ${
                      active
                        ? 'border-white scale-105 ring-2 ring-indigo-400'
                        : 'border-white/20 hover:scale-105'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-extrabold text-slate-300">✏️ حجم الفرشاة</h3>
            <div className="grid grid-cols-3 gap-2">
              {BRUSH_SIZES.map((b) => {
                const active = brushSize === b.size;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setBrushSize(b.size)}
                    className={`py-2.5 rounded-xl border text-xs font-bold flex flex-col items-center justify-center gap-1.5 transition ${
                      active
                        ? 'bg-indigo-600/30 border-indigo-400 text-white'
                        : 'bg-arise-bg border-arise-border text-slate-300 hover:bg-arise-cardHover'
                    }`}
                  >
                    <span
                      className="rounded-full bg-white inline-block"
                      style={{
                        width: Math.min(20, Math.max(6, b.size * 0.85)),
                        height: Math.min(20, Math.max(6, b.size * 0.85)),
                      }}
                    />
                    <span>{b.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-xs font-extrabold text-slate-300">🛠️ الأدوات</h3>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setIsEraser((e) => !e)}
                className={`py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                  isEraser
                    ? 'bg-amber-500 border-amber-300 text-slate-950'
                    : 'bg-arise-bg border-arise-border text-slate-200 hover:bg-arise-cardHover'
                }`}
              >
                <Eraser className="w-4 h-4" />
                <span>ممحاة</span>
              </button>

              <button
                type="button"
                disabled={undoCount === 0}
                onClick={handleUndo}
                className="py-2.5 px-3 rounded-xl bg-arise-bg hover:bg-arise-cardHover border border-arise-border text-xs font-bold text-slate-200 disabled:opacity-40 flex items-center justify-center gap-1.5"
              >
                <Undo2 className="w-4 h-4" />
                <span>تراجع</span>
              </button>

              <button
                type="button"
                onClick={handleClear}
                className="py-2.5 px-3 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/40 text-xs font-bold text-rose-300 flex items-center justify-center gap-1.5 col-span-2"
              >
                <Trash2 className="w-4 h-4" />
                <span>مسح الورقة</span>
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSavePng}
            className="w-full py-3 rounded-xl bg-gradient-to-l from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/25 transition"
          >
            <Download className="w-4 h-4" />
            <span>📸 حفظ رسمتي (PNG)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
