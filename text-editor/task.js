const editor = document.querySelector("#editor");
const clearContent = document.querySelector("#clear-content");

// Восстанавливаем текст из localStorage при загрузке страницы
window.addEventListener('DOMContentLoaded', () => {
  const savedText = localStorage.getItem("editorContent");
  if (savedText) {
    editor.value = savedText;
  }
});

// Сохраняем текст в localStorage при изменении
editor.addEventListener('input', () => {
  localStorage.setItem("editorContent", editor.value);
});

// Очищаем текстовое поле
clearContent.addEventListener('click', () => {
  editor.value = "";
  localStorage.setItem("editorContent", "");
});
