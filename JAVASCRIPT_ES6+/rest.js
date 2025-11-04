//REST

let nums = [10, 20, 30, 40, 50];
let [a,b,...rest] = nums; //rest operator
//let [a,b, ,...rest] = nums; //rest operator output me 30 skip ho jayega
console.log(a);//first element
console.log(b);// second element
console.log(rest);//remaining elements
console.log('a' , a);//10
console.log('b' , b);//20
console.log('rest' , rest);//[30,40,50]
