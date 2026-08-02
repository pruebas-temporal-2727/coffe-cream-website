function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.15 });

    // Observar elementos con clase fade-up
    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
}