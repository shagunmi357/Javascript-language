// string operations
// string interpulation we use is to to put something which could be replaced

const name ="shagun";
const age = 19;

console.log(`Hello My name is ${name}  And my age is ${age}`);

//length

console.log(name.length);

//specific character

console.log(name[4]);

//last element

console.log(name[name.length-1]);

//lower case

console.log(name.toLowerCase());


console.log(name.toUpperCase());

const tagline = "hello developers in the developers field"

const firstOccurrence = tagline.indexOf("developers");
const secondOccurrence = tagline.indexOf("developers", firstOccurrence + 1);

console.log(firstOccurrence); // 20
console.log(secondOccurrence); // 35

const browserType = "mozilla";

if (browserType.startsWith("zilla")) {
  console.log("It starts with zilla!");
} else {
  console.log("It DOESN'T start with zilla!");
}

const game = new String('kanishk');
const newString = game.substring(0,4);
console.log(newString);

const another = game.slice(0, 2);
console.log(another);

const Email = "  hello@gmail.com    ";
console.log( Email );
console.log(Email.trim());

console.log(tagline.split("-"));


