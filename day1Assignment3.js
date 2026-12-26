// 1. Split the string into an array of words. 
// 2. Find the last word in the array. 
// 3. Calculate the length of this word. 

let str = "Hello World";
let words = str.split(" ");
let lastWord = words[words.length - 1];
let lengthOfLastWord = lastWord.length;
let result = `The last word is "${lastWord}" and its length is ${lengthOfLastWord}.`;
console.log(result);


// 1. Trim the String
// 2. Split the String into Words
// 3. Identify the Last Word
// 4. Calculate the Length of the Last Word
// 5. Return the length

let str2 = "   Hello World   ";
let trimmedStr = str2.trim();
let words2 = trimmedStr.split(" ");
let lastWord2 = words2[words2.length - 1];
let lengthOfLastWord2 = lastWord2.length;
let result2 = `The last word is "${lastWord2}" and its length is ${lengthOfLastWord2}.`;
console.log(result2);

// 1. Remove spaces and convert all letters to the same case
// 2. Sort the Characters
// 3. Compare Sorted Strings
// 4. Return the Result

let str3 = "Listen";
let str4 = "Silent";
let sortedStr3 = str3.toLowerCase().split("").sort().join("");
let sortedStr4 = str4.toLowerCase().split("").sort().join("");
let isAnagram = sortedStr3 === sortedStr4;
console.log(`"${str3}" and "${str4}" are anagrams: ${isAnagram}`);

let str5 = "Monday";
let str6 = "Tuesday";
let sortedStr5 = str5.toLowerCase().split("").sort().join("");
let sortedStr6 = str6.toLowerCase().split("").sort().join("");
let isAnagram2 = sortedStr5 === sortedStr6;
console.log(`"${str5}" and "${str6}" are anagrams: ${isAnagram2}`);


// 1. Create an array with numeric values
// 2. Declare a variable to store the sum
// 3. Use a loop to iterate through the array
// 4. Add each element to the sum variable
// 5. Print the final sum

let numbers = [1, 2, 3, 4, 5];
let sum = 0;
for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
}
console.log(`The sum of the numbers is: ${sum}`);   