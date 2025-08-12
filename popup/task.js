let modal = document.querySelector(".modal");
let modalClose = document.querySelector(".modal__close");
let delBtn = document.querySelector(".btn");

// Функция для получения cookie по имени
function getCookie(name) {
  let matches = document.cookie.match(new RegExp(
    "(?:^|; )" + name.replace(/([\.$?*|{}\(\)\[\]\\\/\+^])/g, '\\$1') + "=([^;]*)"
  ));
  return matches ? decodeURIComponent(matches[1]) : undefined;
}

// Проверяем, было ли окно закрыто ранее
if (getCookie('windowClosed') !== 'true') {
  modal.classList.add("modal_active");
}

// Обработчик закрытия окна
modalClose.onclick = () => {
  modal.classList.remove("modal_active");
  // Устанавливаем cookie на 1 год (можно изменить срок)
  document.cookie = "windowClosed=true; max-age=" + 60 * 60 * 24 * 365;
};

// Обработчик кнопки удаления cookie (для тестирования)
delBtn.onclick = () => {
  document.cookie = "windowClosed=; max-age=0";
  console.log("Cookie удалены");
  // Для демонстрации можно сразу показать окно снова
  // modal.classList.add("modal_active");
};
