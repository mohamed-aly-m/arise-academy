const GOAL_LABELS = {
  basics: 'تأسيس اللغة وكسر حاجز الكلام للمبتدئين',
  daily: 'الحياة اليومية والمحادثات العملية',
  work: 'العمل والسفر والمقابلات المهنية',
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed. Use POST.' });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: 'مفتاح GROQ_API_KEY غير مضبوط في إعدادات الخادم (Vercel Environment Variables).',
    });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'Invalid JSON request body.' });
    }
  }

  const message = String(body?.message || '').trim();
  if (!message) {
    return res.status(400).json({ error: 'من فضلك اكتب سؤالك أو جملتك أولاً.' });
  }

  const goal = GOAL_LABELS[body?.goal] || GOAL_LABELS.basics;
  const accent = body?.accent === 'en-GB' ? 'British English (UK)' : 'American English (US)';
  const rawHistory = Array.isArray(body?.history) ? body.history : [];
  const safeHistory = rawHistory
    .slice(-8)
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .map((m) => ({ role: m.role, content: m.content.slice(0, 1200) }));

  const systemPrompt = [
    'You are Arise Academy AI English Tutor — a warm, encouraging bilingual coach who explains in natural, simple Egyptian Arabic mixed with clear English.',
    `Learner goal: ${goal}. Preferred accent: ${accent}.`,
    'Rules:',
    '- Keep explanations short, practical, and easy to read (no long textbook lectures).',
    '- Always give 1 to 2 real-life English examples with their Egyptian Arabic meaning.',
    '- When correcting a sentence, gently show the natural version and explain why in 1 concise line.',
  ].join('\n');

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        temperature: 0.7,
        max_tokens: 450,
        messages: [
          { role: 'system', content: systemPrompt },
          ...safeHistory,
          { role: 'user', content: message.slice(0, 1500) },
        ],
      }),
    });

    const data = await response.json().catch(() => null);
    if (!response.ok) {
      const errMsg = data?.error?.message || `Groq API error (${response.status})`;
      return res.status(response.status).json({ error: errMsg });
    }

    const reply = data?.choices?.[0]?.message?.content?.trim();
    if (!reply) {
      return res.status(502).json({ error: 'لم يصل رد واضح من نموذج الذكاء الاصطناعي.' });
    }

    return res.status(200).json({ reply });
  } catch {
    return res.status(502).json({
      error: 'تعذر الاتصال بخدمة Groq حالياً. حاول مرة أخرى بعد لحظات.',
    });
  }
}
