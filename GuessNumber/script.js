function startGame() {
    let secret = Math.floor(Math.random() * 100) + 1;
    let attempts = 0;

    while (attempts < 10) {
        let input = prompt("Введите число от 1 до 100");

        if (input === null) {
            alert("Вы отказались от игры");
            return;
        }

        if (input.trim() === "") {
            alert("Вы не ввели число");
            continue;
        }

        let guess = Number(input);

        if (isNaN(guess)) {
            alert("Это не число");
            continue;
        }

        attempts++;

        if (guess < secret) {
            alert("Загаданное число больше");
        } else if (guess > secret) {
            alert("Загаданное число меньше");
        } else {
            alert(`Поздравляем! Вы угадали число ${secret} за ${attempts} попыток`);
            return;
        }
    }

    if (attempts === 10) {
        alert(`Вы не угадали число за ${attempts} попыток. Загаданное число было ${secret}`);
    }
}