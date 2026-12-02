const CLINIC_PHONE = "919801599721"; // Client ke clinic WhatsApp number se replace karein

// ================= DATE VALIDATION =================
const dateInput = document.getElementById("appointment-date");
const today = new Date().toISOString().split("T")[0];
dateInput.min = today;
dateInput.value = today;

// ================= SLOT SELECTION =================
const slotButtons = document.querySelectorAll(".slot-btn");
const selectedSlotInput = document.getElementById("selected-slot");

slotButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    slotButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    selectedSlotInput.value = btn.dataset.slot;
  });
});

// ================= BOOKING FORM SUBMIT =================
document.getElementById("clinic-booking-form").addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("patient-name").value.trim();
  const phone = document.getElementById("patient-phone").value.trim();
  const treatment = document.getElementById("treatment-select").value;
  const date = dateInput.value;
  const slot = selectedSlotInput.value;

  if (!slot) {
    alert("Please select a preferred time slot first!");
    return;
  }

  const confirmationBox = document.getElementById("slot-confirmation");
  confirmationBox.hidden = false;
  confirmationBox.innerHTML = `<strong>Slot Reserved!</strong> Thank you, ${name}. Your appointment for <strong>${treatment}</strong> on <strong>${date} at ${slot}</strong> is confirmed. Redirecting to WhatsApp...`;

  const whatsappMsg =
    `Hello *AuraCare Clinic*! I would like to book an appointment:\n\n` +
    `*Patient Name:* ${name}\n` +
    `*Mobile:* ${phone}\n` +
    `*Treatment:* ${treatment}\n` +
    `*Date:* ${date}\n` +
    `*Time Slot:* ${slot}\n\n` +
    `Please confirm my slot!`;

  window.open(
    `https://wa.me/${CLINIC_PHONE}?text=${encodeURIComponent(whatsappMsg)}`,
    "_blank"
  );

  e.target.reset();
  dateInput.value = today;
  slotButtons.forEach((b) => b.classList.remove("active"));
  selectedSlotInput.value = "";
});

// ================= MOBILE MENU =================
document.getElementById("mobile-menu-btn").addEventListener("click", () => {
  document.getElementById("nav-links").classList.toggle("show");
});