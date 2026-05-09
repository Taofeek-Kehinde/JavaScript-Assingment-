const prompt = require("prompt-sync")();

let firstNumber = Number(prompt("Enter first number "));
let lastNumber = Number(prompt("Enter last number "));

const product = firstNumber * lastNumber;

console.log("Product = " + product)
