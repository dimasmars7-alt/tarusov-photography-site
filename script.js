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
      { src: photo('tild3662-3438-4130-b233-643334346638/NZ048WBV1ZY.jpg'), alt: 'Коммерческое мероприятие, кадр из репортажной серии' }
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
    group: 'tech', label: 'Катера и яхты', price: 'от 8 000 ₽', image: portfolio.boat.photos[0],
    details: [
      ['Что входит', 'Съёмка катера или яхты на воде или у причала, отбор и цветокоррекция готовых кадров.'],
      ['Результат', 'Фотографии в JPG в высоком разрешении. Количество кадров и срок передачи согласуем до съёмки. По задаче можно добавить видео.'],
      ['Цена зависит от', 'Продолжительности съёмки, количества судов, локации и выезда, времени суток, объёма обработки и необходимости видео.']
    ]
  },
  auto: {
    group: 'tech', label: 'Автомобильная съёмка', price: 'от 6 000 ₽', image: portfolio.auto.photos[0],
    details: [
      ['Что входит', 'Съёмка автомобиля в выбранной локации, отбор и цветокоррекция фотографий.'],
      ['Результат', 'Готовые фото в JPG в высоком разрешении. Количество кадров и срок передачи согласуем до съёмки. При необходимости обсудим короткое видео.'],
      ['Цена зависит от', 'Времени съёмки, количества автомобилей, локации и выезда, сложности света, объёма ретуши и видеоформата.']
    ]
  },
  business: {
    group: 'business', label: 'Фото и видео для бизнеса', price: 'от 15 000 ₽', image: portfolio.business.photos[0],
    details: [
      ['Что входит', 'Съёмка продукта, команды, пространства или рабочего процесса по заранее согласованному плану.'],
      ['Результат', 'Обработанные фотографии и/или смонтированные ролики. Видео готовлю вертикальным 9:16 для соцсетей или горизонтальным 16:9 для сайта и YouTube. Объём и сроки фиксируем до съёмки.'],
      ['Цена зависит от', 'Задачи, длительности съёмки, числа локаций и сцен, количества фото и роликов, монтажа, графики и срочности.']
    ]
  },
  report: {
    group: 'business', label: 'Репортажная съёмка', price: 'от 14 000 ₽', image: portfolio.business.photos[0],
    details: [
      ['Что входит', 'Фотосъёмка события: ключевые моменты, участники, детали и общие планы.'],
      ['Результат', 'Отобранные и цветокорректированные фотографии в JPG. Количество кадров и срок передачи согласуем до мероприятия. Видеорепортаж можно включить отдельно.'],
      ['Цена зависит от', 'Продолжительности и программы события, числа площадок, объёма готовых материалов, выезда и срочности.']
    ]
  },
  studio: {
    group: 'portraits', label: 'Студийная фотосессия', price: 'от 8 000 ₽', image: portfolio.studio.photos[0],
    details: [
      ['Что входит', 'Портретная съёмка в студии, помощь с выбором образа и позированием, отбор и обработка кадров.'],
      ['Результат', 'Готовые фотографии в JPG в высоком разрешении. Количество кадров и срок передачи согласуем заранее. Условия аренды студии уточняются при выборе площадки.'],
      ['Цена зависит от', 'Продолжительности, выбранной студии, количества участников и образов, объёма ретуши и дополнительных задач.']
    ]
  },
  walk: {
    group: 'portraits', label: 'Индивидуальная фотосессия', price: 'от 5 000 ₽', image: portfolio.walk.photos[0],
    details: [
      ['Что входит', 'Индивидуальная съёмка на прогулке в согласованной городской или природной локации, помощь с позированием и отбор кадров.'],
      ['Результат', 'Обработанные фотографии в JPG в высоком разрешении. Количество кадров и срок передачи согласуем до съёмки.'],
      ['Цена зависит от', 'Продолжительности, локации и выезда, количества образов и участников, объёма ретуши и дополнительных пожеланий.']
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
  const maxWidth = isCurrent
    ? Math.max(180, Math.min(520, stageWidth - (isMobile ? 74 : 220)))
    : Math.max(150, Math.min(320, stageWidth * (isMobile ? 0.8 : 0.3)));
  const maxHeight = isCurrent
    ? Math.max(200, Math.min(isMobile ? 330 : 365, stageHeight - 18))
    : Math.max(180, Math.min(isMobile ? 270 : 340, stageHeight - 36));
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
const directionButtons = [...document.querySelectorAll('[data-portfolio-category]')];

function renderDirectionDetail(category) {
  const detail = directionDetails[category];
  if (!detail) return;
  directionTitle.textContent = detail.title;
  directionLead.textContent = detail.lead;
  directionDetail.querySelector('[data-scroll-direction-portfolio]').textContent = detail.portfolioButton || 'Смотреть фотографии и видео';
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

const serviceDialog = document.querySelector('#service-dialog');
const dialogTitle = document.querySelector('#dialog-title');
const dialogOptions = document.querySelector('#dialog-options');
const dialogImage = document.querySelector('#dialog-image');
const dialogDescription = document.querySelector('#dialog-description');
const dialogPrice = document.querySelector('#dialog-price');
const serviceGroups = {
  tech: { title: 'Техника', items: ['boat', 'auto'] },
  business: { title: 'Бизнес и события', items: ['business', 'report'] },
  portraits: { title: 'Портреты', items: ['studio', 'walk'] }
};

function selectService(key) {
  const service = services[key];
  dialogOptions.querySelectorAll('.dialog-option').forEach((button) => button.classList.toggle('selected', button.dataset.service === key));
  dialogImage.src = service.image.src;
  dialogImage.alt = service.image.alt;
  dialogDescription.replaceChildren(...service.details.map(([title, text]) => {
    const block = document.createElement('section');
    block.className = 'dialog-detail';
    const heading = document.createElement('h3');
    heading.textContent = title;
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    block.append(heading, paragraph);
    return block;
  }));
  dialogPrice.textContent = service.price;
}

document.querySelectorAll('[data-open-service]').forEach((button) => {
  button.addEventListener('click', () => {
    const group = serviceGroups[button.dataset.openService];
    if (!group) return;
    dialogTitle.textContent = group.title;
    dialogOptions.replaceChildren();
    group.items.forEach((key, index) => {
      const service = services[key];
      const option = document.createElement('button');
      option.type = 'button';
      option.className = 'dialog-option';
      option.dataset.service = key;
      option.innerHTML = `<span>${service.label}</span><b>${service.price}</b>`;
      option.addEventListener('click', () => selectService(key));
      dialogOptions.append(option);
      if (index === 0) selectService(key);
    });
    serviceDialog.showModal();
  });
});
document.querySelector('.dialog-close').addEventListener('click', () => serviceDialog.close());
serviceDialog.addEventListener('click', (event) => { if (event.target === serviceDialog) serviceDialog.close(); });

const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('#mobile-menu');
menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  mobileMenu.classList.toggle('is-open', !isOpen);
});
mobileMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  menuToggle.setAttribute('aria-expanded', 'false');
  mobileMenu.classList.remove('is-open');
}));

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
