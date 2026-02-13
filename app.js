const dollars = [100, 150, 200, 250, 300, 350];
const rate = 87.43;

const task1 = document.getElementById("task1");

function mapDollars() {
  const result = dollars.map(function (item) {
    return (item * rate).toFixed(2) + "⃀";
  });

  task1.innerHTML =
    "Доллары: " +
    dollars.join(", ") +
    "<br><br>" +
    "Сомы: " +
    result.join(", ");
}

mapDollars();

const scores = [5, 4, 3];
const task2 = document.getElementById("task2");

function mapScores() {
  const scoresResult = scores.map(function (item) {
    if (item === 5) {
      return "A";
    }
    if (item === 4) {
      return "B";
    }
    if (item === 3) {
      return "C";
    }
  });
  task2.innerHTML =
    "Оценки: " +
    scores.join(", ") +
    "<br><br>" +
    "Баллы: " +
    scoresResult.join(", ");
}

mapScores();

const phones = ["us123456789", "kg555123456", "ru987654321", "de111222333"];
const task3 = document.getElementById("task3");

function mapPhones() {
  const phonesResult = phones.map(function (item) {
    if (item.startsWith("us")) {
      return "+1 " + item.slice(2);
    }
    if (item.startsWith("kg")) {
      return "+996 " + item.slice(2);
    }
    if (item.startsWith("ru")) {
      return "+7 " + item.slice(2);
    }
    if (item.startsWith("de")) {
      return "+49 " + item.slice(2);
    }
  });
  task3.innerHTML =
    "Исходные номера: " +
    phones.join(", ") +
    "<br><br>" +
    "Международные номера: " +
    phonesResult.join(", ");
}

mapPhones();

const mobileNumbers = [
  "0700 123 456",
  "0770 234 567",
  "0550 345 678",
  "0551 456 789",
  "0555 567 890",
  "0705 678 901",
  "0707 789 012",
  "0755 890 123",
  "0500 901 234",
  "0505 012 345",
];
const task4 = document.getElementById("task4");

function filterNumbers() {
  const filtered = mobileNumbers.filter(function (item) {
    return item[2] === "5";
  });
  task4.innerHTML =
    "Все номера: " +
    mobileNumbers.join(", ") +
    "<br><br>" +
    "MEGA номера: " +
    filtered.join(", ");
}

filterNumbers();

const carNumbers = [
  "01 KG 123 ABC",
  "02 KG 456 DEF",
  "01 KG 789 GHI",
  "03 KG 111 JKL",
  "01 KG 222 MNO",
];
const task5 = document.getElementById("task5");

function filterCarNumbers() {
  const filterCar = carNumbers.filter(function (item) {
    return item.startsWith("01");
  });
  task5.innerHTML =
    "Все номера: " +
    carNumbers.join(", ") +
    "<br><br>" +
    "Бишкек номера: " +
    filterCar.join(", ");
}

filterCarNumbers();

const numbers = [8, 10, 7, 10, 8, 9, 4, 10];
const task6 = document.getElementById("task6");

function reduceNumbers() {
  const sum = numbers.reduce(function (x, item) {
    return x + item;
  }); // можно написать , 0); но массив не пустой
  task6.innerHTML =
    "Числа: " + numbers.join(", ") + "<br><br>" + "Сумма всех чисел: " + sum;
}

reduceNumbers();

const visits = [1, 0, 1, 1, "online", "online", 1, 0];
const task7 = document.getElementById("task7");

function reduceVisits() {
  const total = visits.reduce(function (g, item) {
    if (item === 1 || item === "online") {
      return g + 1;
    }
    return g;
  }, 0);
  task7.innerHTML =
    "Посещения: " + visits.join(", ") + "<br><br>" + "Всего пришло: " + total;
}

reduceVisits();
