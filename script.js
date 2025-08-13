document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("reservationForm");
  const resetBtn = document.getElementById("resetBtn");
  const formError = document.getElementById("formError");
  const thankYou = document.getElementById("thankYou");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    formError.textContent = "";
    thankYou.classList.add("visually-hidden");

    // Simple validation
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const destination = form.destination.value.trim();
    const departure = form.departure.value;
    const passengers = form.passengers.value;

    if (!name || !email || !destination || !departure || !passengers) {
      formError.textContent = "Please fill in all required fields.";
      return;
    }

    // Simulate successful submission
    thankYou.textContent = `Thank you, ${name}! Your flight to ${destination} has been booked.`;
    thankYou.classList.remove("visually-hidden");

    form.reset();
  });

  resetBtn.addEventListener("click", () => {
    form.reset();
    formError.textContent = "";
    thankYou.classList.add("visually-hidden");
  });
});
