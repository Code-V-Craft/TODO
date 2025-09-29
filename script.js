// Tablica zadań przechowywana w pamięci RAM
const tasks = [];

// Element listy zadań po prawej stronie
const rightBox = document.querySelector(".right-box > ul");

// Funkcja renderująca zadania na stronie
function renderTasks() {
  rightBox.innerHTML = ""; // Czyści poprzednią zawartość

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <input type="checkbox" id="task-${index + 1}">
      <label for="task-${index + 1}">${task}</label>
    `;
    rightBox.appendChild(li);
  });
}

// Elementy formularza po lewej stronie
const leftBox = document.querySelector(".left-box > form");
const wejscie = leftBox.querySelector("input");
const przycisk = leftBox.querySelector("button");

// Zmienna przechowująca aktualny wpis użytkownika
let wpis = "";

// Nasłuchiwanie wpisu w polu tekstowym
wejscie.addEventListener("input", (e) => {
  wpis = e.target.value;
});

// Obsługa kliknięcia przycisku "Dodaj"
przycisk.addEventListener("click", (e) => {
  e.preventDefault(); // Zapobiega przeładowaniu strony
  mainToDo();
});

// Główna funkcja dodająca zadanie do localStorage i listy
function mainToDo() {
  if (!wpis.trim()) return; // Ignoruj puste wpisy

  // Szukamy pierwszego wolnego indeksu w localStorage
  let index = 0;
  while (localStorage.getItem("tasks" + index) !== null && index < 100) {
    index++;
  }

  // Dodajemy zadanie do localStorage i tablicy
  localStorage.setItem("tasks" + index, wpis);
  tasks.push(wpis);
  renderTasks();

  // Czyścimy pole tekstowe
  wejscie.value = "";
  wpis = "";
}

// Funkcja ładująca zadania z localStorage przy starcie
function loadTasksFromStorage() {
  for (let i = 0; i < 100; i++) {
    const item = localStorage.getItem("tasks" + i);
    if (item !== null) {
      tasks.push(item);
    }
  }
  renderTasks();
}

// Inicjalizacja aplikacji
loadTasksFromStorage();
