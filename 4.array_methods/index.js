const numbers = [1, 2, 3, 4, 5];

// map → multiply each number by 2
const doubled = numbers.map(num => num * 2);
console.log(doubled); 
// [2, 4, 6, 8, 10]

// filter → keep only even numbers
const evens = numbers.filter(num => num % 2 === 0);
console.log(evens); 
// [2, 4]

// reduce → add all numbers together
const total = numbers.reduce((sum, num) => sum + num, 0);
console.log(total); 
// 15