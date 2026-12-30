// Fills the class list from the schedule, and shows a confirmation message.
// Nothing is saved or sent anywhere.
const form = document.getElementById("reserve-form");
const classSelect = document.getElementById("class");
const message = document.getElementById("message");

document.querySelectorAll(".slot").forEach((slot) => {
  const name = slot.dataset.class;
  classSelect.add(new Option(name, name));

  // Clicking a class in the schedule selects it in the form
  slot.addEventListener("click", () => {
    classSelect.value = name;
    message.textContent = "";
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  message.textContent =
    `Teşekkürler, ${name}! Gerçek bir sitede şu ders için yerin ayrılmış olurdu: ${classSelect.value}. ` +
    "Bu bir örnek olduğu için rezervasyon yapılmadı.";
  form.reset();
});

form.querySelector("button").disabled = false;
