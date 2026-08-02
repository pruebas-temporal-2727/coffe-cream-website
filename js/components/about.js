function renderAbout() {
    const aboutHTML = `
    <section id="nosotros" class="section bg-white">
        <div class="container">
            <div class="section-title fade-up">
                <h2 data-i18n="about.title">${t('about.title')}</h2>
                <div class="accent"></div>
            </div>
            <div class="about-grid" style="display: grid; grid-template-columns: 1fr; gap: 2rem;">
                <div>
                    <p style="margin-bottom:1.5rem; color:#555; text-align: justify;" data-i18n="about.text1">${t('about.text1')}</p>
                    <h3 style="color:var(--coffee); margin-bottom:1rem; font-size:1.5rem;" data-i18n="about.servicesTitle">${t('about.servicesTitle')}</h3>
                    <p style="color:#555; margin-bottom:2rem; text-align: justify;" data-i18n="about.text2">${t('about.text2')}</p>
                    <a href="#" onclick="openWhatsApp('event'); return false;" class="btn btn-whatsapp" data-i18n="about.cta">${t('about.cta')}</a>
                </div>
                <div>
                    <img src="https://picsum.photos/id/431/800/600" alt="Evento corporativo" style="width:100%; height:auto; border-radius:1rem; box-shadow:0 4px 12px rgba(0,0,0,0.1);" />
                </div>
            </div>
        </div>
    </section>
    `;
    document.getElementById('app').insertAdjacentHTML('beforeend', aboutHTML);

    const style = document.createElement('style');
    style.textContent = `@media (min-width: 768px) { .about-grid { grid-template-columns: 1fr 1fr !important; align-items: center; } }`;
    document.head.appendChild(style);
}