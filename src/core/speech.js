export const SPEECH_RATES = {
  slow: 0.62,
  clear: 0.82,
  normal: 0.95,
};

let cachedVoices = [];
let voicesListenerBound = false;
let activeSequenceId = 0;
let sequenceTimer = null;

function normalizeLang(lang = '') {
  return lang.replace('_', '-').toLowerCase();
}

function loadVoices() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const synth = window.speechSynthesis;

  if (!voicesListenerBound) {
    voicesListenerBound = true;
    const refresh = () => {
      const list = synth.getVoices();
      if (list && list.length > 0) cachedVoices = list;
    };
    if (typeof synth.addEventListener === 'function') {
      synth.addEventListener('voiceschanged', refresh);
    } else {
      synth.onvoiceschanged = refresh;
    }
  }

  const current = synth.getVoices();
  if (current && current.length > 0) {
    cachedVoices = current;
  }
  return cachedVoices;
}

function scoreVoice(voice, accent = 'en-US') {
  const vLang = normalizeLang(voice.lang);
  const target = normalizeLang(accent);

  if (!vLang.startsWith('en')) return -1;

  let score = vLang.startsWith(target) ? 100 : 10;
  const name = voice.name || '';

  // Prioritize Chrome/Android Google voices & Edge Natural/Online/Neural voices
  if (/\b(google|natural|online|neural)\b/i.test(name)) {
    score += 60;
  } else if (/\b(enhanced|premium)\b/i.test(name)) {
    score += 35;
  } else if (/\b(samantha|daniel)\b/i.test(name)) {
    score += 30;
  }

  return score;
}

export function pickBestVoice(voices, accent = 'en-US') {
  if (!Array.isArray(voices) || voices.length === 0) return null;

  let best = null;
  let bestScore = -1;

  for (const voice of voices) {
    const score = scoreVoice(voice, accent);
    if (score > bestScore) {
      bestScore = score;
      best = voice;
    }
  }

  return best;
}

export function getAvailableEnglishVoices(accent = 'en-US') {
  const voices = loadVoices();
  return voices
    .filter((v) => normalizeLang(v.lang).startsWith('en'))
    .sort((a, b) => scoreVoice(b, accent) - scoreVoice(a, accent));
}

export function stopSpeech() {
  activeSequenceId += 1;
  if (sequenceTimer) {
    clearTimeout(sequenceTimer);
    sequenceTimer = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {}
  }
}

export function speakText(
  text,
  accent = 'en-US',
  rate = SPEECH_RATES.clear,
  preferredVoiceURI = ''
) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || !text) {
    return false;
  }
  try {
    stopSpeech();
    const synth = window.speechSynthesis;
    const voices = loadVoices();
    const preferred = preferredVoiceURI
      ? voices.find((v) => v.voiceURI === preferredVoiceURI)
      : null;
    const voice = preferred || pickBestVoice(voices, accent);

    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = voice?.lang || accent;
    utter.rate = rate;
    utter.pitch = 1.0;
    utter.volume = 1.0;
    if (voice) utter.voice = voice;

    synth.speak(utter);
    return true;
  } catch {
    return false;
  }
}

export function speakSequence(
  lines,
  {
    accent = 'en-US',
    rate = SPEECH_RATES.clear,
    preferredVoiceURI = '',
    onLineStart,
    onComplete,
  } = {}
) {
  if (
    typeof window === 'undefined' ||
    !('speechSynthesis' in window) ||
    !Array.isArray(lines) ||
    lines.length === 0
  ) {
    onComplete?.();
    return false;
  }

  stopSpeech();
  const seqId = activeSequenceId;
  const synth = window.speechSynthesis;
  const voices = loadVoices();
  const preferred = preferredVoiceURI
    ? voices.find((v) => v.voiceURI === preferredVoiceURI)
    : null;
  const voice = preferred || pickBestVoice(voices, accent);

  const speakIndex = (idx) => {
    if (seqId !== activeSequenceId) return;
    if (idx >= lines.length) {
      onComplete?.();
      return;
    }

    const lineText = typeof lines[idx] === 'string' ? lines[idx] : lines[idx]?.en;
    if (!lineText) {
      speakIndex(idx + 1);
      return;
    }

    const utter = new SpeechSynthesisUtterance(lineText);
    utter.lang = voice?.lang || accent;
    utter.rate = rate;
    utter.pitch = 1.0;
    utter.volume = 1.0;
    if (voice) utter.voice = voice;

    const scheduleNext = () => {
      if (seqId !== activeSequenceId) return;
      if (idx + 1 >= lines.length) {
        onComplete?.();
        return;
      }
      sequenceTimer = setTimeout(() => {
        sequenceTimer = null;
        if (seqId === activeSequenceId) speakIndex(idx + 1);
      }, 350);
    };

    utter.onstart = () => {
      if (seqId === activeSequenceId) onLineStart?.(idx);
    };
    utter.onend = scheduleNext;
    utter.onerror = scheduleNext;

    onLineStart?.(idx);
    synth.speak(utter);
  };

  speakIndex(0);
  return true;
}

// Pre-warm voice cache in browser environments
loadVoices();

const CONTRACTIONS = {
  "i'm": 'i am',
  "i've": 'i have',
  "i'll": 'i will',
  "i'd": 'i would',
  "you're": 'you are',
  "you've": 'you have',
  "you'll": 'you will',
  "we're": 'we are',
  "we've": 'we have',
  "we'll": 'we will',
  "they're": 'they are',
  "they've": 'they have',
  "it's": 'it is',
  "that's": 'that is',
  "what's": 'what is',
  "how's": 'how is',
  "let's": 'let us',
  "didn't": 'did not',
  "don't": 'do not',
  "doesn't": 'does not',
  "can't": 'can not',
  "won't": 'will not',
  "isn't": 'is not',
  "aren't": 'are not',
  "wasn't": 'was not',
  "weren't": 'were not',
  "haven't": 'have not',
  "hasn't": 'has not',
  "wouldn't": 'would not',
  "couldn't": 'could not',
  "shouldn't": 'should not',
};

function normalizeToTokens(text = '') {
  const cleaned = text
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[^a-z0-9'\s]/g, ' ')
    .trim();
  if (!cleaned) return [];

  const tokens = [];
  for (const raw of cleaned.split(/\s+/)) {
    const expanded = CONTRACTIONS[raw];
    if (expanded) {
      tokens.push(...expanded.split(' '));
    } else {
      const stripped = raw.replace(/'/g, '');
      if (stripped) tokens.push(stripped);
    }
  }
  return tokens;
}

export function evaluatePronunciation(targetText = '', transcript = '') {
  const displayWords = targetText.trim().split(/\s+/).filter(Boolean);
  const spokenTokens = normalizeToTokens(transcript);

  // Build frequency map of spoken tokens so repeated words match accurately
  const spokenCounts = new Map();
  for (const t of spokenTokens) {
    spokenCounts.set(t, (spokenCounts.get(t) || 0) + 1);
  }

  let matchedWords = 0;
  const wordResults = displayWords.map((word) => {
    const targetTokens = normalizeToTokens(word);
    if (targetTokens.length === 0) {
      return { word, matched: true };
    }
    const allMatched = targetTokens.every((tok) => (spokenCounts.get(tok) || 0) > 0);
    if (allMatched) {
      targetTokens.forEach((tok) => spokenCounts.set(tok, spokenCounts.get(tok) - 1));
      matchedWords += 1;
    }
    return { word, matched: allMatched };
  });

  const score = displayWords.length > 0 ? Math.round((matchedWords / displayWords.length) * 100) : 0;
  let feedback = 'اسمع النطق البطيء الأول وجرب تنطقها واحدة واحدة 👍';
  if (score >= 85) {
    feedback = 'تمام جداً! نطقك ممتاز 🎉';
  } else if (score >= 55) {
    feedback = 'قريب أوي! راجع الكلمات المظللة بالأصفر وجرب تاني 💡';
  }

  return {
    transcript: transcript.trim(),
    score,
    wordResults,
    feedback,
  };
}

export function isSpeechRecognitionSupported() {
  if (typeof window === 'undefined') return false;
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

export function startPronunciationCheck({
  targetText,
  accent = 'en-US',
  onStart,
  onResult,
  onError,
  onEnd,
} = {}) {
  if (!isSpeechRecognitionSupported()) {
    onError?.('تقييم النطق بالميكروفون مدعوم على متصفح Google Chrome');
    return () => {};
  }

  stopSpeech();

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new SpeechRecognition();
  recognition.lang = accent;
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  recognition.continuous = false;

  let finished = false;

  recognition.onstart = () => {
    onStart?.();
  };

  recognition.onresult = (event) => {
    const transcript = event?.results?.[0]?.[0]?.transcript || '';
    const evaluation = evaluatePronunciation(targetText, transcript);
    finished = true;
    onResult?.(evaluation);
  };

  recognition.onerror = (event) => {
    finished = true;
    const code = event?.error;
    if (code === 'not-allowed' || code === 'service-not-allowed') {
      onError?.('من فضلك اسمح للمتصفح باستخدام الميكروفون.');
    } else if (code === 'no-speech') {
      onError?.('مسمعتش صوت واضح، جرّب تقرب من الميكروفون وتنطق تاني.');
    } else if (code === 'aborted') {
      // User stopped manually
    } else {
      onError?.('حصلت مشكلة في الميكروفون، جرّب مرة تانية.');
    }
  };

  recognition.onend = () => {
    if (!finished) {
      // Ended without result or error
    }
    onEnd?.();
  };

  try {
    recognition.start();
  } catch {
    onError?.('تعذر تشغيل الميكروفون الآن.');
    onEnd?.();
  }

  return () => {
    try {
      recognition.abort();
    } catch {}
  };
}

let feedbackCtx = null;

function getFeedbackAudioContext() {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!feedbackCtx || feedbackCtx.state === 'closed') {
    feedbackCtx = new AudioCtx();
  }
  if (feedbackCtx.state === 'suspended') {
    feedbackCtx.resume().catch(() => {});
  }
  return feedbackCtx;
}

export function playCorrectSound(muted = false) {
  if (muted) return;
  try {
    const ctx = getFeedbackAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.09);
      gain.gain.setValueAtTime(0.001, now + i * 0.09);
      gain.gain.linearRampToValueAtTime(0.12, now + i * 0.09 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.09 + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.09);
      osc.stop(now + i * 0.09 + 0.24);
    });
  } catch {}
}

export function playWrongSound(muted = false) {
  if (muted) return;
  try {
    const ctx = getFeedbackAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.24);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.28);
  } catch {}
}
