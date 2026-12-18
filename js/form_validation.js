

function validateUserName() {
    const username = document.querySelector("#username").value;

    if (username.length < 1) {
        return { valid: false, message: "Username must contain more characters" };
    }
    return { valid: true, message: "Username is valid." };
}
 

function validateEmailForm() {
    const email = document.querySelector("#email").value;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (emailPattern.test(email)) {
        return { valid: true, message: "Email is valid." };
    } else {
        return { valid: false, message: "Email is not valid." };
    }    
    
}


function showError(inputId, message) {
    const input = document.querySelector(`#${inputId}-error`);
    const errorSpan = document.querySelector(`#${inputId}-error`);

    input.classList.add('input-error');

    errorSpan.textContent = message;
}

function clearError(inputId) {
    const input = document.querySelector(`#${inputId}`);
    const errorSpan = document.querySelector(`#${inputId}-error`);

    input.classList.remove('input-error');
    errorSpan.textContent = '';
}

const form = document.querySelector("#submit-form");

form.addEventListener('submit', function(event) {
    event.preventDefault();

    clearError('username');
    clearError('email');

    let isValid = true;

    const username = document.querySelector("#username").value;
    const email = document.querySelector("#email").value;

    if (validateUserName === false) {
        showError('username', 'Username is required');
        isValid = false;
    }
    else if (validateEmailForm === false) {
        showError('email', "Invalid email");
    }

})

