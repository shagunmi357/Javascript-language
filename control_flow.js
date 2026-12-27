// Used to check condition if true then code will execute.

const userLoggedIn = true ;
const debitIn = true;

if(userLoggedIn && debitIn ){
    console.log("Executed");
}
else{
    console.log("Not Executed");
}


const loggedInFromGoogle = true;
const loggedInFromEmail = false;

if( loggedInFromGoogle || loggedInFromEmail ){
    console.log("user logged in");
}

// Truthy values

// rule:
// truthy value: "0", " " , "false", [] , {} , function(){};
// falsey value : 0 , false , -0 , Bigint 0n , undefined , NaN

const user = 0 ;

if(user){
    console.log("Falsey Value");
}

// code didnot executed 

const user2 = "0" ;

if(user2){
    console.log("Truthy  Value");
}

// Nullish coalescing operator 

let val1;

// val1 = 5 ?? 10;

val1 = undefined ?? 10;

console.log(val1);