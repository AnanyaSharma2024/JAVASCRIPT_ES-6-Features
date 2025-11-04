// ARROW FUNCTION IN JAVASCRIPT
// Convert the following traditional function expressions into arrow functions.

// 1. Function that takes two parameters and returns their sum.
function add(a, b) {
    return a + b;
}
// 2. Function that takes a single parameter and returns a greeting message.
function greet(name) {
    return "Hello, " + name + "!";
}
// 3. Function that takes a number and returns true if it's even, false otherwise.
function isEven(num) {
    return num % 2 == 0;
}
// Converted to Arrow Functions:
let x = (a, b)=> a + b;
let y = (name)=> "Hello, " + name + "!";
let z =(num) => num % 2 == 0;
