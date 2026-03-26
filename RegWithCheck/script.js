let registeredLogin = null;
let registeredPassword = null;
let failedAttempts = 0;
let isBlocked = false;

function isPasswordValid(password) {
    if (password.length < 6) return { valid: false, message: "Пароль должен состоять минимум из 6 символов" };
    if (!/\d/.test(password)) return { valid: false, message: "Пароль должен содержать хотя бы одну цифру" };
    if (!/[A-Z]/.test(password)) return { valid: false, message: "Пароль должен содержать хотя бы одну заглавную букву" };
    return { valid: true };
}

function register() {
    let login = prompt("Введите логин");
    if (login === null || login.trim() === "") {
        alert("Вход отменен");
        return;
    }

    while (true)
    {
        let password = prompt("Введите пароль");
        if (password === null || password.trim() === "") {
            alert("Вход отменен");
            return;
        }

        let check = isPasswordValid(password);
        if  (check.valid) {
            registeredLogin = login;
            registeredPassword = password;
            alert("Регистрация прошла успешно");
            break;
        } else {
            alert(check.message);
        }
    }
}

function login() {
    if (isBlocked) {
        alert("Доступ заблокирован");
        return;
    }
    let login = prompt("Введите логин");
    if (login === null || login.trim() === "") {
        alert("Вход отменен");
        return;
    }
    let password = prompt("Введите пароль");
    if (password === null || password.trim() === "") {
        alert("Вход отменен");
        return;
    }

    if (login !== registeredLogin) {
        alert("Неверный логин");
        failedAttempts++;
    } else if (password !== registeredPassword) {
        alert("Неверный пароль");
        failedAttempts++;
    } else {
        alert(`Добро пожаловать, ${login}!`);
        failedAttempts = 0;
        return;
    }

    if (failedAttempts >= 3) {
        isBlocked = true;
        alert("Аккаунт заблокирован");
    }
}

function resetData() {
    if (registeredLogin || registeredPassword) {
        registeredLogin = null;
        registeredPassword = null;
        failedAttempts = 0;
        isBlocked = false;
        alert("Данные удалены");
    } else {
        alert("Нет сохраненных данных");
    }
}