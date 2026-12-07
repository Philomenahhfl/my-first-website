// My first JavaScript array

let fruits = ["Mango", "Banana", "Orange", "Apple"];

console.log(fruits);

console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits[2]);
console.log(fruits[3]);

console.log(fruits.length);

fruits.push("Pineapple");

console.log(fruits);

fruits.pop();

console.log(fruits);

fruits[0] = "Watermelon";

console.log(fruits);

let shoppingList = [
    "Bread",
    "Milk",
    "Eggs",
    "Rice",
    "Sugar"
];

console.log(shoppingList);

// Display the third product
console.log(shoppingList[3]);

// Add another product
shoppingList.push("Tea");
console.log(shoppingList);


// Remove the last product
shoppingList.pop();
console.log(shoppingList);

// Display the number of products
console.log(shoppingList.length);

