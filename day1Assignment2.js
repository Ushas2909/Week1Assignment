// Use push() to add elements into an array
let arr = [];
arr.push(1,2,3,4,5,6,7,8,9,10);
console.log(arr);

// Use pop() to remove the last element
arr.pop();
console.log(arr);

//Use shift() to remove the first element
arr.shift();
console.log(arr);

// Use unshift() to add an element at the beginning
arr.unshift(0,1);
console.log(arr);

// Use includes() to check whether an element exists
console.log(arr.includes(5)); // true
console.log(arr.includes(15)); // false

// Use indexOf() to find the position of an element
console.log(arr.indexOf(8)); // 8
console.log(arr.indexOf(11)); // -1

// Use join() to convert array into string
let str = arr.join('.');
console.log(str);

// Use reverse() to reverse the array
arr.reverse();
console.log(arr);

// Use join() to convert above array into string
let reversedStr = arr.join('.');
console.log(reversedStr);

// Use sort() to sort the array in ascending order 

let SortedArr = [5,98,65,12,45,78,23,89,34,56,0,1000,500,987];
SortedArr.sort(function(a,b){return a-b});
console.log(SortedArr);

