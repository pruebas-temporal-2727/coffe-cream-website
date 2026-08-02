function renderHero() {
    const heroHTML = `
    <section id="inicio" class="hero">
        <img src="images/hero-bg.png" alt="Coffee & Cream Rooftop" class="hero-bg" />
        <div class="hero-content">
            <h1 data-i18n="hero.headline">${t('hero.headline')}</h1>
            <p data-i18n="hero.subheadline">${t('hero.subheadline')}</p>
            <a href="#" onclick="openWhatsApp('reservation'); return false;" class="btn btn-whatsapp" data-i18n="hero.cta">${t('hero.cta')}</a>
        </div>
        <div class="scroll-indicator" onclick="document.getElementById('nosotros').scrollIntoView({behavior:'smooth'})">
            <div class="mouse"></div>
            <span data-i18n="hero.scroll">${t('hero.scroll')}</span>
        </div>
    </section>
    `;
    document.getElementById('app').insertAdjacentHTML('beforeend', heroHTML);
}