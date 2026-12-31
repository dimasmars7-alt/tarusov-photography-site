const photo = (file) => `https://static.tildacdn.com/${file}`;

const portfolio = {
  boat: {
    label: 'Катера и яхты',
    photos: [
      { src: photo('tild3637-3066-4161-b632-663236346439/_MG_4887.jpg'), alt: 'Белый катер Axopar на воде' },
      { src: 'assets/portfolio/boats/axopar-hull.png?v=2', alt: 'Деталь корпуса катера Axopar в ангаре' },
      { src: 'assets/portfolio/boats/axopar-rail-detail.png?v=2', alt: 'Полированная металлическая деталь катера Axopar' },
      { src: 'assets/portfolio/boats/axopar-verado-350.png?v=2', alt: 'Корма катера и подвесной мотор Verado 350' },
      { src: 'assets/portfolio/boats/boat-workshop-wide.jpg?v=2', alt: 'Катер на прицепе в мастерской' },
    ]
  },
  auto: {
    label: 'Автомобили',
    photos: [
      { src: photo('tild3632-3132-4034-b363-646130653636/_DSF5143.jpg'), alt: 'Автомобиль в городской локации' },
      { src: photo('tild3866-3833-4530-a532-623236333561/_DSF5153.jpg'), alt: 'Автомобиль на фотосъёмке' },
      { src: photo('tild3639-6666-4563-a433-346536633331/_DSF5155.jpg'), alt: 'Детали автомобиля' },
      { src: photo('tild6332-6431-4630-b064-313561353432/_DSF5136.jpg'), alt: 'Автомобиль на отражении в воде' },
      { src: photo('tild3765-3864-4331-b132-346239326235/lHiNmwHFAno.jpg'), alt: 'Автомобиль в движении на закате' },
      { src: photo('tild6466-3830-4139-a236-613336653962/1lLX4ycAG9M.jpg'), alt: 'Панель приборов автомобиля' },
      { src: photo('tild3136-3230-4831-b261-363639363732/CeLUNSvNUDI.jpg'), alt: 'Спортивный автомобиль в помещении' },
      { src: photo('tild3337-3230-4933-b035-393165376538/xTbJGylp5Hs.jpg'), alt: 'Детали салона автомобиля' }
    ]
  },
  walk: {
    label: 'Индивидуальные прогулки',
    photos: [
      { src: photo('tild3465-3231-4139-b530-333332393536/_HNmls7mlZA.jpg'), alt: 'Индивидуальный портрет на прогулке' },
      { src: photo('tild6166-3162-4161-b261-623235383336/_MG_6338.jpg'), alt: 'Портрет на городской прогулке' },
      { src: photo('tild6465-3033-4966-b565-343964613665/_MG_2903.jpg'), alt: 'Портрет у воды' },
      { src: photo('tild3165-3730-4466-b839-356233336463/_MG_2982.jpg'), alt: 'Портрет на пляже в закатном свете' }
    ]
  },
  business: {
    label: 'Коммерческие проекты',
    photos: [
      { src: photo('tild3965-3665-4634-b033-376162353232/5O2pWNFz5z4.jpg'), alt: 'Выступление на сцене, репортажная съёмка' },
      { src: photo('tild3861-3135-4530-a462-363836386266/Mk8VRk47ar-pxKPqJ9KP.jpg'), alt: 'Сцена и выступление, кадр из репортажной серии' },
      { src: photo('tild3139-6632-4430-a566-666531363330/-uqcLPkHOOY.jpg'), alt: 'Выступление, кадр из репортажной серии' },
      { src: photo('tild3662-3438-4130-b233-643334346638/NZ048WBV1ZY.jpg'), alt: 'Коммерческое мероприятие, кадр из репортажной серии' },
      { src: 'assets/portfolio/business/welder-repair.svg?v=1', alt: 'Мастер выполняет сварку металлической детали' }
    ]
  },
  studio: {
    label: 'Студийные фотосессии',
    photos: [
      { src: photo('tild3837-6462-4537-b335-383936306464/_DSF0858.jpg'), alt: 'Студийный портрет' },
      { src: photo('tild6138-3934-4933-b464-333764656134/_DSF0690.jpg'), alt: 'Портретная съёмка в студии' },
      { src: photo('tild6330-3765-4663-b136-653766333138/_DSF0777.jpg'), alt: 'Студийная фотосессия' }
    ]
  }
};

portfolio.featured = {
  label: 'Избранное',
  photos: [
    portfolio.boat.photos[0],
    portfolio.auto.photos[0],
    portfolio.walk.photos[0],
    portfolio.business.photos[0],
    portfolio.studio.photos[0],
    portfolio.boat.photos[1],
    portfolio.auto.photos[4],
    portfolio.walk.photos[2],
    portfolio.business.photos[1],
    portfolio.studio.photos[2]
  ]
};

const directionDetails = {
  boat: {
    title: 'Катера и яхты',
    lead: 'Фото- и видеосъёмка водной техники — у причала, в ангаре или на воде.',
    paragraphs: [
      'Показываю катер или яхту целиком и в деталях: силуэт и корпус, интерьер, отделку, оборудование и движение. Формат съёмки подбираю под задачу — для сайта, объявления о продаже, презентации проекта или социальных сетей.',
      'У каждой локации свои особенности. В ангаре важно аккуратно работать со светом и отражениями на корпусе и стёклах. На воде — выбрать ракурс и момент, чтобы передать движение, масштаб и атмосферу.'
    ],
    steps: [
      ['Обсуждаем задачу', 'Определяем цель съёмки, локацию и что важно показать.'],
      ['Выбираем формат', 'Фото, видео или оба формата вместе.'],
      ['Проводим съёмку', 'Снимаем катер или яхту у причала, в ангаре или на воде в зависимости от задачи.']
    ]
  },
  auto: {
    title: 'Автомобили',
    lead: 'Фото- и видеосъёмка для продажи, презентации, личного проекта или социальных сетей.',
    paragraphs: [
      'Показываю автомобиль целиком и через детали: линии кузова, оптику, интерьер и элементы, которые задают его характер. Локацию, свет и подачу подбираю под задачу съёмки и сам автомобиль.'
    ],
    steps: [
      ['Обсуждаем задачу', 'Определяем цель съёмки и особенности автомобиля, которые важно показать.'],
      ['Выбираем формат и локацию', 'Согласуем фото, видео или оба формата, а также место и настроение съёмки.'],
      ['Проводим съёмку', 'Создаём общие планы и кадры деталей, чтобы показать автомобиль выразительно и целостно.']
    ]
  },
  walk: {
    title: 'Индивидуальные прогулки',
    lead: 'Портретная съёмка в формате прогулки — в городе или на природе.',
    paragraphs: [
      'Подбираем место и настроение съёмки, чтобы фотографии отражали ваш характер. Снимаем естественные портреты, кадры в движении и фотографии с окружением.',
      'Во время съёмки я подсказываю простые позы и помогаю освоиться перед камерой. Маршрут и основные идеи обсуждаем заранее.'
    ],
    steps: [
      ['Обсуждаем идею', 'Определяем настроение и характер будущих фотографий.'],
      ['Подбираем место', 'Выбираем маршрут и локацию с учётом времени, окружения и желаемой атмосферы.'],
      ['Проводим съёмку', 'Гуляем, снимаем портреты и кадры в движении. По ходу подсказываю с позированием.']
    ]
  },
  business: {
    title: 'Коммерческие проекты',
    lead: 'Фото- и видеосъёмка для бизнеса, брендов и мероприятий.',
    paragraphs: [
      'Снимаю мероприятия в репортажном формате: передаю ключевые моменты, людей, атмосферу и детали события.',
      'Для бизнеса создаю фото- и видеоматериалы о продукте, команде, пространстве и рабочих процессах. Формат и визуальный подход подбираю под задачу проекта и площадки, где будут использоваться материалы — например, для сайта, социальных сетей или презентации.'
    ],
    steps: [
      ['Обсуждаем задачу', 'Определяем цель проекта, формат съёмки и важные моменты, которые нужно показать.'],
      ['Согласуем план', 'Выбираем фото, видео или оба формата, обсуждаем площадку, ключевые сцены и последовательность съёмки.'],
      ['Проводим съёмку', 'На мероприятии работаю в репортажном формате. Для бизнес-проекта снимаю согласованные сцены, продукт, команду, пространство и рабочие детали.']
    ]
  },
  studio: {
    title: 'Студийные фотосессии',
    lead: 'Студийный портрет, в котором свет, фон и образ работают на ваш замысел.',
    portfolioButton: 'Смотреть студийные фотографии',
    paragraphs: [
      'Перед съёмкой обсуждаем, какое настроение и впечатление должны передавать фотографии. Подбираем студию, фон и свет под задачу и выбранный образ.',
      'Во время фотосессии я помогаю с позированием и направляю процесс. Снимаем портреты, кадры в полный рост и детали образа — в пределах идеи, которую согласовали заранее.'
    ],
    steps: [
      ['Обсуждаем задачу', 'Определяем, для чего нужны фотографии и каким должен быть образ.'],
      ['Готовим съёмку', 'Согласуем студию, фон, свет и основные идеи фотосессии.'],
      ['Проводим фотосессию', 'Работаем с позированием, светом и разными планами, чтобы получить цельную серию кадров.']
    ]
  }
};



const services = {
  boat: {
    group: 'tech', label: 'Катера и яхты', price: 'от 8 000 ₽',
    summary: 'Катера и яхты для владельцев, верфей, сервисов, дилеров, проката и продажи. Показываю судно целиком и в деталях.',
    portfolio: 'boat', portfolioLabel: 'Примеры катеров и яхт', discussLabel: 'Обсудить съёмку катера',
    image: portfolio.boat.photos[0],
    details: [
      { title: 'Что входит', items: [
        'Обсуждение задачи и желаемого результата',
        'Помощь с выбором времени, маршрута и локации',
        'Съёмка продолжительностью до 1,5 часов',
        'Фотографии судна снаружи, деталей, оборудования и рабочего места капитана',
        '15 фотографий в авторской обработке',
        'Версии файлов для сайта, объявлений и социальных сетей',
        'Передача готовых материалов через онлайн-галерею'
      ] },
      { title: 'Возможные места съёмки', text: 'На стоянке или причале, в яхт-клубе, на производстве или в сервисе, во время движения по воде, при передаче катера владельцу или для объявления о продаже.' },
      { title: 'Дополнительно', text: 'Видео, вертикальный ролик, съёмка с другого судна, аэросъёмка, модели, сложный монтаж и выезд за пределы Санкт-Петербурга рассчитываются отдельно.' },
      { title: 'Стоимость', type: 'cost', text: 'Фотосъёмка — от 8 000 ₽. Итоговая цена зависит от локации, продолжительности, размера судна и выбранного формата.' },
      { title: 'Срок передачи', text: 'Если срок отдельно не указан, его согласуем индивидуально.' }
    ]
  },
  auto: {
    group: 'tech', label: 'Автомобильная съёмка', price: 'от 6 000 ₽',
    summary: 'Фотосъёмка автомобиля для портфолио, соцсетей, продажи, автоклуба или бизнеса. Помогаю выбрать локацию и подачу.',
    portfolio: 'auto', portfolioLabel: 'Примеры автомобильной съёмки', discussLabel: 'Обсудить съёмку автомобиля',
    image: portfolio.auto.photos[0],
    details: [
      { title: 'Что входит', items: [
        'Обсуждение идеи и желаемого результата',
        'Помощь с выбором подходящей локации',
        'Фотосъёмка продолжительностью до 1,5 часов',
        '15 фотографий в авторской цветокоррекции',
        'Ретушь выбранных кадров',
        'Фотографии в полном разрешении и версии для социальных сетей',
        'Передача готовых материалов через онлайн-галерею'
      ] },
      { title: 'Дополнительно', text: 'Динамичное видео или Reels, съёмка автомобиля в движении, дополнительные фотографии и выезд по Ленинградской области.' },
      { title: 'Стоимость', type: 'cost', text: 'Фотосъёмка — от 6 000 ₽. Итоговая цена зависит от задачи, локации, продолжительности и необходимости видеосъёмки.' },
      { title: 'Срок передачи', text: 'Согласуется индивидуально.' }
    ]
  },
  business: {
    group: 'business', label: 'Фото и видео для бизнеса', price: 'от 15 000 ₽',
    summary: 'Фото и видео продукта, команды, пространства или рабочего процесса. Формат подбирается под задачу проекта.',
    portfolio: 'business', portfolioLabel: 'Примеры фото и видео для бизнеса', discussLabel: 'Обсудить съёмку для бизнеса',
    image: portfolio.business.photos[0],
    details: [
      { title: 'Что входит', text: 'Предварительно обсуждаем задачу, площадку и то, какие материалы необходимы. Состав съёмки, количество фотографий и видео, монтаж и сроки согласуем до подтверждения заказа.' },
      { title: 'Стоимость', type: 'cost', text: 'От 15 000 ₽. Итоговая цена зависит от длительности, количества локаций и сцен, объёма фото и видео, монтажа, графики и срочности.' }
    ]
  },
  report: {
    group: 'business', label: 'Репортажная съёмка', price: 'от 14 000 ₽',
    summary: 'Репортаж мероприятий и рабочих процессов. Передаю атмосферу, эмоции и важные моменты без лишней постановки.',
    portfolio: 'business', portfolioLabel: 'Примеры репортажной съёмки', discussLabel: 'Обсудить репортаж',
    image: portfolio.business.photos[0],
    details: [
      { title: 'Для чего подходит', text: 'Концерты и выступления, конференции и деловые мероприятия, презентации и открытия, корпоративные и частные события, спортивные соревнования, производство и рабочие процессы.' },
      { title: 'Что входит', items: [
        'Предварительное обсуждение задачи и программы мероприятия',
        'Составление списка обязательных кадров',
        'Съёмка гостей и участников, спикеров, деталей и атмосферы',
        'Авторская цветокоррекция фотографий',
        'Базовая ретушь крупных портретов',
        'Фотографии в полном разрешении и версии для сайта и социальных сетей',
        'Передача готового материала через онлайн-галерею'
      ] },
      { title: 'Стоимость', type: 'cost', items: [
        'До 2 часов — 14 000 ₽',
        'Каждый следующий час — 6 000 ₽',
        'До 5 часов — 30 000 ₽',
        'Полный день до 8 часов — 45 000 ₽'
      ] },
      { title: 'Дополнительно', text: 'Готовые фотографии в день мероприятия, срочная обработка всего репортажа, короткое вертикальное видео, второй фотограф и выезд по Ленинградской области. Итоговая стоимость зависит от продолжительности, места проведения, сроков обработки и дополнительных задач.' },
      { title: 'Количество кадров и срок передачи', text: 'Согласуются индивидуально.' }
    ]
  },
  studio: {
    group: 'portraits', label: 'Студийная фотосессия', price: 'от 8 000 ₽',
    summary: 'Студийный портрет с профессиональным светом и помощью в образе и позировании. Для портфолио, соцсетей и контента.',
    portfolio: 'studio', portfolioLabel: 'Примеры студийной съёмки', discussLabel: 'Обсудить фотосессию',
    image: portfolio.studio.photos[0],
    details: [
      { title: 'Что входит', items: [
        'Консультация и обсуждение идеи',
        'Помощь с выбором студии и образа',
        'Подготовка референсов',
        'Съёмка продолжительностью до 1 часа',
        'Помощь с позированием во время съёмки',
        'Цветокоррекция удачных кадров',
        '10 фотографий в авторской обработке',
        'Передача готовых фотографий через онлайн-галерею'
      ] },
      { title: 'Стоимость и дополнительные расходы', type: 'cost', items: [
        'Работа фотографа — от 8 000 ₽',
        'Аренда студии оплачивается отдельно, в среднем 2 500–4 500 ₽ за час',
        'Услуги визажиста и стилиста оплачиваются отдельно'
      ] },
      { title: 'Срок и бронирование', text: 'Срок готовности — 7–10 дней. Для бронирования даты необходима предоплата 30%.' }
    ]
  },
  walk: {
    group: 'portraits', label: 'Индивидуальная фотосессия', price: 'от 5 000 ₽',
    summary: 'Индивидуальная фотосессия с помощью в идее, подборе образа и локации. Подсказываю, как естественно двигаться перед камерой.',
    portfolio: 'walk', portfolioLabel: 'Примеры индивидуальной съёмки', discussLabel: 'Обсудить фотосессию',
    image: portfolio.walk.photos[0],
    details: [
      { title: 'Что входит', items: [
        'Предварительная консультация',
        'Обсуждение идеи и желаемого настроения',
        'Помощь с выбором образа и локации',
        'Съёмка продолжительностью до 1 часа',
        'Помощь с позированием на протяжении всей съёмки',
        '15 фотографий в авторской цветокоррекции',
        'Детальная ретушь 5 выбранных кадров',
        'Фотографии в полном разрешении и версии для социальных сетей',
        'Передача готовых материалов через онлайн-галерею'
      ] },
      { title: 'Подходит для', text: 'Личного портфолио, социальных сетей, знакомств и личного бренда, подарка себе или близкому человеку, прогулочной или студийной съёмки.' },
      { title: 'Дополнительно оплачиваются', text: 'Аренда студии, услуги визажиста, дополнительные фотографии, срочная обработка и выезд за пределы Санкт-Петербурга.' },
      { title: 'Стоимость', type: 'cost', text: 'От 5 000 ₽.' },
      { title: 'Срок передачи', text: 'Согласуется индивидуально.' }
    ]
  }
};

let activeCategory = 'featured';
let activeIndex = 0;
const galleryTrack = document.querySelector('#gallery-track');
const galleryStage = document.querySelector('#gallery-stage');
const currentNumber = document.querySelector('#gallery-current');
const totalNumber = document.querySelector('#gallery-total');
const portfolioTitle = document.querySelector('#portfolio-title');
const motionPreference = window.matchMedia?.('(prefers-reduced-motion: reduce)');
let reducedMotion = Boolean(motionPreference?.matches);
const galleryElement = document.querySelector('.gallery');
const photoViewer = document.querySelector('#photo-viewer');
const viewerImage = document.querySelector('#viewer-image');
const viewerLabel = document.querySelector('#viewer-label');
const viewerCurrent = document.querySelector('#viewer-current');
const viewerTotal = document.querySelector('#viewer-total');
const viewerClose = document.querySelector('.viewer-close');
const viewerPrev = document.querySelector('.viewer-prev');
const viewerNext = document.querySelector('.viewer-next');

function fitGalleryCard(card, img, offset) {
  if (!img.naturalWidth || !img.naturalHeight) return;
  const stageWidth = galleryStage.clientWidth;
  const stageHeight = galleryStage.clientHeight;
  const isMobile = window.matchMedia('(max-width: 850px)').matches;
  const isCurrent = offset === 0;
  const ratio = img.naturalWidth / img.naturalHeight;
  const availableWidth = isMobile ? galleryTrack.clientWidth : stageWidth;
  const availableHeight = isMobile ? galleryTrack.clientHeight : stageHeight;
  const maxWidth = isCurrent
    ? (isMobile
      ? Math.max(150, Math.min(520, availableWidth - 28))
      : Math.max(180, Math.min(520, stageWidth - 220)))
    : Math.max(150, Math.min(320, availableWidth * (isMobile ? 0.8 : 0.3)));
  const maxHeight = isCurrent
    ? Math.max(200, Math.min(isMobile ? 330 : 365, availableHeight - 18))
    : Math.max(180, Math.min(isMobile ? 270 : 340, availableHeight - (isMobile ? 28 : 36)));
  const scale = Math.min(maxWidth / img.naturalWidth, maxHeight / img.naturalHeight);
  card.style.width = `${img.naturalWidth * scale}px`;
  card.style.height = `${img.naturalHeight * scale}px`;
  card.style.aspectRatio = `${img.naturalWidth} / ${img.naturalHeight}`;
  card.classList.toggle('landscape', ratio > 1);
}

function renderGallery(direction = 0) {
  const set = portfolio[activeCategory];
  const photos = set.photos;
  const total = photos.length;
  galleryTrack.replaceChildren();
  const slots = total === 1 ? [0] : [-2, -1, 0, 1, 2];
  slots.forEach((offset) => {
    const index = (activeIndex + offset + total) % total;
    const item = photos[index];
    const card = document.createElement('figure');
    card.className = `gallery-card ${offset === 0 ? 'current' : offset === -1 ? 'prev' : offset === 1 ? 'next' : offset < 0 ? 'far-prev' : 'far-next'}`;
    card.classList.add('gallery-entering');
    card.style.setProperty('--gallery-enter-x', `${direction * 18}px`);
    card.setAttribute('role', 'button');
    card.tabIndex = 0;
    card.setAttribute('aria-label', `Открыть фотографию «${item.alt}», кадр ${index + 1} из ${total}`);
    card.addEventListener('click', () => {
      if (Date.now() < suppressGalleryCardClickUntil) return;
      openPhoto(index);
    });
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openPhoto(index);
      }
    });
    if (total === 1) card.classList.add('current');
    const img = document.createElement('img');
    img.alt = item.alt;
    img.draggable = false;
    img.loading = 'lazy';
    img.decoding = 'async';
    const updateOrientation = () => fitGalleryCard(card, img, offset);
    const showCardImage = () => {
      if (img.complete && img.naturalWidth) updateOrientation();
      requestAnimationFrame(() => card.classList.remove('gallery-entering'));
    };
    img.addEventListener('load', showCardImage, { once: true });
    img.addEventListener('error', showCardImage, { once: true });
    card.append(img);
    galleryTrack.append(card);
    img.src = item.src;
    if (img.complete) showCardImage();
  });
  portfolioTitle.textContent = `Портфолио: ${set.label}`;
  galleryStage.setAttribute('aria-label', `Кадры направления «${set.label}». Используйте стрелки для переключения`);
  currentNumber.textContent = String(activeIndex + 1).padStart(2, '0');
  totalNumber.textContent = String(total).padStart(2, '0');
  document.querySelector('.gallery-prev').disabled = total < 2;
  document.querySelector('.gallery-next').disabled = total < 2;
}

let galleryResizeFrame = 0;
window.addEventListener('resize', () => {
  cancelAnimationFrame(galleryResizeFrame);
  galleryResizeFrame = requestAnimationFrame(() => {
    galleryTrack.querySelectorAll('.gallery-card').forEach((card) => {
      const img = card.querySelector('img');
      const offset = card.classList.contains('current') ? 0
        : card.classList.contains('prev') ? -1
        : card.classList.contains('next') ? 1
        : card.classList.contains('far-prev') ? -2 : 2;
      if (img) fitGalleryCard(card, img, offset);
    });
  });
}, { passive: true });

function moveGallery(direction, automatic = false) {
  const total = portfolio[activeCategory].photos.length;
  if (total < 2) return;
  activeIndex = (activeIndex + direction + total) % total;
  renderGallery(direction);
  if (!automatic) pauseFeaturedAutoplayForInteraction();
}

const directionDetail = document.querySelector('#direction-detail');
const directionTitle = directionDetail.querySelector('[data-direction-title]');
const directionLead = directionDetail.querySelector('[data-direction-lead]');
const directionCopy = directionDetail.querySelector('[data-direction-copy]');
const directionSteps = directionDetail.querySelector('[data-direction-steps]');
const directionActionLabels = {
  boat: { portfolio: 'Посмотреть съёмку катера', discuss: 'Обсудить съёмку катера' },
  auto: { portfolio: 'Посмотреть съёмку автомобиля', discuss: 'Обсудить съёмку автомобиля' },
  walk: { portfolio: 'Посмотреть индивидуальную съёмку', discuss: 'Обсудить индивидуальную съёмку' },
  business: { portfolio: 'Посмотреть коммерческие проекты', discuss: 'Обсудить съёмку для бизнеса' },
  studio: { portfolio: 'Посмотреть студийную съёмку', discuss: 'Обсудить студийную фотосессию' }
};
const directionButtons = [...document.querySelectorAll('[data-portfolio-category]')];

function renderDirectionDetail(category) {
  const detail = directionDetails[category];
  if (!detail) return;
  directionTitle.textContent = detail.title;
  directionLead.textContent = detail.lead;
  const actionLabels = directionActionLabels[category];
  directionDetail.querySelector('[data-scroll-direction-portfolio]').textContent = actionLabels.portfolio;
  directionDetail.querySelector('[data-open-contact-modal]').textContent = actionLabels.discuss;
  directionCopy.replaceChildren(...detail.paragraphs.map((text) => {
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    return paragraph;
  }));
  directionSteps.replaceChildren(...detail.steps.map(([title, description], index) => {
    const item = document.createElement('li');
    const number = document.createElement('span');
    number.className = 'direction-step-number';
    number.textContent = String(index + 1).padStart(2, '0');
    const content = document.createElement('div');
    const heading = document.createElement('h4');
    heading.textContent = title;
    const paragraph = document.createElement('p');
    paragraph.textContent = description;
    content.append(heading, paragraph);
    item.append(number, content);
    return item;
  }));
}

function setDirectionDetailOpen(isOpen) {
  directionDetail.classList.toggle('is-open', isOpen);
  directionDetail.setAttribute('aria-hidden', String(!isOpen));
  directionDetail.toggleAttribute('inert', !isOpen);
  directionButtons.forEach((button) => {
    button.setAttribute('aria-expanded', String(isOpen && button.dataset.portfolioCategory === activeCategory));
  });
}

directionButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const nextCategory = button.dataset.portfolioCategory;
    if (nextCategory === activeCategory) {
      setDirectionDetailOpen(!directionDetail.classList.contains('is-open'));
      return;
    }
    activeCategory = nextCategory;
    activeIndex = 0;
    directionButtons.forEach((item) => item.classList.toggle('is-active', item === button));
    renderDirectionDetail(nextCategory);
    setDirectionDetailOpen(true);
    renderGallery();
    updateFeaturedAutoplay();
  });
});

document.querySelector('[data-scroll-direction-portfolio]').addEventListener('click', (event) => {
  event.preventDefault();
  renderGallery();
  updateFeaturedAutoplay();
  document.querySelector('#portfolio').scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
});

document.querySelector('.gallery-prev').addEventListener('click', () => moveGallery(-1));
document.querySelector('.gallery-next').addEventListener('click', () => moveGallery(1));
galleryStage.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') moveGallery(-1);
  if (event.key === 'ArrowRight') moveGallery(1);
});
let swipeStart = null;
let suppressGalleryCardClickUntil = 0;
galleryStage.addEventListener('pointerdown', (event) => { swipeStart = event.clientX; });
galleryStage.addEventListener('pointerup', (event) => {
  if (swipeStart === null) return;
  const delta = event.clientX - swipeStart;
  if (Math.abs(delta) > 48) {
    suppressGalleryCardClickUntil = Date.now() + 450;
    moveGallery(delta < 0 ? 1 : -1);
  }
  swipeStart = null;
});
galleryStage.addEventListener('pointercancel', () => { swipeStart = null; });
document.querySelectorAll('[data-portfolio-category]').forEach((item) => item.classList.remove('is-active'));
renderGallery();

let viewerIdleTimer = 0;
let viewerSwipeStart = null;
let suppressViewerBackdropClick = false;
function showViewerControls() {
  photoViewer.classList.remove('controls-hidden');
  clearTimeout(viewerIdleTimer);
  if (photoViewer.open) viewerIdleTimer = window.setTimeout(() => photoViewer.classList.add('controls-hidden'), 2600);
}

function positionViewerArrows() {
  if (!photoViewer.open || !viewerImage.naturalWidth) return;
  const imageBounds = viewerImage.getBoundingClientRect();
  const viewerWidth = photoViewer.clientWidth;
  const prevWidth = viewerPrev.getBoundingClientRect().width || 48;
  const nextWidth = viewerNext.getBoundingClientRect().width || 48;
  const gap = Math.min(40, Math.max(24, viewerWidth * 0.025));
  const edgeInset = window.matchMedia('(max-width: 600px)').matches ? 10 : 16;
  const leftSpace = imageBounds.left;
  const rightSpace = viewerWidth - imageBounds.right;
  const left = leftSpace >= prevWidth + gap + edgeInset
    ? imageBounds.left - gap - prevWidth
    : edgeInset;
  const right = rightSpace >= nextWidth + gap + edgeInset
    ? viewerWidth - imageBounds.right - gap - nextWidth
    : edgeInset;
  viewerPrev.style.left = `${Math.round(left)}px`;
  viewerNext.style.right = `${Math.round(right)}px`;
}

window.addEventListener('resize', positionViewerArrows, { passive: true });
window.visualViewport?.addEventListener('resize', positionViewerArrows, { passive: true });

function updateViewerPhoto(direction = 0) {
  const set = portfolio[activeCategory];
  const photo = set.photos[activeIndex];
  viewerImage.alt = photo.alt;
  viewerLabel.textContent = set.label;
  viewerCurrent.textContent = String(activeIndex + 1).padStart(2, '0');
  viewerTotal.textContent = String(set.photos.length).padStart(2, '0');
  viewerImage.style.setProperty('--viewer-enter-x', direction === 0 ? '0px' : `${direction * 22}px`);
  viewerImage.classList.add('is-changing');
  const finishTransition = () => requestAnimationFrame(() => {
    viewerImage.classList.remove('is-changing');
    positionViewerArrows();
  });
  viewerImage.onload = finishTransition;
  viewerImage.onerror = finishTransition;
  viewerImage.src = photo.src;
  if (viewerImage.complete && viewerImage.naturalWidth) finishTransition();
}

function openPhoto(index) {
  activeIndex = index;
  renderGallery();
  photoViewer.showModal();
  updateViewerPhoto(0);
  showViewerControls();
  updateFeaturedAutoplay();
  viewerClose.focus({ preventScroll: true });
}

function changeViewerPhoto(direction) {
  const total = portfolio[activeCategory].photos.length;
  if (!total) return;
  activeIndex = (activeIndex + direction + total) % total;
  renderGallery(direction);
  updateViewerPhoto(direction);
  showViewerControls();
  pauseFeaturedAutoplayForInteraction();
}

viewerClose.addEventListener('click', () => photoViewer.close());
viewerPrev.addEventListener('click', () => changeViewerPhoto(-1));
viewerNext.addEventListener('click', () => changeViewerPhoto(1));
photoViewer.addEventListener('click', (event) => {
  if (event.target !== photoViewer) return;
  if (suppressViewerBackdropClick) {
    suppressViewerBackdropClick = false;
    return;
  }
  photoViewer.close();
});
photoViewer.addEventListener('close', () => {
  clearTimeout(viewerIdleTimer);
  photoViewer.classList.remove('controls-hidden');
  pauseFeaturedAutoplayForInteraction();
  updateFeaturedAutoplay();
});
photoViewer.addEventListener('pointermove', showViewerControls);
photoViewer.addEventListener('pointerdown', (event) => {
  showViewerControls();
  viewerSwipeStart = { x: event.clientX, y: event.clientY };
});
photoViewer.addEventListener('pointerup', (event) => {
  if (!viewerSwipeStart) return;
  const dx = event.clientX - viewerSwipeStart.x;
  const dy = event.clientY - viewerSwipeStart.y;
  viewerSwipeStart = null;
  if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
    suppressViewerBackdropClick = true;
    window.setTimeout(() => { suppressViewerBackdropClick = false; }, 250);
    changeViewerPhoto(dx < 0 ? 1 : -1);
  }
});
photoViewer.addEventListener('pointercancel', () => { viewerSwipeStart = null; });
photoViewer.addEventListener('keydown', (event) => {
  showViewerControls();
  if (event.key === 'ArrowLeft') {
    event.preventDefault();
    changeViewerPhoto(-1);
  } else if (event.key === 'ArrowRight') {
    event.preventDefault();
    changeViewerPhoto(1);
  }
});

let featuredAutoplayTimer = 0;
let galleryVisible = false;
let galleryHovered = false;
let galleryFocused = false;
let galleryTouching = false;
let manualAutoplayPauseUntil = 0;
function stopFeaturedAutoplay() {
  clearTimeout(featuredAutoplayTimer);
  featuredAutoplayTimer = 0;
}
function updateFeaturedAutoplay() {
  stopFeaturedAutoplay();
  if (activeCategory !== 'featured' || reducedMotion || !galleryVisible || galleryHovered || galleryFocused || galleryTouching || photoViewer.open || document.hidden) return;
  const pauseRemaining = manualAutoplayPauseUntil - Date.now();
  if (pauseRemaining > 0) {
    featuredAutoplayTimer = window.setTimeout(() => {
      manualAutoplayPauseUntil = 0;
      updateFeaturedAutoplay();
    }, pauseRemaining);
    return;
  }
  featuredAutoplayTimer = window.setTimeout(() => {
    featuredAutoplayTimer = 0;
    if (activeCategory !== 'featured' || reducedMotion || photoViewer.open || galleryHovered || galleryFocused || galleryTouching || document.hidden) return;
    moveGallery(1, true);
    updateFeaturedAutoplay();
  }, 5000);
}
function pauseFeaturedAutoplayForInteraction() {
  manualAutoplayPauseUntil = Date.now() + 5000;
  updateFeaturedAutoplay();
}
galleryElement.addEventListener('mouseenter', () => { galleryHovered = true; updateFeaturedAutoplay(); });
galleryElement.addEventListener('mouseleave', () => { galleryHovered = false; updateFeaturedAutoplay(); });
galleryElement.addEventListener('focusin', () => { galleryFocused = true; updateFeaturedAutoplay(); });
galleryElement.addEventListener('focusout', (event) => {
  if (!galleryElement.contains(event.relatedTarget)) {
    galleryFocused = false;
    updateFeaturedAutoplay();
  }
});
galleryElement.addEventListener('pointerdown', (event) => {
  if (event.pointerType === 'touch') {
    galleryTouching = true;
    updateFeaturedAutoplay();
  }
});
galleryElement.addEventListener('pointerup', (event) => {
  if (event.pointerType === 'touch') {
    galleryTouching = false;
    pauseFeaturedAutoplayForInteraction();
  }
});
galleryElement.addEventListener('pointercancel', () => {
  galleryTouching = false;
  updateFeaturedAutoplay();
});
document.addEventListener('visibilitychange', updateFeaturedAutoplay);
if (motionPreference?.addEventListener) {
  motionPreference.addEventListener('change', (event) => {
    reducedMotion = event.matches;
    updateFeaturedAutoplay();
  });
}
if ('IntersectionObserver' in window) {
  const galleryVisibilityObserver = new IntersectionObserver((entries) => {
    galleryVisible = entries.some((entry) => entry.isIntersecting);
    updateFeaturedAutoplay();
  }, { threshold: 0.2 });
  galleryVisibilityObserver.observe(galleryElement);
} else {
  galleryVisible = true;
  updateFeaturedAutoplay();
}

const serviceTabContent = {
boat:{
format:[{title:'Формат',hideTitle:true,rows:[
{icon:'people',label:'Для кого',text:'Владельцы, верфи, сервисы, дилеры, прокат и продажа водной техники.'},
{icon:'location',label:'Где проходит',text:'На стоянке, причале, в яхт-клубе, на производстве, в сервисе или во время движения по воде.'}
]}],
composition:[{title:'Состав',hideTitle:true,steps:[
["Подготовка","Обсуждение задачи и желаемого результата. Помощь с выбором времени, маршрута и локации.","clipboard"],
["Съёмка","До 1,5 часа. Общий вид судна, детали, оборудование и рабочее место капитана.","boat"],
["Результат","От 15 фотографий в авторской обработке. Версии для сайта, объявлений и социальных сетей. Передача через онлайн-галерею.","image"]
]}],
terms:[{title:'Цена и сроки',hideTitle:true,rows:[
{icon:'coins',label:'Стоимость',value:'От 8 000 ₽'},
{icon:'clock',label:'Длительность',text:'До 1,5 часа.'},
{icon:'info',label:'От чего зависит цена',text:'От локации, продолжительности съёмки, размера судна и выбранного формата.'}
]}],
extras:[{title:'Дополнительно',hideTitle:true,rows:[
{icon:'video',label:'Видеосъёмка'},
{icon:'video',label:'Вертикальный ролик'},
{icon:'boat',label:'Съёмка с другого судна'},
{icon:'drone',label:'Аэросъёмка'},
{icon:'edit',label:'Сложный монтаж'},
{icon:'location',label:'Выезд за пределы Санкт-Петербурга'}
]}]
},
auto:{
format:[{title:'Формат',hideTitle:true,rows:[
{icon:'car',label:'Для чего',text:'Личное портфолио, социальные сети, продажа автомобиля, автоклуб или бизнес.'},
{icon:'plan',label:'Как проходит',text:'Локацию и подачу выбираем под задачу и автомобиль. Съёмку автомобиля в движении согласовываем отдельно.'}
]}],
composition:[{title:'Состав',hideTitle:true,steps:[
["Подготовка","Обсуждение идеи и желаемого результата. Помощь с выбором подходящей локации.","clipboard"],
["Съёмка","Фотосъёмка продолжительностью до 1,5 часа.","camera"],
["Результат","15 фотографий в авторской цветокоррекции, ретушь выбранных кадров, файлы в полном разрешении и версии для социальных сетей. Передача через онлайн-галерею.","image"]
]}],
terms:[{title:'Цена и сроки',hideTitle:true,rows:[
{icon:'coins',label:'Стоимость',value:'От 6 000 ₽'},
{icon:'clock',label:'Длительность',text:'До 1,5 часа.'},
{icon:'info',label:'От чего зависит цена',text:'От задачи, локации, продолжительности и необходимости видеосъёмки.'}
]}],
extras:[{title:'Дополнительно',hideTitle:true,rows:[
{icon:'car',label:'Съёмка автомобиля в движении'},
{icon:'video',label:'Динамичное видео или вертикальный ролик'},
{icon:'image',label:'Дополнительные фотографии'},
{icon:'location',label:'Выезд по Ленинградской области'}
]}]
},
business:{
format:[{title:'Формат',hideTitle:true,rows:[
{icon:'briefcase',label:'Для чего',text:'Контент для компаний, брендов, экспертов и предпринимателей. Для социальных сетей, сайта, рекламы, презентаций и карточек товаров или услуг.'},
{icon:'plan',label:'Как проходит',text:'До съёмки обсуждаем задачу, аудиторию и площадки. Затем подбираем визуальное направление, локацию и план кадров.'}
]}],
composition:[{title:'Что входит',hideTitle:true,steps:[
["Подготовка","Обсуждение задачи и аудитории. Разработка идеи и визуального направления, подготовка референсов и плана съёмки.","clipboard"],
["Съёмка","Профессиональная фото- и/или видеосъёмка компании, продукта, команды или рабочего процесса.","camera"],
["Результат","Обработанные фотографии и, если видео входит в заказ, смонтированные видеоматериалы. Подготовка под согласованные площадки и передача через онлайн-галерею.","image"]
]}],
terms:[{title:'Цена и сроки',hideTitle:true,rows:[
{icon:'coins',label:'Стоимость',value:'От 15 000 ₽'},
{icon:'clock',label:'Срок готовности',text:'7–14 дней.'},
{icon:'info',label:'От чего зависит стоимость',text:'От длительности съёмки, количества фотографий и видео, сложности монтажа и состава команды.'},
{icon:'calendar',label:'Бронирование',text:'Для бронирования даты требуется предоплата 30%.'}
]}],
extras:[{title:'Дополнительно',hideTitle:true,rows:[
{icon:'studio',label:'Аренда студии',text:'Оплачивается отдельно при необходимости.'},
{icon:'people',label:'Услуги моделей',text:'Оплачиваются отдельно при необходимости.'},
{icon:'makeup',label:'Услуги визажиста',text:'Оплачиваются отдельно при необходимости.'},
{icon:'stylist',label:'Услуги стилиста',text:'Оплачиваются отдельно при необходимости.'}
]}]
},
report:{
format:[{title:'Формат',items:['Концерты и выступления, конференции и деловые мероприятия','Презентации, открытия, корпоративные и частные события','Спортивные соревнования, производство и рабочие процессы']}],
composition:[{title:'Что входит',steps:[["Подготовка","Обсуждаем задачу и программу мероприятия, составляем список обязательных кадров."],["Съёмка","Снимаем гостей, участников, ключевые детали и атмосферу мероприятия."],["Результат","Фотографии в авторской цветокоррекции, базовая ретушь крупных портретов, файлы в полном разрешении и версии для сайта и соцсетей. Передача через онлайн-галерею."]]}],
terms:[{title:'Стоимость',type:'cost',items:['До 2 часов — 14 000 ₽','Каждый следующий час — 6 000 ₽','До 5 часов — 30 000 ₽','Полный день до 8 часов — 45 000 ₽']},{title:'Расчёт стоимости',text:'Итог зависит от длительности, места проведения, сроков обработки и дополнительных задач.'}],
extras:[{title:'Дополнительно',items:['Фотографии в день мероприятия','Срочная обработка всего репортажа','Короткое вертикальное видео','Второй фотограф','Выезд по Ленинградской области']}]
},
studio:{
format:[{title:'Формат',hideTitle:true,rows:[
{icon:'people',label:'Для чего',text:'Личное портфолио, социальные сети, контент и подарочная съёмка.'},
{icon:'studio',label:'Как проходит',text:'Профессиональный свет, помощь с выбором студии и образа, подсказки по позированию.'}
]}],
composition:[{title:'Состав',hideTitle:true,steps:[
["Подготовка","Консультация, обсуждение идеи, выбор студии и образа, подготовка референсов.","clipboard"],
["Съёмка","Фотосессия до 1 часа. Помощь с позированием.","camera"],
["Результат","10 фотографий в авторской обработке. Передача через онлайн-галерею.","image"]
]}],
terms:[{title:'Цена и сроки',hideTitle:true,rows:[
{icon:'coins',label:'Работа фотографа',value:'От 8 000 ₽'},
{icon:'clock',label:'Срок готовности',text:'7–10 дней.'},
{icon:'calendar',label:'Бронирование',text:'Предоплата 30% для бронирования даты.'}
]}],
extras:[{title:'Дополнительно',hideTitle:true,rows:[
{icon:'studio',label:'Аренда студии',text:'Ориентировочно 2 500–4 500 ₽ за час. Оплачивается отдельно.'},
{icon:'makeup',label:'Визажист и стилист',text:'Услуги оплачиваются отдельно.'}
]}]
},
walk:{
format:[{title:'Формат',hideTitle:true,rows:[
{icon:'people',label:'Для чего',text:'Личное портфолио, социальные сети, знакомство, личный бренд или подарок.'},
{icon:'plan',label:'Как проходит',text:'Помощь с идеей, образом и локацией. Подсказки по позированию во время съёмки.'}
]}],
composition:[{title:'Состав',hideTitle:true,steps:[
["Подготовка","Предварительная консультация. Обсуждение идеи и настроения, помощь с выбором образа и локации.","clipboard"],
["Съёмка","Фотосессия до 1 часа. Подсказки по позированию на протяжении съёмки.","camera"],
["Результат","15 фотографий в авторской цветокоррекции и детальная ретушь 5 выбранных кадров. Передача через онлайн-галерею.","image"]
]}],
terms:[{title:'Цена и сроки',hideTitle:true,rows:[
{icon:'coins',label:'Стоимость',value:'От 5 000 ₽'}
]}],
extras:[{title:'Дополнительно',hideTitle:true,rows:[
{icon:'studio',label:'Аренда студии'},
{icon:'makeup',label:'Услуги визажиста'},
{icon:'image',label:'Дополнительные фотографии'},
{icon:'clock',label:'Срочная обработка'},
{icon:'location',label:'Выезд за пределы Санкт-Петербурга'}
]}]
}
};
const serviceDialog = document.querySelector('#service-dialog');
const dialogTitle = document.querySelector('#dialog-title');
const dialogIntro = document.querySelector('#dialog-intro');
const dialogOptions = document.querySelector('#dialog-options');
const dialogImage = document.querySelector('#dialog-image');
const dialogDescription = document.querySelector('#dialog-description');
const dialogTabs = document.querySelector('#dialog-tabs');
const dialogPortfolio = document.querySelector('#dialog-portfolio');
const dialogCta = document.querySelector('#dialog-cta');
const serviceGroups = {
  tech: { title: 'Техника', items: ['boat', 'auto'] },
  business: { title: 'Бизнес и события', items: ['business', 'report'] },
  portraits: { title: 'Портреты', items: ['studio', 'walk'] }
};

const businessIconMarkup={
briefcase:'<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2"/>',
plan:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4.5h6M8 10h8M8 14h8M8 18h5"/>',
clipboard:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M8 10h8M8 14h8M8 18h4"/>',
camera:'<path d="M3 8a2 2 0 0 1 2-2h3l1.5-2h4L15 6h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="3.5"/>',
image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="1.5"/><path d="m4 18 5-5 3 3 3-4 5 6"/>',
coins:'<ellipse cx="9" cy="6" rx="6" ry="3"/><path d="M3 6v4c0 1.7 2.7 3 6 3 1.2 0 2.4-.2 3.4-.5M3 10v4c0 1.7 2.7 3 6 3M3 14v4c0 1.7 2.7 3 6 3"/><circle cx="17" cy="15" r="4"/><path d="M17 12.5v5M15.5 14h3"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M8 14h2M14 14h2M8 17h2"/>',
studio:'<path d="M4 20h16M6 20V8l6-4 6 4v12M9 11h.01M15 11h.01M10 20v-5h4v5"/>',
people:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-1a6 6 0 0 1 12 0v1M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 5v1"/>',
makeup:'<path d="M7 3v8M4 3v4a3 3 0 0 0 6 0V3M7 10v11M16 3v18M16 3c3 2 4 5 4 8h-4"/>',
stylist:'<path d="M4 4h16l-2 5H6zM12 9v12M7 21h10M8 4l4 5 4-5"/>',
location:'<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
car:'<path d="m4 15 1.5-5h13l1.5 5v4H4zM6 10l2-4h8l2 4M7 19v2M17 19v2"/><circle cx="7.5" cy="15.5" r="1"/><circle cx="16.5" cy="15.5" r="1"/>',
video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3z"/>',
drone:'<path d="M12 9v6M9 12h6M5 5l4 4M19 5l-4 4M5 19l4-4M19 19l-4-4"/><circle cx="5" cy="5" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/>',
boat:'<path d="m3 16 2-1h14l2 1-3 4H7zM5 15l2-8h8l3 8M9 7V4h4l2 3M6 21c1.5-1 2.5-1 4 0s2.5 1 4 0 2.5-1 4 0"/>',
edit:'<path d="m4 16-.8 4.8L8 20l11-11-4-4zM13.5 6.5l4 4"/>'
};
function createBusinessIcon(name){
  const icon=document.createElementNS('http://www.w3.org/2000/svg','svg');
  icon.setAttribute('viewBox','0 0 24 24');icon.setAttribute('aria-hidden','true');icon.setAttribute('focusable','false');
  icon.innerHTML=businessIconMarkup[name]||businessIconMarkup.info;
  return icon;
}
const serviceTabLabels={format:'Формат',composition:'Состав',terms:'Цена и сроки',extras:'Дополнительно'};
let activeServiceKey=null;
function renderServiceTab(key){
  const sections=serviceTabContent[activeServiceKey]?.[key];
  if(!sections?.length)return;
  dialogTabs.querySelectorAll('[role="tab"]').forEach((tab)=>{const selected=tab.dataset.tab===key;tab.setAttribute('aria-selected',String(selected));tab.tabIndex=selected?0:-1;tab.classList.toggle('is-active',selected)});
  const activeTab=dialogTabs.querySelector('[data-tab="'+key+'"]');
  dialogDescription.setAttribute('aria-labelledby',activeTab?.id||'');
  dialogDescription.replaceChildren(...sections.map((item)=>{
    const section=document.createElement('section');section.className=item.type==='cost'?'dialog-detail dialog-detail-cost':'dialog-detail';
    if(!item.hideTitle){const heading=document.createElement('h3');heading.textContent=item.title;section.append(heading)}
    if(item.steps?.length){
      const table=document.createElement('table');
      table.className='dialog-stage-table';
      table.setAttribute('aria-label','Этапы съёмки');
      const body=document.createElement('tbody');
      item.steps.forEach(([stageName,description,iconName])=>{
        const row=document.createElement('tr');
        const headingCell=document.createElement('th');
        headingCell.scope='row';
        if(['business','boat','auto','studio','walk'].includes(activeServiceKey)&&iconName){
          const stageLabel=document.createElement('span');stageLabel.className='business-stage-heading';
          stageLabel.append(createBusinessIcon(iconName));
          const stageText=document.createElement('span');stageText.textContent=stageName;
          stageLabel.append(stageText);headingCell.append(stageLabel);
        }else headingCell.textContent=stageName;
        const descriptionCell=document.createElement('td');
        descriptionCell.textContent=description;
        row.append(headingCell,descriptionCell);
        body.append(row);
      });
      table.append(body);
      section.append(table);
    }
    if(item.rows?.length){
      const rows=document.createElement('div');rows.className='business-detail-rows'+(key==='extras'&&['boat','auto','studio','walk'].includes(activeServiceKey)?' business-detail-rows--options-grid':'');
      item.rows.forEach((data)=>{
        const row=document.createElement('div');row.className='business-detail-row';
        if(!data.text&&!data.value)row.classList.add('business-detail-row--compact');
        row.append(createBusinessIcon(data.icon));
        const copy=document.createElement('div');copy.className='business-detail-copy';
        const label=document.createElement('strong');label.className='business-detail-label';label.textContent=data.label;copy.append(label);
        if(data.value){const value=document.createElement('strong');value.className='business-detail-value';value.textContent=data.value;copy.append(value)}
        else if(data.text){const text=document.createElement('p');text.textContent=data.text;copy.append(text)}
        row.append(copy);rows.append(row);
      });
      section.append(rows);
      if(item.note){const note=document.createElement('p');note.className='business-detail-note';note.textContent=item.note;section.append(note)}
    }
    if(item.items){const list=document.createElement('ul');list.className='dialog-detail-list';item.items.forEach((text)=>{const li=document.createElement('li');li.textContent=text;list.append(li)});section.append(list)}
    if(item.text){const paragraph=document.createElement('p');paragraph.textContent=item.text;section.append(paragraph)}
    return section;
  }));
}
function selectService(key){
  const service=services[key];if(!service)return;activeServiceKey=key;
  serviceDialog.dataset.activeService=key;
  if(key==='business')dialogTitle.textContent='Фото и видео для бизнеса';
  dialogOptions.querySelectorAll('.dialog-option').forEach((button)=>{const selected=button.dataset.service===key;button.classList.toggle('selected',selected);button.setAttribute('aria-pressed',String(selected))});
  dialogImage.src=service.image.src;dialogImage.alt=service.image.alt;dialogIntro.textContent=service.summary;
  dialogTabs.replaceChildren();
  const tabs=serviceTabContent[key]||{};
  const availableTabs=Object.keys(serviceTabLabels).filter((tabKey)=>tabs[tabKey]?.length);
  availableTabs.forEach((tabKey)=>{
    const tab=document.createElement('button');tab.type='button';tab.className='dialog-tab';tab.id='dialog-tab-'+tabKey;tab.dataset.tab=tabKey;
    tab.setAttribute('role','tab');tab.setAttribute('aria-controls','dialog-description');tab.setAttribute('aria-selected','false');tab.tabIndex=-1;tab.textContent=serviceTabLabels[tabKey];
    tab.addEventListener('click',()=>renderServiceTab(tabKey));
    tab.addEventListener('keydown',(event)=>{
      if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();
      const buttons=[...dialogTabs.querySelectorAll('[role="tab"]')],index=buttons.indexOf(tab);
      const next=event.key==='Home'?0:event.key==='End'?buttons.length-1:(index+(event.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;
      buttons[next]?.focus();buttons[next]?.click();
    });
    dialogTabs.append(tab);
  });
  const firstTab=availableTabs.includes('composition')?'composition':availableTabs[0];
  if(firstTab)renderServiceTab(firstTab);
  dialogPortfolio.textContent=key==='business'?'Примеры бизнес-съёмки':(['boat','auto'].includes(key)?'Примеры съёмки':service.portfolioLabel);dialogPortfolio.dataset.portfolioCategory=service.portfolio;dialogCta.textContent=(key==='business'||['boat','auto'].includes(key))?'Обсудить съёмку':service.discussLabel;dialogCta.href=(key==='business'||['studio','walk'].includes(key))?'#contacts':'https://t.me/Tarusov_99';
  if(serviceDialog.open)serviceDialog.scrollTop=0;
}

document.querySelectorAll('[data-open-service]').forEach((button) => {
  button.addEventListener('click', () => {
    const group = serviceGroups[button.dataset.openService];
    if (!group) return;
    const requestedService = button.dataset.initialService;
    const initialService = group.items.includes(requestedService) ? requestedService : group.items[0];
    dialogTitle.textContent = group.title;
    dialogOptions.replaceChildren();
    group.items.forEach((key) => {
      const service = services[key];
      const option = document.createElement('button');
      option.type = 'button';
      option.className = 'dialog-option';
      option.setAttribute('aria-pressed', 'false');
      option.dataset.service = key;
      const label = document.createElement('span');
      label.textContent = service.label;
      const price = document.createElement('b');
      price.textContent = service.price;
      option.append(label, price);
      option.addEventListener('click', () => selectService(key));
      dialogOptions.append(option);
    });
    selectService(initialService);
    serviceDialog.showModal();
    serviceDialog.scrollTop = 0;
  });
});
serviceDialog.querySelector('.dialog-close').addEventListener('click', () => serviceDialog.close());
serviceDialog.addEventListener('click', (event) => {
  if (event.target === serviceDialog) serviceDialog.close();
});
dialogPortfolio.addEventListener('click', () => {
  const category = dialogPortfolio.dataset.portfolioCategory;
  if (!portfolio[category]) return;
  activeCategory = category;
  activeIndex = 0;
  directionButtons.forEach((button) => button.classList.toggle('is-active', button.dataset.portfolioCategory === category));
  renderDirectionDetail(category);
  setDirectionDetailOpen(true);
  renderGallery(0);
  updateFeaturedAutoplay();
  serviceDialog.close();
});

const serviceCarousel = document.querySelector('.service-list-compact');
const serviceCarouselCards = [...(serviceCarousel?.querySelectorAll('.service-group') || [])];
const serviceCarouselArrows = [...document.querySelectorAll('.service-carousel-arrow')];
const serviceCarouselStatus = document.querySelector('#service-carousel-indicator');
const serviceCarouselCount = document.querySelector('.service-carousel-count');
let serviceCarouselFrame = 0;
function updateServiceCarouselIndicator() {
  if (!serviceCarousel || window.innerWidth > 850 || !serviceCarouselCards.length) return;
  const center = serviceCarousel.getBoundingClientRect().left + serviceCarousel.clientWidth / 2;
  let activeIndex = 0;
  let nearestDistance = Infinity;
  serviceCarouselCards.forEach((card, index) => {
    const bounds = card.getBoundingClientRect();
    const distance = Math.abs(bounds.left + bounds.width / 2 - center);
    if (distance < nearestDistance) { nearestDistance = distance; activeIndex = index; }
  });
  if (serviceCarouselCount) serviceCarouselCount.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(serviceCarouselCards.length).padStart(2, '0')}`;
  if (serviceCarouselStatus) serviceCarouselStatus.setAttribute('aria-label', `Группа услуг ${String(activeIndex + 1).padStart(2, '0')} из ${String(serviceCarouselCards.length).padStart(2, '0')}`);
  serviceCarouselCards.forEach((card, index) => card.setAttribute('aria-label', `${String(index + 1).padStart(2, '0')} из ${String(serviceCarouselCards.length).padStart(2, '0')}`));
  serviceCarouselArrows.forEach((arrow) => {
    const step = Number(arrow.dataset.serviceStep);
    arrow.disabled = (activeIndex === 0 && step < 0) || (activeIndex === serviceCarouselCards.length - 1 && step > 0);
  });
}
function scheduleServiceCarouselIndicator() {
  cancelAnimationFrame(serviceCarouselFrame);
  serviceCarouselFrame = requestAnimationFrame(updateServiceCarouselIndicator);
}
function moveServiceCarousel(step) {
  if (!serviceCarousel || window.innerWidth > 850) return;
  const center = serviceCarousel.getBoundingClientRect().left + serviceCarousel.clientWidth / 2;
  let activeIndex = 0;
  let nearestDistance = Infinity;
  serviceCarouselCards.forEach((card, index) => {
    const bounds = card.getBoundingClientRect();
    const distance = Math.abs(bounds.left + bounds.width / 2 - center);
    if (distance < nearestDistance) { nearestDistance = distance; activeIndex = index; }
  });
  const next = Math.max(0, Math.min(serviceCarouselCards.length - 1, activeIndex + step));
  serviceCarouselCards[next]?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'nearest', inline: 'center' });
}
serviceCarousel?.addEventListener('scroll', scheduleServiceCarouselIndicator, { passive: true });
serviceCarousel?.addEventListener('keydown', (event) => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  if (event.target.closest('button, a, input, textarea, select')) return;
  event.preventDefault();
  moveServiceCarousel(event.key === 'ArrowRight' ? 1 : -1);
});
window.addEventListener('resize', scheduleServiceCarouselIndicator, { passive: true });
serviceCarouselArrows.forEach((arrow) => arrow.addEventListener('click', () => moveServiceCarousel(Number(arrow.dataset.serviceStep))));
scheduleServiceCarouselIndicator();

const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('#mobile-menu');
let mobileMenuScrollY = 0;
let mobileMenuWasOpen = false;
function setMobileMenuOpen(open, restoreFocus = false) {
  if (!menuToggle || !mobileMenu) return;
  const wasOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  if (open === wasOpen) return;
  menuToggle.setAttribute('aria-expanded', String(open));
  mobileMenu.classList.toggle('is-open', open);
  if (open) {
    mobileMenuScrollY = window.scrollY;
    document.body.style.position = 'fixed';
    document.body.style.top = `-${mobileMenuScrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';
    document.body.style.overflow = 'hidden';
    mobileMenuWasOpen = true;
    mobileMenu.querySelector('a')?.focus({ preventScroll: true });
    return;
  }
  if (mobileMenuWasOpen) {
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.left = '';
    document.body.style.right = '';
    document.body.style.width = '';
    document.body.style.overflow = '';
    window.scrollTo(0, mobileMenuScrollY);
    mobileMenuWasOpen = false;
  }
  if (restoreFocus) menuToggle.focus({ preventScroll: true });
}
menuToggle?.addEventListener('click', () => {
  setMobileMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
});
mobileMenu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  setMobileMenuOpen(false);
}));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle?.getAttribute('aria-expanded') === 'true') {
    setMobileMenuOpen(false, true);
  }
});
window.addEventListener('resize', () => {
  if (window.innerWidth > 850 && menuToggle?.getAttribute('aria-expanded') === 'true') {
    setMobileMenuOpen(false);
  }
});

if (!motionPreference?.matches && 'IntersectionObserver' in window) {
  const processSection = document.querySelector('.process');
  processSection?.classList.add('motion-ready');
  const processSteps = document.querySelectorAll('.process-steps li');
  processSteps.forEach((step, index) => step.style.setProperty('--reveal-delay', `${index * 85}ms`));

  const revealTargets = document.querySelectorAll(
    '.directions .section-heading, .direction-card, .portfolio .section-heading, .gallery, ' +
    '.services .section-heading, .services-layout, .process .section-heading, .process-steps li, .about-photo-frame, ' +
    '.about-copy, .contacts-copy, .booking-form'
  );
  document.documentElement.classList.add('motion-observer-ready');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-revealed');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });
  revealTargets.forEach((element) => {
    element.classList.add('reveal-on-scroll');
    revealObserver.observe(element);
  });

  if (processSection) {
    const processLineObserver = new IntersectionObserver((entries, observer) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      processSection.classList.add('is-revealed');
      observer.disconnect();
    }, { threshold: 0.12 });
    processLineObserver.observe(processSection);
  }
}




// Open the contact dialog from every matching call-to-action, while retaining link destinations as fallbacks.
const contactDialog = document.getElementById('contact-dialog');
if (contactDialog) {
  const closeContactDialog = contactDialog.querySelector('.contact-dialog-close');
  let savedScrollStyles = null;
  const openContactDialog = (event) => {
    event.preventDefault();
    if (contactDialog.open) return;
    savedScrollStyles = {
      html: document.documentElement.style.overflow,
      body: document.body.style.overflow
    };
    document.documentElement.classList.add('contact-modal-open');
    document.body.classList.add('contact-modal-open');
    contactDialog.showModal();
  };
  document.querySelectorAll('[data-open-contact-modal]').forEach((trigger) => {
    trigger.addEventListener('click', openContactDialog);
  });
  closeContactDialog?.addEventListener('click', () => contactDialog.close());
  contactDialog.addEventListener('click', (event) => {
    if (event.target === contactDialog) contactDialog.close();
  });
  contactDialog.addEventListener('close', () => {
    document.documentElement.classList.remove('contact-modal-open');
    document.body.classList.remove('contact-modal-open');
    if (savedScrollStyles) {
      document.documentElement.style.overflow = savedScrollStyles.html;
      document.body.style.overflow = savedScrollStyles.body;
      savedScrollStyles = null;
    }
  });
}
