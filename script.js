// 1. Set your christening date and time here
const eventDate = new Date("January 9, 2026 6:00:00").getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const distance = eventDate - now;

  if (distance <= 0) {
    document.getElementById("countdown").innerHTML =
      "<p class='date-line'>Today is the big day!</p>";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// 2. RSVP Form Interactivity
const attendanceSelect = document.getElementById("attendance");
const guestsGroup = document.getElementById("guestsGroup");
const rsvpForm = document.getElementById("rsvpForm");
const confirmation = document.getElementById("rsvpConfirmation");
const confirmationText = document.getElementById("confirmationText");

attendanceSelect.addEventListener("change", () => {
  if (attendanceSelect.value === "no") {
    guestsGroup.style.opacity = "0.4";
    document.getElementById("guestCount").disabled = true;
  } else {
    guestsGroup.style.opacity = "1";
    document.getElementById("guestCount").disabled = false;
  }
});

rsvpForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("guestName").value.trim();
  const attending = attendanceSelect.value === "yes";
  const count = document.getElementById("guestCount").value;

  if (attending) {
    confirmationText.textContent = `We're so excited to celebrate with you, ${name}! We have reserved ${count} ${count == 1 ? "seat" : "seats"}.`;
  } else {
    confirmationText.textContent = `Thank you for letting us know, ${name}. We will miss you and keep Mateo in your prayers!`;
  }

  rsvpForm.classList.add("hidden");
  confirmation.classList.remove("hidden");
});
