document.addEventListener('DOMContentLoaded', () => {
    // 1. Тема
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const body = document.body;

    if (localStorage.getItem('theme') === 'light') {
        body.setAttribute('data-theme', 'light');
        themeIcon.textContent = '☀️';
    }

    themeToggle.addEventListener('click', () => {
        if (body.getAttribute('data-theme') === 'light') {
            body.removeAttribute('data-theme');
            themeIcon.textContent = '🌙';
            localStorage.setItem('theme', 'dark');
        } else {
            body.setAttribute('data-theme', 'light');
            themeIcon.textContent = '☀️';
            localStorage.setItem('theme', 'light');
        }
    });

    // 2. Бургер
    const burgerBtn = document.getElementById('burger-btn');
    const navMenu = document.getElementById('nav-menu');
    const header = document.getElementById('header');

    burgerBtn.addEventListener('click', () => navMenu.classList.toggle('active'));

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) header.classList.add('scrolled');
        else header.classList.remove('scrolled');
    });

    // 3. Анимации
    const faders = document.querySelectorAll('.fade-in');
    const appearOptions = { threshold: 0.15 };
    const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('appear');
            appearOnScroll.unobserve(entry.target);
        });
    }, appearOptions);
    faders.forEach(fader => appearOnScroll.observe(fader));

    // 4. Цифры
    const counters = document.querySelectorAll('.achievement-card__num');
    let hasCounted = false;
    const runCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const speed = target / 40;
                if (count < target) {
                    counter.innerText = Math.ceil(count + speed);
                    setTimeout(updateCount, 25);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };
    const achievementsSection = document.getElementById('achievements');
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !hasCounted) {
            runCounters();
            hasCounted = true;
        }
    }, { threshold: 0.5 });
    observer.observe(achievementsSection);

    // 5. АККОРДЕОН (ИСПРАВЛЕННЫЙ)
    const accordionHeaders = document.querySelectorAll('.accordion__header');
    accordionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const content = this.nextElementSibling;
            const isActive = this.classList.contains('active');

            // Закрываем все
            document.querySelectorAll('.accordion__header').forEach(h => {
                h.classList.remove('active');
                h.nextElementSibling.style.maxHeight = null;
            });

            // Открываем текущий
            if (!isActive) {
                this.classList.add('active');
                // Устанавливаем высоту с запасом (scrollHeight + 50px)
                content.style.maxHeight = content.scrollHeight + 50 + "px";
            }
        });
    });

    // Пересчет при изменении размера окна (если блок открыт, он не будет обрезаться)
    window.addEventListener('resize', () => {
        const activeHeader = document.querySelector('.accordion__header.active');
        if (activeHeader) {
            const content = activeHeader.nextElementSibling;
            content.style.maxHeight = content.scrollHeight + 50 + "px";
        }
    });

    // 6. Галерея
    const galleryScrollWrapper = document.querySelector('.gallery__scroll-wrapper');
    const galleryNext = document.getElementById('gallery-next');
    const galleryPrev = document.getElementById('gallery-prev');

    if (galleryNext && galleryPrev) {
        galleryNext.addEventListener('click', () => {
            galleryScrollWrapper.scrollBy({ left: 350, behavior: 'smooth' });
        });
        galleryPrev.addEventListener('click', () => {
            galleryScrollWrapper.scrollBy({ left: -350, behavior: 'smooth' });
        });
    }

    // 7. Форма
    const form = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const submitBtn = form.querySelector('button[type="submit"]');
        submitBtn.textContent = 'ОТПРАВКА...';
        submitBtn.disabled = true;
        const formData = new FormData(form);

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: formData,
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                formMessage.textContent = 'УСПЕШНО ОТПРАВЛЕНО!';
                formMessage.style.color = 'var(--gold)';
                form.reset();
            } else {
                formMessage.textContent = 'ОШИБКА ПРИ ОТПРАВКЕ';
                formMessage.style.color = 'red';
            }
        } catch (error) {
            formMessage.textContent = 'ОШИБКА СЕТИ';
            formMessage.style.color = 'red';
        } finally {
            submitBtn.textContent = 'Отправить';
            submitBtn.disabled = false;
        }
    });
});