/* ==========================================================================
   Данные портфолио Даниила Ющенко
   Чтобы добавить/изменить видео или заменить ссылку на шоурил, правь этот файл.
   Если хочешь встроенный плеер VK прямо в окне: в VK Видео нажми
   «Поделиться → Код для вставки», скопируй src="..." (с параметром &hash=...)
   и вставь в поле embedUrl нужного проекта.
   ========================================================================== */

const SHOWREEL = {
  title: 'Шоурил — Даниил Ющенко',
  category: 'SHOWREEL · ПОЛНЫЙ ЦИКЛ',
  thumb: 'assets/thumbs/bosfor-2024.jpg',
  platform: 'Google Диске',
  description:
    'Подборка лучших кадров, динамичного монтажа и цветокоррекции. Нажми на плеер, чтобы открыть шоурил в полном качестве.',
  embedUrl: null,
  externalUrl: 'https://drive.google.com/file/d/1dwYtj6i6F3vdepGsB2UMEflEMGWMrvRk/view?usp=drive_link',
};

const CATEGORIES = [
  { id: 'all', label: 'Все работы' },
  { id: 'films', label: 'Фильмы' },
  { id: 'promo', label: 'Промо' },
  { id: 'reportage', label: 'Репортаж' },
  { id: 'sport', label: 'Спорт и события' },
  { id: 'realestate', label: 'Недвижимость' },
];

const PROJECTS = [
  // 1. Отчётные и имиджевые фильмы
  {
    id: 'bosfor-2024',
    title: 'ЗМТП «БОСФОР» 2024 — Турецкая Республика',
    category: 'films',
    categoryLabel: 'Отчётный фильм',
    thumb: 'assets/thumbs/bosfor-2024.jpg',
    description:
      'Отчётный фильм о деятельности студенческих отрядов за рубежом. Полный цикл: сценарий, съёмка, монтаж, цветокоррекция и звук.',
    software: 'Adobe Premiere Pro',
    platform: 'VK Видео',
    embedUrl: null,
    externalUrl: 'https://vkvideo.ru/video-167484846_456239072',
  },

  // 2. Промо-ролики и агитация
  {
    id: 'slet-mephi-2024',
    title: 'Слёт СО НИЯУ МИФИ 2024',
    category: 'promo',
    categoryLabel: 'Промо-ролик',
    thumb: 'assets/thumbs/slet-mephi-2024.jpg',
    description:
      'Динамичный промо-ролик студенческого движения (08.11.2024 – 10.11.2024). Монтаж, графика и ритмичная работа с музыкой.',
    software: 'Full Cycle',
    platform: 'VK Видео',
    embedUrl: null,
    externalUrl: 'https://vkvideo.ru/video-87183594_456239137',
  },
  {
    id: 'kraken-2026',
    title: 'Набор кандидатов 2026 — СПуО «Кракен»',
    category: 'promo',
    categoryLabel: 'Рекламный ролик',
    thumb: 'assets/thumbs/kraken-2026.jpg',
    description:
      'Рекламный видеоролик СПуО «Кракен» им. Н. А. Доллежаля в рамках кампании по набору кандидатов в 2026 году.',
    software: 'Full Cycle',
    platform: 'VK Видео',
    embedUrl: null,
    externalUrl: 'https://vk.com/video-234773706_456239030',
  },

  // 3. Репортажная съёмка мероприятий
  {
    id: 'zaselilis-2024',
    title: 'Заселились 2024 — Репортаж Пресс-службы ОСО',
    category: 'reportage',
    categoryLabel: 'Репортаж',
    thumb: 'assets/thumbs/zaselilis-2024.jpg',
    description:
      'Репортажная съёмка квеста «Заселились 2024»: работа в динамике, фиксация ключевых моментов и интервью с участниками.',
    software: 'Репортаж · Монтаж',
    platform: 'VK Видео',
    embedUrl: null,
    externalUrl: 'https://vkvideo.ru/video-58421306_456239274',
  },
  {
    id: 'osoznaet-2024',
    title: 'ОСОзнаёт! — Дайджест событий',
    category: 'reportage',
    categoryLabel: 'Репортаж',
    thumb: 'assets/thumbs/osoznaet-2024.jpg',
    description:
      'Встреча любителей аниме, настольные игры, День мифической тыквы и Математические бои — репортаж с нескольких площадок.',
    software: 'Репортаж · Монтаж',
    platform: 'VK Видео',
    embedUrl: null,
    externalUrl: 'https://vkvideo.ru/video-58421306_456239295',
  },

  // 4. Спортивные и благотворительные события
  {
    id: 'savvin-cup-volleyball',
    title: 'Финал Кубка 80-летия Победы памяти В. И. Саввина',
    category: 'sport',
    categoryLabel: 'Спорт',
    thumb: 'assets/thumbs/savvin-cup-volleyball.jpg',
    description:
      'Два игровых дня волейбольного финала с участием «Белогорья», «Зенита-Казань» и «Зенита» (Санкт-Петербург). Динамика, эмоции, интервью.',
    software: 'Спортивный репортаж',
    platform: 'VK Видео',
    embedUrl: null,
    externalUrl: 'https://vkvideo.ru/video-28989791_456240597?sh=4',
  },
  {
    id: 'chaika-cup',
    title: 'Фестиваль плавания «Чайка CUP»',
    category: 'sport',
    categoryLabel: 'Спорт',
    thumb: 'assets/thumbs/chaika-cup.jpg',
    description:
      'Отчётный ролик о празднике спорта: эмоциональные кадры, интервью и работа со звуком на площадке.',
    software: 'Съёмка · Монтаж',
    platform: 'VK Видео',
    embedUrl: null,
    externalUrl: 'https://vkvideo.ru/video-51893903_456239395?sh=4',
  },
  {
    id: 'ot-serdca-k-serdcu',
    title: 'Благотворительный фестиваль «От Сердца к Сердцу»',
    category: 'sport',
    categoryLabel: 'Событие / Интервью',
    thumb: 'assets/thumbs/ot-serdca-k-serdcu.jpg',
    description:
      'Формат «Вопрос-ответ» с участниками благотворительного фестиваля: живые эмоции и чистый звук на площадке.',
    software: 'Интервью · Монтаж',
    platform: 'VK Видео',
    embedUrl: null,
    externalUrl: 'https://vkvideo.ru/video-36182074_456239115',
  },
  {
    id: 'davidova-pustyn',
    title: 'Добровольцы Союза Маринс Групп в Давидовой пустыни',
    category: 'sport',
    categoryLabel: 'Репортаж / Событие',
    thumb: 'assets/thumbs/davidova-pustyn.jpg',
    description:
      'Репортаж о подготовке Вознесенской Давидовой пустыни к 510-летию обители и работе волонтёров.',
    software: 'Съёмка · Монтаж',
    platform: 'VK Видео',
    embedUrl: null,
    externalUrl: 'https://vkvideo.ru/video-28989791_456240566?sh=4',
  },

  // 5. Недвижимость / отдел рекламы коттеджных посёлков
  {
    id: 'yuzhnye-ozera-3',
    title: 'КП «Южные озёра 3» — Ход строительства',
    category: 'realestate',
    categoryLabel: 'Недвижимость',
    thumb: 'assets/thumbs/yuzhnye-ozera-3.jpg',
    description:
      'Коммерческий отчётный ролик для отдела рекламы коттеджных посёлков: динамика строительства (июнь–август 2025).',
    software: 'Рекламный контент',
    platform: 'VK Видео',
    embedUrl: null,
    externalUrl: 'https://vkvideo.ru/video-137285762_456239105?sh=4',
  },
  {
    id: 'chereshnevy-les-alice',
    title: '«Алиса в стране чудес» в посёлке «Черешневый лес»',
    category: 'realestate',
    categoryLabel: 'Недвижимость / Ивент',
    thumb: 'assets/thumbs/chereshnevy-les-alice.jpg',
    description:
      'Атмосферный ролик с семейного праздника для жителей и гостей коттеджного посёлка.',
    software: 'Ивент · Монтаж',
    platform: 'VK Видео',
    embedUrl: null,
    externalUrl: 'https://vkvideo.ru/video-137285762_456239103?sh=4',
  },
  {
    id: 'chereshnevy-les-review',
    title: 'Отзыв жительницы посёлка «Черешневый лес»',
    category: 'realestate',
    categoryLabel: 'Интервью / Реклама',
    thumb: 'assets/thumbs/chereshnevy-les-review.jpg',
    description:
      'Видеоотзыв для рекламного отдела: постановка интервью, работа со звуком и перебивками посёлка.',
    software: 'Интервью · Монтаж',
    platform: 'VK Видео',
    embedUrl: null,
    externalUrl: 'https://vkvideo.ru/video-137285762_456239104?sh=4',
  },
];

// Вертикальные форматы (VK Клипы и Instagram Reels)
const SHORT_VIDEOS = [
  {
    title: 'Промо-клип СПуО «Кракен»',
    subtitle: 'Динамичный вертикальный клип для агитационной кампании',
    platform: 'VK Клип',
    url: 'https://vk.com/clip-234773706_456239022',
  },
  {
    title: 'Спортивное событие — Reels #1',
    subtitle: 'Эмоциональные кадры и ритмичный монтаж',
    platform: 'Instagram Reels',
    url: 'https://www.instagram.com/reel/DJHVeJhMWSa/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
  },
  {
    title: 'Спортивное событие — Reels #2',
    subtitle: 'Атмосфера площадки и живые реакции',
    platform: 'Instagram Reels',
    url: 'https://www.instagram.com/reel/DJQ982Rtmsq/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
  },
  {
    title: 'Спортивное событие — Reels #3',
    subtitle: 'Репортажный вертикальный ролик',
    platform: 'Instagram Reels',
    url: 'https://www.instagram.com/reel/DJguX7sNjxi/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
  },
];
