//Chapter 1 (Alert)
//  1.
alert("Welcome to Javascript!");

//  2. 
var username = prompt("Enter your Name:");
alert("Your name is:" + username);

//  3.
var favColor = prompt("Enter your favorite color:");
alert("Your favorite color is: " + favColor);


//Chapter 2 (Variable for strings)
//  1.
var firstName = "Ali";
var lastName = "Khan";
alert("Full Name: " + firstName + " " + lastName);

// 2. 
var city = prompt("Enter your city name:");
alert("You live in " + city);

// 3. 
var hobby = prompt("Enter your hobby:");
alert("Your hobby is: " + hobby);


//Chapter 3 (Variable for Numbers)
// 1. 
let num1 = +prompt("Enter first number:");
let num2 = +prompt("Enter second number:");
alert("Sum = " + (num1 + num2));

// 2. 
let marks = +prompt("Enter your marks:");
alert(marks >= 50 ? "Pass" : "Fail");

// 3. 
let age = +prompt("Enter your age:");
alert(age >= 18 ? "You are above 18" : "You are below 18");


// Chapter 4 (Variables Names legal and illegal)
// 1.
let userName = "Ali";
var userage = 20;
let usercity = "Karachi";
alert("3 legal variable names created successfully!");

//  2. 
let illegal1 = "1name  (cannot start with number)";
let illegal2 = "user-name   (hyphen not allowed)";
let illegal3 = "var   (reserved keyword)";
alert("Illegal variable names:\n" + illegal1 + "\n" + illegal2 + "\n" + illegal3);

//  3. 
let variablesArray = ["userName", "userAge", "city"];
alert("Variable Names in Array:");

// Chapter 5 (Math Expressions: familiar operators)
//  1. 
let a = +prompt("Enter number A:");
let b = +prompt("Enter number B:");

alert("Sum: " + (a + b));
alert("Difference: " + (a - b));

// 2.
alert("Product: " + (a * b));
alert("Quotient: " + (a / b));
alert("Remainder: " + (a % b));

// 3. 
let x = +prompt("Enter a number to increment:");
x++;
alert("After increment: " + x);

// Chapter 6 (Math Expressions: unfamiliar operators)
// 1. 
let num = 10;
num++;
alert("After ++ : " + num);
num--;
alert("After -- : " + num);

// 2. 
let val = 20;
val += 5;   
alert("After += : " + val);
val -= 3;  
alert("After -= : " + val);

// 3.  
let n = 6;
n *= 2;     
alert("After *= : " + n);
n /= 3;    
alert("After /= : " + n);


//  Chapter 7 (Eliminating Ambiguity)
// 1. 
let p = 5;
let q = 10;
let result = (p + q) * 2;
alert("Result with parentheses: " + result);

// 2. 
let r = (5 + 3) * 2 - 4;
alert("Final result: " + r);

// 3. 
let z = ((4 + 6) * 3) - (2 * (5 - 1));
alert("Calculated result: " + z);


//Chapter 8  (Concatenating Text Strings)
// 1.
let fName = prompt("Enter first name:");
let lName = prompt("Enter last name:");
alert("Full Name: " + fName + " " + lName);

// 2. 
let user = prompt("Enter your name:");
alert("Hello " + user + ", welcome!");

// 3. 
let s1 = "JavaScript ";
let s2 = "is ";
let s3 = "fun!";
alert(s1 + s2 + s3);


// Chapter 9  (Prompts)
// 1. 
let favColors = prompt("Enter your favorite color:");
alert("Your favorite color is " + favColors);

// 2. 
let personage = prompt("Enter your age:");
alert("Your age is " + personage);

// 3. 
let fruit = prompt("Enter your favorite fruit:");
alert("Your favorite fruit is " + fruit);


// Chapter 10  (If Statements)
// 1. 
let num0 = +prompt("Enter a number:");
if (num > 10) {
    alert("Number is greater than 10");
}

// 2. 
let usermarks = +prompt("Enter your marks:");
if (marks >= 50) {
    alert("Pass");
}

// 3. 
let userAge = +prompt("Enter your age:");
if (userAge < 18) {
    alert("Minor");
} else {
    alert("Adult");
}


// Chapter 11  (Comparison Operators)
// 1.
let num11 = +prompt("Enter first number:");
let num12 = +prompt("Enter second number:");
alert(a > b);

// 2. 
let num4 = +prompt("Enter first number:");
let num5 = +prompt("Enter second number:");
if (x == y) {
    alert("Numbers are equal");
} else {
    alert("Numbers are not equal");
}

// 3. 
let num6 = +prompt("Enter first number:");
let num7 = +prompt("Enter second number:");
alert(p <= q);


//Chapter 12  (if…else and else if)
// 1. 
let score = +prompt("Enter marks:");
if (score >= 90) {
    alert("A");
} else if (score >= 70) {
    alert("B");
} else {
    alert("C");
}

// 2. 
let age2 = +prompt("Enter age:");
if (age2 < 12) {
    alert("Child");
} else if (age2 < 18) {
    alert("Teen");
} else {
    alert("Adult");
}

// 3. 
let temp = +prompt("Enter temperature:");
if (temp > 30) {
    alert("Hot");
} else if (temp >= 15) {
    alert("Warm");
} else {
    alert("Cold");
}


//Chapter 13  (Testing Sets of Conditions)
// 1. 
let n1 = +prompt("Enter a number:");
if (n1 > 0 && n1 % 2 == 0) {
    alert("Positive and Even");
}

// 2. 
let m2 = +prompt("Enter marks:");
if (m2 >= 50 && m2 <= 100) {
    alert("Valid Marks");
}

// 3.
let n2 = +prompt("Enter a number:");
if (n2 % 3 == 0 && n2 % 5 == 0) {
    alert("Divisible by 3 and 5");
}

//Chapter 14  (If Statements Nested)
// 1.
let age3 = +prompt("Enter age:");
let hasID = prompt("Do you have ID? (yes/no)");

if (age3 >= 18) {
    if (hasID == "yes") {
        alert("Allowed");
    } else {
        alert("Not Allowed");
    }
}

// 2. 
let number2 = +prompt("Enter a number:");
if (number2 > 0) {
    if (number2 % 2 == 0) {
        alert("Even");
    } else {
        alert("Odd");
    }
}

// 3. 
let marks3 = +prompt("Enter marks:");
let extraCredit = prompt("Extra Credit? (true/false)");

if (marks3 >= 50) {
    if (extraCredit == "true") {
        alert("Passed with Extra Credit");
    } else {
        alert("Passed");
    }
}


//Chapter 15  (Arrays)
// 1. 
let fruits = ["Apple", "Mango", "Banana", "Grapes", "Orange"];
alert(fruits);

// 2. 
let nums = [10, 20, 30, 40, 50];
alert("First: " + nums[0] + "  Last: " + nums[nums.length - 1]);

// 3. 
let colors = ["Red", "Blue", "Green", "Yellow"];
alert(colors);


//Chapter 16  (Adding & Removing Elements)
// 1. 
let fruits2 = ["Apple", "Mango", "Banana"];
fruits2.push("Orange");
alert(fruits2);

// 2. 
fruits2.pop();
alert(fruits2);

// 3. 
fruits2.unshift("Kiwi"); 
alert(fruits2);

fruits2.shift(); 
alert(fruits2);


//Chapter 17  (Arrays: removing, inserting, extracting)
// 1. 
let arr1 = ["Apple", "Banana", "Grapes"];
arr1.splice(1, 0, "Mango");
alert(arr1);

// 2. 
arr1.splice(2, 1);
alert(arr1);

// 3. 
let newArr = arr1.slice(0, 2);
alert(newArr);


//Chapter 18 (for loops)
// 1. 
for (let i = 1; i <= 5; i++) {
    alert(i);
}

// 2. 
let sweetfruits = ["Apple", "Mango", "Banana"];
for (let i = 0; i < sweetfruits.length; i++) {
    alert(sweetfruits[i]);
}

// 3. 
for (let i = 1; i <= 10; i++) {
    if (i % 2 !== 0) alert(i);
}


//Chapter 19 (for loops with flags, booleans, breaks)
// 1. 
let nums1 = [5, 8, -3, 10, 12];
for (let i = 0; i < nums1.length; i++) {
    if (nums1[i] < 0) 
        break;
    alert(nums1[i]);
}

// 2. 
let nums2 = [3, 7, 4, 9];
let foundEven = false;

for (let i = 0; i < nums2.length; i++) {
    if (nums2[i] % 2 === 0) {
        foundEven = true;
        break;
    }
}
alert(foundEven);

// 3.
let nums3 = [10, 20, 30, 60, 80];
for (let i = 0; i < nums3.length; i++) {
    if (nums3[i] > 50) break;
    alert(nums3[i]);
}

// Chapter 20 (for loops nested)
// 1.
for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 10; j++) {
        alert(i + " x " + j + " = " + (i * j));
    }
}

// 2. 
let array2D = [
    [10, 20],
    [30, 40],
    [50, 60]
];

for (let i = 0; i < array2D.length; i++) {
    for (let j = 0; j < array2D[i].length; j++) {
        alert(array2D[i][j]);
    }
}

// 3. 
let e = [1, 2, 3];
let f = [4, 5, 6];

for (let i = 0; i < a.length; i++) {
    alert(a[i] + b[i]);
}


//Chapter 21 (Changing Case)
// 1.
let str1 = "hello world";
alert(str1.toUpperCase());

// 2. 
let str2 = "JAVASCRIPT";
alert(str2.toLowerCase());

// 3. 
let str3 = "pakistan";
let capitalized = str3.charAt(0).toUpperCase() + str3.slice(1).toLowerCase();
alert(capitalized);


// Chapter 22 (Length & Extracting Parts)
// 1. 
let s = "JavaScript";
alert(s1.length);

// 2. 
alert(s1.slice(0, 3));

// 3. 
alert(s1.slice(-3));


//Chapter 23  (Strings: finding segments)
// 1. 
let sentence = "I love JavaScript programming";
alert(sentence.indexOf("JavaScript"));

// 2. 
let word = "banana";
alert(word.lastIndexOf("a"));

// 3. 
alert(sentence.includes("love"));


//Chapter 24  (Finding character at a location)
// 1. 
let w1 = "Pakistan";
alert(w1.charAt(2));

// 2. 
alert(w1.charAt(w1.length - 1));

// 3. 
let midIndex = Math.floor(w1.length / 2);
alert(w1.charAt(midIndex));


//Chapter 25 (Replacing characters)
// 1.
let text1 = "I love JavaScript";
alert(text1.replace("love", "like"));

// 2. 
let text2 = "apple banana apple mango apple";
alert(text2.replaceAll("apple", "orange"));

// 3. 
let text3 = "Hello world, world is big";
alert(text3.replace("world", "Earth"));




