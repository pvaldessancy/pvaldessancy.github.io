const WHATSAPP_NUMBER = '56944933271';

function trackEvent(eventName, params = {}) {
    if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, params);
    }
}

// Bilingual dictionary (Spanish / English)
const TRANSLATIONS = {
    es: {
        meta: {
            title: 'Paula Valdés Sancy | Artista Visual',
            description: 'Portafolio de Paula Valdés Sancy - Artista Visual Contemporánea radicada en Pucón, Chile.'
        },
        header: {
            subtitle: 'Acrílico y acuarela'
        },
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
        hero: {
            imgAlt: 'Paula Valdés Sancy - Portada',
            eyebrow: 'Pucón · Sur de Chile',
            title: 'Naturaleza, color y emoción',
            subtext: 'Pinturas originales en acrílico, acuarela y óleo inspiradas en los lagos, montañas y bosques del sur de Chile.',
            ctaGallery: 'Explorar obras',
            ctaShop: 'Ver disponibles',
            ctaContact: 'Contacto'
        },
        ribbon: {
            c1: 'Obras únicas, originales y firmadas por la artista',
            c2: 'Envíos hasta tu ciudad'
        },
        featured: {
            eyebrow: 'Selección actual',
            title: 'Obras destacadas',
            cta: 'Ver catálogo completo →'
        },
        newsletter: {
            eyebrow: 'Lista de correo',
            title: 'Sé el primero en descubrir nuevas colecciones',
            floatTab: 'Sé el primero en descubrir nuevas colecciones',
            subtext: 'Recibe acceso anticipado a exposiciones, lanzamientos exclusivos y obras disponibles.',
            label: 'Correo electrónico',
            placeholder: 'Tu correo electrónico',
            nameLabel: 'Nombre',
            namePlaceholder: 'Tu nombre',
            button: 'Suscribirme',
            sending: 'Enviando...',
            success: '¡Gracias por suscribirte! Pronto recibirás novedades en tu correo.',
            error: 'No se pudo enviar en este momento. Inténtalo nuevamente.',
            subject: 'Nueva suscripción a lista de correo'
        },
        about: {
            eyebrow: 'La artista',
            title: 'Acerca de mí',
            imgAlt: 'Paula Valdés Sancy junto a su obra Mallolafquén',
            followIg: 'Seguir en Instagram'
        },
        gallery: {
            eyebrow: 'Galería',
            title: 'Obras Seleccionadas',
            subtitle: 'Inspiradas en la naturaleza',
            filterAria: 'Filtrar obras por técnica',
            viewLabel: 'Ver obra',
            viewAriaPrefix: 'Ver obra',
            all: 'Todas',
            acrilico: 'Acrílico',
            acuarela: 'Acuarela',
            oleo: 'Óleo'
        },
        lightbox: {
            close: 'Cerrar',
            prev: 'Obra anterior',
            next: 'Siguiente obra',
            inquire: 'Consultar por esta obra',
            inquireMsg: title => `Hola Paula, me interesa consultar por tu obra "${title}".`
        },
        experience: {
            eyebrow: 'Recorrido',
            title: 'Educación y Experiencia',
            t1Title: 'Inicios y Reencuentro',
            t1P1: 'Pasaron más de veinte años desde la última vez que utilicé un pincel. Entonces, el mundo cambió... y yo también. Inspirada por las obras de grandes maestros, inicié un camino autodidacta que me llevó a reconectar con el arte desde la emoción, la intuición y la búsqueda de sentido.',
            t2Title: 'Evolución y Profesionalización (2022)',
            t2P1: 'Mis primeras obras se desarrollaron en óleo y acrílico, evolucionando luego hacia un lenguaje propio inspirado en los paisajes del sur de Chile. Desde 2022 me dedico de manera profesional a la pintura. Mi trabajo ha llegado a distintos destinos en Chile y el extranjero a través de espacios de exhibición como la Galería de Arte Municipal de Temuco, Hotel Enjoy y espacios locales de Pucón.',
            t2P2: 'Además, desarrollo la fabricación de lienzos en bastidores y enmarcaciones, un oficio familiar que perfecciono constantemente.',
            t3Title: 'Comunidad y Arte Abstracto Pucón (2024 - Presente)',
            t3P1: 'En 2024, radicada en Pucón, participé en el taller de arte abstracto para adultos de la Casa de la Cultura, colaborando como voluntaria en el mismo espacio el 2025. Ese año me integré como socia a la Agrupación de artistas visuales "Arte Abstracto Pucón".'
        },
        training: {
            eyebrow: 'Formación continua',
            title: 'Certificaciones, cursos y talleres',
            y2026Label: '2026',
            y2026List: '<li><strong>Dibujo y pintura, factores técnicos para la creación profesional</strong><span>Universidad de La Frontera, Pucón, Chile</span></li><li><strong>Curso de Acuarela</strong><span>Pontificia Universidad Católica de Chile</span></li><li><strong>Naturaleza de las Flores</strong><span>Pontificia Universidad Católica de Chile</span></li><li><strong>Ilustración y Narración Gráfica</strong><span>Acuarela botánica y fauna · Biblioteca Municipal Mariano Latorre, Pucón</span></li>',
            y2025List: '<li><strong>Taller de Arte Abstracto</strong><span>Casa de la Cultura, Pucón, Chile</span></li><li><strong>Clínica de Pintura y Dibujo de Figura Humana</strong><span>Universidad de La Frontera, Pucón, Chile</span></li>',
            y2024List: '<li><strong>Taller de Arte Abstracto</strong><span>Casa de la Cultura, Pucón, Chile</span></li>'
        },
        awards: {
            eyebrow: 'Hitos',
            title: 'Premiaciones y Reconocimientos',
            a1Title: 'Beca para estudios – Programa de Apoyo al desarrollo cultural y de las artes',
            a1Desc: 'Ilustre Municipalidad de Pucón.',
            a2Title: 'Seleccionada para formar parte de la Residencia en Teatro Educativo de las Artes de Panguipulli en el marco de la temática "Enredados con plantas mágicas"',
            a2Desc: 'Región de los Ríos.',
            a3Title: 'XIII Concurso Regional: "Araucanía de Cordillera a Mar"',
            a3Desc: 'Participación por primera vez en el concurso regional. La obra <strong>"Tierra Viva"</strong> fue seleccionada para exposición en el XIII Concurso Regional, formando parte de las 22 obras elegidas entre 110 postulaciones en la Galería Municipal de Arte Temuco.'
        },
        contact: {
            eyebrow: 'Conversemos',
            title: 'Contacto',
            location: 'Pucón, Chile · 2026',
            whatsappBtn: 'Escríbeme por WhatsApp',
            whatsappMsg: 'Hola Paula, vi tu portafolio y me gustaría hacerte una consulta.',
            whatsappAria: 'Escribir por WhatsApp',
            whatsappTitle: 'Escríbeme por WhatsApp',
            copyright: '© 2026 Paula Valdés Sancy. Todos los derechos reservados.',
            backToTop: 'Volver arriba ↑'
        }
    },
    en: {
        meta: {
            title: 'Paula Valdés Sancy | Fine Art Artist',
            description: 'Portfolio of Paula Valdés Sancy - Contemporary Visual Artist based in Pucón, Chile.'
        },
        header: {
            subtitle: 'Acrylic and watercolor'
        },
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
        hero: {
            imgAlt: 'Paula Valdés Sancy - Cover',
            eyebrow: 'Pucón · Southern Chile',
            title: 'Nature, color and emotion',
            subtext: 'Original acrylic, watercolor, and oil paintings inspired by the lakes, mountains, and forests of southern Chile.',
            ctaGallery: 'Explore works',
            ctaShop: 'View available',
            ctaContact: 'Contact'
        },
        ribbon: {
            c1: 'One-of-a-kind, original and signed artworks',
            c2: 'Shipping to your city'
        },
        featured: {
            eyebrow: 'Current selection',
            title: 'Featured works',
            cta: 'View full catalog →'
        },
        newsletter: {
            eyebrow: 'Mailing list',
            title: 'Be the first to discover new collections',
            floatTab: 'Be the first to discover new collections',
            subtext: 'Receive early access to exhibitions, exclusive releases, and available artworks.',
            label: 'Email address',
            placeholder: 'Your email address',
            nameLabel: 'Name',
            namePlaceholder: 'Your name',
            button: 'Subscribe',
            sending: 'Sending...',
            success: 'Thank you for subscribing! You will receive updates in your inbox.',
            error: 'Could not send right now. Please try again.',
            subject: 'New mailing list signup'
        },
        about: {
            eyebrow: 'The artist',
            title: 'About me',
            imgAlt: 'Paula Valdés Sancy beside her painting Mallolafquén',
            followIg: 'Follow on Instagram'
        },
        gallery: {
            eyebrow: 'Gallery',
            title: 'Selected Works',
            subtitle: 'Inspired by nature',
            filterAria: 'Filter artworks by medium',
            viewLabel: 'View artwork',
            viewAriaPrefix: 'View artwork',
            all: 'All',
            acrilico: 'Acrylic',
            acuarela: 'Watercolor',
            oleo: 'Oil'
        },
        lightbox: {
            close: 'Close',
            prev: 'Previous artwork',
            next: 'Next artwork',
            inquire: 'Inquire about this work',
            inquireMsg: title => `Hi Paula, I would like to inquire about your artwork "${title}".`
        },
        experience: {
            eyebrow: 'Journey',
            title: 'Education & Experience',
            t1Title: 'Beginnings and Rediscovery',
            t1P1: 'More than twenty years passed since the last time I held a paintbrush. By then, the world had changed... and so had I. Inspired by the works of great masters, I embarked on a self-taught path that led me to reconnect with art through emotion, intuition, and a search for meaning.',
            t2Title: 'Evolution and Professionalization (2022)',
            t2P1: 'My early works were developed in oil and acrylic, gradually evolving into a personal language inspired by the landscapes of southern Chile. Since 2022, I have worked professionally as a painter. My pieces have reached collectors in Chile and abroad through exhibition venues such as the Galería de Arte Municipal de Temuco, Hotel Enjoy, and local galleries in Pucón.',
            t2P2: 'I also build stretched canvases and custom frames, a family craft that I continually refine.',
            t3Title: 'Community & Arte Abstracto Pucón (2024 - Present)',
            t3P1: 'In 2024, based in Pucón, I joined the adult abstract art workshop at the Casa de la Cultura, volunteering in the same space in 2025. That year I became a member of the visual artists collective "Arte Abstracto Pucón".'
        },
        training: {
            eyebrow: 'Continuing education',
            title: 'Certifications, Courses & Workshops',
            y2026Label: '2026',
            y2026List: '<li><strong>Drawing & Painting: Technical Factors for Professional Creation</strong><span>Universidad de La Frontera, Pucón, Chile</span></li><li><strong>Watercolor Course</strong><span>Pontificia Universidad Católica de Chile</span></li><li><strong>Nature of Flowers</strong><span>Pontificia Universidad Católica de Chile</span></li><li><strong>Illustration & Visual Storytelling</strong><span>Botanical & wildlife watercolor · Biblioteca Municipal Mariano Latorre, Pucón</span></li>',
            y2025List: '<li><strong>Abstract Art Workshop</strong><span>Casa de la Cultura, Pucón, Chile</span></li><li><strong>Painting & Figure Drawing Clinic</strong><span>Universidad de La Frontera, Pucón, Chile</span></li>',
            y2024List: '<li><strong>Abstract Art Workshop</strong><span>Casa de la Cultura, Pucón, Chile</span></li>'
        },
        awards: {
            eyebrow: 'Milestones',
            title: 'Awards & Recognition',
            a1Title: 'Study Scholarship – Cultural and Arts Development Support Program',
            a1Desc: 'Ilustre Municipalidad de Pucón.',
            a2Title: 'Selected for the Residency at Teatro Educativo de las Artes de Panguipulli under the theme "Entangled with Magical Plants"',
            a2Desc: 'Los Ríos Region, Chile.',
            a3Title: '13th Regional Contest: "Araucanía from Mountains to Sea"',
            a3Desc: 'First participation in the regional contest. The artwork <strong>"Tierra Viva"</strong> was selected for exhibition in the 13th Regional Contest, among 22 chosen pieces out of 110 submissions at the Galería Municipal de Arte Temuco.'
        },
        contact: {
            eyebrow: 'Let’s talk',
            title: 'Contact',
            location: 'Pucón, Chile · 2026',
            whatsappBtn: 'Message me on WhatsApp',
            whatsappMsg: 'Hi Paula, I saw your portfolio and would like to make an inquiry.',
            whatsappAria: 'Message on WhatsApp',
            whatsappTitle: 'Message me on WhatsApp',
            copyright: '© 2026 Paula Valdés Sancy. All rights reserved.',
            backToTop: 'Back to top ↑'
        }
    }
};

// Localized artwork catalog
const ARTWORKS = {
    alma: {
        imgId: 'img-alma',
        images: ['img/Alma.webp', 'img/Alma 1.webp', 'img/Alma 2.webp'],
        es: {
            cardTitle: 'Alma',
            title: 'Alma',
            meta: '70 x 100 cm · Acrílico',
            description: '70 cm x 100 cm | Acrílico.'
        },
        en: {
            cardTitle: 'Alma',
            title: 'Alma',
            meta: '70 x 100 cm · Acrylic',
            description: '70 cm x 100 cm | Acrylic.'
        }
    },
    umbral: {
        imgId: 'img-umbral',
        es: {
            cardTitle: 'Umbral de luz',
            title: 'Umbral de Luz',
            meta: '50 x 120 cm · Acrílico',
            description: 'Acrílico en tela sobre bastidor. 50 cm x 120 cm.'
        },
        en: {
            cardTitle: 'Threshold of Light',
            title: 'Threshold of Light',
            meta: '50 x 120 cm · Acrylic',
            description: 'Acrylic on stretched canvas. 50 cm x 120 cm.'
        }
    },
    contemplacion: {
        imgId: 'img-contemplacion',
        es: {
            cardTitle: 'Contemplación',
            title: 'Contemplación',
            meta: '70 x 100 cm · Acrílico',
            description: '70 cm x 100 cm | Acrílico. Evoca la figura femenina mirando el horizonte. Porque la contemplación no es solo del paisaje, también tiene mucho que decir sobre los caminos que hemos recorrido.'
        },
        en: {
            cardTitle: 'Contemplation',
            title: 'Contemplation',
            meta: '70 x 100 cm · Acrylic',
            description: '70 cm x 100 cm | Acrylic. Evokes the feminine figure gazing at the horizon. For contemplation is not only about the landscape, it also speaks deeply about the paths we have walked.'
        }
    },
    magic: {
        imgId: 'img-magic',
        es: {
            cardTitle: 'Magic Mountains',
            title: 'Magic Mountains',
            meta: '60 x 90 cm · Acrílico',
            description: '60 cm x 90 cm | Acrílico. Una obra que evoca la serenidad de los paisajes abiertos, donde el color se funde en suaves transiciones entre el cielo y la tierra.'
        },
        en: {
            cardTitle: 'Magic Mountains',
            title: 'Magic Mountains',
            meta: '60 x 90 cm · Acrylic',
            description: '60 cm x 90 cm | Acrylic. A work evoking the serenity of open landscapes, where color dissolves in soft transitions between sky and earth.'
        }
    },
    flora: {
        imgId: 'img-flora',
        es: {
            cardTitle: 'Fauna en acuarela',
            title: 'Flora y fauna en acuarela',
            meta: '25 x 25 cm · Acuarela',
            description: '25 cm x 25 cm | Acuarela, papel de algodón 300 grs. En homenaje a todos los seres vivos que habitan nuestro territorio.'
        },
        en: {
            cardTitle: 'Watercolor Fauna',
            title: 'Flora and Fauna in Watercolor',
            meta: '25 x 25 cm · Watercolor',
            description: '25 cm x 25 cm | Watercolor on 300 gsm cotton paper. A tribute to all living beings that inhabit our land.'
        }
    },
    mallolafquen: {
        imgId: 'img-lago-ii',
        images: ['img/Lago II.webp', 'img/Lago II lateral.webp'],
        es: {
            cardTitle: 'Mallolafquén',
            title: 'Mallolafquén',
            meta: '100 x 130 cm · Acrílico',
            description: '100 cm x 130 cm | Acrílico. "Mallolafquén"'
        },
        en: {
            cardTitle: 'Mallolafquén',
            title: 'Mallolafquén',
            meta: '100 x 130 cm · Acrylic',
            description: '100 cm x 130 cm | Acrylic. "Mallolafquén"'
        }
    },
    danza: {
        imgId: 'img-danza-flores',
        es: {
            cardTitle: 'Danza de las flores',
            title: 'Danza de las flores',
            meta: '61 x 91 cm · Acuarela',
            description: '61 cm x 91 cm | Acrílico. "Danza de las flores"'
        },
        en: {
            cardTitle: 'Dance of the Flowers',
            title: 'Dance of the Flowers',
            meta: '61 x 91 cm · Watercolor',
            description: '61 cm x 91 cm | Acrylic. "Dance of the Flowers"'
        }
    },
    rododendros: {
        imgId: 'img-rododendros',
        es: {
            cardTitle: 'Rododendros',
            title: 'Rododendros',
            meta: '61 x 91 cm · Acuarela',
            description: '61 cm x 91 cm | Acuarela. "Rododendros"'
        },
        en: {
            cardTitle: 'Rhododendrons',
            title: 'Rhododendrons',
            meta: '61 x 91 cm · Watercolor',
            description: '61 cm x 91 cm | Watercolor. "Rhododendrons"'
        }
    },
    memorias: {
        imgId: 'img-memorias-bosque',
        es: {
            cardTitle: 'Memorias del bosque',
            title: 'Memorias del bosque',
            meta: '61 x 91 cm · Acuarela',
            description: '61 cm x 91 cm | Acuarela. "Memorias del bosque"'
        },
        en: {
            cardTitle: 'Memories of the Forest',
            title: 'Memories of the Forest',
            meta: '61 x 91 cm · Watercolor',
            description: '61 cm x 91 cm | Watercolor. "Memories of the Forest"'
        }
    },
    jardin: {
        imgId: 'img-jardin-secreto',
        es: {
            cardTitle: 'Jardín secreto',
            title: 'Jardín secreto',
            meta: '30 x 40 cm · Óleo sobre papel',
            description: '30 cm x 40 cm | Óleo sobre papel. "Jardín secreto"'
        },
        en: {
            cardTitle: 'Secret Garden',
            title: 'Secret Garden',
            meta: '30 x 40 cm · Oil on paper',
            description: '30 cm x 40 cm | Oil on paper. "Secret Garden"'
        }
    },
    volcan: {
        imgId: 'img-volcan-sur',
        es: {
            cardTitle: 'Volcán vista sur',
            title: 'Volcán vista sur',
            meta: '30 x 40 cm · Óleo sobre papel',
            description: '30 cm x 40 cm | Óleo sobre papel. "Volcán vista sur"'
        },
        en: {
            cardTitle: 'Volcano South View',
            title: 'Volcano South View',
            meta: '30 x 40 cm · Oil on paper',
            description: '30 cm x 40 cm | Oil on paper. "Volcano South View"'
        }
    },
    refugio: {
        imgId: 'img-refugio-sur',
        es: {
            cardTitle: 'Refugio en el sur',
            title: 'Refugio en el sur',
            meta: '30 x 40 cm · Óleo sobre papel',
            description: '30 cm x 40 cm | Óleo sobre papel. "Refugio en el sur"'
        },
        en: {
            cardTitle: 'Refuge in the South',
            title: 'Refuge in the South',
            meta: '30 x 40 cm · Oil on paper',
            description: '30 cm x 40 cm | Oil on paper. "Refuge in the South"'
        }
    },
    fungi: {
        imgId: 'img-reino-fungi',
        es: {
            cardTitle: 'Reino fungi',
            title: 'Reino fungi',
            meta: '40 x 100 cm · Acrílico',
            description: '40 cm x 100 cm | Acrílico. "Reino fungi"'
        },
        en: {
            cardTitle: 'Fungi Kingdom',
            title: 'Fungi Kingdom',
            meta: '40 x 100 cm · Acrylic',
            description: '40 cm x 100 cm | Acrylic. "Fungi Kingdom"'
        }
    },
    peonias: {
        imgId: 'img-peonias',
        es: {
            cardTitle: 'Peonías',
            title: 'Peonías',
            meta: '25 x 25 cm · Acuarela',
            description: '25 cm x 25 cm | Acuarela. "Peonías"'
        },
        en: {
            cardTitle: 'Peonies',
            title: 'Peonies',
            meta: '25 x 25 cm · Watercolor',
            description: '25 cm x 25 cm | Watercolor. "Peonies"'
        }
    },
    simultaneo: {
        imgId: 'img-simultaneo',
        images: ['img/Simultaneo 1.webp', 'img/Simultaneo 2.webp', 'img/Simultaneo 3.webp'],
        es: {
            cardTitle: 'Simultáneo',
            title: 'Simultáneo',
            meta: '100 x 100 cm · Acrílico · 3 vistas',
            description: '100 cm x 100 cm | Acrílico. "Simultáneo" (3 vistas).'
        },
        en: {
            cardTitle: 'Simultaneous',
            title: 'Simultaneous',
            meta: '100 x 100 cm · Acrylic · 3 views',
            description: '100 cm x 100 cm | Acrylic. "Simultaneous" (3 views).'
        }
    },
    villarrica: {
        imgId: 'img-latido-villarrica',
        es: {
            cardTitle: 'Latido del Villarrica',
            title: 'Latido del Villarrica',
            meta: '30 x 40 cm · Óleo sobre papel',
            description: '30 cm x 40 cm | Óleo sobre papel. "Latido del Villarrica"'
        },
        en: {
            cardTitle: 'Heartbeat of Villarrica',
            title: 'Heartbeat of Villarrica',
            meta: '30 x 40 cm · Oil on paper',
            description: '30 cm x 40 cm | Oil on paper. "Heartbeat of Villarrica"'
        }
    },
    volcanprimavera: {
        imgId: 'img-volcan-primavera',
        es: {
            cardTitle: 'Volcán Villarrica en primavera',
            title: 'Volcán Villarrica en primavera',
            meta: '30 x 40 cm · Óleo sobre papel',
            description: '30 cm x 40 cm | Óleo sobre papel. "Volcán Villarrica en primavera"'
        },
        en: {
            cardTitle: 'Villarrica Volcano in Spring',
            title: 'Villarrica Volcano in Spring',
            meta: '30 x 40 cm · Oil on paper',
            description: '30 cm x 40 cm | Oil on paper. "Villarrica Volcano in Spring"'
        }
    },
    colorespucon: {
        imgId: 'img-colores-pucon',
        es: {
            cardTitle: 'Colores de Pucón',
            title: 'Colores de Pucón',
            meta: '50 x 70 cm · Acrílico',
            description: '50 cm x 70 cm | Acrílico. "Colores de Pucón"'
        },
        en: {
            cardTitle: 'Colors of Pucón',
            title: 'Colors of Pucón',
            meta: '50 x 70 cm · Acrylic',
            description: '50 cm x 70 cm | Acrylic. "Colors of Pucón"'
        }
    },
    floressilvestres: {
        imgId: 'img-flores-silvestres',
        es: {
            cardTitle: 'Flores silvestres',
            title: 'Flores silvestres',
            meta: '20 x 30 cm · Acuarela',
            description: '20 cm x 30 cm | Acuarela. "Flores silvestres"'
        },
        en: {
            cardTitle: 'Wildflowers',
            title: 'Wildflowers',
            meta: '20 x 30 cm · Watercolor',
            description: '20 cm x 30 cm | Watercolor. "Wildflowers"'
        }
    },
    granero: {
        imgId: 'img-granero',
        es: {
            cardTitle: 'Granero',
            title: 'Granero',
            meta: '30 x 40 cm · Óleo sobre papel',
            description: '30 cm x 40 cm | Óleo sobre papel. "Granero"'
        },
        en: {
            cardTitle: 'Barn',
            title: 'Barn',
            meta: '30 x 40 cm · Oil on paper',
            description: '30 cm x 40 cm | Oil on paper. "Barn"'
        }
    },
    lilium: {
        imgId: 'img-lilium',
        es: {
            cardTitle: 'Lilium',
            title: 'Lilium',
            meta: '30 x 40 cm · Acuarela',
            description: '30 cm x 40 cm | Acuarela. "Lilium"'
        },
        en: {
            cardTitle: 'Lilium',
            title: 'Lilium',
            meta: '30 x 40 cm · Watercolor',
            description: '30 cm x 40 cm | Watercolor. "Lilium"'
        }
    },
    rehue: {
        imgId: 'img-rehue',
        es: {
            cardTitle: 'Conexión ancestral',
            title: 'Conexión ancestral',
            meta: '70 x 100 cm · Acrílico',
            description: '70 cm x 100 cm | Acrílico. "Conexión ancestral"'
        },
        en: {
            cardTitle: 'Ancestral Connection',
            title: 'Ancestral Connection',
            meta: '70 x 100 cm · Acrylic',
            description: '70 cm x 100 cm | Acrylic. "Ancestral Connection"'
        }
    },
    magnolio: {
        imgId: 'img-magnolio',
        es: {
            cardTitle: 'Magnolio',
            title: 'Magnolio',
            meta: '30 x 25 cm · Acuarela',
            description: '30 cm x 25 cm | Acuarela. "Magnolio"'
        },
        en: {
            cardTitle: 'Magnolia',
            title: 'Magnolia',
            meta: '30 x 25 cm · Watercolor',
            description: '30 cm x 25 cm | Watercolor. "Magnolia"'
        }
    }
};

function getNestedValue(obj, path) {
    return path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);
}

// Sticky navbar elevation, smooth anchor navigation, and active link highlight
const mainNav = document.querySelector('.main-nav-sticky');
const navLinks = document.querySelectorAll('.nav-links-simple a');
const anchorLinks = document.querySelectorAll('a[href^="#"]');
const sections = document.querySelectorAll('section[id], footer[id]');
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = Array.from(document.querySelectorAll('.portfolio-item'));
const langButtons = document.querySelectorAll('.lang-btn');

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxCounter = document.getElementById('lightbox-counter');
const lightboxWhatsapp = document.getElementById('lightbox-whatsapp');
const footerWhatsapp = document.getElementById('footer-whatsapp');
const floatWhatsapp = document.getElementById('float-whatsapp');

let currentLang = 'es';
let activeItems = [];
let currentIndex = -1;
let currentSlideImages = null;
let currentSlideIndex = 0;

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
function updateFilterCounts() {
    const dict = TRANSLATIONS[currentLang].gallery;
    const total = portfolioItems.length;
    const acrilico = portfolioItems.filter(item => item.dataset.medium === 'acrilico').length;
    const acuarela = portfolioItems.filter(item => item.dataset.medium === 'acuarela').length;
    const oleo = portfolioItems.filter(item => item.dataset.medium === 'oleo').length;

    filterButtons.forEach(btn => {
        const filter = btn.dataset.filter;
        if (filter === 'all') btn.textContent = `${dict.all} (${total})`;
        if (filter === 'acrilico') btn.textContent = `${dict.acrilico} (${acrilico})`;
        if (filter === 'acuarela') btn.textContent = `${dict.acuarela} (${acuarela})`;
        if (filter === 'oleo') btn.textContent = `${dict.oleo} (${oleo})`;
    });
}

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        trackEvent('filtrar_galeria', { filtro: filter, pagina: 'portafolio' });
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

// Lightbox Logic with navigation and localized WhatsApp inquiry
function getWorkDataByItem(item) {
    const key = item.dataset.work;
    if (key && ARTWORKS[key] && ARTWORKS[key][currentLang]) {
        return {
            imgId: ARTWORKS[key].imgId,
            ...ARTWORKS[key][currentLang]
        };
    }
    return null;
}

function showLightboxItem(index) {
    if (!activeItems.length) return;
    currentIndex = (index + activeItems.length) % activeItems.length;
    const item = activeItems[currentIndex];
    const data = getWorkDataByItem(item);
    if (!data) return;

    const imgEl = document.getElementById(data.imgId);
    const workKey = item.dataset.work;
    const workObj = workKey ? ARTWORKS[workKey] : null;
    if (workObj && Array.isArray(workObj.images) && workObj.images.length > 1) {
        currentSlideImages = workObj.images;
        currentSlideIndex = 0;
        lightboxImg.src = currentSlideImages[0];
        lightboxImg.alt = `${data.title} (1/${currentSlideImages.length})`;
    } else {
        currentSlideImages = null;
        currentSlideIndex = 0;
        if (imgEl) {
            lightboxImg.src = imgEl.src;
            lightboxImg.alt = data.title;
        }
    }

    lightboxCaption.textContent = '';
    const strong = document.createElement('strong');
    strong.textContent = data.title;
    lightboxCaption.appendChild(strong);
    lightboxCaption.appendChild(document.createElement('br'));
    lightboxCaption.appendChild(document.createTextNode(data.description));

    if (lightboxCounter) {
        lightboxCounter.textContent = currentSlideImages
            ? `1 / ${currentSlideImages.length}`
            : `${currentIndex + 1} / ${activeItems.length}`;
    }

    if (lightboxWhatsapp) {
        const message = encodeURIComponent(TRANSLATIONS[currentLang].lightbox.inquireMsg(data.title));
        lightboxWhatsapp.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    }

    trackEvent('ver_obra', { obra_titulo: data.title, pagina: 'portafolio' });
}

function openLightbox(imgId) {
    activeItems = portfolioItems.filter(item => !item.classList.contains('is-hidden'));
    const clickedIdx = activeItems.findIndex(item => item.querySelector(`#${CSS.escape(imgId)}`));

    if (clickedIdx !== -1) {
        showLightboxItem(clickedIdx);
    }

    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function navigateLightbox(step) {
    if (!lightbox.classList.contains('open')) return;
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

// Language Switcher (ES / EN)
function setLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'es';
    const dict = TRANSLATIONS[currentLang];

    document.documentElement.lang = currentLang;
    document.body.dataset.lang = currentLang;
    document.title = dict.meta.title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', dict.meta.description);

    // Update buttons active state
    langButtons.forEach(btn => {
        const isActive = btn.dataset.lang === currentLang;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
    });

    // Update text content
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const val = getNestedValue(dict, el.dataset.i18n);
        if (val !== undefined) el.textContent = val;
    });

    // Update safe static HTML content (e.g. <strong>"Tierra Viva"</strong>)
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
        const val = getNestedValue(dict, el.dataset.i18nHtml);
        if (val !== undefined) el.innerHTML = val;
    });

    // Update aria-labels and image alt attributes
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
        const val = getNestedValue(dict, el.dataset.i18nAria);
        if (val !== undefined) el.setAttribute('aria-label', val);
    });

    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
        const val = getNestedValue(dict, el.dataset.i18nAlt);
        if (val !== undefined) el.setAttribute('alt', val);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const val = getNestedValue(dict, el.dataset.i18nPlaceholder);
        if (val !== undefined) el.setAttribute('placeholder', val);
    });

    // Update localized artwork cards & hover labels
    portfolioItems.forEach(item => {
        const data = getWorkDataByItem(item);
        if (!data) return;

        const imgContainer = item.querySelector('.img-container');
        const img = item.querySelector('img');
        const titleEl = item.querySelector('h3');
        const metaEl = item.querySelector('p');

        if (imgContainer) imgContainer.setAttribute('data-view-label', dict.gallery.viewLabel);
        if (img) img.setAttribute('alt', data.title);
        if (titleEl) titleEl.textContent = data.cardTitle;
        if (metaEl) metaEl.textContent = data.meta;
        item.setAttribute('aria-label', `${dict.gallery.viewAriaPrefix} ${data.cardTitle}`);
    });

    // Update WhatsApp links
    const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(dict.contact.whatsappMsg)}`;
    if (footerWhatsapp) footerWhatsapp.href = waHref;
    if (floatWhatsapp) {
        floatWhatsapp.href = waHref;
        floatWhatsapp.setAttribute('aria-label', dict.contact.whatsappAria);
        floatWhatsapp.setAttribute('title', dict.contact.whatsappTitle);
    }

    updateFilterCounts();

    // Keep open lightbox synced if language changes while viewing a work
    if (lightbox.classList.contains('open') && currentIndex >= 0) {
        showLightboxItem(currentIndex);
    }

    try {
        localStorage.setItem('portfolio-lang', currentLang);
    } catch (_) {
        // Ignore storage errors on restricted file:// origins
    }
}

langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        trackEvent('cambio_idioma', { idioma: btn.dataset.lang, pagina: 'portafolio' });
        setLanguage(btn.dataset.lang);
    });
});

document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
    link.addEventListener('click', () => {
        trackEvent('click_whatsapp', { origen: link.id || 'enlace', pagina: 'portafolio' });
    });
});

// Newsletter / Mailing list forms (automatic email notification via FormSubmit)
const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/p.valdessancy@gmail.com';

async function submitNewsletter({ form, emailInput, nameInput, feedbackEl, source }) {
    const email = emailInput ? emailInput.value.trim() : '';
    const name = nameInput ? nameInput.value.trim() : '';
    if (!email) return;

    const dict = TRANSLATIONS[currentLang].newsletter;
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn ? submitBtn.textContent : '';

    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = dict.sending;
    }
    if (feedbackEl) {
        feedbackEl.textContent = '';
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    try {
        const formData = new FormData();
        formData.append('_subject', dict.subject);
        formData.append('_captcha', 'false');
        formData.append('_template', 'table');
        formData.append('nombre', name || 'No especificado');
        formData.append('correo', email);
        formData.append('idioma', currentLang.toUpperCase());
        formData.append('origen', source);

        const res = await fetch(FORMSUBMIT_ENDPOINT, {
            method: 'POST',
            headers: {
                'Accept': 'application/json'
            },
            body: formData,
            signal: controller.signal
        });

        const data = await res.json().catch(() => ({}));
        if (!res.ok || data.success === 'false' || data.success === false) {
            throw new Error(data.message || 'Request failed');
        }

        trackEvent('suscripcion_mailing', { origen: source, pagina: 'portafolio' });
        if (feedbackEl) feedbackEl.textContent = dict.success;
        form.reset();
    } catch (_) {
        if (feedbackEl) feedbackEl.textContent = dict.error;
    } finally {
        clearTimeout(timeoutId);
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText || dict.button;
        }
    }
}

const newsletterForm = document.getElementById('newsletter-form');
const newsletterEmail = document.getElementById('newsletter-email');
const newsletterFeedback = document.getElementById('newsletter-feedback');

if (newsletterForm && newsletterEmail) {
    newsletterForm.addEventListener('submit', e => {
        e.preventDefault();
        submitNewsletter({
            form: newsletterForm,
            emailInput: newsletterEmail,
            nameInput: null,
            feedbackEl: newsletterFeedback,
            source: 'franja'
        });
    });
}

// Newsletter Modal (triggered by floating tab)
const newsletterModal = document.getElementById('newsletter-modal');
const openNewsletterModalBtn = document.getElementById('open-newsletter-modal');
const closeNewsletterModalBtn = document.getElementById('close-newsletter-modal');
const newsletterModalForm = document.getElementById('newsletter-modal-form');
const newsletterModalName = document.getElementById('newsletter-modal-name');
const newsletterModalEmail = document.getElementById('newsletter-modal-email');
const newsletterModalFeedback = document.getElementById('newsletter-modal-feedback');

function openNewsletterModal() {
    if (!newsletterModal) return;
    newsletterModal.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (newsletterModalName) {
        setTimeout(() => newsletterModalName.focus(), 100);
    }
}

function closeNewsletterModal() {
    if (!newsletterModal) return;
    newsletterModal.classList.remove('open');
    document.body.style.overflow = '';
}

if (openNewsletterModalBtn) {
    openNewsletterModalBtn.addEventListener('click', openNewsletterModal);
}

if (closeNewsletterModalBtn) {
    closeNewsletterModalBtn.addEventListener('click', closeNewsletterModal);
}

if (newsletterModal) {
    newsletterModal.addEventListener('click', e => {
        if (e.target === newsletterModal) closeNewsletterModal();
    });
}

document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && newsletterModal && newsletterModal.classList.contains('open')) {
        closeNewsletterModal();
    }
});

if (newsletterModalForm && newsletterModalEmail) {
    newsletterModalForm.addEventListener('submit', e => {
        e.preventDefault();
        submitNewsletter({
            form: newsletterModalForm,
            emailInput: newsletterModalEmail,
            nameInput: newsletterModalName,
            feedbackEl: newsletterModalFeedback,
            source: 'modal'
        });
    });
}

// Initialize language from URL (?lang=en) or saved preference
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
