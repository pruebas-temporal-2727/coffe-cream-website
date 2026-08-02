function renderFooter() {
    const footerHTML = `
    <footer>
        <div>
            <a href="${siteConfig.instagramUrl}" target="_blank" class="social-icon">📷</a>
        </div>
        <p style="margin-top:1rem; opacity:0.8; font-size:0.9rem;" data-i18n="footer.copy">${t('footer.copy')}</p>
    </footer>
    `;
    document.getElementById('app').insertAdjacentHTML('beforeend', footerHTML);
}