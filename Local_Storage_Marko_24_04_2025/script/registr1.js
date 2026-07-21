document.addEventListener('DOMContentLoaded', function () {
    const formFields = document.querySelectorAll('.form-field');
    const keyFields = ['login', 'password', 'weight', 'height'];
    const form = document.querySelector('.form');

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        formFields.forEach((element, index) => {
            localStorage.setItem(keyFields[index], element.value);
        });

        // Confirm it's saved
        console.log('Saved login:', localStorage.getItem('login'));

        // Redirect
        window.location.href = '/pages/login1.html';
    });
});
