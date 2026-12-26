// Convert string into characters
let str = "Assignment";
let characters = str.split('');

console.log(characters);

//Loop them in reverse direction
console.log(characters.reverse());

//Concatenate the string
let reversedStr = characters.join('');
console.log(reversedStr);

//If the given string and reverse string are the same, it is a palindrome]

if (str === reversedStr) {
    console.log(str + " is a Palindrome");
} else {
    console.log(str + " is NOT a Palindrome");
}



