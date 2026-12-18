function validate(login, password) {
    return login.trim().length > 0 && password.length >= 8;
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}