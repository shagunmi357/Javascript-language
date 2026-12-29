// For loop

for(let i = 0 ; i< 10 ; i++){
  const element = i;
  console.log(`Element is ${i}`);
}

// nested loop
// Printing Tables

for(let i = 1 ; i< 10 ; i++){

  console.log(`Outer loop and value  is ${i}`);
 
    for(let j = 0 ; j < 10 ; j++){

  console.log(`${i} * ${j} = i*j`);
    }
}

let myArray = ["batman" , "superman" , "hulk"];
console.log(myArray.length);
for(let index = 0 ; index < myArray.length ; index++ ){
  console.log(`Elements in Array are ${myArray[index]}`);
}

// break and continue

// for(let i = 1 ; i< 10 ; i++){
// if(i == 5){
//   break;
// }
//   console.log(`${i} is the value`);

//     }

for(let i = 1 ; i< 10 ; i++){
if(i == 5){
  continue;
}
  console.log(`${i} is the value`);

 }



