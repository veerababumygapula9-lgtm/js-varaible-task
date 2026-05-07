// Question 1

// Prediction:
// The output will be 15

var a = 10;
a = 15;

console.log(a);

// Actual Output:
// 15

// Explanation:
// var allows reassignment


// Question 2

// Prediction:
// This gives an error

// let b = 20;
// let b = 30;

// Actual Output:
// SyntaxError: Identifier 'b' has already been declared

// Explanation:
// let does not allow redeclaration


// Question 3

// Prediction:
// The output will be 50

const c = 50;

console.log(c);

// Actual Output:
// 50

// Explanation:
// const stores a constant value

// Question 4

// Prediction:
// This gives an error

// const x = 10;
// x = 20;

// Actual Output:
// TypeError: Assignment to constant variable

// Explanation:
// const variables cannot be reassigned


// Question 5

// Prediction:
// The output will be 10

var p = 5;
var p = 10;

console.log(p);

// Actual Output:
// 10

// Explanation:
// var allows redeclaration and reassignment.



// Question 6

// Prediction:
// The output will be 35

let q = 25;

q = q + 10;

console.log(q);

// Actual Output:
// 35

// Explanation:
// let allows reassignment



// Question 7

// Prediction:
// The output will be 10

const r = 7;

console.log(r + 3);

// Actual Output:
// 10

// Explanation:
// 3 is added to r value 7



// Question 8

// Fill correct keyword:

// let a = 10;

// Explanation:
// let is used to declare a variable

// Question 9

// Which method prints normal output?

console.log("Hello");

// Explanation:
// console.log() prints normal output in console


// Question 10

// Which method shows warning?

console.warn("Warning Message");

// Explanation:
// console.warn() shows warning messages in console


// Question 11

// Which method shows error?

console.error("Error Message");

// Explanation:
// console.error() shows error messages in console



// Question 12

// What does this do?

// predition: 
// It clears the console screen

// Actual Output:
// Console becomes empty

// Explanation:
// console.clear() removes previous console messages



// Data Types

// Question 13

// Prediction:
// The output will be string

let str = "hello";

console.log(typeof str);

// Actual Output:
// string

// Explanation:
// "hello" is a string data type



// Question 14

// Prediction:
// The output will be number

let b = 100;

console.log(typeof b);

// Actual Output:
// number

// Explanation:
// 100 is a number data type



// Question 15

// Prediction:
// The output will be boolean

let bool1 = false;

console.log(typeof bool1);

// Actual Output:
// boolean

// Explanation:
// false is a boolean value



// Question 16


let d;

console.log(d);



// Question 17

// What is type of null?

typeof null



// Question 18

// Convert string to number:

Number("25")


// Question 19

// Create array of 3 fruits

let fruits = ["Apple", "Banana", "Mango"];

console.log(fruits);

// Explanation:
// Array stores multiple values



// Question 20

// Prediction:
// The output will be b

let arr1 = ["a", "b", "c"];

console.log(arr1[1]);

// Actual Output:
// b

// Explanation:
// Index 1 contains "b"



// Question 21

// Prediction:
// The output will be z

let arr2 = ["x", "y", "z"];

console.log(arr2[arr2.length - 1]);

// Actual Output:
// z

// Explanation:
// length - 1 gives last index



// Question 22

// How to get first element?

let arr3 = ["apple", "banana", "mango"];

console.log(arr3[0]);

// Actual Output:
// apple

// Explanation:
// First element index is 0



// Question 23

// Prediction:
// The output will be 2

let arr4 = ["apple", "banana"];

console.log(arr4.length);

// Actual Output:
// 2

// Explanation:
// length returns total elements



// Question 24

// Add new element to array

let arr5 = ["apple", "banana"];

arr5.push("mango");

console.log(arr5);

// Actual Output:
// ["apple", "banana", "mango"]

// Explanation:
// push() adds element to array


// Question 25

// Create object with name & age

let person = {
    name: "Veera",
    age: 22
};

console.log(person);

// Explanation:
// Object stores key-value pairs



// Question 26

// Prediction:
// The output will be Veera

let obj1 = { name: "Veera" };

console.log(obj1.name);

// Actual Output:
// Veera

// Explanation:
// .name accesses object property



// Question 27

// Prediction:
// The output will be banana

let obj2 = {
    fruits: ["apple", "banana"]
};

console.log(obj2.fruits[1]);

// Actual Output:
// banana

// Explanation:
// fruits[1] accesses second array value



// Question 28

// How to access last element inside object array?

let obj3 = {
    fruits: ["apple", "banana", "mango"]
};

console.log(obj3.fruits[obj3.fruits.length - 1]);

// Actual Output:
// mango

// Explanation:
// length - 1 gives last array index

// Question 29

// Prediction:
// The output will be 8

console.log(5 + 3);

// Actual Output:
// 8

// Explanation:
// + adds numbers



// Question 30

// Prediction:
// The output will be 1

console.log(10 % 3);

// Actual Output:
// 1

// Explanation:
// % returns remainder



// Question 31

// Prediction:
// The output will be 8

console.log(2 ** 3);

// Actual Output:
// 8

// Explanation:
// ** means power



// Question 32

// Prediction:
// The output will be 5

console.log(10 / 2);

// Actual Output:
// 5

// Explanation:
// / performs division


// Question 33

// Prediction:
// The output will be 6

let inc = 5;

inc++;

console.log(inc);

// Actual Output:
// 6

// Explanation:
// ++ increases value by 1



// Question 34

// Prediction:
// The output will be 6 5

let b1 = 5;

let c1 = b1++;

console.log(b1, c1);

// Actual Output:
// 6 5

// Explanation:
// Post increment returns old value first



// Question 35

// Prediction:
// The output will be 6 6

let x1 = 5;

let y1 = ++x1;

console.log(x1, y1);

// Actual Output:
// 6 6

// Explanation:
// Pre increment increases first then returns value



// Question 36

// Prediction:
// The output will be 2 3

let m = 3;

let n = m--;

console.log(m, n);

// Actual Output:
// 2 3

// Explanation:
// Post decrement returns old value first

// Question 37

// Prediction:
// The output will be true

console.log(5 == "5");

// Actual Output:
// true

// Explanation:
// == checks value only.



// Question 38

// Prediction:
// The output will be false

console.log(5 === "5");

// Actual Output:
// false

// Explanation:
// === checks value and datatype



// Question 39

// Prediction:
// The output will be true

console.log(true && false || true);

// Actual Output:
// true

// Explanation:
// true && false = false
// false || true = true

// Question 40

// Prediction:
// The output will be Yes

5 > 3 ? console.log("Yes") : console.log("No");

// Actual Output:
// Yes

// Explanation:
// 5 is greater than 3
