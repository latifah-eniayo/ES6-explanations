//Arrow Functions provides a shorter syntax for writing functions
//Regular function
function greet(name){
    return "Hello, " + name;
}
//Arrow Function
const greetArrow = (name) => 'Hello, $ {name}';

console.log(greet("Latifah"));
//this will display: Hello, Latifah
console.log(greetArrow("Latifah"));
//This will also display: Hello, Latifah