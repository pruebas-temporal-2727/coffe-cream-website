function renderMenuCategory(category) {
    let itemsHTML = category.items.map(item => createMenuItemHTML(item)).join('');
    return `
    <div style="margin-bottom:4rem;">
        <h3 style="text-align:center; color:var(--coffee); font-size:2rem; margin-bottom:2rem;">${category.category}</h3>
        <div class="menu-grid">
            ${itemsHTML}
        </div>
    </div>
    `;
}