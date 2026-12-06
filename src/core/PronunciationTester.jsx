import React, { useState, useEffect, useRef } from 'react';
import { Mic, Square, Volume2 } from 'lucide-react';
import {
  isSpeechRecognitionSupported,
  startPronunciationCheck,
  speakText,
  SPEECH_RATES,
} from './speech';

export default function PronunciationTester({
  targetText,
  accent = 'en-US',
  rate = SPEECH_RATES.clear,
  onPass,
  onFail,
}) {
  const supported = isSpeechRecognitionSupported();
  const [listening, setListening] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const stopRef = useRef(null);

  useEffect(() => {
    setResult(null);
    setError('');
    setListening(false);
    if (stopRef.current) {
      stopRef.current();
      stopRef.current = null;
    }
    return () => {
      if (stopRef.current) {
        stopRef.current();
        stopRef.current = null;
      }
    };
  }, [targetText]);

  if (!supported) {
    return (
      <p className="text-[11px] text-slate-400">
        تقييم النطق بالميكروفون مدعوم على متصفح Google Chrome
      </p>
    );
  }

  const handleToggle = (e) => {
    e.stopPropagation();
    if (listening) {
      stopRef.current?.();
      stopRef.current = null;
      setListening(false);
      return;
    }

    setError('');
    setResult(null);
    stopRef.current = startPronunciationCheck({
      targetText,
      accent,
      onStart: () => setListening(true),
      onResult: (evaluation) => {
        setResult(evaluation);
        setListening(false);
        if (evaluation.score >= 55) {
          onPass?.(evaluation);
        }
        if (evaluation.score < 70) {
          onFail?.(evaluation);
        }
      },
      onError: (msg) => {
        setError(msg);
        setListening(false);
      },
      onEnd: () => {
        setListening(false);
      },
    });
  };

  return (
    <div onClick={(e) => e.stopPropagation()} className="space-y-2 pt-1 text-start">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleToggle}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
            listening
              ? 'bg-rose-600 text-white animate-pulse'
              : 'bg-indigo-600/25 hover:bg-indigo-600/40 border border-indigo-400/40 text-indigo-200'
          }`}
        >
          {listening ? (
            <>
              <Square className="w-3.5 h-3.5" />
              <span>⏹ إيقاف</span>
            </>
          ) : (
            <>
              <Mic className="w-3.5 h-3.5" />
              <span>🎤 جرّب تنطقها</span>
            </>
          )}
        </button>

        {error && <span className="text-[11px] font-bold text-rose-300">{error}</span>}
      </div>

      {result && (
        <div className="bg-arise-card/90 border border-arise-border rounded-xl p-3 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`px-2 py-0.5 rounded-full text-xs font-extrabold en-text ${
                result.score >= 85
                  ? 'bg-emerald-500/20 text-emerald-300'
                  : result.score >= 55
                  ? 'bg-amber-500/20 text-amber-300'
                  : 'bg-rose-500/20 text-rose-300'
              }`}
            >
              {result.score}%
            </span>
            <button
              type="button"
              onClick={() => speakText(targetText, accent, rate)}
              className="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-bold flex items-center gap-1"
            >
              <Volume2 className="w-3 h-3" /> اسمع الصح
            </button>
          </div>

          <div dir="ltr" className="flex flex-wrap gap-1.5 en-text">
            {result.wordResults.map((item, idx) => (
              <span
                key={idx}
                className={`px-2 py-0.5 rounded-md text-xs font-bold border ${
                  item.matched
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                    : 'bg-amber-500/15 border-amber-400/40 text-amber-200'
                }`}
              >
                {item.word}
              </span>
            ))}
          </div>

          {result.transcript && (
            <p className="text-[11px] text-slate-400">
              سمعت: <span className="en-text text-slate-200">"{result.transcript}"</span>
            </p>
          )}
          <p className="text-xs font-bold text-slate-200">{result.feedback}</p>
        </div>
      )}
    </div>
  );
}
