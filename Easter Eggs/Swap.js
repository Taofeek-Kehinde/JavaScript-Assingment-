const prompt = require("prompt-sync")();

let firstNumber = prompt("Enter first number ")
let lastNumber = prompt("Enter last number ")

let swap = firstNumber;
firstNumber = lastNumber 
lastNumber = swap;


console.log("First Number = " + firstNumber )
console.log("Second Number = " + lastNumber) 
