const listData = document.querySelectorAll('.list-data');
const deleteAnAccount = document.querySelector('.delete');

// Display login and password
if (listData.length > 1) {
    listData[0].innerHTML += localStorage.getItem('login') || ' (not set)';
    listData[1].innerHTML += localStorage.getItem('password') || ' (not set)';
}

// Calculate and display BMI result
const result = function() {
    const weight = parseFloat(localStorage.getItem('weight'));
    const height = parseFloat(localStorage.getItem('height'));

    if (!weight || !height) return;

    const BMI = weight / (height * height);

    let message = '';

    if (BMI < 18.5) {
        message = 'You are underweight';
    } else if (BMI >= 18.5 && BMI <= 24.9) {
        message = 'You have a normal weight';
    } else {
        message = 'You are overweight';
    }

    if (listData[2]) {
        listData[2].innerHTML += message;
    } else {
        const bmiLi = document.createElement('li');
        bmiLi.className = 'list-data';
        bmiLi.textContent = message;
        document.querySelector('.list').appendChild(bmiLi);
    }
};

result(); // Call it when the page loads

// Delete account data
const keyFields = ['login', 'password', 'weight', 'height'];

deleteAnAccount.addEventListener('click', function (e) {
    e.preventDefault(); // Prevent form submission
    const confirmo = confirm('Are you sure you want to delete your account?');
    if (confirmo) {
        keyFields.forEach((key) => {
            localStorage.removeItem(key);
        });
        window.location.href = '/pages/registr1.html';
    }
});
