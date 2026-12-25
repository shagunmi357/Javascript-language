function addtwonum(number1, number2){
    console.log(number1 + number2);
}

addtwonum("3","4");
function addtwonum(number1, number2 , number3){
    console.log(number1 + number2+ number3);
}
addtwonum(2,5,"4");


// function for checking if person is logged or not

function loginUser(username){
    if(username === undefined){
        console.log("user is not logged in");
        return;
    }

    return `${username} just logged in`;
}

console.log(loginUser("shagun"));
console.log(loginUser());

// with objects and array

const user ={
    username : "shagun",
    cart : 3
}
function shopping(anyobject){
    
        console.log(`Username id ${anyobject.username} and value of cart is ${anyobject.cart}`);
     
}
shopping(user);

shopping({
    username : "Anushka",
    cart : 5
})

const myNewArray = [200 , 400 , 3000, 4000];

function returnsecondvalue(getarray){
    return getarray[1];
}

console.log(returnsecondvalue(myNewArray));
