/* Queen Nail Alanya – Main JS */
'use strict';

// ─── i18n Translations ────────────────────────────────────────────────────
const translations = {
    en: {
        'nav.home': 'Home',
        'nav.services': 'Services',
        'nav.gallery': 'Gallery',
        'nav.about': 'About',
        'nav.reviews': 'Reviews',
        'nav.contact': 'Contact',
        'nav.book': 'Book Now',

        'hero.eyebrow': "Alanya's Premier Beauty Studio",
        'hero.line1': 'Luxury Nail',
        'hero.line2': '& Lash',
        'hero.line3': 'Experience',
        'hero.sub': 'Where beauty meets artistry. Discover premium nail care, lash perfection, and a sanctuary of elegance in the heart of Alanya, Türkiye.',
        'hero.ig': 'Follow Our Beauty World',

        'cta.book': 'Book Appointment',
        'cta.services': 'Explore Services',

        'sec.services.eyebrow': 'Our Expertise',
        'sec.services.title': 'Premium Beauty Services',
        'sec.services.lead': 'Each service is a ritual of care, crafted with precision and artistry for the discerning woman.',

        'svc.manicure.name': 'Luxury Manicure',
        'svc.manicure.desc': 'An indulgent ritual for your hands — shaping, cuticle care, and nourishing treatments that leave nails impeccably perfect.',
        'svc.pedicure.name': 'Premium Pedicure',
        'svc.pedicure.desc': 'Soothing soaks, expert care, and flawless finishing — a head-to-toe luxury experience for beautifully treated feet.',
        'svc.gel.name': 'Gel Nails',
        'svc.gel.desc': 'Long-lasting luxury with a mirror-shine finish. Our gel applications are flawless, durable, and beautifully crafted.',
        'svc.art.name': 'Nail Art',
        'svc.art.desc': 'Bespoke artistic creations — from minimalist chic to elaborate masterpieces. Your nails become a canvas for self-expression.',
        'svc.russian.name': 'Russian Manicure',
        'svc.russian.desc': 'The gold standard of precision nail care. Meticulous e-file cuticle treatment for perfectly defined, ultra-clean results.',
        'svc.lash.name': 'Lash Services',
        'svc.lash.desc': 'Captivating lash extensions and lifts that enhance your natural beauty. Wake up effortlessly glamorous every morning.',
        'svc.extensions.name': 'Nail Extensions',
        'svc.extensions.desc': 'Transform your nails with precision acrylic or gel extensions. The perfect length and shape, flawlessly sculpted.',
        'svc.beauty.name': 'Beauty Care',
        'svc.beauty.desc': 'A comprehensive approach to your beauty — from skincare treatments to full beauty rituals. We care for all of you.',

        'sec.gallery.eyebrow': 'Our Work',
        'sec.gallery.title': 'Beauty in Detail',
        'sec.gallery.lead': 'A curated collection of our finest nail artistry and beauty transformations.',
        'gallery.cta': 'View More on Instagram',

        'sec.about.eyebrow': 'Our Story',
        'about.title1': 'A Sanctuary of',
        'about.title2': 'Beauty & Elegance',
        'about.p1': 'Nestled in the heart of Alanya, Queen Nail Alanya was born from a passion for beauty craftsmanship and an unwavering commitment to luxury. We believe every woman deserves to feel like royalty.',
        'about.p2': 'Our studio combines the finest techniques from Russian nail mastery with European elegance and the warmth of Turkish hospitality. Each visit is a carefully curated experience — from the moment you arrive to the moment you leave, radiant and renewed.',
        'about.pillar1.title': 'Premium Hygiene',
        'about.pillar1.desc': 'Hospital-grade sterilization standards',
        'about.pillar2.title': 'Expert Craftsmanship',
        'about.pillar2.desc': 'Trained specialists in every service',
        'about.pillar3.title': 'Luxury Materials',
        'about.pillar3.desc': 'Only premium-grade products used',
        'about.cta': 'Book Your Experience',

        'sec.reviews.eyebrow': 'Client Stories',
        'sec.reviews.title': 'What Our Queens Say',

        'sec.ig.eyebrow': 'Follow Us',
        'sec.ig.title': 'Our Beauty World',
        'sec.ig.lead': 'Follow our daily beauty transformations and nail artistry on Instagram.',
        'ig.cta': 'Follow @queen_nail_alanya',
        'ig.meta': '3,800+ followers · Daily nail inspiration',

        'sec.contact.eyebrow': 'Find Us',
        'sec.contact.title': 'Visit Our Studio',
        'sec.contact.lead': "We're ready to welcome you into our world of luxury beauty.",
        'contact.location.label': 'Location',
        'contact.phone.label': 'Phone',
        'contact.ig.label': 'Instagram',
        'contact.hours.label': 'Opening Hours',
    },

    tr: {
        'nav.home': 'Ana Sayfa',
        'nav.services': 'Hizmetler',
        'nav.gallery': 'Galeri',
        'nav.about': 'Hakkımızda',
        'nav.reviews': 'Yorumlar',
        'nav.contact': 'İletişim',
        'nav.book': 'Randevu Al',

        'hero.eyebrow': "Alanya'nın Önde Gelen Güzellik Stüdyosu",
        'hero.line1': 'Lüks Tırnak',
        'hero.line2': 've Kirpik',
        'hero.line3': 'Deneyimi',
        'hero.sub': "Güzellik sanatla buluşuyor. Alanya'nın kalbinde premium tırnak bakımı, mükemmel kirpik ve bir zarafet sığınağı keşfedin.",
        'hero.ig': 'Güzellik Dünyamızı Takip Edin',

        'cta.book': 'Randevu Al',
        'cta.services': 'Hizmetleri Keşfet',

        'sec.services.eyebrow': 'Uzmanlığımız',
        'sec.services.title': 'Premium Güzellik Hizmetleri',
        'sec.services.lead': 'Her hizmet, seçkin kadın için hassasiyet ve ustalıkla hazırlanmış bir bakım ritüelidir.',

        'svc.manicure.name': 'Lüks Manikür',
        'svc.manicure.desc': 'Elleriniz için şımarıkça bir ritüel — şekillendirme, tırnak eti bakımı ve besleyici tedavilerle mükemmel tırnaklar.',
        'svc.pedicure.name': 'Premium Pedikür',
        'svc.pedicure.desc': 'Rahatlatıcı ıslatma, uzman bakım ve kusursuz bitiriş — güzelce bakılmış ayaklar için baştan sona lüks deneyim.',
        'svc.gel.name': 'Jel Tırnak',
        'svc.gel.desc': 'Ayna parlaklığında uzun ömürlü lüks. Jel uygulamalarımız kusursuz, dayanıklı ve güzelce işlenmiştir.',
        'svc.art.name': 'Tırnak Sanatı',
        'svc.art.desc': 'Minimalist şıklıktan ayrıntılı şaheserlere — kişiye özel sanatsal yaratımlar. Tırnaklarınız öz ifadenizin tuvali olur.',
        'svc.russian.name': 'Rus Manikürdü',
        'svc.russian.desc': 'Hassas tırnak bakımının altın standardı. Mükemmel tanımlanmış, ultra temiz sonuçlar için özenli e-file tırnak eti tedavisi.',
        'svc.lash.name': 'Kirpik Hizmetleri',
        'svc.lash.desc': 'Doğal güzelliğinizi artıran büyüleyici kirpik uzantıları ve liftler. Her sabah zahmetsizce çekici uyanın.',
        'svc.extensions.name': 'Tırnak Uzatma',
        'svc.extensions.desc': 'Hassas akrilik veya jel uzantılarla tırnaklarınızı dönüştürün. Mükemmel uzunluk ve şekil, kusursuz biçimde heykelleştirildi.',
        'svc.beauty.name': 'Güzellik Bakımı',
        'svc.beauty.desc': 'Güzelliğinize kapsamlı bir yaklaşım — cilt bakımı tedavilerinden tam güzellik ritüellerine. Sizin tümünüzle ilgileniyoruz.',

        'sec.gallery.eyebrow': 'Çalışmalarımız',
        'sec.gallery.title': 'Detayda Güzellik',
        'sec.gallery.lead': 'En iyi tırnak sanatımızın ve güzellik dönüşümlerimizin seçilmiş koleksiyonu.',
        'gallery.cta': "Instagram'da Daha Fazlasını Gör",

        'sec.about.eyebrow': 'Hikayemiz',
        'about.title1': 'Bir Sığınak',
        'about.title2': 'Güzellik ve Zarafet',
        'about.p1': "Alanya'nın kalbinde yer alan Queen Nail Alanya, güzellik zanaatkarlığına olan tutku ve lükse olan kararlılıktan doğdu. Her kadının kraliyet gibi hissetmeyi hak ettiğine inanıyoruz.",
        'about.p2': "Stüdyomuz, Rus tırnak ustalığının en iyi tekniklerini Avrupa zarafeti ve Türk misafirperverliğinin sıcaklığıyla birleştiriyor. Her ziyaret özenle hazırlanmış bir deneyim.",
        'about.pillar1.title': 'Premium Hijyen',
        'about.pillar1.desc': 'Hastane sınıfı sterilizasyon standartları',
        'about.pillar2.title': 'Uzman İşçilik',
        'about.pillar2.desc': 'Her hizmette eğitimli uzmanlar',
        'about.pillar3.title': 'Lüks Malzemeler',
        'about.pillar3.desc': 'Yalnızca premium kaliteli ürünler kullanılır',
        'about.cta': 'Deneyiminizi Rezerve Edin',

        'sec.reviews.eyebrow': 'Müşteri Hikayeleri',
        'sec.reviews.title': 'Kraliçelerimiz Ne Diyor',

        'sec.ig.eyebrow': 'Bizi Takip Edin',
        'sec.ig.title': 'Güzellik Dünyamız',
        'sec.ig.lead': "Instagram'da günlük güzellik dönüşümlerimizi ve tırnak sanatımızı takip edin.",
        'ig.cta': '@queen_nail_alanya Takip Et',
        'ig.meta': '3.800+ takipçi · Günlük tırnak ilhamı',

        'sec.contact.eyebrow': 'Bizi Bulun',
        'sec.contact.title': 'Stüdyomuzu Ziyaret Edin',
        'sec.contact.lead': 'Lüks güzellik dünyamıza sizi kabul etmeye hazırız.',
        'contact.location.label': 'Konum',
        'contact.phone.label': 'Telefon',
        'contact.ig.label': 'Instagram',
        'contact.hours.label': 'Çalışma Saatleri',
    },

    ru: {
        'nav.home': 'Главная',
        'nav.services': 'Услуги',
        'nav.gallery': 'Галерея',
        'nav.about': 'О нас',
        'nav.reviews': 'Отзывы',
        'nav.contact': 'Контакты',
        'nav.book': 'Записаться',

        'hero.eyebrow': 'Премиальная студия красоты в Алании',
        'hero.line1': 'Роскошный маникюр',
        'hero.line2': 'и наращивание',
        'hero.line3': 'ресниц',
        'hero.sub': 'Там, где красота встречается с мастерством. Откройте для себя премиальный уход за ногтями, идеальные ресницы и обитель элегантности в сердце Алании, Турция.',
        'hero.ig': 'Следите за нашим миром красоты',

        'cta.book': 'Записаться',
        'cta.services': 'Посмотреть услуги',

        'sec.services.eyebrow': 'Наша экспертиза',
        'sec.services.title': 'Премиальные услуги красоты',
        'sec.services.lead': 'Каждая услуга — это ритуал заботы, созданный с точностью и мастерством для взыскательной женщины.',

        'svc.manicure.name': 'Роскошный маникюр',
        'svc.manicure.desc': 'Роскошный ритуал для ваших рук — придание формы, уход за кутикулой и питательные процедуры для безупречно идеальных ногтей.',
        'svc.pedicure.name': 'Премиальный педикюр',
        'svc.pedicure.desc': 'Расслабляющие ванночки, экспертный уход и безупречная отделка — роскошный опыт от головы до ног для красивых ухоженных ног.',
        'svc.gel.name': 'Гель-лак',
        'svc.gel.desc': 'Долговечная роскошь с зеркальным блеском. Наши гелевые покрытия безупречны, долговечны и красиво выполнены.',
        'svc.art.name': 'Дизайн ногтей',
        'svc.art.desc': 'Индивидуальные художественные творения — от минималистичного шика до сложных шедевров. Ваши ногти становятся холстом для самовыражения.',
        'svc.russian.name': 'Русский маникюр',
        'svc.russian.desc': 'Золотой стандарт точного ухода за ногтями. Тщательная обработка кутикулы аппаратом для идеально четких, ультрачистых результатов.',
        'svc.lash.name': 'Услуги для ресниц',
        'svc.lash.desc': 'Пленительные наращивание ресниц и ламинирование, которые подчеркивают вашу природную красоту. Просыпайтесь восхитительно гламурными каждое утро.',
        'svc.extensions.name': 'Наращивание ногтей',
        'svc.extensions.desc': 'Преобразите ногти с помощью точных акриловых или гелевых наращиваний. Идеальная длина и форма, безупречно вылеплены.',
        'svc.beauty.name': 'Уход за красотой',
        'svc.beauty.desc': 'Комплексный подход к вашей красоте — от процедур по уходу за кожей до полных ритуалов красоты. Мы заботимся обо всём вас.',

        'sec.gallery.eyebrow': 'Наши работы',
        'sec.gallery.title': 'Красота в деталях',
        'sec.gallery.lead': 'Тщательно отобранная коллекция наших лучших работ по дизайну ногтей и преображениям красоты.',
        'gallery.cta': 'Смотреть больше в Instagram',

        'sec.about.eyebrow': 'Наша история',
        'about.title1': 'Обитель',
        'about.title2': 'Красоты и Элегантности',
        'about.p1': 'Расположенный в сердце Алании, Queen Nail Alanya родился из страсти к мастерству красоты и непоколебимой приверженности роскоши. Мы верим, что каждая женщина заслуживает чувствовать себя королевой.',
        'about.p2': 'Наша студия сочетает лучшие техники русского мастерства по ногтям с европейской элегантностью и теплотой турецкого гостеприимства. Каждый визит — это тщательно продуманный опыт.',
        'about.pillar1.title': 'Премиальная гигиена',
        'about.pillar1.desc': 'Стандарты стерилизации больничного класса',
        'about.pillar2.title': 'Экспертное мастерство',
        'about.pillar2.desc': 'Обученные специалисты в каждой услуге',
        'about.pillar3.title': 'Люксовые материалы',
        'about.pillar3.desc': 'Используются только материалы премиального качества',
        'about.cta': 'Забронировать опыт',

        'sec.reviews.eyebrow': 'Истории клиентов',
        'sec.reviews.title': 'Что говорят наши королевы',

        'sec.ig.eyebrow': 'Подписывайтесь',
        'sec.ig.title': 'Наш мир красоты',
        'sec.ig.lead': 'Следите за нашими ежедневными преображениями красоты и дизайном ногтей в Instagram.',
        'ig.cta': 'Подписаться @queen_nail_alanya',
        'ig.meta': '3 800+ подписчиков · Ежедневное вдохновение',

        'sec.contact.eyebrow': 'Найдите нас',
        'sec.contact.title': 'Посетите нашу студию',
        'sec.contact.lead': 'Мы готовы принять вас в наш мир роскошной красоты.',
        'contact.location.label': 'Адрес',
        'contact.phone.label': 'Телефон',
        'contact.ig.label': 'Instagram',
        'contact.hours.label': 'Часы работы',
    }
};

// ─── Language Switcher ────────────────────────────────────────────────────
let currentLang = localStorage.getItem('qna-lang') || 'en';

function applyTranslation(el, text) {
    if (!el.querySelector('svg, img')) {
        el.textContent = text;
        return;
    }
    // Element contains SVG/img — update only the first non-empty text node
    for (const node of el.childNodes) {
        if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
            node.textContent = text + ' ';
            return;
        }
    }
}

function setLanguage(lang) {
    if (!translations[lang]) return;
    currentLang = lang;
    localStorage.setItem('qna-lang', lang);
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const text = (translations[lang] && translations[lang][key])
            || (translations['en'] && translations['en'][key])
            || '';
        if (text) applyTranslation(el, text);
    });

    document.querySelectorAll('[data-lang]').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });
}

document.querySelectorAll('[data-lang]').forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.getAttribute('data-lang')));
});

// ─── Page Loader ──────────────────────────────────────────────────────────
const loader = document.getElementById('loader');
window.addEventListener('load', () => {
    setTimeout(() => {
        loader.classList.add('hidden');
        document.body.classList.remove('loading');
        document.querySelector('.hero').classList.add('hero-loaded');
    }, 900);
});

// ─── Navbar Scroll ────────────────────────────────────────────────────────
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// ─── Mobile Menu (slide-in panel) ─────────────────────────────────────────
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const mmBackdrop = document.getElementById('mmBackdrop');
const mmClose = document.getElementById('mmClose');
const mmLinks = document.querySelectorAll('.mm-link');

function openMenu() {
    mobileMenu.classList.add('open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    menuToggle.classList.add('active');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
}

function closeMenu() {
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    menuToggle.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
}

menuToggle.addEventListener('click', () => {
    mobileMenu.classList.contains('open') ? closeMenu() : openMenu();
});

mmClose.addEventListener('click', closeMenu);
mmBackdrop.addEventListener('click', closeMenu);
mmLinks.forEach(link => link.addEventListener('click', closeMenu));

document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) closeMenu();
});

// ─── Scroll Reveal ────────────────────────────────────────────────────────
const revealEls = document.querySelectorAll('.reveal-up, .reveal-scale');

const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObs.unobserve(entry.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => revealObs.observe(el));

// ─── Smooth Scroll ────────────────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
        const target = document.querySelector(link.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        const offset = navbar.offsetHeight + 16;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
    });
});

// ─── Gallery Lightbox ─────────────────────────────────────────────────────
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbClose = document.getElementById('lbClose');
const lbPrev = document.getElementById('lbPrev');
const lbNext = document.getElementById('lbNext');
const lbBackdrop = document.getElementById('lbBackdrop');

let currentLbIndex = 0;

const galleryImages = Array.from(galleryItems).map(item => ({
    src: item.querySelector('img').src,
    alt: item.querySelector('img').alt,
}));

function openLightbox(index) {
    currentLbIndex = index;
    lbImg.src = galleryImages[index].src;
    lbImg.alt = galleryImages[index].alt;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lbClose.focus();
}

function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

function prevImage() {
    currentLbIndex = (currentLbIndex - 1 + galleryImages.length) % galleryImages.length;
    lbImg.style.opacity = '0';
    setTimeout(() => {
        lbImg.src = galleryImages[currentLbIndex].src;
        lbImg.alt = galleryImages[currentLbIndex].alt;
        lbImg.style.opacity = '1';
    }, 200);
}

function nextImage() {
    currentLbIndex = (currentLbIndex + 1) % galleryImages.length;
    lbImg.style.opacity = '0';
    setTimeout(() => {
        lbImg.src = galleryImages[currentLbIndex].src;
        lbImg.alt = galleryImages[currentLbIndex].alt;
        lbImg.style.opacity = '1';
    }, 200);
}

galleryItems.forEach((item, i) => {
    item.addEventListener('click', () => openLightbox(i));
    item.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(i); }
    });
});

lbImg.style.transition = 'opacity .2s ease';
lbClose.addEventListener('click', closeLightbox);
lbBackdrop.addEventListener('click', closeLightbox);
lbPrev.addEventListener('click', prevImage);
lbNext.addEventListener('click', nextImage);

document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') prevImage();
    if (e.key === 'ArrowRight') nextImage();
});

let lbTouchX = 0;
lightbox.addEventListener('touchstart', e => { lbTouchX = e.touches[0].clientX; }, { passive: true });
lightbox.addEventListener('touchend', e => {
    const diff = lbTouchX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) diff > 0 ? nextImage() : prevImage();
}, { passive: true });

// ─── Reviews Carousel ─────────────────────────────────────────────────────
const track = document.getElementById('reviewsTrack');
const prevBtn = document.getElementById('prevReview');
const nextBtn = document.getElementById('nextReview');
const dotsWrap = document.getElementById('revDots');

let revIndex = 0;
let revPerView = getRevPerView();
let autoTimer = null;

function getRevPerView() {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640) return 2;
    return 1;
}

function getTotalSlides() {
    return Math.ceil(track.children.length / revPerView);
}

function buildDots() {
    dotsWrap.innerHTML = '';
    const total = getTotalSlides();
    for (let i = 0; i < total; i++) {
        const btn = document.createElement('button');
        btn.className = 'rev-dot' + (i === revIndex ? ' active' : '');
        btn.setAttribute('aria-label', `Go to slide ${i + 1}`);
        btn.setAttribute('role', 'tab');
        btn.addEventListener('click', () => goToSlide(i));
        dotsWrap.appendChild(btn);
    }
}

function updateCarousel() {
    const cardWidth = track.children[0].getBoundingClientRect().width;
    const gap = 20;
    track.style.transform = `translateX(-${revIndex * (cardWidth + gap)}px)`;
    document.querySelectorAll('.rev-dot').forEach((d, i) => {
        d.classList.toggle('active', i === revIndex);
    });
}

function goToSlide(i) {
    revIndex = Math.max(0, Math.min(i, getTotalSlides() - 1));
    updateCarousel();
}

prevBtn.addEventListener('click', () => {
    revIndex = revIndex === 0 ? getTotalSlides() - 1 : revIndex - 1;
    updateCarousel();
    resetAutoplay();
});
nextBtn.addEventListener('click', () => {
    revIndex = (revIndex + 1) % getTotalSlides();
    updateCarousel();
    resetAutoplay();
});

function startAutoplay() {
    autoTimer = setInterval(() => {
        revIndex = (revIndex + 1) % getTotalSlides();
        updateCarousel();
    }, 5000);
}

function resetAutoplay() {
    clearInterval(autoTimer);
    startAutoplay();
}

let touchStartX = 0;
track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
track.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) diff > 0 ? nextBtn.click() : prevBtn.click();
}, { passive: true });

window.addEventListener('resize', () => {
    revPerView = getRevPerView();
    revIndex = 0;
    buildDots();
    updateCarousel();
});

buildDots();
updateCarousel();
startAutoplay();

// ─── Hero Video Parallax ──────────────────────────────────────────────────
const heroVideo = document.querySelector('.hero-video');

window.addEventListener('scroll', () => {
    if (!heroVideo) return;
    const y = window.scrollY;
    if (y > 0) {
        heroVideo.style.transform = `scale(1) translateY(${y * 0.25}px)`;
    }
}, { passive: true });

// ─── Navbar Active Link ───────────────────────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const sectionObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
            });
        }
    });
}, { rootMargin: `-${navbar.offsetHeight + 20}px 0px -60% 0px` });

sections.forEach(sec => sectionObs.observe(sec));

// ─── Sticky Book Now ──────────────────────────────────────────────────────
const stickyBook = document.getElementById('stickyBook');
const heroSection = document.getElementById('hero');
const footer = document.querySelector('.footer');

function updateStickyBook() {
    const heroBottom = heroSection.getBoundingClientRect().bottom;
    const footerTop = footer.getBoundingClientRect().top;
    const pastHero = heroBottom < 0;
    const footerNear = footerTop < window.innerHeight - 20;

    stickyBook.classList.toggle('visible', pastHero && !footerNear);
}

window.addEventListener('scroll', updateStickyBook, { passive: true });

// ─── Init ─────────────────────────────────────────────────────────────────
setLanguage(currentLang);
