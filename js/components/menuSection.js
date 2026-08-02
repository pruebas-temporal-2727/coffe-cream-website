let currentMenuCategory = null;

function renderMenuSection() {
    const tabsHTML = menuData.map((cat, idx) => 
        `<button class="menu-tab ${idx === 0 ? 'active' : ''}" data-category="${cat.category}">${cat.category}</button>`
    ).join('');

    const menuHTML = `
    <section id="menu" class="section bg-cream">
        <div class="container">
            <div class="section-title fade-up">
                <h2 data-i18n="menu.title">${t('menu.title')}</h2>
                <div class="accent"></div>
                <p class="subtitle" data-i18n="menu.subtitle">${t('menu.subtitle')}</p>
            </div>
            <div class="menu-tabs" id="menu-tabs">
                ${tabsHTML}
            </div>
            <p class="text-center fade-up house-recommendations" data-i18n="menu.recommendations">${t('menu.recommendations')}</p>
            <div class="menu-grid" id="menu-items-container">
                <!-- dinámico -->
            </div>
            <div class="text-center fade-up" style="margin-top: 3rem;">
                <a href="https://drive.google.com/file/d/1QJorP_Act1uJpU5_CQ-vEk60sg0tDe3H/view" target="_blank" rel="noopener noreferrer" class="btn btn-primary" data-i18n="menu.fullMenu">${t('menu.fullMenu')}</a>
            </div>
        </div>
    </section>
    `;
    document.getElementById('app').insertAdjacentHTML('beforeend', menuHTML);

    const container = document.getElementById('menu-items-container');
    const tabs = document.querySelectorAll('.menu-tab');

    currentMenuCategory = menuData[0].category;
    refreshMenuItems(container);

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentMenuCategory = tab.getAttribute('data-category');
            refreshMenuItems(container);
        });
    });
}

function refreshMenuItems(container) {
    if (!currentMenuCategory) return;
    const cat = menuData.find(c => c.category === currentMenuCategory);
    if (!cat) return;
    const popularItems = cat.items.filter(item => item.popular === true);
    container.innerHTML = popularItems.map((item, i) => createMenuItemHTML(item, i, currentLang)).join('');
}

window.refreshMenuItems = refreshMenuItems;