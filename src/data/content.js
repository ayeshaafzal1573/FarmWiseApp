// Farm Business School content data — local/mock (no backend for MVP)
// Structure: CROPS -> COURSES (per crop) -> LESSONS -> QUIZ
//
// Every displayable string is a { en, ur, ar, ps } map — pull the right
// one with localize(field, language). Everything else (ids, icons, image
// keys, correctIndex, passScore) is language-independent.

export function localize(field, lang) {
  if (field == null) return field;
  if (typeof field === 'string') return field;
  return field[lang] || field.en || Object.values(field)[0] || '';
}

export const CROPS = [
  {
    id: 'apricot',
    name: { en: 'Apricot', ur: 'خوبانی', ar: 'المشمش', ps: 'زردالو' },
    icon: '🍑',
    color: '#FF8A3D',
    tagline: {
      en: 'Pests, diseases & tree health',
      ur: 'کیڑے مکوڑے، بیماریاں اور درخت کی صحت',
      ar: 'الآفات والأمراض وصحة الشجرة',
      ps: 'کيټان، ناروغۍ او د ونې روغتیا',
    },
    available: true,
  },
  {
    id: 'mango',
    name: { en: 'Mango', ur: 'آم', ar: 'المانجو', ps: 'آم' },
    icon: '🥭',
    color: '#FFC53D',
    tagline: { en: 'Coming soon', ur: 'جلد آ رہا ہے', ar: 'قريبًا', ps: 'ډېر ژر راځي' },
    available: false,
  },
  {
    id: 'wheat',
    name: { en: 'Wheat', ur: 'گندم', ar: 'القمح', ps: 'غنم' },
    icon: '🌾',
    color: '#D9A441',
    tagline: { en: 'Coming soon', ur: 'جلد آ رہا ہے', ar: 'قريبًا', ps: 'ډېر ژر راځي' },
    available: false,
  },
  {
    id: 'cotton',
    name: { en: 'Cotton', ur: 'کپاس', ar: 'القطن', ps: 'پنبه' },
    icon: '☁️',
    color: '#6FA8DC',
    tagline: { en: 'Coming soon', ur: 'جلد آ رہا ہے', ar: 'قريبًا', ps: 'ډېر ژر راځي' },
    available: false,
  },
];

export const COURSES = {
  apricot: [
    {
      id: 'apricot-pests-diseases',
      title: {
        en: 'Apricot Pests & Diseases',
        ur: 'خوبانی کے کیڑے اور بیماریاں',
        ar: 'آفات وأمراض المشمش',
        ps: 'د زردالو کيټان او ناروغۍ',
      },
      description: {
        en: 'Learn to recognize and manage the main insect pests and diseases affecting apricot trees.',
        ur: 'خوبانی کے درختوں کو متاثر کرنے والے بڑے کیڑوں اور بیماریوں کو پہچاننا اور ان پر قابو پانا سیکھیں۔',
        ar: 'تعلّم كيفية التعرف على الآفات الحشرية والأمراض الرئيسية التي تصيب أشجار المشمش والتعامل معها.',
        ps: 'د زردالو ونې اغیزمنوونکو مهمو کيټانو او ناروغیو پیژندل او مدیریت زده کړئ.',
      },
      lessons: [
        {
          id: 'l1',
          title: {
            en: 'Apricot Tree Health — Introduction',
            ur: 'خوبانی کے درخت کی صحت — تعارف',
            ar: 'صحة شجرة المشمش — مقدمة',
            ps: 'د زردالو ونې روغتیا — سریزه',
          },
          icon: '🌳',
          image: 'lesson-l1',
          body: {
            en: [
              'Common pests and diseases can reduce tree growth and fruit production.',
              'Early identification helps farmers take action before damage becomes serious.',
              'In this course you will learn how to recognize and manage the main problems of apricot trees: three borer pests and two common diseases.',
            ],
            ur: [
              'عام کیڑے اور بیماریاں درخت کی نشوونما اور پھل کی پیداوار کو کم کر سکتی ہیں۔',
              'جلد شناخت کسانوں کو نقصان سنگین ہونے سے پہلے ہی اقدام کرنے میں مدد دیتی ہے۔',
              'اس کورس میں آپ خوبانی کے درختوں کے بڑے مسائل کو پہچاننا اور سنبھالنا سیکھیں گے: تین بورر کیڑے اور دو عام بیماریاں۔',
            ],
            ar: [
              'يمكن للآفات والأمراض الشائعة أن تقلل من نمو الشجرة وإنتاج الثمار.',
              'يساعد التعرف المبكر المزارعين على اتخاذ الإجراء اللازم قبل أن يصبح الضرر خطيرًا.',
              'في هذه الدورة ستتعلم كيفية التعرف على المشكلات الرئيسية لأشجار المشمش والتعامل معها: ثلاث آفات حفارة ومرضان شائعان.',
            ],
            ps: [
              'عام کيټان او ناروغۍ د ونې وده او د مېوې تولید کموي.',
              'وختي پیژندنه بزګرانو سره مرسته کوي چې د زیان له جدي کېدو مخکې ګامونه پورته کړي.',
              'پدې کورس کې به تاسو زده کړئ چې د زردالو ونو اصلي ستونزې څنګه وپیژنئ او مدیریت یې کړئ: درې سوري کوونکي کيټان او دوه عامې ناروغۍ.',
            ],
          },
        },
        {
          id: 'l1b',
          title: {
            en: 'Major Insect Pests — Overview',
            ur: 'بڑے کیڑے — ایک جائزہ',
            ar: 'الآفات الحشرية الرئيسية — نظرة عامة',
            ps: 'لوی حشراتي کيټان — لنډه کتنه',
          },
          icon: '🔍',
          image: 'lesson-l1b',
          body: {
            en: [
              'The main borer pests affecting apricot trees are:',
              '• Flat-headed borer',
              '• Shot-hole borer',
              '• Round-headed (longhorned) borer',
              '',
              'These insects mainly become a problem when trees are weak, stressed, or injured.',
            ],
            ur: [
              'خوبانی کے درختوں کو متاثر کرنے والے بڑے بورر کیڑے یہ ہیں:',
              '• چپٹے سر والا بورر',
              '• شارٹ ہول بورر',
              '• گول سر والا (لمبے سینگوں والا) بورر',
              '',
              'یہ کیڑے بنیادی طور پر اس وقت مسئلہ بنتے ہیں جب درخت کمزور، دباؤ کا شکار، یا زخمی ہوں۔',
            ],
            ar: [
              'الآفات الحفارة الرئيسية التي تصيب أشجار المشمش هي:',
              '• الحفار مسطح الرأس',
              '• حفار الثقوب الصغيرة',
              '• الحفار مستدير الرأس (طويل القرون)',
              '',
              'تصبح هذه الحشرات مشكلة بشكل رئيسي عندما تكون الأشجار ضعيفة أو مجهدة أو مصابة.',
            ],
            ps: [
              'هغه اصلي سوري کوونکي کيټان چې زردالو ونې اغیزمنوي دا دي:',
              '• سطحي سر لرونکی سوري کوونکی',
              '• وړوکی سوری کوونکی',
              '• ګردسر (اوږده څانګي) سوري کوونکی',
              '',
              'دا حشرات په اصل کې هغه وخت ستونزه جوړوي کله چې ونې کمزورې، فشار لرونکې یا ټپي وي.',
            ],
          },
        },
        {
          id: 'l2',
          title: {
            en: 'Flat-Headed Borer',
            ur: 'چپٹے سر والا بورر',
            ar: 'الحفار مسطح الرأس',
            ps: 'سطحي سر لرونکی سوري کوونکی',
          },
          icon: '🪲',
          image: 'lesson-l2',
          body: {
            en: [
              'What to look for:',
              '• Oval holes in the tree',
              '• Powder-like insect waste (frass)',
              '• Bark becoming loose or dying',
              '• Damage to young branches and twigs',
              '',
              'Prevention: Keep trees strong, healthy, and well maintained.',
            ],
            ur: [
              'کیا دیکھنا چاہیے:',
              '• درخت میں بیضوی سوراخ',
              '• پاؤڈر جیسا کیڑے کا فضلہ (فراس)',
              '• چھال کا ڈھیلا پڑنا یا مرنا',
              '• نئی شاخوں اور ٹہنیوں کو نقصان',
              '',
              'بچاؤ: درختوں کو مضبوط، صحت مند اور اچھی طرح دیکھ بھال شدہ رکھیں۔',
            ],
            ar: [
              'ما الذي يجب البحث عنه:',
              '• ثقوب بيضاوية في الشجرة',
              '• فضلات حشرية تشبه المسحوق (البراز الحشري)',
              '• تفكك اللحاء أو موته',
              '• تلف الأغصان والفروع الصغيرة',
              '',
              'الوقاية: حافظ على قوة الأشجار وصحتها وعنايتها الجيدة.',
            ],
            ps: [
              'د څه شی لټون وکړئ:',
              '• په ونه کې بیضوي سوري',
              '• د پوډر شان حشراتي فضله (فراس)',
              '• د پوستکي شلېدل یا مړينه',
              '• نویو څانګو او ډډو ته زیان',
              '',
              'مخنیوی: ونې پیاوړې، روغې او ښه ساتل شوې وساتئ.',
            ],
          },
        },
        {
          id: 'l3',
          title: {
            en: 'Shot-Hole Borer',
            ur: 'شارٹ ہول بورر',
            ar: 'حفار الثقوب الصغيرة',
            ps: 'وړوکی سوري کوونکی',
          },
          icon: '🐛',
          image: 'lesson-l3',
          body: {
            en: [
              'Signs of attack:',
              '• Gum or sap coming out of the trunk',
              '• Small holes in the stem',
              '• Insects entering through the bark',
              '',
              'Weak and stressed trees are more likely to be attacked.',
            ],
            ur: [
              'حملے کی علامات:',
              '• تنے سے گوند یا رس کا نکلنا',
              '• تنے میں چھوٹے سوراخ',
              '• کیڑوں کا چھال کے ذریعے اندر داخل ہونا',
              '',
              'کمزور اور دباؤ کا شکار درختوں پر حملہ ہونے کا امکان زیادہ ہوتا ہے۔',
            ],
            ar: [
              'علامات الإصابة:',
              '• خروج الصمغ أو العصارة من الجذع',
              '• ثقوب صغيرة في الساق',
              '• دخول الحشرات عبر اللحاء',
              '',
              'الأشجار الضعيفة والمجهدة أكثر عرضة للإصابة.',
            ],
            ps: [
              'د برید نښې:',
              '• د تنې نه صمغ یا شیره وتل',
              '• په تنه کې وړوکي سوري',
              '• د حشراتو له پوستکي لارې دننه کېدل',
              '',
              'کمزورو او فشار لرونکو ونو ته د برید امکان زیات وي.',
            ],
          },
        },
        {
          id: 'l4',
          title: {
            en: 'Round-Headed Borer',
            ur: 'گول سر والا بورر',
            ar: 'الحفار مستدير الرأس',
            ps: 'ګردسر سوري کوونکی',
          },
          icon: '🪳',
          image: 'lesson-l4',
          body: {
            en: [
              'Damage includes:',
              '• Gumming around affected areas',
              '• Larvae damaging the stem',
              '• Branches may gradually dry or die',
              '• Young branches and twigs can be affected',
              '',
              'Key prevention: Maintain healthy and vigorous trees.',
            ],
            ur: [
              'نقصان میں شامل ہے:',
              '• متاثرہ حصوں کے گرد گوند نکلنا',
              '• لاروے کا تنے کو نقصان پہنچانا',
              '• شاخوں کا آہستہ آہستہ خشک ہونا یا مرنا',
              '• نئی شاخیں اور ٹہنیاں بھی متاثر ہو سکتی ہیں',
              '',
              'اہم بچاؤ: درختوں کو صحت مند اور توانا رکھیں۔',
            ],
            ar: [
              'يشمل الضرر:',
              '• تكوّن الصمغ حول المناطق المصابة',
              '• إتلاف اليرقات للساق',
              '• قد تجف الأغصان أو تموت تدريجيًا',
              '• يمكن أن تتأثر الأغصان والفروع الصغيرة',
              '',
              'الوقاية الأساسية: حافظ على أشجار صحية وقوية.',
            ],
            ps: [
              'زیان پکې شامل دي:',
              '• د اغیزمنو برخو شاوخوا صمغ کېدل',
              '• د لاروا لخوا تنې ته زیان',
              '• څانګې ورو ورو وچېدلای یا مړه کېدلای شي',
              '• نوې څانګې او ډډي هم اغیزمن کېدلای شي',
              '',
              'مهم مخنیوی: روغې او پياوړې ونې وساتئ.',
            ],
          },
        },
        {
          id: 'l5',
          title: {
            en: 'Where Do Borers Attack?',
            ur: 'بورر کہاں حملہ کرتے ہیں؟',
            ar: 'أين تهاجم الحفارات؟',
            ps: 'سوري کوونکي چیرته برید کوي؟',
          },
          icon: '🎯',
          image: 'lesson-l5',
          body: {
            en: [
              'Borers can damage different parts of the tree, including:',
              '• Bark',
              '• Cortex',
              '• Phloem',
              '• Cambium',
              '• Wood',
              '• Young branches and twigs',
              '',
              'Understanding the affected area helps farmers recognize the type and severity of damage.',
            ],
            ur: [
              'بورر درخت کے مختلف حصوں کو نقصان پہنچا سکتے ہیں، بشمول:',
              '• چھال',
              '• کورٹیکس',
              '• فلوئم',
              '• کیمبیم',
              '• لکڑی',
              '• نئی شاخیں اور ٹہنیاں',
              '',
              'متاثرہ حصے کو سمجھنا کسانوں کو نقصان کی قسم اور شدت پہچاننے میں مدد دیتا ہے۔',
            ],
            ar: [
              'يمكن أن تلحق الحفارات الضرر بأجزاء مختلفة من الشجرة، منها:',
              '• اللحاء',
              '• القشرة',
              '• اللحاء الداخلي (الفلويم)',
              '• الكامبيوم',
              '• الخشب',
              '• الأغصان والفروع الصغيرة',
              '',
              'فهم المنطقة المتضررة يساعد المزارعين على تحديد نوع الضرر ومدى شدته.',
            ],
            ps: [
              'سوري کوونکي کولی شي د ونې مختلفو برخو ته زیان ورسوي، په شمول د:',
              '• پوستکي',
              '• کورټېکس',
              '• فلوئم',
              '• کېمبیم',
              '• لرګي',
              '• نویو څانګو او ډډو',
              '',
              'د اغیزمنې برخې پوهېدل بزګرانو سره د زیان ډول او شدت پیژندلو کې مرسته کوي.',
            ],
          },
        },
        {
          id: 'l6',
          title: {
            en: 'Managing Borer Problems',
            ur: 'بورر کے مسائل کا انتظام',
            ar: 'إدارة مشكلات الحفارات',
            ps: 'د سوري کوونکو ستونزو مدیریت',
          },
          icon: '🧰',
          image: 'lesson-l6',
          body: {
            en: [
              '• Regularly inspect trunks and branches.',
              '• Give special attention to weak or injured trees.',
              '• Remove seriously damaged plant material where appropriate.',
              '• Insecticide treatment may be required when adult borers are active.',
              '• Pay attention to adult borer activity from late March to September.',
            ],
            ur: [
              '• تنوں اور شاخوں کا باقاعدگی سے معائنہ کریں۔',
              '• کمزور یا زخمی درختوں پر خاص توجہ دیں۔',
              '• جہاں مناسب ہو، شدید نقصان زدہ پودے کا مواد ہٹا دیں۔',
              '• جب بالغ بورر متحرک ہوں تو کیڑے مار دوا کا استعمال ضروری ہو سکتا ہے۔',
              '• مارچ کے آخر سے ستمبر تک بالغ بورر کی سرگرمی پر توجہ دیں۔',
            ],
            ar: [
              '• افحص الجذوع والأغصان بانتظام.',
              '• أولِ اهتمامًا خاصًا للأشجار الضعيفة أو المصابة.',
              '• أزل المواد النباتية المتضررة بشدة عند الحاجة.',
              '• قد يلزم استخدام مبيد حشري عندما تكون الحفارات البالغة نشطة.',
              '• انتبه لنشاط الحفارات البالغة من أواخر مارس حتى سبتمبر.',
            ],
            ps: [
              '• تنې او څانګې منظمې وګورئ.',
              '• کمزورو یا ټپي ونو ته ځانګړی پام وکړئ.',
              '• چیرې چې اړينه وي، په جدي توګه زیانمن شوی نباتي مواد لرې کړئ.',
              '• کله چې بالغ سوري کوونکي فعال وي نو د حشره وژونکي درملو کارول ښايي اړين شي.',
              '• د مارچ له وروستیو تر سپتمبر پورې د بالغو سوري کوونکو فعالیت ته پام وکړئ.',
            ],
          },
        },
        {
          id: 'l7',
          title: {
            en: 'Shot-Hole Disease',
            ur: 'شاٹ ہول بیماری',
            ar: 'مرض الثقوب الصغيرة',
            ps: 'د سورو ناروغي',
          },
          icon: '🍃',
          image: 'lesson-l7',
          body: {
            en: [
              'Common signs:',
              '• Spots or lesions on leaves and fruit',
              '• Small holes developing in leaves',
              '• Infection can also occur in twigs',
              '',
              'The disease becomes more serious under rainy conditions.',
            ],
            ur: [
              'عام علامات:',
              '• پتوں اور پھل پر دھبے یا زخم',
              '• پتوں میں چھوٹے سوراخ بننا',
              '• انفیکشن ٹہنیوں میں بھی ہو سکتا ہے',
              '',
              'بارش کے موسم میں یہ بیماری زیادہ سنگین ہو جاتی ہے۔',
            ],
            ar: [
              'العلامات الشائعة:',
              '• بقع أو آفات على الأوراق والثمار',
              '• ظهور ثقوب صغيرة في الأوراق',
              '• يمكن أن تحدث الإصابة أيضًا في الأغصان الصغيرة',
              '',
              'يزداد المرض خطورة في الظروف الممطرة.',
            ],
            ps: [
              'عامې نښې:',
              '• په پاڼو او مېوه کې داغونه یا ټپونه',
              '• په پاڼو کې د وړو سورو رامنځته کېدل',
              '• انتان کولی شي په ډډو کې هم رامنځته شي',
              '',
              'دا ناروغي د باران په شرایطو کې نوره هم جدي کېږي.',
            ],
          },
        },
        {
          id: 'l8',
          title: {
            en: 'Apricot Limb Dieback',
            ur: 'خوبانی کی شاخ کا سوکھنا',
            ar: 'موت أطراف أغصان المشمش',
            ps: 'د زردالو د څانګو وچېدل',
          },
          icon: '🥀',
          image: 'lesson-l8',
          body: {
            en: [
              'Watch for:',
              '• Sudden wilting during late spring or summer',
              '• Dark or discolored, wet-looking bark',
              '• Leaves may remain attached even after a branch dies',
              '',
              'Management:',
              '• Remove infected branches.',
              '• Prune during July–August.',
              '• Follow appropriate chemical control recommendations.',
            ],
            ur: [
              'دھیان دیں:',
              '• موسم بہار کے آخر یا گرمیوں میں اچانک مرجھانا',
              '• چھال کا سیاہ یا رنگت زدہ، گیلا دکھائی دینا',
              '• شاخ مرنے کے بعد بھی پتے لگے رہ سکتے ہیں',
              '',
              'انتظام:',
              '• متاثرہ شاخیں ہٹا دیں۔',
              '• جولائی–اگست کے دوران کانٹ چھانٹ کریں۔',
              '• مناسب کیمیائی کنٹرول کی سفارشات پر عمل کریں۔',
            ],
            ar: [
              'انتبه لـ:',
              '• ذبول مفاجئ في أواخر الربيع أو الصيف',
              '• لحاء داكن أو متغير اللون يبدو رطبًا',
              '• قد تبقى الأوراق متصلة حتى بعد موت الغصن',
              '',
              'الإدارة:',
              '• أزل الأغصان المصابة.',
              '• قم بالتقليم خلال يوليو–أغسطس.',
              '• اتبع توصيات المكافحة الكيميائية المناسبة.',
            ],
            ps: [
              'پام وکړئ:',
              '• د پسرلي په وروستیو یا اوړي کې ناڅاپي وچېدل',
              '• تور یا بدل شوی رنګ لرونکی، لند ښکاره پوستکی',
              '• پاڼې ښایي د څانګې له مړینې وروسته هم پاتې شي',
              '',
              'مدیریت:',
              '• اغیزمنې څانګې لرې کړئ.',
              '• د جولای–اګست په جریان کې پرې کول وکړئ.',
              '• مناسبو کیمیاوي کنټرول سپارښتنو ته عمل وکړئ.',
            ],
          },
        },
        {
          id: 'l9',
          title: { en: 'Key Takeaways', ur: 'اہم نکات', ar: 'أهم النقاط', ps: 'کلیدي ټکي' },
          icon: '✅',
          image: 'lesson-l9',
          body: {
            en: [
              '1. Keep apricot trees healthy and vigorous.',
              '2. Inspect trunks, branches, leaves, and fruit regularly.',
              '3. Look for holes, gum, frass, spots, and dying branches.',
              '4. Remove infected or heavily damaged plant material.',
              '5. Take action early — early detection means easier management and less loss.',
            ],
            ur: [
              '1. خوبانی کے درختوں کو صحت مند اور توانا رکھیں۔',
              '2. تنوں، شاخوں، پتوں اور پھل کا باقاعدگی سے معائنہ کریں۔',
              '3. سوراخ، گوند، فراس، دھبے اور مرتی ہوئی شاخیں دیکھیں۔',
              '4. متاثرہ یا شدید نقصان زدہ پودے کا مواد ہٹا دیں۔',
              '5. جلد اقدام کریں — جلد شناخت کا مطلب ہے آسان انتظام اور کم نقصان۔',
            ],
            ar: [
              '1. حافظ على صحة وقوة أشجار المشمش.',
              '2. افحص الجذوع والأغصان والأوراق والثمار بانتظام.',
              '3. ابحث عن الثقوب والصمغ والبراز الحشري والبقع والأغصان المحتضرة.',
              '4. أزل المواد النباتية المصابة أو المتضررة بشدة.',
              '5. تصرف مبكرًا — الاكتشاف المبكر يعني إدارة أسهل وخسارة أقل.',
            ],
            ps: [
              '1. د زردالو ونې روغې او پياوړې وساتئ.',
              '2. تنې، څانګې، پاڼې او مېوه په منظمه توګه وګورئ.',
              '3. د سورو، صمغ، فراس، داغونو او مړو کېدونکو څانګو په لټه کې اوسئ.',
              '4. اغیزمن یا په جدي توګه زیانمن شوی نباتي مواد لرې کړئ.',
              '5. وختي عمل وکړئ — وختي پیژندنه یعنې اسانه مدیریت او لږ زیان.',
            ],
          },
        },
      ],
      quiz: {
        id: 'q1',
        title: {
          en: 'Apricot Pests & Diseases Quiz',
          ur: 'خوبانی کے کیڑے اور بیماریاں کوئز',
          ar: 'اختبار آفات وأمراض المشمش',
          ps: 'د زردالو کيټانو او ناروغیو ازموینه',
        },
        passScore: 60,
        questions: [
          {
            id: 'q1-1',
            question: {
              en: 'Which sign is most associated with the Flat-Headed Borer?',
              ur: 'چپٹے سر والے بورر کے ساتھ سب سے زیادہ کون سی علامت جڑی ہے؟',
              ar: 'أي علامة ترتبط أكثر بالحفار مسطح الرأس؟',
              ps: 'کومه نښه د سطحي سر لرونکي سوري کوونکي سره ډېره تړاو لري؟',
            },
            options: {
              en: [
                'Powder-like insect waste (frass) and oval holes',
                'Sudden wilting in late spring',
                'Small holes developing in leaves',
              ],
              ur: [
                'پاؤڈر جیسا کیڑے کا فضلہ (فراس) اور بیضوی سوراخ',
                'موسم بہار کے آخر میں اچانک مرجھانا',
                'پتوں میں چھوٹے سوراخ بننا',
              ],
              ar: [
                'فضلات حشرية تشبه المسحوق (البراز الحشري) وثقوب بيضاوية',
                'ذبول مفاجئ في أواخر الربيع',
                'ظهور ثقوب صغيرة في الأوراق',
              ],
              ps: [
                'د پوډر شان حشراتي فضله (فراس) او بیضوي سوري',
                'د پسرلي په وروستیو کې ناڅاپي وچېدل',
                'په پاڼو کې د وړو سورو رامنځته کېدل',
              ],
            },
            correctIndex: 0,
          },
          {
            id: 'q1-2',
            question: {
              en: 'What makes trees more likely to be attacked by borers?',
              ur: 'کون سی چیز درختوں پر بورر کے حملے کا امکان بڑھاتی ہے؟',
              ar: 'ما الذي يجعل الأشجار أكثر عرضة لهجوم الحفارات؟',
              ps: 'کوم شی ونې د سوري کوونکو د برید لپاره ډېرې اسانه کوي؟',
            },
            options: {
              en: ['Trees being weak, stressed, or injured', 'Trees being too tall', 'Trees planted close together'],
              ur: ['درختوں کا کمزور، دباؤ کا شکار، یا زخمی ہونا', 'درختوں کا بہت اونچا ہونا', 'درختوں کا ایک دوسرے کے قریب لگایا جانا'],
              ar: ['كون الأشجار ضعيفة أو مجهدة أو مصابة', 'كون الأشجار طويلة جدًا', 'زراعة الأشجار قريبة من بعضها'],
              ps: ['ونې کمزورې، فشار لرونکې یا ټپي وي', 'ونې ډېرې اوږدې وي', 'ونې سره نږدې کرل شوې وي'],
            },
            correctIndex: 0,
          },
          {
            id: 'q1-3',
            question: {
              en: 'When should extra attention be paid to adult borer activity?',
              ur: 'بالغ بورر کی سرگرمی پر اضافی توجہ کب دینی چاہیے؟',
              ar: 'متى يجب إيلاء اهتمام إضافي لنشاط الحفارات البالغة؟',
              ps: 'د بالغو سوري کوونکو فعالیت ته باید کله ډېر پام وشي؟',
            },
            options: {
              en: ['December to February', 'Late March to September', 'All year equally'],
              ur: ['دسمبر سے فروری تک', 'مارچ کے آخر سے ستمبر تک', 'پورا سال یکساں طور پر'],
              ar: ['من ديسمبر إلى فبراير', 'من أواخر مارس إلى سبتمبر', 'طوال السنة بالتساوي'],
              ps: ['د دسمبر نه تر فبروري', 'د مارچ له وروستیو نه تر سپتمبر', 'ټول کال په یو ډول'],
            },
            correctIndex: 1,
          },
          {
            id: 'q1-4',
            question: {
              en: 'Shot-Hole Disease becomes more serious under which condition?',
              ur: 'شاٹ ہول بیماری کس حالت میں زیادہ سنگین ہو جاتی ہے؟',
              ar: 'متى يزداد مرض الثقوب الصغيرة خطورة؟',
              ps: 'د سورو ناروغي په کومو شرایطو کې نوره جدي کېږي؟',
            },
            options: {
              en: ['Dry, sunny weather', 'Rainy conditions', 'Cold winters'],
              ur: ['خشک، دھوپ والا موسم', 'بارش کی حالت', 'سرد سردیاں'],
              ar: ['الطقس الجاف المشمس', 'الظروف الممطرة', 'الشتاء البارد'],
              ps: ['وچ، لمريز هوا', 'د باران شرایط', 'یخ ژمی'],
            },
            correctIndex: 1,
          },
          {
            id: 'q1-5',
            question: {
              en: 'For Apricot Limb Dieback, when is pruning recommended?',
              ur: 'خوبانی کی شاخ سوکھنے کے لیے کانٹ چھانٹ کب کی سفارش کی جاتی ہے؟',
              ar: 'بالنسبة لموت أطراف أغصان المشمش، متى يوصى بالتقليم؟',
              ps: 'د زردالو د څانګو وچېدو لپاره، پرې کول کله وړاندیز کېږي؟',
            },
            options: {
              en: ['January–February', 'July–August', 'October–November'],
              ur: ['جنوری–فروری', 'جولائی–اگست', 'اکتوبر–نومبر'],
              ar: ['يناير–فبراير', 'يوليو–أغسطس', 'أكتوبر–نوفمبر'],
              ps: ['جنوري–فبروري', 'جولای–اګست', 'اکتوبر–نومبر'],
            },
            correctIndex: 1,
          },
          {
            id: 'q1-6',
            question: {
              en: 'Which of these is NOT a part of the tree that borers attack?',
              ur: 'ان میں سے کون سا حصہ درخت کا وہ حصہ نہیں جس پر بورر حملہ کرتے ہیں؟',
              ar: 'أي مما يلي ليس جزءًا من الشجرة تهاجمه الحفارات؟',
              ps: 'له دې نه کوم یو د ونې هغه برخه نه ده چې سوري کوونکي یې برید کوي؟',
            },
            options: {
              en: ['Cambium', 'Roots underground', 'Bark and cortex'],
              ur: ['کیمبیم', 'زیرِ زمین جڑیں', 'چھال اور کورٹیکس'],
              ar: ['الكامبيوم', 'الجذور تحت الأرض', 'اللحاء والقشرة'],
              ps: ['کېمبیم', 'د ځمکې لاندې ریښې', 'پوستکی او کورټېکس'],
            },
            correctIndex: 1,
          },
        ],
      },
    },
  ],
};

export function getCourseById(courseId) {
  for (const cropId of Object.keys(COURSES)) {
    const found = COURSES[cropId].find((c) => c.id === courseId);
    if (found) return { course: found, cropId };
  }
  return null;
}

export function getLessonById(courseId, lessonId) {
  const result = getCourseById(courseId);
  if (!result) return null;
  return result.course.lessons.find((l) => l.id === lessonId) || null;
}
