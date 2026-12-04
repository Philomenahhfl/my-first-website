// JavaScript arithmetic operators

let numberOne = 20;
let numberTwo = 10;

console.log(numberOne + numberTwo);
console.log(numberOne - numberTwo);
console.log(numberOne * numberTwo);
console.log(numberOne / numberTwo);
console.log(numberOne % numberTwo);

let age = 25;

console.log(age > 18);
console.log(age < 18);
console.log(age === 30);
console.log(age !== 25);

let bread = 100;
let milk = 80;
let eggs = 450;

let total = bread + milk + eggs;

console.log("Your total shopping bill is:");
console.log(total);

// JavaScript IF statement

if (age >= 18) {
    console.log("You are an adult.");
} else {
    console.log("You are under 18.");
}

let marks = 75;

if (marks >= 80) {
    console.log("Grade A - Excellent!");
} else if (marks >= 70) {
    console.log("Grade B - Very good!");
} else if (marks >= 60) {
    console.log("Grade C - Good!");
} else if (marks >= 50) {
    console.log("Grade D - Pass!");
} else {
    console.log("Fail - Keep practising!");
}

let shoppingAmount = 2000;

if (shoppingAmount >= 5000) {
    console.log("You get a 20% discount!");
} else if (shoppingAmount >= 3000) {
    console.log("You get a 10% discount!");
} else {
    console.log("No discount available.");
}