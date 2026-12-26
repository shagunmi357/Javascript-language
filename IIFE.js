
//Immediately Invoked Function Expression

// Use () to wrap the function : We use it for avoid the Global scope pollution

(function func(){
    console.log (`DB Connected`);
})();

( (name) => {
    console.log(`DB connected two ${name}`);
})("shagun");

