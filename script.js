document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Бургер-меню
    const burgerBtn = document.getElementById('burger-btn');
    const navMenu = document.getElementById('nav-menu');

    burgerBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    const navLinks = document.querySelectorAll('.nav__link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // 2. Отправка формы через Formspree
    const form = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');

    form.addEventListener('submit', async (e) => {
        e.preventDefault(); // Останавливаем перезагрузку страницы
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !message) {
            formMessage.textContent = 'Пожалуйста, заполните все поля.';
            formMessage.style.color = 'red';
            return;
        }

        const submitBtn = form.querySelector('button[type="submit"]');
        submitBtn.textContent = 'Отправка...';
        submitBtn.disabled = true; // Блокируем кнопку, чтобы не нажали дважды
        
        const formData = new FormData(form);

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                formMessage.textContent = 'Сообщение успешно отправлено!';
                formMessage.style.color = 'green';
                form.reset();
            } else {
                formMessage.textContent = 'Ошибка при отправке. Попробуйте позже.';
                formMessage.style.color = 'red';
            }
        } catch (error) {
            formMessage.textContent = 'Ошибка сети. Проверьте интернет.';
            formMessage.style.color = 'red';
        } finally {
            submitBtn.textContent = 'Отправить';
            submitBtn.disabled = false;
        }
    });
});