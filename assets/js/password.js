const savedPassword = "password";
let userInput;

while (true) {
  userInput = prompt("Введіть пароль:");

  if (userInput === null) {
    console.log("Вхід скасовано користувачем");
    break;
  }

  if (userInput === savedPassword) {
    console.log("Ви успішно увійшли в систему");
    break;
  }

  alert("Невірний пароль");
}
