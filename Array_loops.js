
// For of loops

// for ( const iterator of object){
//     console.log();
// }


let array = [ 1 , 3, 4, 5, 6 , 7 ];

for ( const num of array ){
  console.log(`Element of ${num}`);
 }

let greetings = "Hello World!";

for(const greet of greetings){
    console.log(`Elements of greeting are ${greet}`);
}


// Maps 

const map = new Map()

map.set ("IN" , "INDIA");
map.set ("fr" , "France");
map.set ("CA" , "Canada");
map.set ("US" , "UNITED STATE OF INDIA");

//console.log(map);

for(const [key , value] of map){
    console.log(` ${key} = ${value}`);
}

//For each loops

const coding = [ "cpp" , "javascript" , "ruby" , "swift"];

// coding.forEach(function(val){
//     console.log(val);
// })

coding.forEach(function(val , index , coding){
    console.log(val , index , coding);
})

