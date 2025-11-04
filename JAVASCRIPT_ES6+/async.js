//ASYNC

// Simulating asynchronous tasks using setTimeout
console.log('task 1');
console.log('task 2');
//it is a browser API
window.setTimeout(() => {
    console.log('task 3');
}, 30000);
setTimeout(() => {
    console.log('Hello');
}, 0);
let y = new Date().getTime();
while (new Date().getTime() - y < 10000) {
    //blocking code for 10 seconds
}
console.log('task 6');

//output order:
//task 1
//task 2
//task 6
//Hello
//task 3