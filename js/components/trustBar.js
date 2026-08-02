function renderTrustBar() {
    const html = `
    <div class="trust-bar">
        <div class="container">
            <div class="trust-items">
                <div class="trust-item fade-up">
                    <span class="trust-icon">⭐</span>
                    <span data-i18n="trust.reviews">${t('trust.reviews')}</span>
                </div>
                <div class="trust-item fade-up">
                    <span class="trust-icon">🏢</span>
                    <span data-i18n="trust.events">${t('trust.events')}</span>
                </div>
                <div class="trust-item fade-up">
                    <span class="trust-icon">☕</span>
                    <span data-i18n="trust.coffee">${t('trust.coffee')}</span>
                </div>
            </div>
        </div>
    </div>
    `;
    document.getElementById('app').insertAdjacentHTML('beforeend', html);
}