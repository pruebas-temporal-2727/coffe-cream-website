function renderContactSection() {
    const contactHTML = `
    <section id="contacto" class="section bg-cream">
        <div class="container">
            <div class="section-title fade-up">
                <h2 data-i18n="contact.title">${t('contact.title')}</h2>
                <div class="accent"></div>
            </div>
            <div class="contact-grid">
                <div class="contact-details fade-up">
                    <div class="detail">
                        <span class="icon">📍</span>
                        <div>
                            <h4 style="color:var(--coffee); margin-bottom:0.3rem;" data-i18n="contact.addressLabel">${t('contact.addressLabel')}</h4>
                            <p>${siteConfig.address}</p>
                        </div>
                    </div>
                    <div class="detail">
                        <span class="icon">🕒</span>
                        <div>
                            <h4 style="color:var(--coffee); margin-bottom:0.3rem;" data-i18n="contact.hoursLabel">${t('contact.hoursLabel')}</h4>
                            <p>${siteConfig.hours}</p>
                        </div>
                    </div>
                    <div class="detail">
                        <span class="icon">📞</span>
                        <div>
                            <h4 style="color:var(--coffee); margin-bottom:0.3rem;" data-i18n="contact.reservationsLabel">${t('contact.reservationsLabel')}</h4>
                            <p>
                                <span data-i18n="contact.afterHoursLabel">${t('contact.afterHoursLabel')}</span>: ${siteConfig.phone}
                            </p>
                        </div>
                    </div>
                    <div class="detail">
                        <span class="icon">📷</span>
                        <div>
                            <h4 style="color:var(--coffee); margin-bottom:0.3rem;" data-i18n="contact.instagramLabel">${t('contact.instagramLabel')}</h4>
                            <a href="${siteConfig.instagramUrl}" target="_blank">${siteConfig.instagramHandle}</a>
                        </div>
                    </div>
                </div>
                <div class="map-container fade-up">
                    <iframe
                        src="https://maps.google.com/maps?q=Coffee+%26+Cream+Rooftop%2C%20La%20Ni%C3%B1a%20E8-52%20y%20Diego%20de%20Almagro%2C%20Quito&t=&z=17&ie=UTF8&iwloc=&output=embed"
                        width="100%"
                        height="300"
                        style="border:0;"
                        allowfullscreen=""
                        loading="lazy"
                        referrerpolicy="no-referrer-when-downgrade">
                    </iframe>
                </div>
            </div>
            <div class="text-center fade-up" style="margin-top:1.5rem;">
                <a href="https://maps.app.goo.gl/rtGfuD3mMrEUE22n7" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                    📍 Abrir en Google Maps
                </a>
            </div>
        </div>
    </section>
    `;
    document.getElementById('app').insertAdjacentHTML('beforeend', contactHTML);
}