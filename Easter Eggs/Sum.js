const prompt = require("prompt-sync")();

const firstNumber = Number(prompt("Enter first number: "));
const secondNumber = Number(prompt("Enter second number: "));

let sum = firstNumber + secondNumber;

console.log("Sum is: " + sum)
