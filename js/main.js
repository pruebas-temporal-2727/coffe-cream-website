function openWhatsApp(type = 'info') {
    const phone = '593997096663';
    let messageKey = 'whatsappInfo';

    if (type === 'reservation') {
        messageKey = 'whatsappReservation';
    } else if (type === 'event') {
        messageKey = 'whatsappEventQuote';
    }

    const message = t(messageKey);
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

document.addEventListener('DOMContentLoaded', () => {
    renderHeader();
    renderHero();
    renderTrustBar();
    renderAbout();
    renderCTABanner();
    renderMenuSection();
    renderPortfolioSection();
    renderReviewsSection();
    renderContactSection();
    renderFooter();
    renderWhatsAppButton();

    setLanguage('es');
    initScrollAnimations();
});