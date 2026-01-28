const reviews = [
  "⭐⭐⭐⭐⭐ Very safe and comfortable journey with family.",
  "⭐⭐⭐⭐⭐ Driver was polite and on time.",
  "⭐⭐⭐⭐⭐ Clean car and smooth long-distance ride.",
  "⭐⭐⭐⭐⭐ Trusted travel for elders and kids."
];

let index = 0;
const reviewBox = document.getElementById("review");

setInterval(() => {
  index = (index + 1) % reviews.length;
  reviewBox.innerHTML = reviews[index];
}, 3000);



function sendWhatsApp() {
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const pickup = document.getElementById("pickup").value;
  const drop = document.getElementById("drop").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const rideType = document.getElementById("rideType").value;
  const message = document.getElementById("message").value;

  const text =
    `🚕 *Surya Travels – Ride Booking*%0A` +
    `Name: ${name}%0A` +
    `Phone: ${phone}%0A` +
    `Pickup: ${pickup}%0A` +
    `Drop: ${drop}%0A` +
    `Date: ${date}%0A` +
    `Time: ${time}%0A` +
    `Ride Type: ${rideType}%0A` +
    `Message: ${message}`;

  window.open(`https://wa.me/+916302942804?text=${text}`, "_blank");
}

function sendEmail() {
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const pickup = document.getElementById("pickup").value;
  const drop = document.getElementById("drop").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const rideType = document.getElementById("rideType").value;
  const message = document.getElementById("message").value;

  const subject = "New Ride Booking - Surya Travels";
  const body =
    `Name: ${name}\n` +
    `Phone: ${phone}\n` +
    `Pickup: ${pickup}\n` +
    `Drop: ${drop}\n` +
    `Date: ${date}\n` +
    `Time: ${time}\n` +
    `Ride Type: ${rideType}\n` +
    `Message: ${message}`;

  window.location.href =
    `mailto:bhemarapu@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
