function validate(login, password) {
    return login.trim().length > 0 && password.length >= 8;
}