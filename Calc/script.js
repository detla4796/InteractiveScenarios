function getNumber(message, checkZero = false) {
    while (true) {
        let input = prompt(message);

        if (input === null) {
            alert("Операция отменена");
            return null;
        }

        if (input.trim() === "") {
            alert("Вы не ввели число");
            continue;
        }

        let number = Number(input);

        if (isNaN(number)) {
            alert("Это не число");
            continue;
        }

        if (checkZero && number === 0) {
            alert("Деление на ноль невозможно");
            continue;
        }

        return number;
    }
}

function calculateSum() {
    let a = getNumber("Введите первое число");
    let b = getNumber("Введите второе число");
    if (a === null || b === null) return;
    alert(`${a} + ${b} = ${a + b}`);
}

function calculateDifference() {
    let a = getNumber("Введите первое число");
    let b = getNumber("Введите второе число");
    if (a === null || b === null) return;
    alert(`${a} - ${b} = ${a - b}`);
}

function calculateQuotient() {
    let a = getNumber("Введите делимое");
    let b = getNumber("Введите делитель", true);
    if (a === null || b === null) return;
    alert(`${a} / ${b} = ${a / b}`);
}