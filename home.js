document.addEventListener('DOMContentLoaded', () => {

    const themeToggleBtn = document.getElementById('themeToggle');
    const currentTheme = localStorage.getItem('theme') || 'light';

    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        if (themeToggleBtn) themeToggleBtn.textContent = '☀️';
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        if (themeToggleBtn) themeToggleBtn.textContent = '🌙';
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            let theme = document.documentElement.getAttribute('data-theme');
            if (theme === 'light') {
                document.documentElement.setAttribute('data-theme', 'dark');
                themeToggleBtn.textContent = '☀️';
                localStorage.setItem('theme', 'dark');
            } else {
                document.documentElement.setAttribute('data-theme', 'light');
                themeToggleBtn.textContent = '🌙';
                localStorage.setItem('theme', 'light');
            }
        });
    }

    const modal = document.getElementById('getStartedModal');
    const closeBtn = document.querySelector('.close');
    const modalForm = document.getElementById('modalForm');
    const modalTitle = document.getElementById('modalTitle');
    const modalSubtitle = document.getElementById('modalSubtitle');
    const modalTextarea = document.getElementById('modalTextarea');

    const heroBtn = document.getElementById('heroGetStarted');
    if (heroBtn) {
        heroBtn.addEventListener('click', () => {
            modalTitle.textContent = "Get Started with MindBloom";
            modalSubtitle.textContent = "Please enter your details and our mentors will connect with you shortly.";
            modalTextarea.placeholder = "Tell us about your career goals...";
            openModal();
        });
    }

    const learnMoreBtns = document.querySelectorAll('.servicebox .learn-more');
    learnMoreBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const serviceName = btn.getAttribute('data-service');
            modalTitle.textContent = `Enquire About ${serviceName}`;
            modalSubtitle.textContent = `Get custom roadmap and modules for ${serviceName}.`;
            modalTextarea.placeholder = `What do you want to learn in ${serviceName}?`;
            openModal();
        });
    });

    function openModal() {
        if (modal) modal.classList.add('active');
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    }

    window.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('active');
    });

    if (modalForm) {
        modalForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("✅ Success! Request logged.");
            modal.classList.remove('active');
            modalForm.reset();
        });
    }

    const hamburger = document.querySelector('.hamburger');
    const navlink = document.querySelector('.navlink');
    if (hamburger && navlink) {
        hamburger.addEventListener('click', () => {
            navlink.classList.toggle('active');
            hamburger.textContent = navlink.classList.contains('active') ? '✕' : '☰';
        });
    }

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("📩 Message sent successfully!");
            contactForm.reset();
        });
    }
});