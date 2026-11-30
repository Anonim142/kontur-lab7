const projects = {
  palace: {
    title: "Дворцовая площадь",
    description: "Встаньте ближе к Александровской колонне. С одной стороны площади будет Зимний дворец, с другой — изогнутое здание Главного штаба. Посмотрите на колесницу над его аркой, затем двигайтесь к Адмиралтейству."
  },
  horseman: {
    title: "Медный всадник",
    description: "На Сенатской площади обойдите памятник Петру I сбоку. Так легче увидеть, как фигура всадника и поднявшийся на дыбы конь расположены на каменной глыбе. Со стороны набережной открывается вид на Неву."
  },
  isaac: {
    title: "Исаакиевский собор",
    description: "Посмотрите на собор с Исаакиевской площади. Отсюда видны гранитные колонны портика, скульптуры над входом и золочёный купол. Подойдите ближе, чтобы рассмотреть детали фасада."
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
