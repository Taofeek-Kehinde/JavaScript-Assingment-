const prompt = require("prompt-sync")();

let firstNumber = Number(prompt("Enter first number "));
let lastNumber = Number(prompt("Enter last number "));

let difference = firstNumber - lastNumber;

console.log("Diffrence = " + difference);
