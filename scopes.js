// scope is what defined in {}

function one(){
    const username = "shagun";
     console.log(username);
    function two(){
        const website = "youtube";
     console.log(website);
    }
    two();
    // console.log(website);
}
one();

if(true){
    const username = "Shagun";
    if(username === "Shagun"){
        const website = "Youtube";
        console.log(username + website);
    }
    //console.log(website);
}
// console.log(username);

console.log(addone(5));
function addone(num){
    return num+1;
}
// console.log(addtwo(5));
const addtwo = function(num){
   return num+2;
}
console.log(addtwo(5));

