// Sticky navbar elevation, smooth anchor navigation, and active link highlight
const mainNav = document.querySelector('.main-nav-sticky');
const navLinks = document.querySelectorAll('.nav-links-simple a');
const anchorLinks = document.querySelectorAll('a[href^="#"]');
const sections = document.querySelectorAll('section[id], footer[id]');

function getNavOffset() {
    return mainNav ? mainNav.offsetHeight : 0;
}

function revealSectionElements(section) {
    if (!section) return;
    section.querySelectorAll('.fade-element').forEach(el => {
        el.classList.add('visible');
    });
}

function setActiveLink(id) {
    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
    });
}

function scrollToTarget(href) {
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;

    if (href === '#top' || href === '#home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setActiveLink('home');
    } else {
        revealSectionElements(target);
        const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - getNavOffset());
        window.scrollTo({ top, behavior: 'smooth' });
        setActiveLink(target.id);
    }

    try {
        history.replaceState(null, '', href);
    } catch (_) {
        // Ignore history restrictions on file:// or sandboxed previews
    }
}

anchorLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href === '#') return;
    if (link.id === 'lightbox-whatsapp') return;

    link.addEventListener('click', e => {
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        scrollToTarget(href);
    });
});

function updateNavState() {
    if (mainNav) {
        mainNav.classList.toggle('scrolled', window.scrollY > 40);
    }

    const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
    if (nearBottom) {
        setActiveLink('contact');
        return;
    }

    let currentId = 'home';
    const scrollPos = window.scrollY + getNavOffset() + 80;

    sections.forEach(section => {
        if (scrollPos >= section.offsetTop) {
            currentId = section.id;
        }
    });

    setActiveLink(currentId);
}

window.addEventListener('scroll', updateNavState, { passive: true });
updateNavState();

// Scroll reveal animation (IntersectionObserver with fallback)
const fadeElements = document.querySelectorAll('.fade-element');

if ('IntersectionObserver' in window) {
    const appearOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    });

    fadeElements.forEach(el => appearOnScroll.observe(el));
} else {
    fadeElements.forEach(el => el.classList.add('visible'));
}

// Gallery medium filter
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = Array.from(document.querySelectorAll('.portfolio-item'));

// Update filter counts dynamically so they stay accurate if works are added later
function updateFilterCounts() {
    const total = portfolioItems.length;
    const acrilico = portfolioItems.filter(item => item.dataset.medium === 'acrilico').length;
    const acuarela = portfolioItems.filter(item => item.dataset.medium === 'acuarela').length;

    filterButtons.forEach(btn => {
        const filter = btn.dataset.filter;
        if (filter === 'all') btn.textContent = `Todas (${total})`;
        if (filter === 'acrilico') btn.textContent = `Acrílico (${acrilico})`;
        if (filter === 'acuarela') btn.textContent = `Acuarela (${acuarela})`;
    });
}

updateFilterCounts();

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        portfolioItems.forEach(item => {
            const match = filter === 'all' || item.dataset.medium === filter;
            item.classList.toggle('is-hidden', !match);
            if (match) {
                item.classList.add('visible');
            }
        });
    });
});

// Keyboard accessibility for artwork cards
portfolioItems.forEach(item => {
    item.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            item.click();
        }
    });
});

// Lightbox Logic with navigation and per-artwork WhatsApp inquiry
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxCounter = document.getElementById('lightbox-counter');
const lightboxWhatsapp = document.getElementById('lightbox-whatsapp');
const WHATSAPP_NUMBER = '56944933271';

let activeItems = [];
let currentIndex = -1;

function parseItemData(item) {
    const onclickAttr = item.getAttribute('onclick') || '';
    const match = onclickAttr.match(/openLightbox\(\s*'([^']*)'\s*,\s*'([^']*)'\s*,\s*'([\s\S]*)'\s*\)/);
    if (!match) return null;
    const decoder = document.createElement('textarea');
    decoder.innerHTML = match[3];
    return {
        imgId: match[1],
        title: match[2],
        description: decoder.value
    };
}

function showLightboxItem(index) {
    if (!activeItems.length) return;
    currentIndex = (index + activeItems.length) % activeItems.length;
    const item = activeItems[currentIndex];
    const data = parseItemData(item);
    if (!data) return;

    const imgEl = document.getElementById(data.imgId);
    if (imgEl) {
        lightboxImg.src = imgEl.src;
        lightboxImg.alt = data.title;
    }

    lightboxCaption.textContent = '';
    const strong = document.createElement('strong');
    strong.textContent = data.title;
    lightboxCaption.appendChild(strong);
    lightboxCaption.appendChild(document.createElement('br'));
    lightboxCaption.appendChild(document.createTextNode(data.description));

    if (lightboxCounter) {
        lightboxCounter.textContent = `${currentIndex + 1} / ${activeItems.length}`;
    }

    if (lightboxWhatsapp) {
        const message = encodeURIComponent(`Hola Paula, me interesa consultar por tu obra "${data.title}".`);
        lightboxWhatsapp.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    }
}

function openLightbox(imgId, title, description) {
    activeItems = portfolioItems.filter(item => !item.classList.contains('is-hidden'));
    const clickedIdx = activeItems.findIndex(item => item.querySelector(`#${CSS.escape(imgId)}`));

    if (clickedIdx !== -1) {
        showLightboxItem(clickedIdx);
    } else {
        const imgEl = document.getElementById(imgId);
        if (imgEl) {
            lightboxImg.src = imgEl.src;
            lightboxImg.alt = title;
        }
        lightboxCaption.textContent = '';
        const strong = document.createElement('strong');
        strong.textContent = title;
        lightboxCaption.appendChild(strong);
        lightboxCaption.appendChild(document.createElement('br'));
        lightboxCaption.appendChild(document.createTextNode(description));
        if (lightboxCounter) lightboxCounter.textContent = '';
    }

    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function navigateLightbox(step) {
    if (!lightbox.classList.contains('open')) return;
    showLightboxItem(currentIndex + step);
}

function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
}

// Close lightbox when clicking on backdrop
lightbox.addEventListener('click', e => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Keyboard navigation for lightbox
document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') navigateLightbox(1);
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
});
