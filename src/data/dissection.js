import content from '../content.json'

const mammalOrgans = content.mammals.organs
const amphibianOrgans = content.amphibians.organs
const fish = content.fish

const M = (id) => mammalOrgans.find((o) => o.id === id)
const A = (id) => amphibianOrgans.find((o) => o.id === id)
const T = (id) => {
  const o = A(id)
  return o ? o.text : ''
}

/** مختصات اندام‌ها روی بوم شبیه‌ساز (viewBox 400×340 برای موش و قورباغه، 400×220 برای ماهی) */
export const SUBJECTS = {
  mouse: {
    key: 'mouse',
    title: 'تشریح موش آزمایشگاهی',
    subtitle: 'نژاد سوری',
    viewBox: '0 0 400 340',
    genderToggle: true,
    steps: [
      {
        id: 'anesthesia',
        type: 'click',
        title: 'بیهوش کردن جانور',
        hint: content.mammals.dissectionIntro.split('سپس')[0].trim(),
        action: 'کتامین را تزریق کنید',
      },
      {
        id: 'pinning',
        type: 'click',
        title: 'خوابانیدن و سنجاق زدن',
        hint: 'جانور را به پشت روی سینی تشریح قرار دهید؛ دست‌ها و پاها را به طرفین بکشید و به هر کدام سنجاق بزنید.',
        action: 'دست و پاها را میخکوب کنید',
      },
      {
        id: 'skinCut',
        type: 'cut',
        title: 'برش پوست در خط میانی',
        hint: 'با قیچی پوست را کمی بالاتر از سوراخ ادراری (ماده) و سوراخ ادراری-تناسلی (نر) در سطح میانی تا زیر چانه برش بزنید.',
        paths: ['M200 88 L200 276'],
      },
      {
        id: 'crossCuts',
        type: 'cut',
        title: 'دو شکاف عرضی',
        hint: 'دو شکاف عرضی عمود بر شکاف اول در محل اندام‌های جلویی و عقبی ایجاد کنید.',
        paths: ['M148 132 L252 132', 'M150 240 L250 240'],
      },
      {
        id: 'skinReflect',
        type: 'click',
        title: 'جدا کردن پوست',
        hint: 'لبه آزاد پوست را از عضلات جدا کنید و در کنار سنجاق بزنید.',
        action: 'لبه پوست را برگردانید',
      },
      {
        id: 'muscleCut',
        type: 'cut',
        title: 'برش عضلات',
        hint: 'از انتهای بدن برش عرضی در عضلات ایجاد کنید و سپس در امتداد خط میانی شکم تا زیر قفسه سینه شکافی در عضلات ایجاد کنید.',
        paths: ['M200 280 L200 152'],
      },
    ],
    organs: [
      { id: 'trachea', x: 168, y: 40, r: 8, ...pick(M('trachea')) },
      { id: 'larynx', x: 168, y: 60, r: 7, ...pick(M('larynx')) },
      { id: 'thyroid', x: 190, y: 56, r: 7, ...pick(M('thyroid')) },
      { id: 'esophagus', x: 200, y: 84, r: 7, ...pick(M('esophagus')) },
      { id: 'heart', x: 170, y: 100, r: 11, ...pick(M('heart')) },
      { id: 'pericard', x: 146, y: 108, r: 8, ...pick(M('pericard')) },
      { id: 'aorta', x: 200, y: 116, r: 8, ...pick(M('aorta')) },
      { id: 'carotid', x: 224, y: 96, r: 7, ...pick(M('carotid')) },
      { id: 'venaCava', x: 138, y: 92, r: 7, ...pick(M('venaCava')) },
      { id: 'liver', x: 152, y: 148, r: 14, ...pick(M('liver')) },
      { id: 'stomach', x: 218, y: 138, r: 11, ...pick(M('stomach')) },
      { id: 'spleen', x: 248, y: 152, r: 8, ...pick(M('spleen')) },
      { id: 'pancreas', x: 212, y: 172, r: 8, ...pick(M('pancreas')) },
      { id: 'smallIntestine', x: 176, y: 206, r: 12, ...pick(M('smallIntestine')) },
      { id: 'cecum', x: 242, y: 200, r: 8, ...pick(M('cecum')) },
      { id: 'colon', x: 220, y: 226, r: 8, ...pick(M('colon')) },
      { id: 'rectum', x: 196, y: 248, r: 7, ...pick(M('rectum')) },
      { id: 'kidneys', x: 266, y: 184, r: 10, ...pick(M('kidneys')) },
      { id: 'bladder', x: 178, y: 262, r: 8, ...pick(M('bladder')) },
      { id: 'testis', x: 212, y: 282, r: 8, gender: 'male', ...pick(M('testis')) },
      { id: 'epididymis', x: 238, y: 284, r: 7, gender: 'male', ...pick(M('epididymis')) },
      { id: 'scrotum', x: 224, y: 300, r: 8, gender: 'male', ...pick(M('scrotum')) },
      { id: 'ovary', x: 264, y: 214, r: 8, gender: 'female', ...pick(M('ovary')) },
      { id: 'oviduct', x: 246, y: 232, r: 7, gender: 'female', ...pick(M('oviduct')) },
      { id: 'uterus', x: 218, y: 250, r: 9, gender: 'female', ...pick(M('uterus')) },
      { id: 'vagina', x: 208, y: 268, r: 6, gender: 'female', ...pick(M('vagina')) },
    ],
  },

  frog: {
    key: 'frog',
    title: 'تشریح قورباغه',
    subtitle: 'اندام‌های داخلی',
    viewBox: '0 0 400 340',
    genderToggle: true,
    genericSteps: true,
    steps: [
      { id: 'anesthesia', type: 'click', title: 'بیهوش کردن', hint: 'راهنمای کلی؛ در جزوه نیست', action: 'بیهوش کنید' },
      { id: 'pinning', type: 'click', title: 'سنجاق زدن', hint: 'راهنمای کلی؛ در جزوه نیست', action: 'سنجاق بزنید' },
      { id: 'skinCut', type: 'cut', title: 'برش پوست شکم', hint: 'راهنمای کلی؛ در جزوه نیست', paths: ['M200 110 L200 258'] },
      { id: 'muscleCut', type: 'cut', title: 'برش عضلات و باز کردن حفره', hint: 'راهنمای کلی؛ در جزوه نیست', paths: ['M156 186 L244 186'] },
    ],
    organs: [
      { id: 'mouth', x: 200, y: 56, r: 7, label: 'دهان', group: 'گوارش', text: T('digestive') },
      { id: 'esophagus', x: 200, y: 86, r: 7, label: 'مری', group: 'گوارش', text: T('digestive') },
      { id: 'liver', x: 158, y: 118, r: 12, label: 'جگر و کیسه صفرا', group: 'گوارش', text: T('digestive') },
      { id: 'stomach', x: 240, y: 118, r: 10, label: 'معده', group: 'گوارش', text: T('digestive') },
      { id: 'pancreas', x: 250, y: 148, r: 8, label: 'پانکراس', group: 'گوارش', text: T('digestive') },
      { id: 'smallIntestine', x: 206, y: 158, r: 11, label: 'روده کوچک', group: 'گوارش', text: T('digestive') },
      { id: 'spleen', x: 262, y: 170, r: 8, label: 'طحال', group: 'گوارش', text: T('digestive') },
      { id: 'fatBodies', x: 148, y: 146, r: 9, label: 'اجسام چربی', group: 'گوارش', text: T('digestive') },
      { id: 'peritoneum', x: 164, y: 186, r: 8, label: 'پریتون (روده‌بند)', group: 'گوارش', text: T('digestive') },
      { id: 'cloaca', x: 200, y: 232, r: 8, label: 'کلوآک (بالوعه)', group: 'گوارش', text: T('digestive') },
      { id: 'heart', x: 200, y: 126, r: 10, label: 'قلب', group: 'گردش خون', text: T('heart') },
      { id: 'pericard', x: 200, y: 106, r: 8, label: 'پریکارد', group: 'گردش خون', text: T('heart') },
      { id: 'sinus', x: 222, y: 128, r: 7, label: 'سینوس سیاهرگی', group: 'گردش خون', text: T('heart') },
      { id: 'lungs', x: 138, y: 96, r: 10, label: 'شش‌ها', group: 'تنفس', text: T('respiratory') },
      { id: 'kidneys', x: 270, y: 146, r: 10, label: 'کلیه‌ها', group: 'ادراری', text: T('excretory') },
      { id: 'adrenal', x: 288, y: 122, r: 7, label: 'غدد فوق‌کلیه', group: 'ادراری', text: T('excretory') },
      { id: 'ureter', x: 250, y: 186, r: 7, label: 'میزنای', group: 'ادراری', text: T('excretory') },
      { id: 'bladder', x: 214, y: 212, r: 8, label: 'مثانه', group: 'ادراری', text: T('excretory') },
      { id: 'testis', x: 232, y: 196, r: 8, gender: 'male', label: 'بیضه‌ها', group: 'تناسلی نر', text: T('reproMale') },
      { id: 'bidder', x: 250, y: 210, r: 7, gender: 'male', label: 'اندام بیدر', group: 'تناسلی نر', text: T('reproMale') },
      { id: 'efferent', x: 246, y: 176, r: 6, gender: 'male', label: 'مجاری وابران', group: 'تناسلی نر', text: T('reproMale') },
      { id: 'ovary', x: 236, y: 196, r: 9, gender: 'female', label: 'تخمدان‌ها', group: 'تناسلی ماده', text: T('reproFemale') },
      { id: 'oviduct', x: 216, y: 182, r: 8, gender: 'female', label: 'اویدوکت', group: 'تناسلی ماده', text: T('reproFemale') },
      { id: 'fallopian', x: 258, y: 214, r: 7, gender: 'female', label: 'شیپور فالوب', group: 'تناسلی ماده', text: T('reproFemale') },
    ],
  },

  fish: {
    key: 'fish',
    title: 'تشریح ماهی (قزل‌آلا)',
    subtitle: 'اندام‌های داخلی',
    viewBox: '0 0 400 240',
    genderToggle: false,
    steps: [
      { id: 'anesthesia', type: 'click', title: 'بیهوش کردن', hint: 'راهنمای کلی؛ در جزوه نیست', action: 'بیهوش کنید' },
      { id: 'skinCut', type: 'cut', title: 'برش شکمی', hint: 'راهنمای کلی؛ در جزوه نیست', paths: ['M110 148 L250 148'] },
      { id: 'openBody', type: 'click', title: 'باز کردن حفره بدن', hint: 'راهنمای کلی؛ در جزوه نیست', action: 'حفره را باز کنید' },
    ],
    organs: [
      { id: 'brain', x: 62, y: 92, r: 8, label: 'مغز', group: 'عصبی', text: 'مغز ماهی اندام عصبی مرکزی است؛ شکل شماتیک جزوه ساختارهای مغزی ماهی را نشان می‌دهد.' },
      { id: 'mouth', x: 40, y: 120, r: 7, label: 'دهان', group: 'گوارش', text: fish.digestText },
      { id: 'gills', x: 92, y: 104, r: 10, label: 'آبشش', group: 'تنفس', text: fish.respirationText },
      { id: 'esophagus', x: 128, y: 108, r: 7, label: 'مری', group: 'گوارش', text: fish.digestText },
      { id: 'stomach', x: 160, y: 104, r: 10, label: 'معده', group: 'گوارش', text: fish.digestText },
      { id: 'pyloric', x: 176, y: 126, r: 7, label: 'زوائد پیلوریک', group: 'گوارش', text: fish.digestText },
      { id: 'liver', x: 148, y: 142, r: 10, label: 'کبد', group: 'گوارش', text: fish.digestText },
      { id: 'gallbladder', x: 166, y: 150, r: 6, label: 'کیسه صفرا', group: 'گوارش', text: fish.digestText },
      { id: 'spleen', x: 186, y: 148, r: 7, label: 'طحال', group: 'گوارش', text: fish.digestText },
      { id: 'intestine', x: 210, y: 132, r: 10, label: 'روده', group: 'گوارش', text: fish.digestText },
      { id: 'anus', x: 258, y: 140, r: 6, label: 'مخرج', group: 'گوارش', text: fish.digestText },
      { id: 'heart', x: 116, y: 138, r: 9, label: 'قلب دوحفره‌ای', group: 'گردش خون', text: fish.circulationText },
      { id: 'swimBladder', x: 196, y: 92, r: 11, label: 'کیسه شنا', group: 'تنفسی/تعادل', text: fish.swimBladderText },
      { id: 'kidney', x: 236, y: 100, r: 9, label: 'کلیه‌ها', group: 'ادراری', text: fish.excretoryText },
      { id: 'gonad', x: 224, y: 156, r: 9, label: 'بیضه / تخمدان', group: 'تناسلی', text: fish.reproItems.join(' ') },
    ],
  },
}

function pick(o) {
  return { label: o.label, group: o.group, text: o.text }
}

export const QUIZ_POOL = {
  mouse: ['liver', 'stomach', 'heart', 'kidneys', 'bladder', 'smallIntestine', 'spleen', 'pancreas', 'trachea', 'cecum', 'aorta', 'larynx'],
  frog: ['heart', 'liver', 'stomach', 'lungs', 'kidneys', 'bladder', 'smallIntestine', 'spleen', 'pericard', 'cloaca', 'pancreas', 'adrenal'],
  fish: ['heart', 'gills', 'swimBladder', 'liver', 'stomach', 'kidney', 'brain', 'intestine', 'spleen', 'gonad', 'pyloric', 'anus'],
}
