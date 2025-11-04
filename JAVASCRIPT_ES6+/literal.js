//LITERALS IN JAVASCRIPT
// this is an error because the string is not closed properly
// var str = "hi my name is 
// ananya";

//this is correct usage of template literals
//using backticks to create multi-line strings
var str1  = `hi my name is 
ananya`;

let name = `this is my name "Ananya"`; //using backticks to include double quotes without escaping
let name1 = 'this is my name "Ananya"'; //using single quotes to include double quotes without escaping

let money = 100;
let z = "i have money" + money + " dollars"; //using concatenation
let z1 = `i have money ${money} dollars`; //using template literals with variable interpolation


// let obj = {
//     name: 'ananya',
//     age: 20,
//     city: 'bangalore' //no quotes needed for valid identifier keys
// }

let obj = {name,age,city}
console.log(obj);


console.log(obj['name']); //accessing property using bracket notation
console.log(obj.name); //accessing property using dot notation


