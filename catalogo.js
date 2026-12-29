const WHATSAPP_NUMBER = '56944933271';
const CLP_PER_USD = 950; // Referencia aproximada para mostrar precios en USD

function trackEvent(eventName, params = {}) {
    if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, params);
    }
}

const CATALOG_TRANSLATIONS = {
    es: {
        meta: {
            title: 'Catálogo | Paula Valdés Sancy',
            description: 'Catálogo de obras disponibles y precios en CLP de Paula Valdés Sancy.'
        },
        header: { subtitle: 'Acrílico y acuarela' },
        nav: {
            aria: 'Navegación principal',
            home: 'Inicio',
            gallery: 'Obras',
            shop: 'Comprar',
            about: 'Sobre mí',
            experience: 'Trayectoria',
            awards: 'Reconocimientos',
            contact: 'Contacto'
        },
        catalog: {
            eyebrow: 'Tienda · Obra original',
            title: 'Catálogo de Obras',
            subtitle: 'Piezas originales con precios en pesos chilenos (CLP) y dólares estadounidenses (USD aprox.). Envíos y coordinación directa por WhatsApp.',
            filterAria: 'Filtrar catálogo',
            all: 'Todas',
            disponible: 'Disponibles',
            acrilico: 'Acrílico',
            acuarela: 'Acuarela',
            oleo: 'Óleo',
            sold: 'Vendido',
            available: 'Disponible',
            buyBtn: 'Comprar por WhatsApp',
            buyMsg: (title, price) => `Hola Paula, me interesa comprar tu obra "${title}" (${price}). ¿Sigue disponible?`,
            backToPortfolio: '← Volver al portafolio',
            info1Title: 'Obra original y firmada',
            info1Desc: 'Cada pieza es única, firmada por la artista y acompañada de certificado de autenticidad.',
            info2Title: 'Envíos seguros',
            info2Desc: 'Despacho desde Pucón a todo Chile y al extranjero con embalaje protector especializado.',
            info3Title: 'Enmarcación',
            info3Desc: 'Podemos coordinar marco a medida antes del envío según tu espacio y preferencia.',
            commEyebrow: 'A pedido',
            commTitle: '¿Buscas un tamaño o paleta especial?',
            commDesc: 'Realizo encargos personalizados en acrílico y acuarela adaptados a tu espacio. Escríbeme para conversar tu idea.',
            commBtn: 'Consultar por encargo',
            commMsg: 'Hola Paula, me interesa encargar una obra a pedido.'
        },
        lightbox: {
            close: 'Cerrar',
            prev: 'Obra anterior',
            next: 'Siguiente obra'
        },
        contact: {
            eyebrow: 'Conversemos',
            title: 'Contacto',
            location: 'Pucón, Chile · 2026',
            whatsappBtn: 'Escríbeme por WhatsApp',
            whatsappMsg: 'Hola Paula, vi tu catálogo y me gustaría hacerte una consulta.',
            whatsappAria: 'Escribir por WhatsApp',
            whatsappTitle: 'Escríbeme por WhatsApp',
            copyright: '© 2026 Paula Valdés Sancy. Todos los derechos reservados.',
            backToTop: 'Volver arriba ↑'
        }
    },
    en: {
        meta: {
            title: 'Shop | Paula Valdés Sancy',
            description: 'Catalog of available artworks and CLP prices by Paula Valdés Sancy.'
        },
        header: { subtitle: 'Acrylic and watercolor' },
        nav: {
            aria: 'Main navigation',
            home: 'Home',
            gallery: 'Works',
            shop: 'Buy',
            about: 'About',
            experience: 'Experience',
            awards: 'Awards',
            contact: 'Contact'
        },
        catalog: {
            eyebrow: 'Shop · Original artwork',
            title: 'Artwork Catalog',
            subtitle: 'Original pieces priced in Chilean pesos (CLP) and US dollars (approx. USD). Shipping and direct coordination via WhatsApp.',
            filterAria: 'Filter catalog',
            all: 'All',
            disponible: 'Available',
            acrilico: 'Acrylic',
            acuarela: 'Watercolor',
            oleo: 'Oil',
            sold: 'Sold',
            available: 'Available',
            buyBtn: 'Buy via WhatsApp',
            buyMsg: (title, price) => `Hi Paula, I would like to buy your artwork "${title}" (${price}). Is it still available?`,
            backToPortfolio: '← Back to portfolio',
            info1Title: 'Original & Signed',
            info1Desc: 'Each piece is one of a kind, signed by the artist and accompanied by a certificate of authenticity.',
            info2Title: 'Safe Shipping',
            info2Desc: 'Shipped from Pucón across Chile and worldwide with specialized protective packaging.',
            info3Title: 'Framing',
            info3Desc: 'Custom framing can be arranged before shipping to suit your space and preference.',
            commEyebrow: 'Commissions',
            commTitle: 'Looking for a custom size or palette?',
            commDesc: 'I accept commissioned works in acrylic and watercolor tailored to your space. Message me to discuss your idea.',
            commBtn: 'Inquire about a commission',
            commMsg: 'Hi Paula, I would like to inquire about a custom commissioned artwork.'
        },
        lightbox: {
            close: 'Close',
            prev: 'Previous artwork',
            next: 'Next artwork'
        },
        contact: {
            eyebrow: 'Let’s talk',
            title: 'Contact',
            location: 'Pucón, Chile · 2026',
            whatsappBtn: 'Message me on WhatsApp',
            whatsappMsg: 'Hi Paula, I saw your catalog and would like to make an inquiry.',
            whatsappAria: 'Message on WhatsApp',
            whatsappTitle: 'Message me on WhatsApp',
            copyright: '© 2026 Paula Valdés Sancy. All rights reserved.',
            backToTop: 'Back to top ↑'
        }
    }
};

const CATALOG_ITEMS = [
    // --- Disponibles (3 filas x 3 columnas, ordenadas por color y temática) ---
    // Fila 1: Lagos, horizontes y atmósferas
    {
        id: 'mallolafquen',
        src: 'img/Lago II.webp',
        images: ['img/Lago II.webp', 'img/Lago II lateral.webp'],
        medium: 'acrilico',
        price: '$ 350.000',
        sold: false,
        es: { title: 'Mallolafquén', meta: '100 x 130 cm · Acrílico' },
        en: { title: 'Mallolafquén', meta: '100 x 130 cm · Acrylic' }
    },
    {
        id: 'magic',
        src: 'img/Magic Mountains.webp',
        medium: 'acrilico',
        price: '$ 120.000',
        sold: false,
        es: { title: 'Magic Mountains', meta: '60 x 90 cm · Acrílico' },
        en: { title: 'Magic Mountains', meta: '60 x 90 cm · Acrylic' }
    },
    {
        id: 'alma',
        src: 'img/Alma.webp',
        images: ['img/Alma.webp', 'img/Alma 1.webp', 'img/Alma 2.webp'],
        medium: 'acrilico',
        price: '$ 150.000',
        sold: false,
        es: { title: 'Alma', meta: '70 x 100 cm · Acrílico' },
        en: { title: 'Alma', meta: '70 x 100 cm · Acrylic' }
    },
    // Fila 2: Presencia, identidad y paisaje rural
    {
        id: 'contemplacion',
        src: 'img/Contemplacion.webp',
        medium: 'acrilico',
        price: '$ 180.000',
        sold: false,
        es: { title: 'Contemplación', meta: '70 x 100 cm · Acrílico' },
        en: { title: 'Contemplation', meta: '70 x 100 cm · Acrylic' }
    },
    {
        id: 'rehue',
        src: 'img/Rehue.webp',
        medium: 'acrilico',
        price: '$ 180.000',
        sold: false,
        es: { title: 'Conexión ancestral', meta: '70 x 100 cm · Acrílico' },
        en: { title: 'Ancestral Connection', meta: '70 x 100 cm · Acrylic' }
    },
    {
        id: 'granero',
        src: 'img/Granero.webp',
        medium: 'oleo',
        price: '$ 90.000',
        sold: false,
        es: { title: 'Granero', meta: '30 x 40 cm · Óleo sobre papel' },
        en: { title: 'Barn', meta: '30 x 40 cm · Oil on paper' }
    },
    {
        id: 'volcanprimavera',
        src: 'img/volcan primavera.webp',
        medium: 'oleo',
        price: '$ 90.000',
        sold: false,
        es: { title: 'Volcán Villarrica en primavera', meta: '30 x 40 cm · Óleo sobre papel' },
        en: { title: 'Villarrica Volcano in Spring', meta: '30 x 40 cm · Oil on paper' }
    },
    // Fila 3: Botánica y bosque en acuarela
    {
        id: 'danza',
        src: 'img/Danza de las flores.webp',
        medium: 'acuarela',
        price: '$ 160.000',
        sold: false,
        es: { title: 'Danza de las flores', meta: '61 x 91 cm · Acuarela' },
        en: { title: 'Dance of the Flowers', meta: '61 x 91 cm · Watercolor' }
    },
    {
        id: 'rododendros',
        src: 'img/Rododendros.webp',
        medium: 'acuarela',
        price: '$ 160.000',
        sold: false,
        es: { title: 'Rododendros', meta: '61 x 91 cm · Acuarela' },
        en: { title: 'Rhododendrons', meta: '61 x 91 cm · Watercolor' }
    },
    {
        id: 'memorias',
        src: 'img/Memorias del bosque.webp',
        medium: 'acuarela',
        price: '$ 160.000',
        sold: false,
        es: { title: 'Memorias del bosque', meta: '61 x 91 cm · Acuarela' },
        en: { title: 'Memories of the Forest', meta: '61 x 91 cm · Watercolor' }
    },

    // --- Vendidas (ordenadas por color y temática) ---
    // Luz, volcán y montaña
    {
        id: 'umbral',
        src: 'img/Umbral de Luz.webp',
        medium: 'acrilico',
        price: null,
        sold: true,
        es: { title: 'Umbral de luz', meta: '50 x 120 cm · Acrílico' },
        en: { title: 'Threshold of Light', meta: '50 x 120 cm · Acrylic' }
    },
    {
        id: 'volcan',
        src: 'img/Volcan vista sur.webp',
        medium: 'oleo',
        price: null,
        sold: true,
        es: { title: 'Volcán vista sur', meta: '30 x 40 cm · Óleo sobre papel' },
        en: { title: 'Volcano South View', meta: '30 x 40 cm · Oil on paper' }
    },
    {
        id: 'villarrica',
        src: 'img/Latido del Villarrica.webp',
        medium: 'oleo',
        price: null,
        sold: true,
        es: { title: 'Latido del Villarrica', meta: '30 x 40 cm · Óleo sobre papel' },
        en: { title: 'Heartbeat of Villarrica', meta: '30 x 40 cm · Oil on paper' }
    },
    // Sur, color y contraste
    {
        id: 'colorespucon',
        src: 'img/Colores de Pucon.webp',
        medium: 'acrilico',
        price: null,
        sold: true,
        es: { title: 'Colores de Pucón', meta: '50 x 70 cm · Acrílico' },
        en: { title: 'Colors of Pucón', meta: '50 x 70 cm · Acrylic' }
    },
    {
        id: 'refugio',
        src: 'img/Refugio en el sur.webp',
        medium: 'oleo',
        price: null,
        sold: true,
        es: { title: 'Refugio en el sur', meta: '30 x 40 cm · Óleo sobre papel' },
        en: { title: 'Refuge in the South', meta: '30 x 40 cm · Oil on paper' }
    },
    {
        id: 'simultaneo',
        src: 'img/Simultaneo 1.webp',
        images: ['img/Simultaneo 1.webp', 'img/Simultaneo 2.webp', 'img/Simultaneo 3.webp'],
        medium: 'acrilico',
        price: null,
        sold: true,
        es: { title: 'Simultáneo', meta: '100 x 100 cm · Acrílico · 3 vistas' },
        en: { title: 'Simultaneous', meta: '100 x 100 cm · Acrylic · 3 views' }
    },
    // Flores y botánica delicada
    {
        id: 'peonias',
        src: 'img/Peonias.webp',
        medium: 'acuarela',
        price: null,
        sold: true,
        es: { title: 'Peonías', meta: '25 x 25 cm · Acuarela' },
        en: { title: 'Peonies', meta: '25 x 25 cm · Watercolor' }
    },
    {
        id: 'magnolio',
        src: 'img/Magnolio.webp',
        medium: 'acuarela',
        price: null,
        sold: true,
        es: { title: 'Magnolio', meta: '30 x 25 cm · Acuarela' },
        en: { title: 'Magnolia', meta: '30 x 25 cm · Watercolor' }
    },
    {
        id: 'lilium',
        src: 'img/Lilium.webp',
        medium: 'acuarela',
        price: null,
        sold: true,
        es: { title: 'Lilium', meta: '30 x 40 cm · Acuarela' },
        en: { title: 'Lilium', meta: '30 x 40 cm · Watercolor' }
    },
    // Naturaleza silvestre, bosque y fauna
    {
        id: 'floressilvestres',
        src: 'img/Flores silvestres.webp',
        medium: 'acuarela',
        price: null,
        sold: true,
        es: { title: 'Flores silvestres', meta: '20 x 30 cm · Acuarela' },
        en: { title: 'Wildflowers', meta: '20 x 30 cm · Watercolor' }
    },
    {
        id: 'fungi',
        src: 'img/Reino fungi.webp',
        medium: 'acrilico',
        price: null,
        sold: true,
        es: { title: 'Reino fungi', meta: '40 x 100 cm · Acrílico' },
        en: { title: 'Fungi Kingdom', meta: '40 x 100 cm · Acrylic' }
    },
    {
        id: 'flora',
        src: 'img/Flora y fauna en acuarela.webp',
        medium: 'acuarela',
        price: null,
        sold: true,
        es: { title: 'Fauna en acuarela', meta: '25 x 25 cm · Acuarela' },
        en: { title: 'Watercolor Fauna', meta: '25 x 25 cm · Watercolor' }
    },
    // Cierre botánico
    {
        id: 'jardin',
        src: 'img/Jardin secreto.webp',
        medium: 'oleo',
        price: null,
        sold: true,
        es: { title: 'Jardín secreto', meta: '30 x 40 cm · Óleo sobre papel' },
        en: { title: 'Secret Garden', meta: '30 x 40 cm · Oil on paper' }
    }
];

function getNestedValue(obj, path) {
    return path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);
}

const catalogGrid = document.getElementById('catalog-grid');
const filterButtons = document.querySelectorAll('.filter-btn');
const langButtons = document.querySelectorAll('.lang-btn');
const footerWhatsapp = document.getElementById('footer-whatsapp');
const floatWhatsapp = document.getElementById('float-whatsapp');
const commissionWhatsapp = document.getElementById('commission-whatsapp');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxCounter = document.getElementById('lightbox-counter');
const lightboxWhatsapp = document.getElementById('lightbox-whatsapp');

let currentLang = 'es';
let currentFilter = 'all';
let visibleItems = [];
let currentIndex = -1;
let currentSlideImages = null;
let currentSlideIndex = 0;

function getPriceLabel(item) {
    if (item.sold) return CATALOG_TRANSLATIONS[currentLang].catalog.sold;
    const clpValue = Number(item.price.replace(/[^\d]/g, ''));
    const usdApprox = Math.round(clpValue / CLP_PER_USD);
    return `${item.price} CLP / ≈ $${usdApprox} USD`;
}

function showLightboxItem(index) {
    if (!lightbox || !visibleItems.length) return;
    currentIndex = (index + visibleItems.length) % visibleItems.length;
    const item = visibleItems[currentIndex];
    const info = item[currentLang];
    const dict = CATALOG_TRANSLATIONS[currentLang].catalog;

    if (Array.isArray(item.images) && item.images.length > 1) {
        currentSlideImages = item.images;
        currentSlideIndex = 0;
        lightboxImg.src = currentSlideImages[0];
        lightboxImg.alt = `${info.title} (1/${currentSlideImages.length})`;
    } else {
        currentSlideImages = null;
        currentSlideIndex = 0;
        lightboxImg.src = item.src;
        lightboxImg.alt = info.title;
    }

    lightboxCaption.textContent = '';
    const strong = document.createElement('strong');
    strong.textContent = info.title;
    lightboxCaption.appendChild(strong);
    lightboxCaption.appendChild(document.createElement('br'));
    lightboxCaption.appendChild(document.createTextNode(`${info.meta} · ${getPriceLabel(item)}`));

    if (lightboxCounter) {
        lightboxCounter.textContent = currentSlideImages
            ? `1 / ${currentSlideImages.length}`
            : `${currentIndex + 1} / ${visibleItems.length}`;
    }

    if (lightboxWhatsapp) {
        if (item.sold) {
            lightboxWhatsapp.style.display = 'none';
        } else {
            lightboxWhatsapp.style.display = 'inline-flex';
            const msg = encodeURIComponent(dict.buyMsg(info.title, getPriceLabel(item)));
            lightboxWhatsapp.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
        }
    }

    trackEvent('ver_obra', { obra_titulo: info.title, pagina: 'catalogo' });
}

function openLightbox(index) {
    if (!lightbox) return;
    showLightboxItem(index);
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function navigateLightbox(step) {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (currentSlideImages && currentSlideImages.length > 1) {
        const nextSlide = currentSlideIndex + step;
        if (nextSlide >= 0 && nextSlide < currentSlideImages.length) {
            currentSlideIndex = nextSlide;
            lightboxImg.src = currentSlideImages[currentSlideIndex];
            if (lightboxCounter) {
                lightboxCounter.textContent = `${currentSlideIndex + 1} / ${currentSlideImages.length}`;
            }
            return;
        }
    }
    showLightboxItem(currentIndex + step);
}

function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
}

if (lightbox) {
    lightbox.addEventListener('click', e => {
        if (e.target === lightbox) closeLightbox();
    });
}

document.addEventListener('keydown', e => {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') navigateLightbox(1);
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
});

function renderCatalog() {
    if (!catalogGrid) return;
    const dict = CATALOG_TRANSLATIONS[currentLang].catalog;
    catalogGrid.textContent = '';

    const filtered = CATALOG_ITEMS
        .filter(item => {
            if (currentFilter === 'all') return true;
            if (currentFilter === 'disponible') return !item.sold;
            return item.medium === currentFilter;
        })
        .sort((a, b) => Number(a.sold) - Number(b.sold));

    visibleItems = filtered;

    filtered.forEach((item, index) => {
        const info = item[currentLang];
        const card = document.createElement('article');
        card.className = `catalog-card${item.sold ? ' is-sold' : ''}`;

        const imgWrap = document.createElement('div');
        imgWrap.className = 'catalog-img-wrap';
        imgWrap.setAttribute('role', 'button');
        imgWrap.setAttribute('tabindex', '0');
        imgWrap.setAttribute('aria-label', info.title);
        imgWrap.addEventListener('click', () => openLightbox(index));
        imgWrap.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openLightbox(index);
            }
        });

        const img = document.createElement('img');
        img.src = item.src;
        img.alt = info.title;
        img.loading = 'lazy';
        imgWrap.appendChild(img);

        const badge = document.createElement('span');
        badge.className = `status-badge ${item.sold ? 'badge-sold' : 'badge-available'}`;
        badge.textContent = item.sold ? dict.sold : dict.available;
        imgWrap.appendChild(badge);

        if (Array.isArray(item.images) && item.images.length > 1) {
            const viewsBadge = document.createElement('span');
            viewsBadge.className = 'views-badge';
            viewsBadge.textContent = currentLang === 'en'
                ? `${item.images.length} views`
                : `${item.images.length} vistas`;
            imgWrap.appendChild(viewsBadge);
        }

        const body = document.createElement('div');
        body.className = 'catalog-card-body';

        const title = document.createElement('h3');
        title.textContent = info.title;

        const meta = document.createElement('p');
        meta.className = 'catalog-meta';
        meta.textContent = info.meta;

        const footer = document.createElement('div');
        footer.className = 'catalog-card-footer';

        const priceWrap = document.createElement('div');
        priceWrap.className = 'catalog-price-group';

        const price = document.createElement('span');
        price.className = `catalog-price${item.sold ? ' price-sold' : ''}`;
        if (item.sold) {
            price.textContent = dict.sold;
            priceWrap.appendChild(price);
        } else {
            const clpValue = Number(item.price.replace(/[^\d]/g, ''));
            const usdApprox = Math.round(clpValue / CLP_PER_USD);
            const priceLabel = `${item.price} CLP / ~$${usdApprox} USD`;
            price.textContent = `${item.price} CLP`;
            priceWrap.appendChild(price);

            const usdEl = document.createElement('span');
            usdEl.className = 'catalog-price-usd';
            usdEl.textContent = `≈ $${usdApprox} USD`;
            priceWrap.appendChild(usdEl);

            const btn = document.createElement('a');
            btn.className = 'btn-buy';
            btn.target = '_blank';
            btn.rel = 'noopener noreferrer';
            const msg = encodeURIComponent(dict.buyMsg(info.title, priceLabel));
            btn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
            btn.textContent = dict.buyBtn;
            btn.addEventListener('click', () => {
                trackEvent('click_whatsapp', { origen: 'comprar_catalogo', obra_titulo: info.title, pagina: 'catalogo' });
            });
            footer.appendChild(priceWrap);
            footer.appendChild(btn);
        }

        if (item.sold) {
            footer.appendChild(priceWrap);
        }

        body.appendChild(title);
        body.appendChild(meta);
        body.appendChild(footer);

        card.appendChild(imgWrap);
        card.appendChild(body);
        catalogGrid.appendChild(card);
    });
}

function updateFilterCounts() {
    const dict = CATALOG_TRANSLATIONS[currentLang].catalog;
    const total = CATALOG_ITEMS.length;
    const disp = CATALOG_ITEMS.filter(i => !i.sold).length;
    const acri = CATALOG_ITEMS.filter(i => i.medium === 'acrilico').length;
    const acua = CATALOG_ITEMS.filter(i => i.medium === 'acuarela').length;
    const oleo = CATALOG_ITEMS.filter(i => i.medium === 'oleo').length;

    filterButtons.forEach(btn => {
        const f = btn.dataset.filter;
        if (f === 'all') btn.textContent = `${dict.all} (${total})`;
        if (f === 'disponible') btn.textContent = `${dict.disponible} (${disp})`;
        if (f === 'acrilico') btn.textContent = `${dict.acrilico} (${acri})`;
        if (f === 'acuarela') btn.textContent = `${dict.acuarela} (${acua})`;
        if (f === 'oleo') btn.textContent = `${dict.oleo} (${oleo})`;
    });
}

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        currentFilter = btn.dataset.filter;
        trackEvent('filtrar_galeria', { filtro: currentFilter, pagina: 'catalogo' });
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderCatalog();
    });
});

function setLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'es';
    const dict = CATALOG_TRANSLATIONS[currentLang];

    document.documentElement.lang = currentLang;
    document.body.dataset.lang = currentLang;
    document.title = dict.meta.title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', dict.meta.description);

    langButtons.forEach(btn => {
        const isActive = btn.dataset.lang === currentLang;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
    });

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const val = getNestedValue(dict, el.dataset.i18n);
        if (val !== undefined) el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
        const val = getNestedValue(dict, el.dataset.i18nAria);
        if (val !== undefined) el.setAttribute('aria-label', val);
    });

    const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(dict.contact.whatsappMsg)}`;
    if (footerWhatsapp) footerWhatsapp.href = waHref;
    if (floatWhatsapp) {
        floatWhatsapp.href = waHref;
        floatWhatsapp.setAttribute('aria-label', dict.contact.whatsappAria);
        floatWhatsapp.setAttribute('title', dict.contact.whatsappTitle);
    }
    if (commissionWhatsapp) {
        commissionWhatsapp.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(dict.catalog.commMsg)}`;
    }

    updateFilterCounts();
    renderCatalog();

    if (lightbox && lightbox.classList.contains('open') && currentIndex >= 0) {
        showLightboxItem(currentIndex);
    }

    try {
        localStorage.setItem('portfolio-lang', currentLang);
    } catch (_) {
        // Ignore storage errors
    }
}

langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        trackEvent('cambio_idioma', { idioma: btn.dataset.lang, pagina: 'catalogo' });
        setLanguage(btn.dataset.lang);
    });
});

document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
    link.addEventListener('click', () => {
        trackEvent('click_whatsapp', { origen: link.id || 'enlace', pagina: 'catalogo' });
    });
});

(function initLanguage() {
    let initial = 'es';
    try {
        const param = new URLSearchParams(window.location.search).get('lang');
        if (param === 'en' || param === 'es') {
            initial = param;
        } else {
            const saved = localStorage.getItem('portfolio-lang');
            if (saved === 'en' || saved === 'es') initial = saved;
        }
    } catch (_) {
        initial = 'es';
    }
    setLanguage(initial);
})();
