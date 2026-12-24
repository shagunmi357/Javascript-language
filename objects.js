/*OBJECTS HAVE TWO THINGS : 1.Object literals which is not singlton
                        2. Constructor which is Singleton*/

//object Creation using object literal

const mysym = Symbol("mykey1");
const jsUser = {
    [mysym] : "keys",
    Name : "shagun",
    age : 13,
    location : "panipat"
}

const user={
    Name : "arti"
}

console.log(jsUser["location"]);
console.log(jsUser[mysym]);

// To lock we use freeze

Object.freeze(user);

// user.Name = "shagun";   throw error
// console.log(user["Name"]); 

jsUser.greeting = function(){
    console.log("good morning");
}

jsUser.greeting();

// OBJECT USING CONSTRUCTOR

const tinderUser = new Object();
tinderUser.id = "1234abc";
tinderUser.name = "shagun";

console.log(tinderUser);

const regular = {
    name : "mehak",
    age : 23,
    userid: "mekaksh456",
    newpass:{
         password : 9812000339,
         old_password : 993000332
    }
}

console.log(regular.name);
console.log(regular.newpass?.password);
console.log(regular.newpass.old_password);


// object inside the object 

 const obj1 = { 1 :"a" , 2 : "b"};
 const obj2 = { 3 : "a" , 4 : "b"};

//  const obj3 = Object.assign({} , obj1 , obj2);
//  console.log(obj3);

 const obj3 = {... obj1 , ... obj2};
 console.log(obj3);

 // Array of objects

 const users = [
    {
        id : 1,
        name : "Arti"
    },
    {
        id : 2,
        name : "Shagun"
    },
    {
        id : 3,
        name : "prachi"
    },
    {
        id : 4,
        name : "kanika"
    }

 ]

 console.log(users[1].id);

 console.log(Object.keys(regular));
 console.log(Object.entries(regular));


