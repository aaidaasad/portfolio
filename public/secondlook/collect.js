const form = document.getElementById("collectForm");
const itemSelect = document.getElementById("itemSelect");
const pickupDate = document.getElementById("pickupDate");

if (typeof emailjs !== "undefined") {
  emailjs.init({ publicKey: "TRoqHvPv0LpnfiNoO" });
}

function getAppointments() {
  const saved = localStorage.getItem("appointments");
  return saved ? JSON.parse(saved) : [];
}

function saveAppointments(appointments) {
  localStorage.setItem("appointments", JSON.stringify(appointments));
}

function populateItems() {
  const allItems = getAllItems();
  const preselectedId = new URLSearchParams(window.location.search).get("id");

  itemSelect.innerHTML = `<option value="" disabled selected>Select a found item</option>`;

  allItems.forEach((item) => {
    const option = document.createElement("option");
    option.value = item.id;
    option.textContent = `${item.title} — ${item.location} ${normalizeRoom(item.room)}`;
    itemSelect.appendChild(option);
  });

  if (preselectedId && allItems.some((it) => it.id === preselectedId)) {
    itemSelect.value = preselectedId;
  }
}

function setMinPickupDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  pickupDate.min = `${year}-${month}-${day}`;
}

function formatTime(timeString) {
  const [hourStr, minute] = timeString.split(":");
  const hour = Number(hourStr);
  const period = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${minute} ${period}`;
}

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const currentUserEmail = window.currentUserEmail || "";
  const typedEmail = document.getElementById("studentEmail").value.trim();
  const studentEmail = currentUserEmail || typedEmail;

  if (!studentEmail.toLowerCase().endsWith("@mail.utoronto.ca")) {
    alert("Please log in or enter a valid UTM student email (@mail.utoronto.ca).");
    return;
  }

  const allItems = getAllItems();
  const selectedItem = allItems.find((item) => item.id === itemSelect.value);
  if (!selectedItem) {
    alert("Please select a valid item from the catalog.");
    return;
  }

  const appointment = {
    id: `appt-${Date.now()}`,
    fullName: document.getElementById("fullName").value.trim(),
    studentEmail,
    studentNumber: document.getElementById("studentNumber").value.trim(),
    itemId: selectedItem.id,
    itemTitle: selectedItem.title,
    pickupDate: pickupDate.value,
    pickupTime: document.getElementById("pickupTime").value,
    bookedAt: new Date().toISOString()
  };

  const appointments = getAppointments();
  appointments.unshift(appointment);
  saveAppointments(appointments);

  try {
    await emailjs.send("service_u88n0lg", "template_t1745kv", {
      to_email: appointment.studentEmail,
      user_name: appointment.fullName,
      item_title: appointment.itemTitle,
      pickup_date: formatDateReadable(appointment.pickupDate),
      pickup_time: formatTime(appointment.pickupTime),
      student_email: appointment.studentEmail
    });

    alert(
      `Pickup booked for ${formatDateReadable(appointment.pickupDate)} at ${formatTime(appointment.pickupTime)}.\n\n` +
      `A confirmation email has been sent to ${appointment.studentEmail}. Please bring your TCard to MN 1130.`
    );
  } catch (error) {
    alert(
      `Pickup appointment saved for ${formatDateReadable(appointment.pickupDate)} at ${formatTime(appointment.pickupTime)} at MN 1130.\n\n` +
      `Please bring your student TCard when collecting your item.`
    );
  }

  form.reset();
});

populateItems();
setMinPickupDate();
