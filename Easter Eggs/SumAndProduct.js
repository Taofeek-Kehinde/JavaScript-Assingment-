const prompt = require("prompt-sync")();

let firstNumber = Number(prompt("Enter first number "))
let lastNumber = Number(prompt("Enter last number "))

let sum = firstNumber + lastNumber;
let product = firstNumber * lastNumber;

console.log("Sum = " + sum);
console.log("Product = " + product);

