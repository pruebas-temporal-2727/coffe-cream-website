function renderPortfolioSection() {
    const clientsHTML = portfolioData.map(client => `
        <div class="client-item">
            <img src="${client.logo}" alt="${client.name}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
            <div style="width:80px; height:80px; background:#eee; border-radius:50%; display:none; align-items:center; justify-content:center; font-size:0.7rem; color:#999;">Logo</div>
            <span>${client.name}</span>
        </div>
    `).join('');

    const portfolioHTML = `
    <section id="portafolio" class="section bg-white">
        <div class="container">
            <div class="section-title fade-up">
                <h2 data-i18n="portfolio.title">${t('portfolio.title')}</h2>
                <div class="accent"></div>
                <p class="subtitle" data-i18n="portfolio.subtitle">${t('portfolio.subtitle')}</p>
            </div>
            <div class="client-grid fade-up">
                ${clientsHTML}
            </div>
            <div class="text-center fade-up" style="margin-top: 2.5rem;">
                <a href="https://drive.google.com/file/d/1h6n1CBX3fykror5WLiDNILyl7n3qL4Jq/view" target="_blank" rel="noopener noreferrer" class="btn btn-primary" data-i18n="portfolio.discoverMore">${t('portfolio.discoverMore')}</a>
            </div>
        </div>
    </section>
    `;
    document.getElementById('app').insertAdjacentHTML('beforeend', portfolioHTML);
}