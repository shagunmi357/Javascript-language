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