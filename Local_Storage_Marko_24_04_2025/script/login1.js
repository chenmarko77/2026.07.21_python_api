document.addEventListener('DOMContentLoaded', function () {
    const formFields = document.querySelectorAll('.form-field');
    const keyFields = ['login', 'password'];
    const form = document.querySelector('.form');

    form.addEventListener('submit', function (e) {
        e.preventDefault(); // Stop form from redirecting right away

        let isValid = true;

        formFields.forEach((element, index) => {
            const storedValue = localStorage.getItem(keyFields[index]);
            if (element.value !== storedValue) {
                isValid = false;
            }
        });

        if (isValid) {
            alert('Welcome');
            window.location.href = '/pages/homepage1.html'; // Manual redirect
        } else {
            alert('Error: Wrong login or password');
        }
    });
});
