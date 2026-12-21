// There are two type of datatype 1. Primitive    2. non - Primitive

// Primitive are call by value 
// Non - Primitve are call by reference
//  Primitive = String , boolean , number etc
// Non - primitive are Array , object etc

const Score = 100;
const precentage = 100.8;
const Name = "Shagun";
console.log (Score);
console.log(precentage);
console.log(Name);

const students = ["Shagun", "AArti"];

let objects = {
    name : "shagun",
    age : 23
}
let second_objects = objects;

 second_objects.name = "Arti";

console.log(objects.name);

const my_function = function(){
    console.log("hello world");
}

