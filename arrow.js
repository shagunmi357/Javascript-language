
const user ={
    userName : "Shagun",
    amount : 99,
    welcomeMessage : function(){
        console.log(`${this.userName}, welcome to website`);
        console.log(this);
    }

}
user.welcomeMessage();
user.username = "anushka";
user.welcomeMessage();


function newfunc(){
    console.log(this);
}
newfunc();

function func2(){
   let username = "Shagun";
    console.log(this.username);
}
func2();

const anotherfunc = () => {
     let username = "Shagun";
    console.log(this.username);
}
anotherfunc();