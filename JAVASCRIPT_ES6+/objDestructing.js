// OBJECT DESTRUCTRING

const player = {name: 'Virat', age: 34, country: 'India', scores: [85, 90, 95]};

// Accessing properties without destructuring
const playerName = player.name;
const playerAge = player.age;
console.log(playerName);

// Accessing properties with destructuring
const {name, age, country, scores} = player;
console.log(name, age, country, scores);