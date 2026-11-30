const projects = {
  route: {
    title: "Пешком",
    description: "Макет прогулочного маршрута. Нейтральная сетка кварталов оставляет зелёной линии роль главного ориентира. Белые точки отмечают повороты, а крупная отметка показывает конечную точку."
  },
  film: {
    title: "Кадр 36",
    description: "Макет карточки цифровой коллекции. В центре композиции — фотография дальномерной камеры «Зоркий-4». Крупный предметный кадр помогает рассмотреть объектив, органы управления и фактуру корпуса."
  },
  wave: {
    title: "Частота",
    description: "Макет панели наблюдения за временным рядом. Яркая линия выделяет сам сигнал, редкая сетка помогает сравнивать значения, а маркер на графике привлекает внимание к выбранной точке."
  }
};

const dialog = document.querySelector("#project-dialog");
for (const button of document.querySelectorAll(".project-open")) {
  button.addEventListener("click", () => {
    const project = projects[button.dataset.project];
    dialog.querySelector("#project-title").textContent = project.title;
    dialog.querySelector("#project-description").textContent = project.description;
    dialog.showModal();
  });
}

const navigation = document.querySelectorAll("nav a");
function updateNavigation() {
  const section = location.hash || "#home";
  for (const link of navigation) {
    if (link.hash === section) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
window.addEventListener("hashchange", updateNavigation);
updateNavigation();

const form = document.querySelector("#feedback");
const email = form.elements.email;
const nameInput = form.elements.name;
const message = form.elements.message;
const status = document.querySelector("#feedback-status");
for (const field of [nameInput, email, message]) {
  field.addEventListener("input", () => {
    field.setCustomValidity("");
    status.textContent = "";
  });
}
email.addEventListener("invalid", () => {
  email.setCustomValidity("Укажите email в формате name@example.com.");
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  nameInput.setCustomValidity(nameInput.value.trim() ? "" : "Введите имя.");
  email.setCustomValidity(email.value.includes("@") ? "" : "Добавьте в email символ @.");
  message.setCustomValidity(message.value.trim() ? "" : "Введите сообщение.");
  if (!form.reportValidity()) return;
  try {
    const entries = JSON.parse(localStorage.getItem("kontur-feedback") ?? "[]");
    entries.push(Object.fromEntries(
      [...new FormData(form)].map(([field, value]) => [field, value.trim()])
    ));
    localStorage.setItem("kontur-feedback", JSON.stringify(entries));
    form.reset();
    status.textContent = "Сообщение сохранено в этом браузере.";
  } catch {
    status.textContent = "Сохранить сообщение не удалось. Данные остались в форме.";
  }
});
