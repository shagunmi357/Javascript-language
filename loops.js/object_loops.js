// object loops
//for in loop

// for ( const iterator in object){
//     console.log();
// }

const myObject = {
    js : "Javascript",
    cpp : "C++",
    swift : "Swift by Apple"
};

for (const key in myObject){
    console.log(`${key} is shortcut for ${myObject[key]}`);
}

// for in loop always print keys

let arr =["shagun", "arti" , "ansh"];
for (const key in arr){
    // console.log(key);
}

const myCoding =[
    {
        languageName : "Javascript",
        lanugageFilename  : "js"
    },

    {
        languageName : "Python",
        lanugageFilename  : "py"
    },
    {
        languageName : "C++",
        lanugageFilename  : "cpp"
    }
]

myCoding.forEach((item) => {
    console.log(item.languageName);
});
