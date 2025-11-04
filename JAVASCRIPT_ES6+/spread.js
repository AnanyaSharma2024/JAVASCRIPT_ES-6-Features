//SPREAD OPERATOR IN JAVASCRIPT

let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
//what is the way to merge two arrays
//1. using concat method
let merged = arr1.concat(arr2);
console.log(merged);
//2. using spread operator
let mergedArray = [...arr1, ...arr2];//using spread operator
console.log(mergedArray);

