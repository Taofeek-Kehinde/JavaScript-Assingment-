const prompt = require("prompt-sync")();

let firstNumber = Number(prompt("Enter the first number:"));
let secondNumber = Number(prompt("Enter the second number:"));
let lastNumber = Number(prompt("Enter the third number:"));


let average = (firstNumber + secondNumber + lastNumber) / 3;


console.log("The average is = " + average);

