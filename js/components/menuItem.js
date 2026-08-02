function createMenuItemHTML(item, index, lang = currentLang) {
    const desc = lang === 'en' ? (item.description_en || '') : (item.description_es || '');
    return `
    <div class="menu-card" style="animation-delay: ${index * 0.05}s;">
        <div class="menu-card-img">
            <img src="images/menu-placeholder.jpg" alt="${item.name}" loading="lazy" />
            <div class="placeholder-overlay">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M2 21V19H20V21H2M20 8V5H22V13H20V10H18V13H16V10H8V13H6V10H4V8H6V5H8V8H10V5H12V8H14V5H16V8H18V5H20V8H22V3H20V8Z"/></svg>
                <span>Agregar imagen</span>
            </div>
        </div>
        <div class="menu-card-body">
            <div class="name-price">
                <span class="name">${item.name}</span>
                <span class="price">${item.price}</span>
            </div>
            ${desc ? `<p class="description">${desc}</p>` : ''}
        </div>
    </div>
    `;
}