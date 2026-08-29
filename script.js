// IMPORTANT: replace this number with the barber's WhatsApp number.
// Use international format without + or spaces, e.g. 2348012345678.
const WHATSAPP_NUMBER = "2347067588029";

const menu = document.querySelector(".menu");
const nav = document.querySelector(".nav");
menu.addEventListener("click", () => nav.classList.toggle("open"));

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const service = document.getElementById("service").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;

  const message =
`Hello DML's Unique Cut!%0A%0AI'd like to book an appointment.%0A%0A` +
`Name: ${encodeURIComponent(name)}%0A` +
`Phone: ${encodeURIComponent(phone)}%0A` +
`Service: ${encodeURIComponent(service)}%0ADate: ${encodeURIComponent(date)}%0ATime: ${encodeURIComponent(time)}`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
});

// Style-book filters
document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".style-card").forEach(card => {
      card.classList.toggle("hide", filter !== "all" && !card.dataset.category.split(" ").includes(filter));
    });
  });
});
