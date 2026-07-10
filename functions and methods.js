// FUNCTIONS IN JAVASCRIPT

// Function: A block of code that performs a specific task.
// It can be called whenever needed.

// Examples:
// console.log("Hello!");
// "abc".toUpperCase();
// [1, 2, 3].push(4);

// -----------------------------------------
// Function Declaration
// -----------------------------------------

function myFunction() {
    console.log("Sobia Naseem");
    console.log("We are learning JavaScript");
}

// Function Call
myFunction();

// -----------------------------------------
// Function with Parameters
// -----------------------------------------

function myFunction(msg, n) { // Parameters
    console.log(msg, n);
}

// Arguments
myFunction("I Love JS", 100);

// -----------------------------------------
// Function to Add Two Numbers
// -----------------------------------------

function sum(a, b) {
    let s = a + b; // Local variable
    return s;
}

console.log(sum(1, 2));

// -----------------------------------------
// Simple Minus Function
// -----------------------------------------

function minus(x, y) {
    return x - y;
}

console.log(minus(10, 4));

// -----------------------------------------
// Arrow Function
// -----------------------------------------

const arrowminus = (x, y) => {
    return x - y;
};

console.log(arrowminus(15, 5));

// -----------------------------------------
// Multiplication Function
// -----------------------------------------

function mul(x, y) {
    return x * y;
}

console.log(mul(5, 6));

// -----------------------------------------
// Arrow Function for Multiplication
// -----------------------------------------

const arrowmul = (a, b) => {
    return a * b;
};

console.log(arrowmul(5, 6));

// -----------------------------------------
// Arrow Function with No Parameters
// -----------------------------------------

const printHello = () => {
    console.log("Hello");
};

printHello();

// -----------------------------------------
// Practice Question
// Count Vowels in a String
// -----------------------------------------

function countVowels(str) {
    let count = 0;

    for (const char of str) {
        if (
            char === "a" ||
            char === "e" ||
            char === "i" ||
            char === "o" ||
            char === "u"
        ) {
            console.log(char);
            count++;
        }
    }

    return count;
}

let result = countVowels("apnacollege");
console.log("Total vowels =", result);

// -----------------------------------------
// Arrow Function for Counting Vowels
// -----------------------------------------

const countVowelsArrow = (str) => {
    let count = 0;

    for (const char of str) {
        if (
            char === "a" ||
            char === "e" ||
            char === "i" ||
            char === "o" ||
            char === "u"
        ) {
            count++;
        }
    }

    return count;
};

console.log(countVowelsArrow("apnacollege"));

// -----------------------------------------
// forEach() Method
// -----------------------------------------

let arr = [1, 2, 3, 4, 5];

arr.forEach(function (value) {
    console.log(value);
});

// -----------------------------------------
// forEach() with Arrow Function
// -----------------------------------------

let cities = ["Pune", "Delhi", "Mumbai"];

cities.forEach((val) => {
    console.log(val);
});

// -----------------------------------------
// forEach() with Value, Index and Array
// -----------------------------------------

cities.forEach((val, idx, arr) => {
    console.log(val.toUpperCase(), idx, arr);
});

// -----------------------------------------
// Print Square of Each Number using forEach()
// -----------------------------------------

let nums = [2, 3, 4, 5, 6];

nums.forEach((num) => {
    console.log(num * num);
});

// -----------------------------------------
// map() Method
// Creates a New Array
// -----------------------------------------

let numbers = [67, 52, 39];

let newArr = numbers.map((val) => {
    return val;
});

console.log(newArr);

// Square using map()

let squareArr = numbers.map((val) => {
    return val * val;
});

console.log(squareArr);

// -----------------------------------------
// filter() Method
// Returns elements that satisfy a condition
// -----------------------------------------

let values = [1, 2, 3, 4, 5, 6, 7];

let evenArr = values.filter((val) => {
    return val % 2 === 0;
});

console.log(evenArr);

// -----------------------------------------
// reduce() Method
// Reduces an array to a single value
// -----------------------------------------

let values2 = [1, 2, 3, 4];

const output = values2.reduce((res, curr) => {
    return res + curr;
});

console.log(output);
// practise question
//we are given array of marks of students.filter out of the
//marks of student that score 90
// Array of student marks

let marks = [87, 93, 64, 99, 86];

// Filter marks that are 90 or above
let toppers = marks.filter((mark) => {
    return mark >= 90;
});

console.log(toppers);
// take a number n as input from user.create an array of numbers from 1 to n
//use the reduce method to calculate sum of all numbers in the array
//use the reduce method to calculate product of all numbers in the array
// Take a number n as input from the user
//let n = prompt("Enter a number:");

// Create an array from 1 to n
/*let aarrr = [];

for (let i = 1; i <= n; i++) {
    aarrr.push(i);
}

console.log(arr);

// Calculate the sum using reduce()
let sum = aarrr.reduce((res, curr) => {
    return res + curr;
});

console.log("Sum =", sum);

// Calculate the product using reduce()
let product = aarrr.reduce((res, curr) => {
    return res * curr;
});

console.log("Product =", product);*/
