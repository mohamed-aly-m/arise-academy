// Level 1: 3-Page Interactive Coloring Story (closed outlines on 400x320 viewBox)
export const COLORING_STORY_PAGES = [
  {
    id: 'story-1',
    emoji: '🦕',
    title: 'صفحة 1: صباح الديناصور الصغير',
    storyAr: 'في صباح مشمس جميل، خرج الديناصور الصغير يبتسم ويلعب فوق التل الأخضر!',
    shapes: [
      // Hill (closed against canvas edges)
      { type: 'path', props: { d: 'M -4 252 Q 200 194 404 252 L 404 324 L -4 324 Z' }, fillWhite: true },
      // Sun & rays
      { type: 'circle', props: { cx: 66, cy: 62, r: 28 }, fillWhite: true },
      { type: 'path', props: { d: 'M 66 20 L 66 30 M 66 94 L 66 104 M 24 62 L 34 62 M 98 62 L 108 62 M 36 32 L 44 40 M 88 84 L 96 92 M 96 32 L 88 40 M 44 84 L 36 92' } },
      // Fluffy Cloud
      { type: 'path', props: { d: 'M 252 72 Q 252 48 276 48 Q 290 32 312 46 Q 338 46 338 72 Q 338 90 314 90 L 272 90 Q 252 90 252 72 Z' }, fillWhite: true },
      // Baby Dinosaur spikes (closed triangles)
      { type: 'path', props: { d: 'M 192 138 L 176 142 L 188 156 Z' }, fillWhite: true },
      { type: 'path', props: { d: 'M 184 162 L 166 164 L 180 178 Z' }, fillWhite: true },
      { type: 'path', props: { d: 'M 164 184 L 146 182 L 158 200 Z' }, fillWhite: true },
      // Baby Dinosaur body silhouette (closed)
      { type: 'path', props: { d: 'M 140 232 Q 110 226 98 198 Q 124 204 148 210 Q 158 175 186 168 L 194 124 Q 196 94 230 94 Q 262 94 262 124 Q 262 146 236 150 L 230 176 Q 258 192 256 230 L 256 254 L 232 254 L 232 232 L 198 232 L 198 254 L 174 254 L 174 232 Z' }, fillWhite: true },
      // Belly patch (closed)
      { type: 'path', props: { d: 'M 224 178 Q 250 192 248 228 L 208 228 Q 212 192 224 178 Z' }, fillWhite: true },
      // Dino eye & smile
      { type: 'circle', props: { cx: 234, cy: 116, r: 6 }, fillWhite: true },
      { type: 'path', props: { d: 'M 234 134 Q 246 140 254 132' } },
    ],
  },
  {
    id: 'story-2',
    emoji: '🏎️',
    title: 'صفحة 2: سباق السيارة السريعة',
    storyAr: 'انطلقت السيارة السعيدة على مضمار السباق بسرعة وسط الأعلام المرفرفة!',
    shapes: [
      // Race track
      { type: 'path', props: { d: 'M -4 234 L 404 234 L 404 324 L -4 324 Z' }, fillWhite: true },
      { type: 'path', props: { d: 'M 30 278 L 80 278 M 120 278 L 170 278 M 210 278 L 260 278 M 295 278 L 345 278' } },
      // Left & Right Flags
      { type: 'path', props: { d: 'M 44 234 L 44 118' } },
      { type: 'path', props: { d: 'M 44 118 L 102 132 L 44 152 Z' }, fillWhite: true },
      { type: 'path', props: { d: 'M 356 234 L 356 118' } },
      { type: 'path', props: { d: 'M 356 118 L 298 132 L 356 152 Z' }, fillWhite: true },
      // Spoiler
      { type: 'path', props: { d: 'M 80 170 L 62 144 L 98 144 L 98 164 Z' }, fillWhite: true },
      // Race Car Body (closed)
      { type: 'path', props: { d: 'M 78 218 L 78 184 Q 82 162 124 160 L 154 122 Q 168 110 228 110 Q 258 110 274 160 L 318 166 Q 336 170 336 194 L 336 218 Z' }, fillWhite: true },
      // Windshield (closed)
      { type: 'path', props: { d: 'M 158 156 L 170 124 L 222 124 Q 244 124 254 156 Z' }, fillWhite: true },
      // Happy eyes & smile on car
      { type: 'circle', props: { cx: 190, cy: 140, r: 7 }, fillWhite: true },
      { type: 'circle', props: { cx: 222, cy: 140, r: 7 }, fillWhite: true },
      { type: 'path', props: { d: 'M 284 188 Q 302 200 318 188' } },
      // Headlight (closed)
      { type: 'ellipse', props: { cx: 320, cy: 176, rx: 8, ry: 6 }, fillWhite: true },
      // Wheels (fillWhite so they layer cleanly in front of body)
      { type: 'circle', props: { cx: 136, cy: 220, r: 28 }, fillWhite: true },
      { type: 'circle', props: { cx: 136, cy: 220, r: 13 }, fillWhite: true },
      { type: 'circle', props: { cx: 274, cy: 220, r: 28 }, fillWhite: true },
      { type: 'circle', props: { cx: 274, cy: 220, r: 13 }, fillWhite: true },
    ],
  },
  {
    id: 'story-3',
    emoji: '🚀',
    title: 'صفحة 3: رحلة الصاروخ والقمر',
    storyAr: 'طار الصاروخ وسط النجوم اللامعة ليصل إلى القمر المبتسم في الفضاء!',
    shapes: [
      // Ringed Planet
      { type: 'circle', props: { cx: 74, cy: 84, r: 24 }, fillWhite: true },
      { type: 'ellipse', props: { cx: 74, cy: 84, rx: 44, ry: 11 } },
      // Smiling Moon
      { type: 'circle', props: { cx: 318, cy: 82, r: 38 }, fillWhite: true },
      { type: 'circle', props: { cx: 304, cy: 76, r: 4 }, fillWhite: true },
      { type: 'circle', props: { cx: 328, cy: 76, r: 4 }, fillWhite: true },
      { type: 'path', props: { d: 'M 304 94 Q 316 104 328 94' } },
      // Stars (closed)
      { type: 'path', props: { d: 'M 86 190 L 92 206 L 110 206 L 96 216 L 102 232 L 86 222 L 70 232 L 76 216 L 62 206 L 80 206 Z' }, fillWhite: true },
      { type: 'path', props: { d: 'M 320 198 L 326 214 L 344 214 L 330 224 L 336 240 L 320 230 L 304 240 L 310 224 L 296 214 L 314 214 Z' }, fillWhite: true },
      // Rocket Fins (closed)
      { type: 'path', props: { d: 'M 158 178 L 122 232 L 158 214 Z' }, fillWhite: true },
      { type: 'path', props: { d: 'M 242 178 L 278 232 L 242 214 Z' }, fillWhite: true },
      // Rocket Flame (closed)
      { type: 'path', props: { d: 'M 176 214 L 166 270 L 200 250 L 234 270 L 224 214 Z' }, fillWhite: true },
      // Rocket Body (closed)
      { type: 'path', props: { d: 'M 200 54 Q 252 114 242 214 L 158 214 Q 148 114 200 54 Z' }, fillWhite: true },
      // Nose cone divider
      { type: 'path', props: { d: 'M 166 110 Q 200 124 234 110' } },
      // Window
      { type: 'circle', props: { cx: 200, cy: 158, r: 22 }, fillWhite: true },
      { type: 'circle', props: { cx: 200, cy: 158, r: 13 }, fillWhite: true },
    ],
  },
];

// Level 1 Extra: 4 Basic Coloring Shapes
export const BASIC_COLORING_SHAPES = [
  {
    id: 'shape-butterfly',
    emoji: '🦋',
    title: 'فراشة جميلة',
    storyAr: 'لوّن أجنحة الفراشة بألوانك المفضلة باستخدام أداة تعبئة اللون 🪣!',
    shapes: [
      { type: 'path', props: { d: 'M 188 148 Q 112 72 86 126 Q 74 166 188 172 Z' }, fillWhite: true },
      { type: 'path', props: { d: 'M 212 148 Q 288 72 314 126 Q 326 166 212 172 Z' }, fillWhite: true },
      { type: 'path', props: { d: 'M 188 176 Q 102 184 114 238 Q 134 268 188 210 Z' }, fillWhite: true },
      { type: 'path', props: { d: 'M 212 176 Q 298 184 286 238 Q 266 268 212 210 Z' }, fillWhite: true },
      { type: 'circle', props: { cx: 136, cy: 134, r: 14 }, fillWhite: true },
      { type: 'circle', props: { cx: 264, cy: 134, r: 14 }, fillWhite: true },
      { type: 'ellipse', props: { cx: 200, cy: 184, rx: 14, ry: 52 }, fillWhite: true },
      { type: 'circle', props: { cx: 200, cy: 120, r: 16 }, fillWhite: true },
      { type: 'path', props: { d: 'M 192 106 Q 176 78 164 82 M 208 106 Q 224 78 236 82' } },
    ],
  },
  {
    id: 'shape-house',
    emoji: '🏠',
    title: 'بيت لطيف',
    storyAr: 'لوّن السقف والجدران والباب والشباك عشان تعمل بيت دافئ وملوّن!',
    shapes: [
      { type: 'rect', props: { x: 246, y: 74, width: 28, height: 52, rx: 3 }, fillWhite: true },
      { type: 'rect', props: { x: 112, y: 152, width: 176, height: 124, rx: 4 }, fillWhite: true },
      { type: 'path', props: { d: 'M 94 154 L 200 72 L 306 154 Z' }, fillWhite: true },
      { type: 'rect', props: { x: 174, y: 204, width: 52, height: 72, rx: 4 }, fillWhite: true },
      { type: 'rect', props: { x: 128, y: 178, width: 32, height: 32, rx: 4 }, fillWhite: true },
      { type: 'rect', props: { x: 240, y: 178, width: 32, height: 32, rx: 4 }, fillWhite: true },
      { type: 'circle', props: { cx: 216, cy: 242, r: 4 }, fillWhite: true },
    ],
  },
  {
    id: 'shape-sun',
    emoji: '☀️',
    title: 'شمس مبتسمة',
    storyAr: 'شمس ساطعة بأشعة مثلثة — لوّن كل شعاع بلون مشرق!',
    shapes: [
      { type: 'path', props: { d: 'M 184 82 L 200 42 L 216 82 Z' }, fillWhite: true },
      { type: 'path', props: { d: 'M 184 238 L 200 278 L 216 238 Z' }, fillWhite: true },
      { type: 'path', props: { d: 'M 122 144 L 82 160 L 122 176 Z' }, fillWhite: true },
      { type: 'path', props: { d: 'M 278 144 L 318 160 L 278 176 Z' }, fillWhite: true },
      { type: 'path', props: { d: 'M 134 114 L 114 78 L 154 96 Z' }, fillWhite: true },
      { type: 'path', props: { d: 'M 246 96 L 286 78 L 266 114 Z' }, fillWhite: true },
      { type: 'path', props: { d: 'M 134 206 L 114 242 L 154 224 Z' }, fillWhite: true },
      { type: 'path', props: { d: 'M 246 224 L 286 242 L 266 206 Z' }, fillWhite: true },
      { type: 'circle', props: { cx: 200, cy: 160, r: 68 }, fillWhite: true },
      { type: 'circle', props: { cx: 176, cy: 146, r: 7 }, fillWhite: true },
      { type: 'circle', props: { cx: 224, cy: 146, r: 7 }, fillWhite: true },
      { type: 'path', props: { d: 'M 176 176 Q 200 198 224 176' } },
    ],
  },
  {
    id: 'shape-icecream',
    emoji: '🍦',
    title: 'آيس كريم لذيذ',
    storyAr: 'لوّن كل بولة آيس كريم بنكهتك المفضلة — فراولة، فانيليا، أو شوكولاتة!',
    shapes: [
      { type: 'path', props: { d: 'M 152 178 L 248 178 L 200 288 Z' }, fillWhite: true },
      { type: 'circle', props: { cx: 200, cy: 150, r: 44 }, fillWhite: true },
      { type: 'circle', props: { cx: 200, cy: 96, r: 36 }, fillWhite: true },
      { type: 'circle', props: { cx: 200, cy: 52, r: 12 }, fillWhite: true },
      { type: 'path', props: { d: 'M 200 40 Q 210 26 220 30' } },
    ],
  },
];

// Level 2: Cars, Dinosaurs & Cartoon Characters (Guided 4-Step Ghost Tracing)
export const LEVEL2_CARTOON_MISSIONS = [
  {
    id: 'cartoon-car',
    emoji: '🏎️',
    title: 'سيارة السباق الضاحكة',
    subtitle: 'Cartoon Race Car',
    steps: [
      {
        titleAr: 'ارسم جسم السيارة الانسيابي',
        scienceTipAr: 'في رسم السيارات الكرتونية، بنخلي الجسم مائل شوية لقدام عشان يدي إحساس بالسرعة!',
        elements: [
          { type: 'path', props: { d: 'M 78 214 L 78 180 Q 84 158 124 156 L 154 118 Q 168 106 228 106 Q 258 106 274 156 L 318 162 Q 336 168 336 192 L 336 214 Z' } },
        ],
      },
      {
        titleAr: 'أضف الزجاج الأمامي والعيون الضاحكة',
        scienceTipAr: 'وضع عيون كبيرة جوه الزجاج الأمامي بيحوّل السيارة لشخصية كرتونية حية ومبهجة!',
        elements: [
          { type: 'path', props: { d: 'M 158 152 L 170 120 L 222 120 Q 244 120 254 152 Z' } },
          { type: 'circle', props: { cx: 190, cy: 136, r: 7 } },
          { type: 'circle', props: { cx: 222, cy: 136, r: 7 } },
          { type: 'path', props: { d: 'M 284 186 Q 302 198 318 186' } },
        ],
      },
      {
        titleAr: 'ارسم العجلات الدائرية الكبيرة',
        scienceTipAr: 'اجعل العجلات كبيرة ومتماثلة مع دائرة أصغر في منتصف كل عجلة للإطار الرياضي.',
        elements: [
          { type: 'circle', props: { cx: 136, cy: 218, r: 28 } },
          { type: 'circle', props: { cx: 136, cy: 218, r: 12 } },
          { type: 'circle', props: { cx: 274, cy: 218, r: 28 } },
          { type: 'circle', props: { cx: 274, cy: 218, r: 12 } },
        ],
      },
      {
        titleAr: 'أضف الجناح الخلفي وخطوط السرعة',
        scienceTipAr: 'جناح خلفي صغير وخطوط أفقية ورا السيارة بيظهروا إنها بتنطلق زي الصاروخ!',
        elements: [
          { type: 'path', props: { d: 'M 80 166 L 62 140 L 98 140 L 98 160 Z' } },
          { type: 'path', props: { d: 'M 36 184 L 64 184 M 28 202 L 60 202' } },
        ],
      },
    ],
  },
  {
    id: 'cartoon-hedgehog',
    emoji: '🦔',
    title: 'القنفذ السريع',
    subtitle: 'Speedy Hedgehog Hero',
    steps: [
      {
        titleAr: 'ارسم الرأس والجسم البيضاوي',
        scienceTipAr: 'نبدأ بدائرة للرأس وشكل بيضاوي صغير للجسم عشان نضبط توازن بطل السرعة.',
        elements: [
          { type: 'circle', props: { cx: 185, cy: 136, r: 54 } },
          { type: 'ellipse', props: { cx: 185, cy: 222, rx: 38, ry: 44 } },
        ],
      },
      {
        titleAr: 'أضف الأشواك الخلفية الحادة',
        scienceTipAr: 'مثلثات كبيرة متجهة للخلف بتصنع شكل القنفذ السريع وبتدي طاقة للحركة!',
        elements: [
          { type: 'path', props: { d: 'M 218 94 L 298 84 L 246 132 L 308 142 L 246 168 L 292 194 L 230 188' } },
        ],
      },
      {
        titleAr: 'ارسم العيون الكبيرة والأنف والابتسامة',
        scienceTipAr: 'العيون المتصلة الكبيرة مع أنف صغير وابتسامة جانبية بتدي شخصية واثقة ومرحة!',
        elements: [
          { type: 'ellipse', props: { cx: 156, cy: 130, rx: 14, ry: 20 } },
          { type: 'ellipse', props: { cx: 184, cy: 130, rx: 14, ry: 20 } },
          { type: 'circle', props: { cx: 136, cy: 152, r: 7 } },
          { type: 'path', props: { d: 'M 142 168 Q 162 178 180 166' } },
        ],
      },
      {
        titleAr: 'ارسم أحذية الجري السريعة',
        scienceTipAr: 'أحذية رياضية كبيرة في الأسفل بتكمل شكل بطل الكرتون الرياضي!',
        elements: [
          { type: 'path', props: { d: 'M 164 264 L 164 286 L 130 286 Q 130 268 164 264 Z' } },
          { type: 'path', props: { d: 'M 204 264 L 204 286 L 238 286 Q 238 268 204 264 Z' } },
        ],
      },
    ],
  },
  {
    id: 'cartoon-trex',
    emoji: '🦖',
    title: 'الديناصور البطل',
    subtitle: 'Friendly Cartoon T-Rex',
    steps: [
      {
        titleAr: 'ارسم الرأس الكبير والفك المستدير',
        scienceTipAr: 'رأس الديناصور الكرتوني بيكون كبير ومستدير عشان يبان ودود ولطيف للأطفال!',
        elements: [
          { type: 'path', props: { d: 'M 186 84 Q 254 80 256 124 Q 256 154 214 156 L 214 176' } },
          { type: 'path', props: { d: 'M 186 84 Q 146 92 152 146 L 154 176' } },
        ],
      },
      {
        titleAr: 'ارسم الجسم والذيل القوي',
        scienceTipAr: 'قوس ناعم من الظهر للذيل بيخلّي وقفة الديناصور متوازنة وثابتة.',
        elements: [
          { type: 'path', props: { d: 'M 154 176 Q 124 202 92 204 Q 112 238 158 240 L 162 276 L 186 276 L 186 244 L 210 244 L 210 276 L 234 276 L 232 230 Q 246 196 214 176' } },
        ],
      },
      {
        titleAr: 'أضف العين والابتسامة والأيدي الصغيرة',
        scienceTipAr: 'أشهر حاجة في الـ T-Rex هي أيديه الصغيرة اللطيفة وابتسامته السعيدة!',
        elements: [
          { type: 'circle', props: { cx: 214, cy: 112, r: 10 } },
          { type: 'path', props: { d: 'M 212 138 Q 234 146 250 134' } },
          { type: 'path', props: { d: 'M 226 196 L 252 198 L 246 210' } },
        ],
      },
      {
        titleAr: 'أضف الأشواك المثلثة على الظهر',
        scienceTipAr: 'صف من المثلثات الصغيرة على طول الظهر بيكمّل شكل الديناصور الكرتوني!',
        elements: [
          { type: 'path', props: { d: 'M 164 114 L 144 112 L 156 130 Z' } },
          { type: 'path', props: { d: 'M 152 144 L 132 146 L 148 164 Z' } },
          { type: 'path', props: { d: 'M 140 178 L 122 184 L 136 198 Z' } },
        ],
      },
    ],
  },
  {
    id: 'cartoon-hero-bot',
    emoji: '🤖',
    title: 'روبوت كرتون نتورك',
    subtitle: 'Blocky Cartoon Hero',
    steps: [
      {
        titleAr: 'ارسم الرأس الهندسي العريض',
        scienceTipAr: 'أسلوب كرتون نتورك بيعتمد على الأشكال الهندسية الجريئة والخطوط العريضة الواضحة!',
        elements: [
          { type: 'rect', props: { x: 114, y: 78, width: 172, height: 114, rx: 18 } },
        ],
      },
      {
        titleAr: 'أضف الشاشة والعيون المعبرة',
        scienceTipAr: 'شاشة مستطيلة جوه الرأس بتخلي تعبيرات الوجه تبان واضحة ومضحكة!',
        elements: [
          { type: 'rect', props: { x: 134, y: 98, width: 132, height: 74, rx: 10 } },
          { type: 'circle', props: { cx: 168, cy: 130, r: 12 } },
          { type: 'circle', props: { cx: 232, cy: 130, r: 12 } },
          { type: 'path', props: { d: 'M 176 154 Q 200 168 224 154' } },
        ],
      },
      {
        titleAr: 'ارسم الجسم الصندوقي والأذرع',
        scienceTipAr: 'استخدم مستطيلات بسيطة للصدر والأذرع عشان تطلع الشخصية قوية ومتماسكة.',
        elements: [
          { type: 'rect', props: { x: 142, y: 198, width: 116, height: 84, rx: 14 } },
          { type: 'path', props: { d: 'M 142 216 L 100 226 L 106 254' } },
          { type: 'path', props: { d: 'M 258 216 L 300 226 L 294 254' } },
        ],
      },
      {
        titleAr: 'أضف الهوائي وشارة البطل',
        scienceTipAr: 'شارة نجمة أو برق على الصدر مع هوائيين فوق الرأس بتدي اللمسة الكرتونية الأخيرة!',
        elements: [
          { type: 'path', props: { d: 'M 164 78 L 148 48 M 236 78 L 252 48' } },
          { type: 'circle', props: { cx: 148, cy: 44, r: 6 } },
          { type: 'circle', props: { cx: 252, cy: 44, r: 6 } },
          { type: 'path', props: { d: 'M 200 218 L 208 236 L 226 236 L 212 246 L 216 264 L 200 254 L 184 264 L 188 246 L 174 236 L 192 236 Z' } },
        ],
      },
    ],
  },
];

// Level 3: Anime & Chibi Characters (Guided 4-Step Ghost Tracing)
export const LEVEL3_ANIME_MISSIONS = [
  {
    id: 'electric-mascot',
    emoji: '⚡',
    title: 'مخلوق البرق اللطيف',
    subtitle: 'Kawaii Electric Mascot',
    steps: [
      {
        titleAr: 'ارسم رأس وجسم التشيبي',
        scienceTipAr: 'في أسلوب التشيبي (Chibi)، الرأس بيكون أكبر شوية من الجسم عشان الشخصية تطلع لطيفة ومحبوبة!',
        elements: [
          { type: 'ellipse', props: { cx: 185, cy: 145, rx: 68, ry: 58 } },
          { type: 'ellipse', props: { cx: 185, cy: 236, rx: 52, ry: 48 } },
        ],
      },
      {
        titleAr: 'أضف الأذنين الطويلتين',
        scienceTipAr: 'ارسم أذنين طويلتين مائلتين لبره بزاوية متناسقة — الأذن الطويلة بتدي طاقة وحيوية للشخصية.',
        elements: [
          { type: 'path', props: { d: 'M134 106 L90 40 L158 90 Z' } },
          { type: 'path', props: { d: 'M236 106 L280 40 L212 90 Z' } },
          { type: 'path', props: { d: 'M105 62 L120 55 M265 62 L250 55' } },
        ],
      },
      {
        titleAr: 'ارسم العيون اللامعة والخدود',
        scienceTipAr: 'سر جاذبية عيون الأنمي هو نقطة اللمعان البيضاء الصغيرة جوه العين، مع خدود دائرية وردية!',
        elements: [
          { type: 'circle', props: { cx: 158, cy: 140, r: 12 } },
          { type: 'circle', props: { cx: 212, cy: 140, r: 12 } },
          { type: 'circle', props: { cx: 161, cy: 136, r: 4 } },
          { type: 'circle', props: { cx: 215, cy: 136, r: 4 } },
          { type: 'circle', props: { cx: 134, cy: 158, r: 11 } },
          { type: 'circle', props: { cx: 236, cy: 158, r: 11 } },
          { type: 'path', props: { d: 'M173 158 Q179 166 185 158 Q191 166 197 158' } },
        ],
      },
      {
        titleAr: 'ارسم ذيل البرق المتعرج',
        scienceTipAr: 'خطوط حادة متعرجة (Zigzag) بتصنع شكل البرق بوضوح وبتوازن المشهد مع الأذنين.',
        elements: [
          { type: 'path', props: { d: 'M232 246 L278 220 L268 192 L326 154 L306 208 L288 202 L236 254' } },
          { type: 'path', props: { d: 'M152 276 Q152 292 168 290 M218 276 Q218 292 202 290' } },
        ],
      },
    ],
  },
  {
    id: 'chibi-ninja',
    emoji: '🥷',
    title: 'بطل النينجا الصغير',
    subtitle: 'Chibi Ninja Hero',
    steps: [
      {
        titleAr: 'ارسم دائرة الرأس وعلامة +',
        scienceTipAr: 'ارسم علامة + خفيفة في نص الدائرة عشان العيون تطلع على نفس السطر والأنف في المنتصف تماماً!',
        elements: [
          { type: 'circle', props: { cx: 200, cy: 175, r: 72 } },
          { type: 'path', props: { d: 'M200 103 L200 247 M128 182 L272 182' } },
        ],
      },
      {
        titleAr: 'أضف عصابة النينجا على الجبهة',
        scienceTipAr: 'ارسم شريطاً منحنياً يلف حوالين الرأس مع لوحة معدنية صغيرة في المنتصف.',
        elements: [
          { type: 'path', props: { d: 'M128 148 Q200 132 272 148 L270 174 Q200 158 130 174 Z' } },
          { type: 'rect', props: { x: 174, y: 142, width: 52, height: 24, rx: 6 } },
        ],
      },
      {
        titleAr: 'ارسم شعر الأنمي الشائك',
        scienceTipAr: 'شعر أبطال الأنمي بيتكون من مثلثات حادة متجهة لبره لإظهار الحماس والحركة!',
        elements: [
          { type: 'path', props: { d: 'M128 148 L108 112 L145 120 L142 74 L178 105 L200 58 L222 105 L258 74 L255 120 L292 112 L272 148' } },
        ],
      },
      {
        titleAr: 'ارسم العيون الحماسية والابتسامة',
        scienceTipAr: 'ضع العينين على جانبي الخط الرأسي وفوق الخط الأفقي لعلامة +، مع ابتسامة واثقة!',
        elements: [
          { type: 'path', props: { d: 'M154 186 Q168 174 184 186 Q168 198 154 186 Z' } },
          { type: 'path', props: { d: 'M216 186 Q232 174 246 186 Q232 198 216 186 Z' } },
          { type: 'circle', props: { cx: 169, cy: 186, r: 5 } },
          { type: 'circle', props: { cx: 231, cy: 186, r: 5 } },
          { type: 'path', props: { d: 'M182 216 Q202 228 220 212' } },
          { type: 'path', props: { d: 'M152 204 L164 202 M152 210 L164 208 M248 204 L236 202 M248 210 L236 208' } },
        ],
      },
    ],
  },
  {
    id: 'anime-pirate',
    emoji: '👒',
    title: 'فتى المغامرات',
    subtitle: 'Anime Pirate Hero',
    steps: [
      {
        titleAr: 'ارسم الوجه وقبعة القش العريضة',
        scienceTipAr: 'الشكل الخارجي (Silhouette) المميز — زي القبعة العريضة — بيخلي الشخصية تتعرف فوراً من أول نظرة!',
        elements: [
          { type: 'circle', props: { cx: 200, cy: 192, r: 66 } },
          { type: 'path', props: { d: 'M95 152 Q200 124 305 152 Q200 172 95 152 Z' } },
          { type: 'path', props: { d: 'M142 140 Q148 76 200 76 Q252 76 258 140' } },
          { type: 'path', props: { d: 'M145 128 Q200 140 255 128' } },
        ],
      },
      {
        titleAr: 'ارسم الابتسامة الكبيرة المبهجة',
        scienceTipAr: 'في رسم أبطال المغامرة، الابتسامة العريضة على شكل حرف D بتعكس التفاؤل والشجاعة.',
        elements: [
          { type: 'path', props: { d: 'M164 214 Q200 252 236 214 Z' } },
        ],
      },
      {
        titleAr: 'أضف العيون الواسعة والحواجب',
        scienceTipAr: 'الحواجب المرفوعة لفوق مع عيون دائرية ولمعة صغيرة بتبين حماس البطل!',
        elements: [
          { type: 'circle', props: { cx: 172, cy: 184, r: 12 } },
          { type: 'circle', props: { cx: 228, cy: 184, r: 12 } },
          { type: 'circle', props: { cx: 175, cy: 180, r: 4 } },
          { type: 'circle', props: { cx: 231, cy: 180, r: 4 } },
          { type: 'path', props: { d: 'M156 164 Q172 156 186 164' } },
          { type: 'path', props: { d: 'M214 164 Q228 156 244 164' } },
        ],
      },
      {
        titleAr: 'أضف الصدرية وتفصيلة الخد',
        scienceTipAr: 'إضافة تفاصيل صغيرة زي ياقة الجاكيت أو علامة بسيطة تحت العين بتحكي قصة البطل.',
        elements: [
          { type: 'path', props: { d: 'M164 202 L178 202 M168 198 L168 206 M174 198 L174 206' } },
          { type: 'path', props: { d: 'M148 252 L134 302 L182 302 L182 256' } },
          { type: 'path', props: { d: 'M252 252 L266 302 L218 302 L218 256' } },
        ],
      },
    ],
  },
  {
    id: 'magical-girl',
    emoji: '✨',
    title: 'أميرة النجوم السحرية',
    subtitle: 'Magical Chibi Girl',
    steps: [
      {
        titleAr: 'ارسم الوجه والعيون النجمية الكبيرة',
        scienceTipAr: 'عيون الأنمي السحرية بتكون كبيرة وبيضاوية شوية مع نجمة أو لمعتين جواها عشان تلمع!',
        elements: [
          { type: 'circle', props: { cx: 200, cy: 176, r: 68 } },
          { type: 'circle', props: { cx: 170, cy: 176, r: 16 } },
          { type: 'circle', props: { cx: 230, cy: 176, r: 16 } },
          { type: 'circle', props: { cx: 175, cy: 170, r: 5 } },
          { type: 'circle', props: { cx: 235, cy: 170, r: 5 } },
          { type: 'path', props: { d: 'M188 212 Q200 222 212 212' } },
        ],
      },
      {
        titleAr: 'ارسم الغُرّة وضفائر الشعر الجانبية',
        scienceTipAr: 'ارسم الشعر ككتلة انسيابية (أقواس ناعمة) حوالين الوجه بدل رسم كل شعرة لوحدها.',
        elements: [
          { type: 'path', props: { d: 'M134 156 Q165 130 200 146 Q235 130 266 156' } },
          { type: 'path', props: { d: 'M134 152 Q88 168 92 246 Q118 242 130 194' } },
          { type: 'path', props: { d: 'M266 152 Q312 168 308 246 Q282 242 270 194' } },
        ],
      },
      {
        titleAr: 'أضف التاج الصغير في الأعلى',
        scienceTipAr: 'تاج بسيط من 3 مثلثات متصلة فوق الرأس بيبرز محور التماثل ويزود الأناقة.',
        elements: [
          { type: 'path', props: { d: 'M168 112 L176 80 L200 98 L224 80 L232 112 Z' } },
          { type: 'circle', props: { cx: 200, cy: 102, r: 5 } },
        ],
      },
      {
        titleAr: 'ارسم عصا النجمة السحرية',
        scienceTipAr: 'إضافة أداة في جنب الرسمة (زي عصا النجمة) بيخلّي التكوين الفني حيوي وممتع!',
        elements: [
          { type: 'path', props: { d: 'M318 280 L338 148' } },
          { type: 'path', props: { d: 'M338 110 L346 132 L368 132 L350 146 L356 168 L338 154 L320 168 L326 146 L308 132 L330 132 Z' } },
        ],
      },
    ],
  },
  {
    id: 'anime-dragon',
    emoji: '🐉',
    title: 'التنين الصغير',
    subtitle: 'Cute Anime Dragon',
    steps: [
      {
        titleAr: 'ارسم رأس التنين والقرون',
        scienceTipAr: 'الجمع بين رأس دائري ناعم وقرون منحنية بيخلي التنين شكله لطيف وبطولي في نفس الوقت!',
        elements: [
          { type: 'ellipse', props: { cx: 190, cy: 175, rx: 72, ry: 62 } },
          { type: 'path', props: { d: 'M145 124 Q122 80 146 66 Q160 88 166 118' } },
          { type: 'path', props: { d: 'M224 120 Q238 74 264 68 Q254 96 242 126' } },
        ],
      },
      {
        titleAr: 'أضف العيون الكبيرة والابتسامة',
        scienceTipAr: 'تباعد العيون شوية مع لمعة دائرية ونقطتين صغيرتين للأنف بيدي ملامح لطيفة جداً.',
        elements: [
          { type: 'circle', props: { cx: 162, cy: 162, r: 14 } },
          { type: 'circle', props: { cx: 214, cy: 162, r: 14 } },
          { type: 'circle', props: { cx: 166, cy: 157, r: 5 } },
          { type: 'circle', props: { cx: 218, cy: 157, r: 5 } },
          { type: 'circle', props: { cx: 174, cy: 192, r: 3 } },
          { type: 'circle', props: { cx: 196, cy: 192, r: 3 } },
          { type: 'path', props: { d: 'M158 206 Q186 222 212 204' } },
        ],
      },
      {
        titleAr: 'ارسم الجناح الصغير والذيل',
        scienceTipAr: 'ارسم الجناح والذيل بأقواس متصلة (S-curve) عشان يدّي إحساس بالطيران والحركة.',
        elements: [
          { type: 'path', props: { d: 'M252 192 Q310 156 306 218 Q280 218 256 224' } },
          { type: 'path', props: { d: 'M234 236 Q290 278 334 246 Q314 238 298 248' } },
        ],
      },
      {
        titleAr: 'أضف كرة الطاقة المضيئة',
        scienceTipAr: 'دائرتان متداخلتان (صغيرة وكبيرة) مع شرارات خفيفة بتخلق تأثير طاقة سحري رائع!',
        elements: [
          { type: 'circle', props: { cx: 86, cy: 196, r: 22 } },
          { type: 'circle', props: { cx: 86, cy: 196, r: 32 } },
          { type: 'path', props: { d: 'M52 162 L62 172 M116 156 L106 168 M54 232 L64 222' } },
        ],
      },
    ],
  },
];

export const CARTOON_MISSIONS = LEVEL3_ANIME_MISSIONS;
