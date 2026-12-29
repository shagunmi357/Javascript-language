
// When we have to return some values only or do the 
// operation on some values of array

//so we will use filter for that

const myNums = [ 1 , 2,3,4,5,6,7,8,9,10];

let newNums = myNums.filter((nums) => {
   return nums>4;
})
console.log(newNums);

//Maps
const Nums = [ 1 , 2,3,4,5,6,7,8,9,10];

// let newnums1 =  Nums.map((num)=> {
//    return num+10;
// })

// console.log(newnums1);

let newnums1 =  Nums.map((num)=>  num+10)
                    .map((num) => num+2 )
                    .filter((nums) =>  nums>10);


console.log(newnums1);

// reduce

const mynums = [ 1 , 2, 4, 6];
const total_nums = mynums.reduce(function(acc,currval){
   console.log(`acc : ${acc} and currval : ${currval}`) 
   return acc + currval;
} , 0)

console.log(total_nums);