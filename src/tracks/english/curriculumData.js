export const STAGES = [
  {
    id: 'stage-1',
    title: 'المرحلة 1: كسر الحاجز والأساسيات',
    badge: 'A0 → A1',
    lessons: [
      {
        id: 'l-1-1',
        title: 'التحيات والتعارف الطبيعي',
        tag: 'basics',
        duration: '8 د',
        insight: 'الأجانب نادراً ما يقولون "How are you? I am fine, thank you" زي كتب المدرسة! بيستخدموا تعبيرات أخف زي "How\'s it going?" و "Doing great!".',
        phrases: [
          { en: "Hey! How's it going?", ph: '/haʊz ɪt ˈɡoʊɪŋ/', ar: 'أهلاً! أخبارك إيه؟' },
          { en: "I'm doing great, thanks! And you?", ph: '/aɪm ˈduːɪŋ ɡreɪt/', ar: 'أنا تمام الحمد لله، وانت؟' },
          { en: 'Nice to meet you!', ph: '/naɪs tə miːt juː/', ar: 'سعيد بمعرفتك!' },
        ],
        quiz: {
          q: "لما حد يسألك 'How's it going?' إيه أنسب رد طبيعي؟",
          options: ['I am fine thank you very much.', 'Doing great, thanks! And you?', 'Yes, I am going.'],
          correct: 1,
        },
      },
      {
        id: 'l-1-2',
        title: 'كلمات الربط السحرية',
        tag: 'basics',
        duration: '10 د',
        insight: 'اتعلم 4 كلمات ربط تخليك تركب جمل طويلة بسهولة: because (عشان)، but (بس)، so (فـ/لذلك)، actually (في الحقيقة).',
        phrases: [
          { en: "I want to learn English because it's useful.", ph: '/bɪˈkɒz ɪts ˈjuːsfəl/', ar: 'عايز أتعلم إنجليزي عشان مفيد.' },
          { en: "I'm tired, so I'll rest for a bit.", ph: '/soʊ aɪl rɛst/', ar: 'أنا تعبان، فهريح شوية.' },
          { en: 'Actually, I prefer tea over coffee.', ph: '/ˈæktʃuəli/', ar: 'في الحقيقة، بفضل الشاي عن القهوة.' },
        ],
        quiz: {
          q: "أي كلمة معناها 'عشان / بسبب' لربط السبب بالنتيجة؟",
          options: ['But', 'Because', 'Actually'],
          correct: 1,
        },
      },
      {
        id: 'l-1-3',
        title: 'الوقت والأرقام والمواعيد',
        tag: 'basics',
        duration: '9 د',
        insight: 'في الكلام اليومي بنقول "around 5" (حوالي الساعة 5) أو "Give me five minutes".',
        phrases: [
          { en: "Let's meet around five o'clock.", ph: '/əˈraʊnd faɪv/', ar: 'خلينا نتقابل حوالي الساعة خمسة.' },
          { en: 'Give me five minutes, please.', ph: '/ɡɪv mi faɪv ˈmɪnɪts/', ar: 'اديني خمس دقايق لو سمحت.' },
          { en: 'What time works best for you?', ph: '/wʌt taɪm wɜːrks bɛst/', ar: 'إيه أنسب وقت بالنسبة لك؟' },
        ],
        quiz: {
          q: "تقول إزاي 'خلينا نتقابل حوالي الساعة 5'؟",
          options: ["Let's meet around five o'clock.", "Let's meet on five number.", 'I am five o\'clock.'],
          correct: 0,
        },
      },
    ],
  },
  {
    id: 'stage-2',
    title: 'المرحلة 2: لغة البيت والحياة اليومية',
    badge: 'A1 → A2',
    lessons: [
      {
        id: 'l-2-1',
        title: 'في البيت ومع العائلة',
        tag: 'daily',
        duration: '10 د',
        insight: 'في البيت بنستخدم أفعال مركبة بسيطة زي "tidy up" (أرتب) و "heading out" (نازل دلوقتي).',
        phrases: [
          { en: 'Could you help me tidy up the living room?', ph: '/ˈtaɪdi ʌp/', ar: 'ممكن تساعدني نرتب أوضة المعيشة؟' },
          { en: 'What would you like for dinner tonight?', ph: '/fɔːr ˈdɪnər/', ar: 'تحب تاكل إيه ع العشا النهاردة؟' },
          { en: "I'm heading out now, see you later!", ph: '/ˈhɛdɪŋ aʊt/', ar: 'أنا نازل دلوقتي، أشوفك بعدين!' },
          { en: 'Did you sleep well last night?', ph: '/sliːp wɛl/', ar: 'نمت كويس إمبارح؟' },
          { en: 'I left the keys on the kitchen counter.', ph: '/ˈkɪtʃɪn ˈkaʊntər/', ar: 'سبت المفاتيح على رخامة المطبخ.' },
          { en: 'Let me know when you are on your way home.', ph: '/ɒn jʊər weɪ hoʊm/', ar: 'قولي لما تكون في طريقك للبيت.' },
        ],
        quiz: {
          q: "ما معنى 'I'm heading out now'؟",
          options: ['أنا رايح أنام', 'أنا خارج / نازل دلوقتي', 'أنا باكل دلوقتي'],
          correct: 1,
        },
      },
      {
        id: 'l-2-2',
        title: 'الطلب في الكافيه والمطعم',
        tag: 'daily',
        duration: '10 د',
        insight: 'تجنب "Give me coffee" واستخدم "Can I get..." أو "I\'d like..." مع "please".',
        phrases: [
          { en: 'Can I get a medium latte, please?', ph: '/kæn aɪ ɡɛt/', ar: 'ممكن أخد لاتيه وسط، لو سمحت؟' },
          { en: 'Is this to stay or to go?', ph: '/tə steɪ ɔːr tə ɡoʊ/', ar: 'هنا ولا تيك أواي؟' },
          { en: 'Could we get the check, please?', ph: '/ɡɛt ðə tʃɛk/', ar: 'ممكن الحساب لو سمحت؟' },
        ],
        quiz: {
          q: "لو الكاشير سألك 'For here or to go?' يقصد إيه؟",
          options: ['حجم الكوباية', 'هتشرب هنا ولا تاخده معاك؟', 'الدفع كاش ولا فيزا؟'],
          correct: 1,
        },
      },
      {
        id: 'l-2-3',
        title: 'التسوق والأسعار والمقاسات',
        tag: 'daily',
        duration: '11 د',
        insight: 'أهم جملتين في أي محل: "How much is this?" و "I\'m just looking around, thank you".',
        phrases: [
          { en: 'Excuse me, how much is this?', ph: '/haʊ mʌtʃ ɪz ðɪs/', ar: 'لو سمحت، ده بكام؟' },
          { en: 'Do you have this in another color?', ph: '/ɪn əˈnʌðər ˈkʌlər/', ar: 'فيه من ده لون تاني؟' },
          { en: "I'm just looking around, thank you.", ph: '/ˈlʊkɪŋ əˈraʊnd/', ar: 'أنا بس بتفرج، شكراً ليك.' },
        ],
        quiz: {
          q: "لو البائع سألك 'Can I help you?' وانت لسه بتتفرج، تقول إيه؟",
          options: ["I'm just looking around, thank you.", 'How much is the store?', 'No, go away.'],
          correct: 0,
        },
      },
    ],
  },
  {
    id: 'stage-3',
    title: 'المرحلة 3: مواقف بره البيت والعمل',
    badge: 'A2 → B1',
    lessons: [
      {
        id: 'l-3-1',
        title: 'عند الدكتور والصيدلية',
        tag: 'daily',
        duration: '12 د',
        insight: 'استخدم "I have a..." مع اسم العرض زي headache (صداع) أو sore throat (احتقان).',
        phrases: [
          { en: "I've had a headache since this morning.", ph: '/ə ˈhɛdeɪk/', ar: 'عندي صداع من الصبح.' },
          { en: 'Do I need a prescription for this?', ph: '/prɪˈskrɪpʃən/', ar: 'هل الدواء ده محتاج روشتة؟' },
          { en: 'Take one tablet after meals.', ph: '/ˈæftər miːlz/', ar: 'خد قرص واحد بعد الأكل.' },
        ],
        quiz: {
          q: "كلمة 'Prescription' معناها إيه؟",
          options: ['سعر الدواء', 'روشتة طبية', 'ميعاد العيادة'],
          correct: 1,
        },
      },
      {
        id: 'l-3-2',
        title: 'التعريف بنفسك في الشغل',
        tag: 'work',
        duration: '12 د',
        insight: 'لخص تعريفك في 3 خطوات: شغلك الحالي، تركيزك، وإيه اللي بتقدمه.',
        phrases: [
          { en: 'I work as a web developer and designer.', ph: '/wɜːrk æz ə/', ar: 'بشتغل كمطور ومصمم مواقع.' },
          { en: "I'm currently focusing on building AI-powered tools.", ph: '/ˈkɜːrəntli ˈfoʊkəsɪŋ/', ar: 'مركز حالياً على بناء أدوات ذكية.' },
          { en: "Sorry, I didn't quite catch that.", ph: '/ˈdɪdənt kwaɪt kætʃ ðæt/', ar: 'معلش، مسمعتش آخر حتة كويس.' },
        ],
        quiz: {
          q: 'أسلوب مهذب لو مفهمتش جملة اتقالت بسرعة:',
          options: ['What did you say?!', "Sorry, I didn't quite catch that.", 'Speak slow!'],
          correct: 1,
        },
      },
    ],
  },
];

export const ROLEPLAY_SCENARIOS = [
  {
    id: 'cafe',
    emoji: '☕',
    title: 'في الكافيه',
    subtitle: 'طلب القهوة بلباقة',
    steps: [
      {
        aiEn: 'Hi there! Welcome to Sunrise Café. What can I get for you today?',
        aiAr: 'أهلاً بيك! تحب تطلب إيه النهاردة؟',
        options: [
          { en: 'Can I get a medium iced latte, please?', good: true, coach: "ممتاز! استخدام 'Can I get...' مع 'please' طبيعي ولطيف جداً." },
          { en: 'Give me coffee now.', good: false, coach: "أسلوب 'Give me' حاد شوية، الأفضل 'Can I get...'." },
        ],
      },
      {
        aiEn: 'Sure! Would you like that for here or to go?',
        aiAr: 'أكيد! هنا ولا تيك أواي؟',
        options: [
          { en: 'To go, please. Thank you!', good: true, coach: 'هايل! رد مباشر ومؤدب.' },
          { en: 'I am going to home.', good: false, coach: "المقصود هنا 'تيك أواي' فبنقول 'To go, please'." },
        ],
      },
    ],
  },
  {
    id: 'work',
    emoji: '💼',
    title: 'تعارف مهني',
    subtitle: 'تقديم نفسك بثقة',
    steps: [
      {
        aiEn: 'Nice to meet you! What are you working on lately?',
        aiAr: 'سعيد بمقابلتك! شغال على إيه الفترة دي؟',
        options: [
          { en: "I'm currently building an AI learning platform called Arise Academy.", good: true, coach: 'روعة! جملة احترافية ومباشرة.' },
          { en: 'Nothing much.', good: false, coach: 'في التعارف المهني استغل الفرصة واذكر مشروعك بوضوح.' },
        ],
      },
    ],
  },
];

export const FLASHCARDS = [
  { cat: 'basics', catAr: 'أساسيات', en: "How's it going?", ph: '/haʊz ɪt ˈɡoʊɪŋ/', ar: 'أخبارك إيه؟', ex: "Hey! How's it going today?", tip: 'ألطف من How are you التقليدية.' },
  { cat: 'basics', catAr: 'أساسيات', en: 'Sounds good!', ph: '/saʊndz ɡʊd/', ar: 'تمام / فكرة حلوة!', ex: 'Coffee at 5? Sounds good!', tip: 'للموافقة السريعة على أي اقتراح.' },
  { cat: 'daily', catAr: 'الحياة اليومية', en: "I'm heading out", ph: '/aɪm ˈhɛdɪŋ aʊt/', ar: 'أنا نازل دلوقتي', ex: "I'm heading out to the store.", tip: 'بديل طبيعي لـ I am going outside.' },
  { cat: 'situations', catAr: 'مواقف عملية', en: "I'm just looking around", ph: '/ˈlʊkɪŋ əˈraʊnd/', ar: 'أنا بس بتفرج', ex: "I'm just looking around, thanks.", tip: 'مفيدة جداً في المحلات.' },
];

export const SENTENCE_BUILDERS = [
  {
    id: 'sb-1',
    ar: 'ممكن أخد لاتيه وسط، لو سمحت؟',
    words: ['Can', 'I', 'get', 'a', 'medium', 'latte,', 'please?'],
    hint: 'ابدأ بـ Can I get للطلب بلباقة.',
  },
  {
    id: 'sb-2',
    ar: 'خلينا نتقابل حوالي الساعة خمسة.',
    words: ["Let's", 'meet', 'around', 'five', "o'clock."],
    hint: 'استخدم Let\'s للاقتراح.',
  },
  {
    id: 'sb-3',
    ar: 'أنا بس بتفرج، شكراً ليك.',
    words: ["I'm", 'just', 'looking', 'around,', 'thank', 'you.'],
    hint: 'مفيدة جداً لما البائع يسألك لو محتاج مساعدة.',
  },
  {
    id: 'sb-4',
    ar: 'معلش، مسمعتش آخر حتة كويس.',
    words: ['Sorry,', 'I', "didn't", 'quite', 'catch', 'that.'],
    hint: 'تعبير مهذب لما حد يتكلم بسرعة.',
  },
  {
    id: 'sb-5',
    ar: 'أنا تعبان، فهريح شوية.',
    words: ["I'm", 'tired,', 'so', "I'll", 'rest', 'for', 'a', 'bit.'],
    hint: 'اربط السبب بالنتيجة باستخدام so.',
  },
];

export const SHORT_STORIES = [
  {
    id: 'story-1',
    emoji: '☕',
    title: 'قهوة الصباح السريعة',
    level: 'A1',
    lines: [
      { en: 'Every morning, Karim stops by a small café near his office.', ar: 'كل صباح، كريم بيعدي على كافيه صغير قريب من مكتبه.' },
      { en: 'Today the line is short, so he smiles and steps up to the counter.', ar: 'النهاردة الطابور قصير، فابتسم ووقف قدام الكاشير.' },
      { en: 'He orders a medium iced latte with oat milk.', ar: 'طلب لاتيه مثلج وسط بحليب الشوفان.' },
      { en: 'The barista asks if it is for here or to go.', ar: 'الباريستا سأله إذا كان الطلب هنا ولا تيك أواي.' },
      { en: 'Karim says "To go, please," pays by card, and heads to work happy.', ar: 'كريم قال "تيك أواي لو سمحت"، دفع بالكارت، وراح شغله مبسوط.' },
    ],
    quiz: {
      q: 'كريم طلب قهوته إزاي في القصة؟',
      options: ['هنا في الكافيه', 'تيك أواي مع حليب شوفان', 'شاي ساخن بدون سكر'],
      correct: 1,
    },
  },
  {
    id: 'story-2',
    emoji: '🌧️',
    title: 'مطر مفاجئ في الطريق',
    level: 'A1 → A2',
    lines: [
      { en: 'Sara is walking home from the supermarket with two heavy bags.', ar: 'سارة ماشية راجعة البيت من السوبرماركت ومعاها شنطتين تقال.' },
      { en: 'Suddenly, dark clouds appear and light rain starts to fall.', ar: 'فجأة، سحب غامقة ظهرت وبدأ مطر خفيف ينزل.' },
      { en: 'She looks around and spots a quiet bookstore across the street.', ar: 'بصت حواليها وشافت مكتبة هادية في الناحية التانية من الشارع.' },
      { en: 'She steps inside, shakes off her jacket, and browses a few travel books.', ar: 'دخلت جوه، نفضت الجاكيت، وتصفحت كام كتاب عن السفر.' },
      { en: 'Ten minutes later, the sun comes out again, and she walks home safely.', ar: 'بعد عشر دقايق، الشمس طلعت تاني، وكملت طريقها للبيت بأمان.' },
    ],
    quiz: {
      q: 'سارة دخلت فين لحد ما المطر يقف؟',
      options: ['مكتبة هادية', 'محطة القطار', 'مطعم بيتزا'],
      correct: 0,
    },
  },
  {
    id: 'story-3',
    emoji: '💻',
    title: 'أول مكالمة شغل بالإنجليزي',
    level: 'A2 → B1',
    lines: [
      { en: 'Omar has his first video call with a new client in London.', ar: 'عمر عنده أول مكالمة فيديو مع عميل جديد في لندن.' },
      { en: 'He takes a deep breath and checks his microphone before joining.', ar: 'أخد نفس عميق واتأكد من المايكروفون قبل ما يدخل.' },
      { en: 'When the call starts, he says, "Hi! Great to finally meet you."', ar: 'لما المكالمة بدأت قال: "أهلاً! سعيد إني اتعرفت عليك أخيراً."' },
      { en: 'Halfway through, the audio glitches, so Omar politely says, "Sorry, I didn\'t quite catch that."', ar: 'في نص المكالمة الصوت قطع، فعمر قال بأدب: "معلش، مسمعتش آخر حتة كويس."' },
      { en: 'The client repeats the point clearly, and they finish the call with a solid plan.', ar: 'العميل عاد النقطة بوضوح، وخلصوا المكالمة بخطة واضحة وممتازة.' },
    ],
    quiz: {
      q: 'عمر قال إيه لما الصوت قطع في المكالمة؟',
      options: ['What did you say?!', "Sorry, I didn't quite catch that.", 'Talk louder please.'],
      correct: 1,
    },
  },
];

export const RHYTHM_SONGS = [
  {
    id: 'song-1',
    emoji: '☀️',
    title: 'Morning Flow Chant',
    tip: 'ركز على ربط الكلمات مع الإيقاع زي "How’s it going?" كأنها كلمة واحدة متصلة.',
    lines: [
      { en: "Hey, good morning, how's it going today?", ar: 'أهلاً، صباح الخير، أخبارك إيه النهاردة؟' },
      { en: "I'm doing great, got a lot on my plate.", ar: 'أنا تمام، وعندي حاجات كتير أعملها.' },
      { en: 'Grab a cup of coffee, take a little breath.', ar: 'خد فنجان قهوة، وخد نفس بسيط.' },
      { en: "Step by step, we're gonna do our best!", ar: 'خطوة بخطوة، هنعمل أحسن ما عندنا!' },
    ],
  },
  {
    id: 'song-2',
    emoji: '🛍️',
    title: 'City Walk Rhythm',
    tip: 'لاحظ نطق "looking around" و"how much is this" بنبرة خفيفة وودودة.',
    lines: [
      { en: 'Walking down the street on a sunny afternoon.', ar: 'ماشي في الشارع في ضهرية مشمسة.' },
      { en: "I'm just looking around, maybe grabbing something soon.", ar: 'أنا بس بتفرج، يمكن أشتري حاجة قريب.' },
      { en: 'Excuse me, how much is this jacket by the door?', ar: 'لو سمحت، الجاكيت اللي جنب الباب ده بكام؟' },
      { en: 'Sounds good to me, thank you, see you more!', ar: 'تمام جداً بالنسبة لي، شكراً ليك!' },
    ],
  },
  {
    id: 'song-3',
    emoji: '🚀',
    title: 'Keep Moving Beat',
    tip: 'درّب لسانك على كلمات الربط: because و so و actually في جمل سريعة.',
    lines: [
      { en: 'I practice every day because I want to grow.', ar: 'بتمرن كل يوم عشان عايز أتطور.' },
      { en: "I keep the rhythm steady, never moving too slow.", ar: 'محافظ على الإيقاع، ومش بمشي ببطء زيادة.' },
      { en: 'Actually, mistakes are how we learn to speak.', ar: 'في الحقيقة، الأخطاء هي اللي بتعلمنا نتكلم.' },
      { en: "So speak out loud today, and level up this week!", ar: 'فإتكلم بصوت عالي النهاردة، وطور مستواك الأسبوع ده!' },
    ],
  },
];

export const HOME_DUO_DIALOGUES = [
  {
    id: 'duo-morning',
    emoji: '☕',
    title: 'الصباح والقهوة',
    subtitle: 'Morning & Coffee',
    tip: 'في الصباح الأجانب بيقولوا "Did you sleep well?" و "I\'ll put the kettle on" (هولع ع المية) بشكل طبيعي وبسيط.',
    lines: [
      { speaker: 'A', en: 'Good morning! Did you sleep well?', ph: '/dɪd juː sliːp wɛl/', ar: 'صباح الخير! نمت كويس؟' },
      { speaker: 'B', en: 'Morning! Pretty well, thanks. How about you?', ph: '/ˈprɪti wɛl/', ar: 'صباح النور! كويس جداً، شكراً. وانت؟' },
      { speaker: 'A', en: "I'm still waking up. Want some coffee?", ph: '/ˈweɪkɪŋ ʌp/', ar: 'لسه بفوق. تحب تشرب قهوة؟' },
      { speaker: 'B', en: 'Yes, please! Just a splash of milk for me.', ph: '/ə splæʃ əv mɪlk/', ar: 'أيوة لو سمحت! شوية لبن صغيرين بس.' },
      { speaker: 'A', en: 'Got it. Should we have toast or eggs too?', ph: '/toʊst ɔːr ɛɡz/', ar: 'تمام. ناكل توست ولا بيض كمان؟' },
      { speaker: 'B', en: "Let's keep it light with toast and honey.", ph: '/kiːp ɪt laɪt/', ar: 'خلينا في حاجة خفيفة: توست وعسل.' },
    ],
  },
  {
    id: 'duo-cooking',
    emoji: '🍳',
    title: 'تحضير الغداء والعشاء',
    subtitle: 'Cooking & Dinner',
    tip: 'استخدم "What are we having for dinner?" و "I\'ll chop the veggies" (هقطع الخضار) لتوزيع الشغل في المطبخ.',
    lines: [
      { speaker: 'A', en: 'What are we having for dinner tonight?', ph: '/ˈhævɪŋ fɔːr ˈdɪnər/', ar: 'هناكل إيه على العشا النهاردة؟' },
      { speaker: 'B', en: 'How about grilled chicken and a fresh salad?', ph: '/ɡrɪld ˈtʃɪkɪn/', ar: 'إيه رأيك في فراخ مشوية وسلطة طازة؟' },
      { speaker: 'A', en: "Sounds delicious! How can I help?", ph: '/saʊndz dɪˈlɪʃəs/', ar: 'فكرة لذيذة! أساعدك إزاي؟' },
      { speaker: 'B', en: 'Could you chop the tomatoes and cucumbers?', ph: '/tʃɒp ðə təˈmeɪtoʊz/', ar: 'ممكن تقطع الطماطم والخيار؟' },
      { speaker: 'A', en: 'Sure, no problem. Do we have enough olive oil?', ph: '/ɪˈnʌf ˈɒlɪv ɔɪl/', ar: 'أكيد، مفيش مشكلة. عندنا زيت زيتون كفاية؟' },
      { speaker: 'B', en: 'Yep, right next to the stove. Dinner will be ready in twenty!', ph: '/ˈrɛdi ɪn ˈtwɛnti/', ar: 'أيوة، جنب البوتاجاز. الأكل هيجهز في عشرين دقيقة!' },
    ],
  },
  {
    id: 'duo-chores',
    emoji: '🧹',
    title: 'ترتيب البيت والمشاوير',
    subtitle: 'Chores & Errands',
    tip: 'في المشاوير والترتيب بنستخدم "pick up" (أجيب معايا) و "take out the trash" (أنزل الزبالة) و "run out of" (خلص من عندنا).',
    lines: [
      { speaker: 'A', en: 'Before we relax, let’s tidy up the living room.', ph: '/ˈtaɪdi ʌp/', ar: 'قبل ما نريح، خلينا نرتب أوضة المعيشة.' },
      { speaker: 'B', en: "Good idea. I'll fold the laundry and put it away.", ph: '/foʊld ðə ˈlɔːndri/', ar: 'فكرة حلوة. هطبق الغسيل وأشيله.' },
      { speaker: 'A', en: 'Thanks! Also, we ran out of milk and bread.', ph: '/ræn aʊt əv/', ar: 'شكراً! كمان اللبن والعيش خلصوا من عندنا.' },
      { speaker: 'B', en: "I'm heading out soon, so I can pick them up.", ph: '/pɪk ðɛm ʌp/', ar: 'أنا نازل قريب، فممكن أجيبهم معايا.' },
      { speaker: 'A', en: 'Awesome. Could you take out the trash on your way?', ph: '/teɪk aʊt ðə træʃ/', ar: 'ممتاز. ممكن تاخد الزبالة في طريقك؟' },
      { speaker: 'B', en: 'Already on it! Text me if you need anything else.', ph: '/ɔːlˈrɛdi ɒn ɪt/', ar: 'حاضر من عيني! ابعتلي رسالة لو احتجت حاجة تانية.' },
    ],
  },
  {
    id: 'duo-weekend',
    emoji: '🗓️',
    title: 'التخطيط للويك إند',
    subtitle: 'Weekend Plans',
    tip: 'للاقتراحات اللطيفة قول "Feel like..." (نفسك في...) أو "How about..." (إيه رأيك في...).',
    lines: [
      { speaker: 'A', en: 'Finally the weekend! Do we have any plans?', ph: '/ˈfaɪnəli ðə ˈwiːkɛnd/', ar: 'أخيراً الويك إند! عندنا أي خطط؟' },
      { speaker: 'B', en: 'Not yet. Do you feel like going out or staying in?', ph: '/fiːl laɪk ˈɡoʊɪŋ aʊt/', ar: 'لسه. نفسك نخرج ولا نقعد في البيت؟' },
      { speaker: 'A', en: 'Maybe a walk by the Nile and a quick coffee?', ph: '/ə wɔːk/', ar: 'ممكن نتمشى جنب النيل ونشرب قهوة سريعة؟' },
      { speaker: 'B', en: 'Love that! What time works best for you?', ph: '/wʌt taɪm wɜːrks bɛst/', ar: 'تحفة! إيه أنسب وقت بالنسبة لك؟' },
      { speaker: 'A', en: 'Around five, once the weather cools down.', ph: '/əˈraʊnd faɪv/', ar: 'حوالي الساعة خمسة، لما الجو يبرد شوية.' },
      { speaker: 'B', en: "Deal! I'll invite my cousin to join us too.", ph: '/ɪnˈvaɪt maɪ ˈkʌzən/', ar: 'اتفقنا! هعزم ابن عمي ييجي معانا كمان.' },
    ],
  },
  {
    id: 'duo-evening',
    emoji: '🎬',
    title: 'وقت الراحة ومشاهدة فيلم',
    subtitle: 'Evening & Relaxing',
    tip: 'في وقت الراحة بنقول "in the mood for" (مزاجي رايح لـ) و "pass me the remote" (ناولني الريموت).',
    lines: [
      { speaker: 'A', en: "What a long day! I'm so glad we're home.", ph: '/soʊ ɡlæd/', ar: 'يا له من يوم طويل! مبسوط جداً إننا في البيت.' },
      { speaker: 'B', en: 'Same here. Want to watch a movie together?', ph: '/seɪm hɪər/', ar: 'وأنا كمان. تحب نتفرج على فيلم سوا؟' },
      { speaker: 'A', en: "Definitely! What are you in the mood for?", ph: '/ɪn ðə muːd fɔːr/', ar: 'طبعاً! مزاجك رايح لإيه؟' },
      { speaker: 'B', en: 'Something light and funny—maybe a comedy.', ph: '/ˈsʌmθɪŋ laɪt/', ar: 'حاجة خفيفة ومضحكة — يمكن كوميدي.' },
      { speaker: 'A', en: 'Perfect. Pass me the remote and I’ll make popcorn.', ph: '/pæs mi ðə rɪˈmoʊt/', ar: 'ممتاز. ناولني الريموت وأنا هعمل فشار.' },
      { speaker: 'B', en: "Here you go! Don't forget extra butter.", ph: '/hɪər juː ɡoʊ/', ar: 'اتفضل! متنساش تزود زبدة.' },
    ],
  },
];
