const myArr = [1,2,3,4,5,6];
console.log(myArr);

console.log(typeof myArr);

const myarr2 = new Array( 1 , 3, 5 ,2);
console.log(myarr2);

myArr.push(7);
console.log(myArr);

myArr.pop();
console.log(myArr);

myArr.unshift(0);
console.log(myArr);

myArr.shift();
console.log(myArr);

console.log(myArr.includes(9));

console.log(myArr.indexOf(4));

const newArr = myArr.join();  //return string

console.log(newArr);

//slice

console.log("A" , myArr);
const myn1 = myArr.slice(1,3);

console.log(myn1);

//splice

const myn2 = myArr.splice(1,3);
console.log(myArr);


const marvel_heros = ["batman" , "spiderman","ironman"];
const dc_heros = ["blackbug"];


marvel_heros.push(dc_heros);

console.log(marvel_heros);

marvel_heros.concat(dc_heros);
console.log(marvel_heros);


const real_array = [1 , 2, 4, 5, [3 , 4, 5,] ,4];
const real_another_array= real_array.flat(Infinity);

console.log(real_another_array);

console.log(Array.isArray("shagun"));
console.log(Array.from("shagun"));

