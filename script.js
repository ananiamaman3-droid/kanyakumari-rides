let map;

function initMap() {
  map = L.map('map').setView([8.0883, 77.5385], 15);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
  }).addTo(map);

  L.marker([8.0883, 77.5385]).addTo(map);
}
let selectedRide = "";
let pickupLat = 8.0883;
let pickupLng = 77.5385;
let dropLat = 8.1;
let dropLng = 77.55;

function selectRide(el, type) {
  selectedRide = type;

  document.querySelectorAll('.card').forEach(c => c.classList.remove('active'));
  el.classList.add('active');

  calculateFare();
}

function calculateFare() {
  let distance = getDistance(pickupLat, pickupLng, dropLat, dropLng);

  let rate = 0;
  if (selectedRide === "Bike") rate = 8;
  if (selectedRide === "Auto") rate = 12;
  if (selectedRide === "Cab") rate = 18;

  let fare = Math.round(distance * rate);

  document.getElementById("fare").innerText = `Fare: ₹${fare}`;
}

function getDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI/180;
  const dLon = (lon2 - lon1) * Math.PI/180;

  const a =
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1*Math.PI/180) *
    Math.cos(lat2*Math.PI/180) *
    Math.sin(dLon/2) *
    Math.sin(dLon/2);

  return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)));
}
window.onload = initMap;