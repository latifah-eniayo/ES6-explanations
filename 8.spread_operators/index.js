//Spread Operator with Arrays and Objects
//with array
const color = ["red", "blue", "pink"];
const moreColors = ["brown", "purple"]; 

//to join both arrays into one
const allColors = [...color, ...moreColors];
console.log(allColors);
//This will print out ["red", "blue", "pink", "brown", "purple"]

//with objects
const car = {brand: "Rolls-Royce"};
const specs = {year: 2023};

//to join both objects
const carInfo = {...car, ...specs};
console.log(carInfo);
//will print out { brand: "Rolls-Royce", year: "2023"}