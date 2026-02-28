const age = Number(prompt("Insert your age:"));
const km = Number(prompt("Insert km:"));

// Prezzo base
const basePrice = km * 0.21;

// Applico eventuale sconto
let finalPrice;

if (age < 18) {
  finalPrice = basePrice * 0.8;
} else if (age >= 65) {
  finalPrice = basePrice * 0.6;
} else {
  finalPrice = basePrice;
}

// Output
alert("Il prezzo del biglietto è: " + finalPrice.toFixed(2) + " €");
