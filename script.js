const appointmentForm = document.querySelector("#appointment-form");
const result = document.querySelector("#form-result");
const dateInput = appointmentForm.elements.date;

const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString()
  .slice(0, 10);
dateInput.min = localToday;
document.querySelector("#current-year").textContent = String(today.getFullYear());

document.querySelectorAll("[data-select-style]").forEach(link => {
  link.addEventListener("click", () => {
    appointmentForm.elements.style.value = link.dataset.selectStyle;
  });
});

appointmentForm.addEventListener("submit", event => {
  event.preventDefault();
  if (!appointmentForm.reportValidity()) return;

  const formData = new FormData(appointmentForm);
  const name = formData.get("name").trim();
  const style = formData.get("style");
  const requestedDate = new Date(`${formData.get("date")}T00:00:00`);
  const dateLabel = new Intl.DateTimeFormat("en", {
    weekday: "long",
    month: "long",
    day: "numeric"
  }).format(requestedDate);

  result.replaceChildren();
  const heading = document.createElement("strong");
  heading.textContent = `Thanks, ${name} — we’ve got your request details.`;
  const details = document.createElement("p");
  details.textContent = `You’re interested in ${style} on ${dateLabel}. This demo form doesn’t send your request to the salon yet, so your appointment is not booked. Connect a booking inbox before publishing to receive real requests.`;
  details.style.margin = "6px 0 0";
  result.append(heading, details);
  result.hidden = false;
  result.scrollIntoView({ behavior: "smooth", block: "nearest" });
});
