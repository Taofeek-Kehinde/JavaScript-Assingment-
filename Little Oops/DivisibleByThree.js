const prompt = require("prompt-sync")();

let number = prompt("Enter number from 1 - 30 ");

if(number <= 31 && number % 3 == 0) {

console.log(number)

} else {

console.log("can not divide by 3");
}

