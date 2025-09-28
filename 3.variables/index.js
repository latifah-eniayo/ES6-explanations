//Using let
let city = "Lagos";
city = "Abuja";
//This works because let values can be changed or updated or replaced.

//Using const
const country = "Nigeria";
//If you try replacing country with india like this country = "Ghana"; 
//it won't work, instead you'll be given an error because const cannot 
//reassigned or replaced.

//Using var
var temperature = 30;
temperature = 50; 
//This will also work, but var is old-fashioned because it doesn't operate
//using block rules and it causes confusion and bugs.

console.log(city); //This will show "Abuja" as the result
console.log(country);//This will show "Nigeria" as the result
console.log(temperature);//This will show 50 as the result 