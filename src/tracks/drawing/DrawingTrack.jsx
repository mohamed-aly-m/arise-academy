import React, { useState, useRef, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import {
  Brush,
  PaintBucket,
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
  Share2,
  Images,
} from 'lucide-react';
import {
  COLORING_STORY_PAGES,
  BASIC_COLORING_SHAPES,
  LEVEL2_CARTOON_MISSIONS,
  LEVEL3_ANIME_MISSIONS,
} from './drawingData';
import { playCorrectSound } from '../../core/speech';

const CANVAS_W = 800;
const CANVAS_H = 640;
const PAPER_BG = '#ffffff';
const OUTLINE_COLOR = '#0f172a';

const COLOR_SWATCHES = [
  { id: 'ink', hex: '#0f172a', label: 'أسود' },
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

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

/**
 * Fast, non-recursive iterative stack-based Flood Fill for Canvas 2D.
 */
export function floodFillCanvas(ctx, startX, startY, fillHex, tolerance = 36) {
  const width = ctx.canvas.width;
  const height = ctx.canvas.height;
  const x0 = Math.max(0, Math.min(width - 1, Math.floor(startX)));
  const y0 = Math.max(0, Math.min(height - 1, Math.floor(startY)));

  const imgData = ctx.getImageData(0, 0, width, height);
  const data = imgData.data;
  const startIdx = (y0 * width + x0) * 4;

  const tR = data[startIdx];
  const tG = data[startIdx + 1];
  const tB = data[startIdx + 2];
  const tA = data[startIdx + 3];

  const { r: fR, g: fG, b: fB } = hexToRgb(fillHex);
  const fA = 255;

  // Already the same color
  if (
    Math.abs(tR - fR) <= 4 &&
    Math.abs(tG - fG) <= 4 &&
    Math.abs(tB - fB) <= 4 &&
    Math.abs(tA - fA) <= 4
  ) {
    return false;
  }

  const visited = new Uint8Array(width * height);
  const stack = new Int32Array(width * height);
  let top = 0;

  const startPos = y0 * width + x0;
  stack[top++] = startPos;
  visited[startPos] = 1;

  while (top > 0) {
    const pos = stack[--top];
    const px = pos % width;
    const py = (pos - px) / width;
    const i = pos * 4;

    const dr = Math.abs(data[i] - tR);
    const dg = Math.abs(data[i + 1] - tG);
    const db = Math.abs(data[i + 2] - tB);
    const da = Math.abs(data[i + 3] - tA);

    if (dr <= tolerance && dg <= tolerance && db <= tolerance && da <= tolerance) {
      data[i] = fR;
      data[i + 1] = fG;
      data[i + 2] = fB;
      data[i + 3] = fA;

      if (px > 0) {
        const left = pos - 1;
        if (!visited[left]) {
          visited[left] = 1;
          stack[top++] = left;
        }
      }
      if (px < width - 1) {
        const right = pos + 1;
        if (!visited[right]) {
          visited[right] = 1;
          stack[top++] = right;
        }
      }
      if (py > 0) {
        const up = pos - width;
        if (!visited[up]) {
          visited[up] = 1;
          stack[top++] = up;
        }
      }
      if (py < height - 1) {
        const down = pos + width;
        if (!visited[down]) {
          visited[down] = 1;
          stack[top++] = down;
        }
      }
    }
  }

  ctx.putImageData(imgData, 0, 0);
  return true;
}

function drawShapeOnCtx(ctx, shape) {
  ctx.save();
  ctx.strokeStyle = OUTLINE_COLOR;
  ctx.fillStyle = PAPER_BG;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (shape.type === 'path') {
    const p = new Path2D(shape.props.d);
    if (shape.fillWhite) ctx.fill(p);
    ctx.stroke(p);
  } else if (shape.type === 'circle') {
    ctx.beginPath();
    ctx.arc(shape.props.cx, shape.props.cy, shape.props.r, 0, Math.PI * 2);
    if (shape.fillWhite) ctx.fill();
    ctx.stroke();
  } else if (shape.type === 'ellipse') {
    ctx.beginPath();
    ctx.ellipse(
      shape.props.cx,
      shape.props.cy,
      shape.props.rx,
      shape.props.ry,
      0,
      0,
      Math.PI * 2
    );
    if (shape.fillWhite) ctx.fill();
    ctx.stroke();
  } else if (shape.type === 'rect') {
    const { x, y, width, height, rx = 0 } = shape.props;
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(x, y, width, height, rx);
    } else {
      ctx.rect(x, y, width, height);
    }
    if (shape.fillWhite) ctx.fill();
    ctx.stroke();
  }

  ctx.restore();
}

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

const LEVEL1_ITEMS = [...COLORING_STORY_PAGES, ...BASIC_COLORING_SHAPES];

export default function DrawingTrack({ store }) {
  const { state, completeDrawing, saveArtwork, deleteArtwork } = store;
  const completedDrawings = state.completedDrawings || [];
  const artGallery = state.artGallery || [];
  const [galleryNotice, setGalleryNotice] = useState('');

  // Level & Mission state
  const [level, setLevel] = useState('level1'); // 'level1' | 'level2' | 'level3' | 'free'
  const [l1ItemId, setL1ItemId] = useState(COLORING_STORY_PAGES[0].id);
  const [coloredStoryPages, setColoredStoryPages] = useState([]);
  const [l2MissionId, setL2MissionId] = useState(LEVEL2_CARTOON_MISSIONS[0].id);
  const [l3MissionId, setL3MissionId] = useState(LEVEL3_ANIME_MISSIONS[0].id);

  const [stepIdx, setStepIdx] = useState(0);
  const [showGuide, setShowGuide] = useState(true);
  const [celebrated, setCelebrated] = useState(false);

  // Drawing Tool state
  const [tool, setTool] = useState('fill'); // 'brush' | 'fill' | 'eraser'
  const [color, setColor] = useState(COLOR_SWATCHES[1].hex);
  const [brushSize, setBrushSize] = useState(BRUSH_SIZES[1].size);
  const [undoCount, setUndoCount] = useState(0);

  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const undoStackRef = useRef([]);

  const activeL1Item = LEVEL1_ITEMS.find((it) => it.id === l1ItemId) || COLORING_STORY_PAGES[0];
  const isStoryPage = COLORING_STORY_PAGES.some((p) => p.id === activeL1Item.id);

  const activeGuidedList =
    level === 'level2' ? LEVEL2_CARTOON_MISSIONS : level === 'level3' ? LEVEL3_ANIME_MISSIONS : [];
  const activeGuidedId = level === 'level2' ? l2MissionId : l3MissionId;
  const activeMission =
    activeGuidedList.find((m) => m.id === activeGuidedId) || activeGuidedList[0] || null;
  const currentStep = activeMission ? activeMission.steps[stepIdx] : null;

  const paintWhitePaper = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = PAPER_BG;
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
  }, []);

  const paintColoringOutlines = useCallback(
    (item) => {
      paintWhitePaper();
      const canvas = canvasRef.current;
      if (!canvas || !item?.shapes) return;
      const ctx = canvas.getContext('2d');
      ctx.save();
      ctx.scale(CANVAS_W / 400, CANVAS_H / 320);
      item.shapes.forEach((shape) => drawShapeOnCtx(ctx, shape));
      ctx.restore();
    },
    [paintWhitePaper]
  );

  // Initialize canvas on level / item change
  useEffect(() => {
    undoStackRef.current = [];
    setUndoCount(0);
    setCelebrated(false);
    if (level === 'level1') {
      paintColoringOutlines(activeL1Item);
    } else {
      paintWhitePaper();
    }
  }, [level, activeL1Item, paintColoringOutlines, paintWhitePaper]);

  const handleSelectLevel = (nextLevel) => {
    setLevel(nextLevel);
    setStepIdx(0);
    setCelebrated(false);
    setTool(nextLevel === 'level1' ? 'fill' : 'brush');
  };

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
    if (level === 'level1') {
      paintColoringOutlines(activeL1Item);
    } else {
      paintWhitePaper();
    }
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
    const pt = getCanvasCoords(e);
    const ctx = canvas.getContext('2d');

    if (tool === 'fill') {
      pushUndoSnapshot();
      const changed = floodFillCanvas(ctx, pt.x, pt.y, color, 36);
      if (!changed) {
        undoStackRef.current = undoStackRef.current.slice(0, -1);
        setUndoCount(undoStackRef.current.length);
      } else if (level === 'level1' && isStoryPage && !coloredStoryPages.includes(activeL1Item.id)) {
        setColoredStoryPages((prev) => [...prev, activeL1Item.id]);
      }
      return;
    }

    canvas.setPointerCapture?.(e.pointerId);
    pushUndoSnapshot();

    drawingRef.current = true;
    lastPointRef.current = pt;

    const activeColor = tool === 'eraser' ? PAPER_BG : color;
    const radius = (tool === 'eraser' ? brushSize * 1.6 : brushSize) / 2;

    ctx.beginPath();
    ctx.fillStyle = activeColor;
    ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
    ctx.fill();

    if (level === 'level1' && isStoryPage && !coloredStoryPages.includes(activeL1Item.id)) {
      setColoredStoryPages((prev) => [...prev, activeL1Item.id]);
    }
  };

  const handlePointerMove = (e) => {
    if (!drawingRef.current || tool === 'fill') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    e.preventDefault();

    const pt = getCanvasCoords(e);
    const prev = lastPointRef.current || pt;
    const ctx = canvas.getContext('2d');
    ctx.beginPath();
    ctx.strokeStyle = tool === 'eraser' ? PAPER_BG : color;
    ctx.lineWidth = tool === 'eraser' ? brushSize * 1.6 : brushSize;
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
    const tag =
      level === 'level1'
        ? activeL1Item.id
        : activeMission
        ? activeMission.id
        : 'free-art';
    const link = document.createElement('a');
    link.download = `arise-art-${tag}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const getCurrentArtTitle = () => {
    if (level === 'level1') return `${activeL1Item.emoji} ${activeL1Item.title}`;
    if (activeMission) return `${activeMission.emoji} ${activeMission.title}`;
    return '🎨 رسمة حرة';
  };

  const handleSaveToGallery = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const thumb = document.createElement('canvas');
    thumb.width = 400;
    thumb.height = 320;
    const tCtx = thumb.getContext('2d');
    tCtx.fillStyle = PAPER_BG;
    tCtx.fillRect(0, 0, 400, 320);
    tCtx.drawImage(canvas, 0, 0, 400, 320);
    const dataUrl = thumb.toDataURL('image/jpeg', 0.8);
    saveArtwork({ title: getCurrentArtTitle(), dataUrl });
    playCorrectSound(false);
    setGalleryNotice('تم حفظ الرسمة في معرضك! 🖼️');
    setTimeout(() => setGalleryNotice(''), 3000);
  };

  const handleShareArtwork = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const tag =
      level === 'level1'
        ? activeL1Item.id
        : activeMission
        ? activeMission.id
        : 'free-art';

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function' && canvas.toBlob) {
      canvas.toBlob(async (blob) => {
        if (!blob) {
          handleSavePng();
          return;
        }
        const file = new File([blob], `arise-art-${tag}.png`, { type: 'image/png' });
        if (navigator.canShare?.({ files: [file] })) {
          try {
            await navigator.share({
              title: 'رسمتي من Arise Academy 🎨',
              text: `شوف رسمتي (${getCurrentArtTitle()}) على أكاديمية أرياس!`,
              files: [file],
            });
            return;
          } catch {
            // User cancelled or share failed; avoid unwanted error
            return;
          }
        }
        handleSavePng();
      }, 'image/png');
      return;
    }

    handleSavePng();
  };

  const handleCompleteReward = (rewardId) => {
    if (!completedDrawings.includes(rewardId)) {
      completeDrawing(rewardId);
    }
    setCelebrated(true);
    playCorrectSound(false);
    confetti({ particleCount: 75, spread: 75, origin: { y: 0.6 } });
  };

  const storyBookDone = completedDrawings.includes('story-book');
  const currentMissionDone = activeMission ? completedDrawings.includes(activeMission.id) : false;

  return (
    <div className="space-y-5">
      {/* Header & 3-Level Selector */}
      <div className="glass-panel rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300">
              <Sparkles className="w-3.5 h-3.5" /> 3 مستويات متدرجة + تعبئة اللون السحرية
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white">
              🎨 أكاديمية أرياس للرسم والتلوين
            </h1>
            <p className="text-xs sm:text-sm text-slate-300">
              ابدأ بتلوين القصة السحرية بضغطة واحدة، ثم تعلّم رسم السيارات والديناصورات وشخصيات الأنمي!
            </p>
          </div>
          <div className="px-3.5 py-2 rounded-xl bg-arise-bg/80 border border-arise-border text-xs font-extrabold text-emerald-300">
            🏆 إنجازات الرسم: {completedDrawings.length}
          </div>
        </div>

        {/* 3-Level Selector Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {[
            { id: 'level1', label: 'المستوى 1: قصة التلوين 🎨' },
            { id: 'level2', label: 'المستوى 2: سيارات وديناصورات وكرتون 🏎️' },
            { id: 'level3', label: 'المستوى 3: شخصيات الأنمي ⚡' },
            { id: 'free', label: 'رسم حر ✏️' },
          ].map((lv) => {
            const active = level === lv.id;
            return (
              <button
                key={lv.id}
                onClick={() => handleSelectLevel(lv.id)}
                className={`px-3.5 py-2.5 rounded-xl text-xs font-extrabold border transition text-center ${
                  active
                    ? 'bg-indigo-600 border-indigo-400 text-white shadow-md shadow-indigo-500/20'
                    : 'bg-arise-bg hover:bg-arise-cardHover border-arise-border text-slate-200'
                }`}
              >
                {lv.label}
              </button>
            );
          })}
        </div>

        {/* Level 1 Picker: Story Pages + Basic Shapes */}
        {level === 'level1' && (
          <div className="space-y-2 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-extrabold text-amber-300">📖 قصة التلوين (3 صفحات):</span>
              {COLORING_STORY_PAGES.map((page) => {
                const active = l1ItemId === page.id;
                const colored = coloredStoryPages.includes(page.id) || storyBookDone;
                return (
                  <button
                    key={page.id}
                    onClick={() => setL1ItemId(page.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 ${
                      active
                        ? 'bg-amber-500 border-amber-300 text-slate-950'
                        : 'bg-arise-bg hover:bg-arise-cardHover border-arise-border text-slate-200'
                    }`}
                  >
                    <span>{page.emoji}</span>
                    <span>{page.title}</span>
                    {colored && <span>✅</span>}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-extrabold text-indigo-300">🧩 أشكال أساسية للتلوين:</span>
              {BASIC_COLORING_SHAPES.map((shape) => {
                const active = l1ItemId === shape.id;
                const done = completedDrawings.includes(shape.id);
                return (
                  <button
                    key={shape.id}
                    onClick={() => setL1ItemId(shape.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 ${
                      active
                        ? 'bg-amber-500 border-amber-300 text-slate-950'
                        : 'bg-arise-bg hover:bg-arise-cardHover border-arise-border text-slate-200'
                    }`}
                  >
                    <span>{shape.emoji}</span>
                    <span>{shape.title}</span>
                    {done && <span>✅</span>}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Level 2 & 3 Guided Mission Picker */}
        {(level === 'level2' || level === 'level3') && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1">
            {activeGuidedList.map((m) => {
              const active = activeGuidedId === m.id;
              const done = completedDrawings.includes(m.id);
              return (
                <button
                  key={m.id}
                  onClick={() => {
                    if (level === 'level2') setL2MissionId(m.id);
                    else setL3MissionId(m.id);
                    setStepIdx(0);
                    setCelebrated(false);
                    undoStackRef.current = [];
                    setUndoCount(0);
                    paintWhitePaper();
                  }}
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
          </div>
        )}
      </div>

      {/* Studio Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Canvas Area */}
        <div className="lg:col-span-8 glass-panel rounded-2xl p-4 sm:p-5 space-y-4">
          {/* Level 1 Story Caption */}
          {level === 'level1' && (
            <div className="bg-arise-bg/90 border border-amber-400/30 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1 flex-1 min-w-[200px]">
                <h2 className="font-extrabold text-sm sm:text-base text-white">
                  {activeL1Item.emoji} {activeL1Item.title}
                </h2>
                <p className="text-xs sm:text-sm text-amber-200">{activeL1Item.storyAr}</p>
              </div>
              <span className="px-3 py-1 rounded-lg bg-indigo-500/20 border border-indigo-400/30 text-[11px] font-bold text-indigo-200 shrink-0">
                اختر لون واضغط جوه أي شكل بـ 🪣!
              </span>
            </div>
          )}

          {/* Level 2 & 3 Step Instruction */}
          {(level === 'level2' || level === 'level3') && currentStep && (
            <div className="bg-arise-bg/90 border border-indigo-400/30 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1.5 flex-1 min-w-[200px]">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 text-[11px] font-extrabold">
                    الخطوة {stepIdx + 1} / {activeMission.steps.length}
                  </span>
                  <h2 className="font-extrabold text-sm sm:text-base text-white">
                    {activeMission.emoji} {currentStep.titleAr}
                  </h2>
                </div>
                <p className="text-xs text-amber-200 bg-amber-500/10 border border-amber-400/25 rounded-lg px-2.5 py-1.5">
                  <strong className="text-amber-300">🧠 سر الرسام: </strong>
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

          {/* Free Canvas Banner */}
          {level === 'free' && (
            <div className="bg-arise-bg/90 border border-indigo-400/30 rounded-xl p-3.5 flex items-center justify-between">
              <p className="text-xs sm:text-sm font-bold text-indigo-200">
                🎨 وضع الرسم الحر — ارسم أشكال مغلقة ولونها بأداة تعبئة اللون 🪣 أو الفرشاة!
              </p>
            </div>
          )}

          {/* Interactive Canvas + Optional Ghost Overlay */}
          <div className="relative w-full aspect-[5/4] max-w-2xl mx-auto rounded-2xl overflow-hidden border-2 border-indigo-400/40 bg-white shadow-xl">
            <canvas
              ref={canvasRef}
              width={CANVAS_W}
              height={CANVAS_H}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className={`w-full h-full block touch-none ${
                tool === 'fill' ? 'cursor-pointer' : 'cursor-crosshair'
              }`}
            />

            {(level === 'level2' || level === 'level3') && showGuide && activeMission && (
              <svg
                viewBox="0 0 400 320"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                {activeMission.steps.slice(0, stepIdx).map((st, sIdx) =>
                  st.elements.map((el, eIdx) =>
                    renderGuidePrimitive(el, `prev-${sIdx}-${eIdx}`, 'rgba(99, 102, 241, 0.25)', 2.5)
                  )
                )}
                {currentStep?.elements.map((el, eIdx) =>
                  renderGuidePrimitive(el, `curr-${eIdx}`, 'rgba(245, 158, 11, 0.8)', 3.2, '7 5')
                )}
              </svg>
            )}
          </div>

          {/* Level 1 Story & Shape Completion Bar */}
          {level === 'level1' && (
            <div className="flex flex-wrap items-center justify-between gap-2">
              {isStoryPage ? (
                <>
                  <div className="flex items-center gap-2">
                    <button
                      disabled={l1ItemId === COLORING_STORY_PAGES[0].id}
                      onClick={() => {
                        const i = COLORING_STORY_PAGES.findIndex((p) => p.id === l1ItemId);
                        if (i > 0) setL1ItemId(COLORING_STORY_PAGES[i - 1].id);
                      }}
                      className="px-3.5 py-2 rounded-xl bg-arise-bg border border-arise-border text-xs font-bold text-slate-200 disabled:opacity-40"
                    >
                      الصفحة السابقة
                    </button>
                    <button
                      disabled={l1ItemId === COLORING_STORY_PAGES[2].id}
                      onClick={() => {
                        const i = COLORING_STORY_PAGES.findIndex((p) => p.id === l1ItemId);
                        if (i < 2) setL1ItemId(COLORING_STORY_PAGES[i + 1].id);
                      }}
                      className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white text-xs font-bold"
                    >
                      الصفحة التالية
                    </button>
                  </div>
                  <button
                    onClick={() => handleCompleteReward('story-book')}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-extrabold flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{storyBookDone ? '✅ أنهيت قصة التلوين' : '🎉 خلصت قصة التلوين! (+20 XP)'}</span>
                  </button>
                </>
              ) : (
                <button
                  onClick={() => handleCompleteReward(activeL1Item.id)}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-extrabold flex items-center gap-1.5 ms-auto"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {completedDrawings.includes(activeL1Item.id)
                      ? '✅ تم تلوين الشكل'
                      : '🎉 خلصت تلوين الشكل! (+20 XP)'}
                  </span>
                </button>
              )}
            </div>
          )}

          {/* Level 2 & 3 Step Controls */}
          {(level === 'level2' || level === 'level3') && activeMission && (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                disabled={stepIdx === 0}
                onClick={() => setStepIdx((s) => Math.max(0, s - 1))}
                className="px-4 py-2 rounded-xl bg-arise-bg border border-arise-border text-xs sm:text-sm font-bold text-slate-200 disabled:opacity-40 flex items-center gap-1"
              >
                <ChevronRight className="w-4 h-4" />
                <span>الخطوة السابقة</span>
              </button>

              {stepIdx < activeMission.steps.length - 1 ? (
                <button
                  onClick={() => {
                    playCorrectSound(false);
                    setStepIdx((s) => Math.min(activeMission.steps.length - 1, s + 1));
                  }}
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-extrabold flex items-center gap-1 shadow-md shadow-indigo-500/20"
                >
                  <span>الخطوة التالية</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={() => handleCompleteReward(activeMission.id)}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-extrabold flex items-center gap-1.5 shadow-lg shadow-emerald-500/25"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{currentMissionDone ? '🎉 أحسنت! (تم إكمال المهمة)' : '🎉 خلصت رسمتي! (+20 XP)'}</span>
                </button>
              )}
            </div>
          )}

          {celebrated && (
            <div className="bg-emerald-500/15 border border-emerald-500/40 rounded-xl p-3 text-center text-xs sm:text-sm font-extrabold text-emerald-300">
              🌟 إبداع رائع! تقدر تحفظ رسمتك كصورة PNG أو تنتقل للرسمة التالية!
            </div>
          )}
        </div>

        {/* Kid-Friendly Toolbar */}
        <div className="lg:col-span-4 glass-panel rounded-2xl p-4 sm:p-5 space-y-5">
          {/* Tool Mode Switcher */}
          <div className="space-y-2">
            <h3 className="text-xs font-extrabold text-slate-300">🛠️ أداة الرسم والتلوين</h3>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'brush', label: 'فرشاة', icon: Brush },
                { id: 'fill', label: 'تعبئة 🪣', icon: PaintBucket },
                { id: 'eraser', label: 'ممحاة', icon: Eraser },
              ].map((t) => {
                const Icon = t.icon;
                const active = tool === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTool(t.id)}
                    className={`py-2.5 px-2 rounded-xl border text-xs font-extrabold flex flex-col items-center justify-center gap-1 transition ${
                      active
                        ? 'bg-amber-500 border-amber-300 text-slate-950 shadow-md shadow-amber-500/20'
                        : 'bg-arise-bg border-arise-border text-slate-200 hover:bg-arise-cardHover'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 8 Bright Color Swatches */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-extrabold text-slate-300">🎨 الألوان</h3>
            <div className="grid grid-cols-4 gap-2.5">
              {COLOR_SWATCHES.map((sw) => {
                const active = tool !== 'eraser' && color === sw.hex;
                return (
                  <button
                    key={sw.id}
                    type="button"
                    title={sw.label}
                    aria-label={sw.label}
                    onClick={() => {
                      if (tool === 'eraser') setTool('brush');
                      setColor(sw.hex);
                    }}
                    style={{ backgroundColor: sw.hex }}
                    className={`h-10 rounded-xl border-2 transition transform ${
                      active
                        ? 'border-white scale-105 ring-2 ring-indigo-400'
                        : 'border-white/25 hover:scale-105'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Brush Sizes */}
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

          {/* Undo & Clear */}
          <div className="grid grid-cols-2 gap-2">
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
              className="py-2.5 px-3 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/40 text-xs font-bold text-rose-300 flex items-center justify-center gap-1.5"
            >
              <Trash2 className="w-4 h-4" />
              <span>مسح الورقة</span>
            </button>
          </div>

          {/* Export, Gallery & Share */}
          <div className="space-y-2">
            <button
              type="button"
              onClick={handleSaveToGallery}
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 transition"
            >
              <Images className="w-4 h-4" />
              <span>🖼️ حفظ في معرضي</span>
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleSavePng}
                className="py-2.5 px-3 rounded-xl bg-gradient-to-l from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-md shadow-indigo-500/20 transition"
              >
                <Download className="w-4 h-4" />
                <span>📸 حفظ PNG</span>
              </button>

              <button
                type="button"
                onClick={handleShareArtwork}
                className="py-2.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold flex items-center justify-center gap-1.5 transition"
              >
                <Share2 className="w-4 h-4" />
                <span>📲 مشاركة الرسمة</span>
              </button>
            </div>

            {galleryNotice && (
              <p className="text-center text-xs font-bold text-emerald-300">{galleryNotice}</p>
            )}
          </div>
        </div>
      </div>

      {/* Personal Art Gallery */}
      {artGallery.length > 0 && (
        <div className="glass-panel rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-extrabold text-white">
              🖼️ معرض رسوماتي ({artGallery.length} / 6)
            </h2>
            <span className="text-[11px] text-slate-400">محفوظة لملف {store.activeProfile.name}</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {artGallery.map((art) => (
              <div
                key={art.id}
                className="bg-arise-bg border border-arise-border rounded-xl overflow-hidden flex flex-col"
              >
                <img
                  src={art.dataUrl}
                  alt={art.title}
                  className="w-full aspect-[5/4] object-cover bg-white"
                />
                <div className="p-2 space-y-1.5 flex-1 flex flex-col justify-between">
                  <p className="text-[11px] font-bold text-white truncate">{art.title}</p>
                  <div className="flex items-center justify-between gap-1">
                    <a
                      href={art.dataUrl}
                      download={`${art.id}.jpg`}
                      className="px-2 py-1 rounded-md bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-200 text-[10px] font-bold"
                    >
                      تحميل
                    </a>
                    <button
                      type="button"
                      onClick={() => deleteArtwork(art.id)}
                      className="px-2 py-1 rounded-md bg-rose-500/15 hover:bg-rose-500/30 text-rose-300 text-[10px] font-bold"
                    >
                      حذف
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
