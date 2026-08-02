function renderCTABanner() {
    const html = `
    <div class="cta-banner-section">
        <div class="container">
            <div class="cta-card fade-up">
                <h3 data-i18n="ctaBanner.title">${t('ctaBanner.title')}</h3>
                <p data-i18n="ctaBanner.subtitle">${t('ctaBanner.subtitle')}</p>
                <a href="#" onclick="openWhatsApp('reservation'); return false;" class="btn btn-whatsapp" data-i18n="ctaBanner.button">${t('ctaBanner.button')}</a>
            </div>
        </div>
    </div>
    `;
    document.getElementById('app').insertAdjacentHTML('beforeend', html);
}