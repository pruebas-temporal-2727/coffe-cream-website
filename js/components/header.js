function renderHeader() {
    const headerHTML = `
    <header>
        <div class="container header-inner">
            <a href="#inicio" class="logo">
                <img src="images/logo.jpg" alt="Logo" />
                <span>Coffee & Cream Rooftop</span>
            </a>
            <nav class="desktop-nav" id="desktop-nav">
                <a href="#inicio" data-i18n="nav.inicio">Inicio</a>
                <a href="#nosotros" data-i18n="nav.nosotros">Nosotros</a>
                <a href="#menu" data-i18n="nav.menu">Menú</a>
                <a href="#portafolio" data-i18n="nav.portafolio">Portafolio</a>
                <a href="#resenas" data-i18n="nav.resenas">Reseñas</a>
                <a href="#contacto" data-i18n="nav.contacto">Contacto</a>
            </nav>
            <button class="lang-toggle" id="lang-toggle">English</button>
            <button class="menu-toggle" id="menu-toggle" aria-label="Abrir menú">☰</button>
        </div>
        <div class="mobile-nav" id="mobile-nav">
            <a href="#inicio" data-i18n="nav.inicio">Inicio</a>
            <a href="#nosotros" data-i18n="nav.nosotros">Nosotros</a>
            <a href="#menu" data-i18n="nav.menu">Menú</a>
            <a href="#portafolio" data-i18n="nav.portafolio">Portafolio</a>
            <a href="#resenas" data-i18n="nav.resenas">Reseñas</a>
            <a href="#contacto" data-i18n="nav.contacto">Contacto</a>
        </div>
    </header>
    `;
    document.body.insertAdjacentHTML('afterbegin', headerHTML);

    const toggle = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    toggle.addEventListener('click', () => mobileNav.classList.toggle('open'));
    mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => mobileNav.classList.remove('open')));

    const langToggle = document.getElementById('lang-toggle');

    function updateLangButton() {
        langToggle.textContent = currentLang === 'es' ? 'English' : 'Español';
    }

    const switchLanguage = () => {
        const newLang = currentLang === 'es' ? 'en' : 'es';
        setLanguage(newLang);
        updateLangButton();
        if (window.refreshMenuItems && document.getElementById('menu-items-container')) {
            window.refreshMenuItems(document.getElementById('menu-items-container'));
        }
    };

    langToggle.addEventListener('click', switchLanguage);
    updateLangButton();

    // Efecto de sombra al hacer scroll
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}