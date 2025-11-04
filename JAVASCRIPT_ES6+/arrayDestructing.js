//OBJECT DESTRUCTING IN JAVASCRIPT

let student = {
    name: 'ananya',
    age: 20,
    marks: [90, 95, 85],
    city: 'bangalore',
}

let marks = student.marks; //accessing array property
console.log(marks);
//let marks = student.marks; iski jagah hum object destructuring use kar sakte hain

//array destructuring
//object destructuring
let {name: studentName, age: studentAge, city: studentCity} = student;
console.log(studentName);
console.log(studentAge);
console.log(studentCity);

let arr = [10, 20, 30, 40, 50];
let [first, second, third, fourth] = arr;