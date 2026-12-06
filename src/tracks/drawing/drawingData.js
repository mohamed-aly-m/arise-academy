export const CARTOON_MISSIONS = [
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
