const photo = (file) => `https://static.tildacdn.com/${file}`;

const portfolio = {
  boat: {
    label: 'Катера и яхты',
    photos: [
      { src: photo('tild6136-3936-4564-b933-633232343537/DSCF2054--_.jpg'), alt: 'Катер на воде в закатном свете' },
      { src: photo('tild3637-3066-4161-b632-663236346439/_MG_4887.jpg'), alt: 'Катер, кадр из портфолио съёмки на воде' }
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

let activeCategory = 'boat';
let activeIndex = 0;
const galleryTrack = document.querySelector('#gallery-track');
const galleryStage = document.querySelector('#gallery-stage');
const currentNumber = document.querySelector('#gallery-current');
const totalNumber = document.querySelector('#gallery-total');
const portfolioTitle = document.querySelector('#portfolio-title');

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

function renderGallery() {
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

function moveGallery(direction) {
  const total = portfolio[activeCategory].photos.length;
  if (total < 2) return;
  activeIndex = (activeIndex + direction + total) % total;
  renderGallery();
}

document.querySelectorAll('[data-portfolio-category]').forEach((button) => {
  button.addEventListener('click', () => {
    activeCategory = button.dataset.portfolioCategory;
    activeIndex = 0;
    document.querySelectorAll('[data-portfolio-category]').forEach((item) => item.classList.toggle('is-active', item === button));
    renderGallery();
    document.querySelector('#portfolio').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

document.querySelector('.gallery-prev').addEventListener('click', () => moveGallery(-1));
document.querySelector('.gallery-next').addEventListener('click', () => moveGallery(1));
galleryStage.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') moveGallery(-1);
  if (event.key === 'ArrowRight') moveGallery(1);
});
let swipeStart = null;
galleryStage.addEventListener('pointerdown', (event) => { swipeStart = event.clientX; });
galleryStage.addEventListener('pointerup', (event) => {
  if (swipeStart === null) return;
  const delta = event.clientX - swipeStart;
  if (Math.abs(delta) > 48) moveGallery(delta < 0 ? 1 : -1);
  swipeStart = null;
});
galleryStage.addEventListener('pointercancel', () => { swipeStart = null; });
renderGallery();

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

const motionPreference = window.matchMedia?.('(prefers-reduced-motion: reduce)');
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


