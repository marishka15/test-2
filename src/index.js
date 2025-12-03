import { initGame } from "./js/app";

// если загружено в браузере — инициализируем
if (typeof window !== "undefined") {
  window.addEventListener("DOMContentLoaded", initGame);
}
