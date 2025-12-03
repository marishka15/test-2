import "../css/styles.css";
import characterUrl from "../img/goblin.png";

const GAME_SIZE = 4; // 4x4
const INTERVAL_MS = 1000; // интервал перемещения

export function createGrid(container, size) {
  container.innerHTML = "";
  const total = size * size;
  for (let i = 0; i < total; i++) {
    const cell = document.createElement("div");
    cell.className = "cell";
    cell.dataset.index = String(i);
    container.appendChild(cell);
  }
}

function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

export function pickRandomCellIndexExcept(total, exceptIndex) {
  let idx;
  do {
    idx = getRandomInt(total);
  } while (idx === exceptIndex && total > 1);
  return idx;
}

function placeCharacterIntoCell(cell, img) {
  // не используем removeChild; просто appendChild к новой ячейке
  // appendChild переместит узел из старого родителя в новый автоматически
  cell.appendChild(img);
}

export function initGame() {
  const root = document.getElementById("game");
  createGrid(root, GAME_SIZE);
  const cells = Array.from(root.querySelectorAll(".cell"));
  const total = cells.length;

  // создаём img один раз
  const img = document.createElement("img");
  img.className = "character";
  img.src = characterUrl;
  img.alt = "character";

  // стартовая случайная позиция
  let currentIndex = getRandomInt(total);
  placeCharacterIntoCell(cells[currentIndex], img);

  // периодическое перемещение (случайная ячейка, НЕ та же самая)
  const timer = setInterval(() => {
    const nextIndex = pickRandomCellIndexExcept(total, currentIndex);
    placeCharacterIntoCell(cells[nextIndex], img);
    currentIndex = nextIndex;
  }, INTERVAL_MS);

  // Для удобства: остановка по клику на корень (пример)
  root.addEventListener("click", () => {
    clearInterval(timer);
  });

  // возврат для тестирования
  return {
    cells,
    img,
    getCurrentIndex: () => currentIndex,
    timerRef: () => timer,
  };
}
