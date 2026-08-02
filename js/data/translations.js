const translations = {
    es: {
        siteTitle: 'Coffee & Cream Rooftop | Una verdadera experiencia en las alturas',
        metaDescription: 'Cafetería de especialidad en Quito, eventos corporativos y arte en café. Reserva ahora.',
        nav: {
            inicio: 'Inicio',
            nosotros: 'Nosotros',
            menu: 'Menú',
            portafolio: 'Portafolio',
            resenas: 'Reseñas',
            contacto: 'Contacto'
        },
        hero: {
            headline: 'Coffee & Cream Rooftop',
            subheadline: 'Una verdadera experiencia en las alturas',
            cta: 'Reservar Ahora',
            scroll: 'Descubre más'
        },
        trust: {
            reviews: '+100 Reseñas en Google',
            events: '+50 Eventos corporativos',
            coffee: 'Café 100% de especialidad'
        },
        about: {
            title: '¿Quiénes somos?',
            text1: 'Somos una cafetería de especialidad ubicada en una terraza exclusiva con una de las mejores vistas de Quito. Combinamos café de altura, seguridad y un ambiente sofisticado para ofrecerte una experiencia única.',
            servicesTitle: '¿Qué servicios ofrecemos?',
            text2: 'Creamos eventos corporativos inolvidables: desayunos ejecutivos, cocteles, barras gastronómicas, catas personalizadas y más. También capacitamos a equipos y personas en el arte del barismo profesional. Todo diseñado para impresionar.',
            cta: 'Cotiza tu Evento'
        },
        ctaBanner: {
            title: '¿Listo para vivir la experiencia?',
            subtitle: 'Reserva tu mesa o cotiza tu evento corporativo ahora',
            button: 'Reservar Ahora'
        },
        menu: {
            title: 'Nuestro Menú',
            subtitle: 'Sabores de altura elaborados con pasión',
            recommendations: 'Recomendaciones de la casa',
            fullMenu: 'Ver menú completo'
        },
        menuCategories: {
            'Desayunos': 'Desayunos',
            'Sandwiches': 'Sandwiches',
            'Salados': 'Salados',
            'Dulces (Dolce Vita)': 'Dulces (Dolce Vita)',
            'Cafetería (Coffee Drinks)': 'Cafetería (Coffee Drinks)',
            'Otras Bebidas': 'Otras Bebidas'
        },
        reviews: {
            title: 'Lo que dicen nuestros clientes',
            subtitle: 'Mira por qué nos eligen'
        },
        portfolio: {
            title: 'Eventos & Clientes',
            subtitle: 'Hemos tenido el placer de trabajar con marcas y organizaciones líderes para crear experiencias memorables.',
            discoverMore: 'Descubre más aquí'
        },
        contact: {
            title: 'Visítanos',
            addressLabel: 'Dirección',
            hoursLabel: 'Horario',
            reservationsLabel: 'Reservas',
            instagramLabel: 'Instagram',
            afterHoursLabel: 'Fuera de horario'
        },
        footer: {
            copy: '© ' + new Date().getFullYear() + ' Coffee & Cream Rooftop. Todos los derechos reservados.'
        },
        whatsappReservation: 'Hola Coffee & Cream Rooftop, quisiera hacer una reserva.',
        whatsappEventQuote: 'Hola Coffee & Cream Rooftop, me gustaría cotizar un evento.',
        whatsappInfo: 'Hola Coffee & Cream Rooftop, quisiera más información sobre sus servicios.',
        whatsappLabel: 'Más información'
    },
    en: {
        siteTitle: 'Coffee & Cream Rooftop | A true experience at height',
        metaDescription: 'Specialty coffee shop in Quito, corporate events and coffee art. Book now.',
        nav: {
            inicio: 'Home',
            nosotros: 'About',
            menu: 'Menu',
            portafolio: 'Portfolio',
            resenas: 'Reviews',
            contacto: 'Contact'
        },
        hero: {
            headline: 'Coffee & Cream Rooftop',
            subheadline: 'A true experience at height',
            cta: 'Book Now',
            scroll: 'Discover more'
        },
        trust: {
            reviews: '+100 Google Reviews',
            events: '+50 Corporate events',
            coffee: '100% Specialty coffee'
        },
        about: {
            title: 'About us',
            text1: 'We are a specialty coffee shop on an exclusive rooftop with one of the best views in Quito. We combine high-altitude coffee, security, and a sophisticated atmosphere to offer you a unique experience.',
            servicesTitle: 'Our services',
            text2: 'We create unforgettable corporate events: executive breakfasts, cocktails, gastronomic bars, personalized tastings, and more. We also train teams and individuals in professional barista skills. Everything designed to impress.',
            cta: 'Quote your event'
        },
        ctaBanner: {
            title: 'Ready to live the experience?',
            subtitle: 'Book your table or quote your corporate event now',
            button: 'Book Now'
        },
        menu: {
            title: 'Our Menu',
            subtitle: 'High-altitude flavors crafted with passion',
            recommendations: 'House recommendations',
            fullMenu: 'See full menu'
        },
        menuCategories: {
            'Desayunos': 'Breakfasts',
            'Sandwiches': 'Sandwiches',
            'Salados': 'Savory',
            'Dulces (Dolce Vita)': 'Sweets (Dolce Vita)',
            'Cafetería (Coffee Drinks)': 'Coffee Drinks',
            'Otras Bebidas': 'Other Beverages'
        },
        reviews: {
            title: 'What our customers say',
            subtitle: 'See why they choose us'
        },
        portfolio: {
            title: 'Events & Clients',
            subtitle: 'We have had the pleasure of working with leading brands and organizations to create memorable experiences.',
            discoverMore: 'Discover more here'
        },
        contact: {
            title: 'Visit us',
            addressLabel: 'Address',
            hoursLabel: 'Hours',
            reservationsLabel: 'Reservations',
            instagramLabel: 'Instagram',
            afterHoursLabel: 'After hours'
        },
        footer: {
            copy: '© ' + new Date().getFullYear() + ' Coffee & Cream Rooftop. All rights reserved.'
        },
        whatsappReservation: 'Hello Coffee & Cream Rooftop, I would like to make a reservation.',
        whatsappEventQuote: 'Hello Coffee & Cream Rooftop, I would like to request a quote for an event.',
        whatsappInfo: 'Hello Coffee & Cream Rooftop, I would like more information about your services.',
        whatsappLabel: 'More information'
    }
};

let currentLang = 'es';

function t(key) {
    const keys = key.split('.');
    let value = translations[currentLang];
    for (const k of keys) {
        value = value[k];
    }
    return value || key;
}

function setLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (key) el.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (key) el.placeholder = t(key);
    });

    document.querySelector('meta[name="description"]').setAttribute('content', t('metaDescription'));
    document.title = t('siteTitle');

    document.querySelectorAll('.menu-tab').forEach(tab => {
        const cat = tab.getAttribute('data-category');
        if (cat && translations[currentLang]?.menuCategories?.[cat]) {
            tab.textContent = translations[currentLang].menuCategories[cat];
        }
    });

    if (window.refreshMenuItems && document.getElementById('menu-items-container')) {
        window.refreshMenuItems(document.getElementById('menu-items-container'));
    }
}