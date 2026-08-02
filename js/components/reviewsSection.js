function renderReviewsSection() {
    const section = document.createElement('section');
    section.id = 'resenas';
    section.className = 'section bg-white';

    const container = document.createElement('div');
    container.className = 'container';

    const titleDiv = document.createElement('div');
    titleDiv.className = 'section-title fade-up';
    titleDiv.innerHTML = `
        <h2 data-i18n="reviews.title">${t('reviews.title')}</h2>
        <div class="accent"></div>
        <p class="subtitle" data-i18n="reviews.subtitle">${t('reviews.subtitle')}</p>
    `;

    const widgetDiv = document.createElement('div');
    widgetDiv.className = 'fade-up';

    const script = document.createElement('script');
    script.src = 'https://elfsightcdn.com/platform.js';
    script.async = true;

    const elfsightDiv = document.createElement('div');
    elfsightDiv.className = 'elfsight-app-94982e94-f5c7-41ae-8d24-58ee4d0ef6c9';
    elfsightDiv.setAttribute('data-elfsight-app-lazy', '');

    widgetDiv.appendChild(script);
    widgetDiv.appendChild(elfsightDiv);

    const ctaDiv = document.createElement('div');
    ctaDiv.className = 'text-center fade-up';
    ctaDiv.style.marginTop = '2rem';
    ctaDiv.innerHTML = `
        <a href="#" onclick="openWhatsApp('reservation'); return false;" class="btn btn-whatsapp" data-i18n="hero.cta">${t('hero.cta')}</a>
    `;

    container.appendChild(titleDiv);
    container.appendChild(widgetDiv);
    container.appendChild(ctaDiv);
    section.appendChild(container);

    document.getElementById('app').appendChild(section);
}