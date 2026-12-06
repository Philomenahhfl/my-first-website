// My first JavaScript function

function greetUser() {
    console.log("Welcome to my website!");
}

// Calling the function
greetUser();

function greetCustomer(name) {
    console.log("Welcome, " + name + "!");
}

greetCustomer("Philomena");
greetCustomer("Mary");
greetCustomer("John");

function calculateTotal(price, quantity) {
    return price * quantity;
}

let shoppingTotal = calculateTotal(100, 3);

console.log(shoppingTotal);

function calculateShoppingBill(price, quantity) {
    let total = price * quantity;

    return total;
}

let breadBill = calculateShoppingBill(100, 2);
let milkBill = calculateShoppingBill(80, 3);
let eggsBill = calculateShoppingBill(450, 1);

console.log("Bread total: " + breadBill);
console.log("Milk total: " + milkBill);
console.log("Eggs total: " + eggsBill);