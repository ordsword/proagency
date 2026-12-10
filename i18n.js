// Latvian is the source language; missing Russian translations fall back to it.
const translations = { ru: {
  navCourse: 'Курс', navServices: 'Услуги', homeEyebrow: 'МАРКЕТИНГ С НАПРАВЛЕНИЕМ',
  homeTitle: 'ЕСТЬ СИЛА.', homeLead: 'От первой идеи до уверенного роста. Найдите свой следующий шаг вместе с PRO AGENCY.',
  courseLink: 'Онлайн-курс', servicesLink: 'Маркетинговые услуги', homeBottom: 'СЛЕДУЮЩИЙ ШАГ ВАШЕЙ ИДЕИ',
  homeIntroTitle: 'СОЗДАВАЙТЕ. РАЗВИВАЙТЕ.<br>РОСТ НАЧИНАЕТСЯ ЗДЕСЬ.',
  homeIntro: 'Знания и маркетинг, которые помогают идеям стать продуманным растущим проектом.',
  footer: 'Идеи. Направление. Рост.', back: '← На главную',
  courseTitle: 'ОНЛАЙН-КУРС<br><span class="muted">BRAND BOOST</span>',
  courseLead: 'От идеи до ясного предложения, узнаваемости и системы, которая помогает вашему проекту расти.',
  courseAction: 'О курсе и записи', forLabel: 'ДЛЯ КОГО ЭТОТ КУРС', forTitle: 'У ВАШЕЙ ИДЕИ<br>ЕСТЬ ПОТЕНЦИАЛ.',
  forCopy: 'Курс для тех, кто хочет запустить или масштабировать проект и превратить идеи в ясный план действий.',
  learn1: 'Создать сильное и понятное предложение', learn2: 'Развивать присутствие в социальных сетях',
  learn3: 'Разработать и вывести на рынок онлайн-продукт', learn4: 'Выстроить системные рабочие процессы',
  programLabel: 'ШАГ ЗА ШАГОМ', programTitle: 'ПРОГРАММА<br>КУРСА.',
  programIntro: 'Продуманный путь от подготовки до масштабирования проекта.',
  module0: 'Подготовительный модуль', moduleDesc0: 'Введение и подготовка к работе. Подробная информация появится позже.',
  module1: 'Маркетинг и продажи', moduleDesc1: 'Предложение, основы маркетинга и направление продаж. Подробная программа появится позже.',
  module2: 'Работа с социальными сетями, бесплатными платформами и искусственным интеллектом',
  moduleDesc2: 'Цифровые платформы, контент и возможности искусственного интеллекта. Подробная программа появится позже.',
  module3: 'Разработка онлайн-продукта и вывод на рынок', moduleDesc3: 'Этапы разработки и запуска продукта. Подробная программа появится позже.',
  module4: 'Создание рабочей системы и масштабирование проектов', moduleDesc4: 'Рабочие процессы и развитие проекта. Подробная программа появится позже.',
  module5: 'Бонусы', moduleDesc5: 'Информация о бонусах появится позже.',
  formatLabel: 'СЛЕДУЮЩИЙ ШАГ', formatTitle: 'ГОТОВЫ<br>К РОСТУ?',
  formatCopy: 'Информация о формате курса и записи будет опубликована в ближайшее время.',
  formatType: 'Формат', formatOnline: 'Онлайн', formatStart: 'Начало обучения', startDate: '18 января', durationLabel: 'Длительность', durationValue: '8 недель',
  formatPrice: 'Стоимость участия', soon2: 'Уточняется', registration: 'Запись скоро откроется',
  servicesTitle: 'МАРКЕТИНГОВЫЕ<br><span class="muted">УСЛУГИ.</span>',
  servicesLead: 'Продуманное направление для ваших идей и роста бренда.', servicesAction: 'Узнать направления',
  servicesLabel: 'ЧЕМ МЫ МОЖЕМ ПОМОЧЬ', servicesHeading: 'ОТ ИДЕИ<br>К ДЕЙСТВИЮ.',
  servicesNote: 'Направления услуг и подробная информация будут уточнены.', service1: 'Стратегия',
  service2: 'Контент и коммуникация', service3: 'Рост бренда',
  servicePlaceholder1: 'Информация появится позже.', servicePlaceholder2: 'Информация появится позже.',
  servicePlaceholder3: 'Информация появится позже.', returnHome: '← На главную'
}, lv: {
  navCourse: 'Kurss', navServices: 'Pakalpojumi', homeEyebrow: 'MĀRKETINGS AR VIRZIENU', homeTitle: 'IR SPĒKS',
  homeLead: 'No idejas līdz pārliecinošai izaugsmei kopā ar PRO AGENCY.<br>Attīsti savu zīmolu ar skaidru mārketinga stratēģiju.',
  courseLink: 'Tiešsaistes kurss', servicesLink: 'Mārketinga pakalpojumi', homeBottom: 'TAVAS IDEJAS NĀKAMAIS SOLIS',
  homeIntroTitle: 'IZVEIDO. ATTĪSTI.<br>IZAUGSME SĀKAS ŠEIT.', homeIntro: 'Zināšanas un mārketings, kas palīdz idejām kļūt par pārdomātu, augošu projektu.',
  footer: 'Idejas. Virziens. Izaugsme.', back: '← Atpakaļ uz sākumu',
  courseTitle: 'TIEŠSAISTES KURSS<br><span class="muted">BRAND BOOST</span>',
  courseLead: 'No idejas līdz skaidram piedāvājumam, redzamībai un sistēmai, kas palīdz tavam projektam augt.',
  courseAction: 'Par kursu un pieteikšanos', forLabel: 'KAM TAS PAREDZĒTS', forTitle: 'TAVAI IDEJAI<br>IR POTENCIĀLS.',
  forCopy: 'Kurss ir veidots tiem, kuri vēlas uzsākt vai paplašināt savu projektu un pārvērst idejas skaidrā rīcības plānā.',
  learn1: 'Izveidot spēcīgu un saprotamu piedāvājumu', learn2: 'Attīstīt klātbūtni sociālajos tīklos',
  learn3: 'Izstrādāt un laist tirgū tiešsaistes produktu', learn4: 'Veidot sistemātiskus darba procesus',
  programLabel: 'SOLI PA SOLIM', programTitle: 'KURSA<br>PROGRAMMA.', programIntro: 'Pārdomāts ceļš no sagatavošanās līdz projekta paplašināšanai.',
  module0: 'Sagatavošanās modulis', moduleDesc0: 'Ievads un sagatavošanās darbam. Detalizēta informācija sekos.',
  module1: 'Mārketings un pārdošana', moduleDesc1: 'Piedāvājums, mārketinga pamati un pārdošanas virziens. Detalizēta programma sekos.',
  module2: 'Darbs ar sociālajiem tīkliem, bezmaksas platformām un mākslīgo intelektu', moduleDesc2: 'Digitālās platformas, saturs un mākslīgā intelekta iespējas. Detalizēta programma sekos.',
  module3: 'Tiešsaistes produkta izstrāde un ieviešana tirgū', moduleDesc3: 'Produkta izstrādes un ieviešanas posmi. Detalizēta programma sekos.',
  module4: 'Darba sistēmas izveide un projektu paplašināšana', moduleDesc4: 'Darba procesi un projekta attīstība. Detalizēta programma sekos.',
  module5: 'Bonusi', moduleDesc5: 'Informācija par bonusiem sekos.', formatLabel: 'NĀKAMAIS SOLIS', formatTitle: 'GATAVS<br>IZAUGSMEI?',
  formatCopy: 'Informācija par kursa norisi un pieteikšanos tiks publicēta drīzumā.', formatType: 'Formāts', formatOnline: 'Tiešsaistē',
  formatStart: 'Mācību sākums', startDate: '18. janvāris', durationLabel: 'Ilgums', durationValue: '8 nedēļas', formatPrice: 'Dalības maksa', soon2: 'Tiks precizēta', registration: 'Pieteikšanās drīzumā',
  servicesTitle: 'MĀRKETINGA<br><span class="muted">PAKALPOJUMI.</span>', servicesLead: 'Pārdomāts virziens tavām idejām un zīmola izaugsmei.',
  servicesAction: 'Iepazīt virzienus', servicesLabel: 'KĀ VARAM PALĪDZĒT', servicesHeading: 'NO IDEJAS<br>LĪDZ RĪCĪBAI.',
  servicesNote: 'Pakalpojumu virzieni un detalizēta informācija tiks precizēta.', service1: 'Stratēģija', service2: 'Saturs un komunikācija', service3: 'Zīmola izaugsme',
  servicePlaceholder1: 'Informācija sekos.', servicePlaceholder2: 'Informācija sekos.', servicePlaceholder3: 'Informācija sekos.', returnHome: '← Atpakaļ uz sākumu'
} };
Object.assign(translations.lv, {
  homeFirst: 'IDEJĀM', ticker: 'IDEJA ✦ STRATĒĢIJA ✦ ATTĪSTĪBA ✦ IZAUGSME ✦ ',
  pathsTitle: 'DIVI CEĻI.<br>VIENS MĒRĶIS — IZAUGSME.', pathCourse: 'BRAND<br>BOOST',
  pathCourseCopy: 'Tiešsaistes kurss tiem, kuri vēlas pārvērst ideju projektā un attīstīt to ar skaidru plānu.',
  pathServices: 'MĀRKETINGA<br>PAKALPOJUMI', pathServicesCopy: 'Pārdomāts mārketinga virziens tava zīmola attīstībai.',
  statement: 'TAVAI IDEJAI<br>IR POTENCIĀLS.', statementCopy: 'Sper nākamo soli kopā ar PRO AGENCY.', discoverCourse: 'Iepazīt kursu'
});
Object.assign(translations.ru, {
  homeFirst: 'В ИДЕЯХ', homeTitle: 'ЕСТЬ СИЛА.', ticker: 'ИДЕЯ ✦ СТРАТЕГИЯ ✦ РАЗВИТИЕ ✦ РОСТ ✦ ',
  pathsTitle: 'ДВА ПУТИ.<br>ОДНА ЦЕЛЬ — РОСТ.', pathCourse: 'BRAND<br>BOOST',
  pathCourseCopy: 'Онлайн-курс для тех, кто хочет превратить идею в проект и развивать его по понятному плану.',
  pathServices: 'МАРКЕТИНГОВЫЕ<br>УСЛУГИ', pathServicesCopy: 'Продуманное направление маркетинга для развития вашего бренда.',
  statement: 'У ВАШЕЙ ИДЕИ<br>ЕСТЬ ПОТЕНЦИАЛ.', statementCopy: 'Сделайте следующий шаг вместе с PRO AGENCY.', discoverCourse: 'Подробнее о курсе'
});
Object.assign(translations.lv, { reviewsTitle: 'ATSAUKSMES', reviewsPending: 'Atsauksmes tiks pievienotas vēlāk.' });
Object.assign(translations.ru, { reviewsTitle: 'ОТЗЫВЫ', reviewsPending: 'Отзывы появятся позже.' });
const source = new Map();
const htmlKeys = new Set(['homeIntroTitle', 'courseTitle', 'forTitle', 'programTitle', 'formatTitle', 'servicesTitle', 'servicesHeading', 'pathsTitle', 'pathCourse', 'pathServices', 'statement']);
const nodes = document.querySelectorAll('[data-i18n], [data-i18n-html]');
nodes.forEach((node) => source.set(node, node.innerHTML));

function setLanguage(language) {
  const lang = language === 'ru' ? 'ru' : 'lv';
  document.documentElement.lang = lang;
  document.querySelectorAll('.brand').forEach((link) => link.setAttribute('aria-label', lang === 'lv' ? 'SIA PRO AGENCY — sākums' : 'SIA PRO AGENCY — главная'));
  document.querySelector('.header-right')?.setAttribute('aria-label', lang === 'lv' ? 'Navigācija un valoda' : 'Навигация и язык');
  const imageDescriptions = {
    lv: { course: 'Anna sarkanā žaketē pie atvērta klēpjdatora', home: 'Annas portrets sarkanā un melnā žaketē', services: 'Darba vieta ar portatīvo datoru' },
    ru: { course: 'Анна в красном жакете за открытым ноутбуком', home: 'Портрет Анны в красно-чёрном пиджаке', services: 'Рабочее место с ноутбуком' }
  };
  document.querySelectorAll('.hero-image img').forEach((img) => {
    const type = img.closest('.home-image') ? 'home' : img.closest('.course-image') ? 'course' : 'services';
    img.alt = imageDescriptions[lang][type];
  });
  nodes.forEach((node) => {
    const key = node.dataset.i18n || node.dataset.i18nHtml;
    const value = translations[lang][key];
    if (value === undefined) node.innerHTML = source.get(node);
    else if (node.hasAttribute('data-i18n-html') || htmlKeys.has(key)) node.innerHTML = value;
    else node.textContent = value;
  });
  document.querySelectorAll('[data-lang]').forEach((button) => {
    const active = button.dataset.lang === lang;
    button.setAttribute('aria-pressed', String(active));
    button.classList.toggle('is-active', active);
  });
  try { localStorage.setItem('pro-agency-language', lang); } catch { /* Storage is optional. */ }
}

document.querySelectorAll('[data-lang]').forEach((button) => {
  button.addEventListener('click', () => setLanguage(button.dataset.lang));
});
let savedLanguage;
try { savedLanguage = localStorage.getItem('pro-agency-language'); } catch { /* Use Latvian. */ }
setLanguage(savedLanguage || 'lv');

// Animate individual content, rather than holding an entire long section back.
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !motionPreference.matches) {
  const targets = document.querySelectorAll('.intro h2, .intro p, .section h2, .section-heading > p, .split .large-copy, .check-list > div, .path-card, .service-grid article, .accordion details, .format-card > div, .statement h2, .statement p, .statement .button, .expertise-layout h2, .expertise-text p, .expertise-lines, .reviews-section h2, .review-note');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -35px 0px' });
  targets.forEach((el) => {
    const siblings = Array.from(el.parentElement.children).filter((child) => child.matches('.path-card, .service-grid article, .check-list > div, details, .format-card > div'));
    if (siblings.length > 1) el.style.setProperty('--reveal-delay', `${Math.min(siblings.indexOf(el) % 3, 2) * 65}ms`);
    el.classList.add('reveal-item');
    observer.observe(el);
  });
  motionPreference.addEventListener('change', (event) => {
    if (event.matches) {
      observer.disconnect();
      targets.forEach((el) => el.classList.add('is-visible'));
    }
  });
}
