document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('signin__form');
    const welcome = document.getElementById('welcome');
    const signin = document.getElementById('signin');
    const userId = document.getElementById('user_id');
    const exitBtn = document.getElementById('exit__btn');

    // Check if user is already logged in
    if (localStorage.getItem('user_id')) {
        signin.classList.remove('signin_active');
        welcome.classList.add('welcome_active');
        userId.textContent = localStorage.getItem('user_id');
    } else {
        signin.classList.add('signin_active');
        welcome.classList.remove('welcome_active');
    }

    // Handle form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(form);
        
        fetch('https://students.netoservices.ru/nestjs-backend/auth', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                // Successful login
                localStorage.setItem('user_id', data.user_id);
                signin.classList.remove('signin_active');
                welcome.classList.add('welcome_active');
                userId.textContent = data.user_id;
                form.reset();
            } else {
                // Failed login
                alert('Неверный логин/пароль');
                form.reset();
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Произошла ошибка при авторизации');
        });
    });

    // Handle logout
    exitBtn.addEventListener('click', function() {
        localStorage.removeItem('user_id');
        signin.classList.add('signin_active');
        welcome.classList.remove('welcome_active');
    });
});
