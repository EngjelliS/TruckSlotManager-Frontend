const slotButtons = document.querySelectorAll(".slot-button");

slotButtons.forEach((btn) => btn.classList.add("disabled"));

document.addEventListener("DOMContentLoaded", function () {
  const dateInput = document.getElementById("datum");

  if (dateInput) {
    dateInput.addEventListener("change", function () {
      if (!this.value) return;

      const selectedDate = new Date(dateInput.value);
      const day = selectedDate.getDay();

      if (day === 0 || day === 6) {
        alert(
          "Bitte beachten Sie: Eine Auswahl an Wochenendtagen ist nicht möglich."
        );

        slotButtons.forEach((btn) => btn.classList.add("disabled"));
      } else {
        slotButtons.forEach((btn) => btn.classList.remove("disabled"));
      }
    });
  }
});

if (!localStorage.getItem("slot1Availability")) {
  localStorage.setItem("slot1Availability", 10);
  localStorage.setItem("slot2Availability", 10);
  localStorage.setItem("slot3Availability", 10);
}

window.onload = function () {
  const dateInput = document.getElementById("datum");
  if (!dateInput) return;

  function updateSlots() {
    const selectedDateValue = dateInput.value;
    if (!selectedDateValue) return;

    for (let i = 1; i <= 3; i++) {
      let key = `slot${i}Availability-${selectedDateValue}`;
      let count = parseInt(localStorage.getItem(key));
      if (isNaN(count)) count = 10;
      document.getElementById("slot" + i).textContent = count;
    }
  }

  dateInput.addEventListener("change", updateSlots);
};

slotButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const slotNumber = button.dataset.slot;
    localStorage.setItem("selectedSlot", slotNumber);
    const dateInput = document.getElementById("datum");
    if (dateInput && dateInput.value) {
      localStorage.setItem("selectedDate", dateInput.value);
    }
    window.location.href = "LoginPage.html";
  });
});

const submitBtn = document.getElementById("submitBtn");
if (submitBtn) {
  submitBtn.addEventListener("click", function (event) {
    event.preventDefault();

    const vorname = document.getElementById("vorname");
    const nachname = document.getElementById("nachname");
    const kennzeichen = document.getElementById("kennzeichen");

    if (vorname.value.trim() === "")
      return alert("Vorname darf nicht leer sein!");
    if (!/^[A-Za-zÄÖÜäöü]+$/.test(vorname.value.trim()))
      return alert("Vorname darf nur Buchstaben enthalten!");

    if (nachname.value.trim() === "")
      return alert("Nachname darf nicht leer sein!");
    if (!/^[A-Za-zÄÖÜäöü]+$/.test(nachname.value.trim()))
      return alert("Nachname darf nur Buchstaben enthalten!");

    if (kennzeichen.value.trim() === "")
      return alert("Kennzeichen darf nicht leer sein!");
    if (!/^[A-Za-z0-9äöüÄÖÜ-]+$/.test(kennzeichen.value.trim()))
      return alert("Kennzeichen darf nur Buchstaben, Zahlen und Bindestriche enthalten!");

    const slot = localStorage.getItem("selectedSlot");
    if (!slot) return alert("Es wurde kein Slot ausgewählt!");

    const selectedDate = localStorage.getItem("selectedDate");
    if (!selectedDate) return alert("Es wurde kein Datum ausgewählt!");

    let key = `slot${slot}Availability-${selectedDate}`;
    let current = parseInt(localStorage.getItem(key));

    if (isNaN(current)) current = 10;

    if (current > 0) {
      current--;
      localStorage.setItem(key, current);
    } else {
      return alert("Dieser Slot hat keine freien Plätze mehr!");
    }

    alert("Sie haben Slot " + slot + " ausgewählt.");

    const booking = {
      vorname: vorname.value.trim(),
      nachname: nachname.value.trim(),
      kennzeichen: kennzeichen.value.trim(),
      datum: selectedDate,
      slot: slot,
    };

    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    bookings.push(booking);
    localStorage.setItem("bookings", JSON.stringify(bookings));

    window.location.href = "SlotPage.html";
  });
}

document.addEventListener("DOMContentLoaded", function () {
  const tbody = document.getElementById("bookingTableBody");
  if (!tbody) return;

  const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  bookings.forEach((booking) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${booking.vorname}</td>
      <td>${booking.nachname}</td>
      <td>${booking.kennzeichen}</td>
      <td>${booking.datum}</td>
      <td>${booking.slot}</td>
    `;
    tbody.appendChild(row);
  });
});
