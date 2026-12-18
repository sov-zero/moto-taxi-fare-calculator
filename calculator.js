// Moto-Taxi Fare Calculator (Metro Manila / Rizal Base Rates)
function calculateFare(distanceKm, isRushHour) {
  const baseFare = 50; // First 2 km in PHP
  const perKmRate = 10; // Rate per extra km
  const surgeMultiplier = isRushHour ? 1.2 : 1.0; // Excel-style IF statement

  let subtotal = baseFare;
  if (distanceKm > 2) {
    subtotal = baseFare + (distanceKm - 2) * perKmRate;
  }

  const totalFare = subtotal * surgeMultiplier;
  return totalFare.toFixed(2);
}

// Test sample trips (e.g., Cainta to Ortigas ~8.5 km)
console.log("Normal Trip (8.5 km): ₱" + calculateFare(8.5, false));
console.log("Rush Hour Trip (8.5 km): ₱" + calculateFare(8.5, true));
