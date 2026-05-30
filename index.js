
// TASK 1 — VARIABLES & DATA TYPES

let firstName = "Owen Jessie";
let lastName = "Aihevba";
let age = 21;
let isEnrolled = true;
let graduationDate = "2027";


const studentId = "Cosc-22372345";
const gpa = 4.57;

console.log("First Name:", firstName);
console.log("Last Name:", lastName);
console.log("Age:", age);
console.log("Student ID:", studentId);
console.log("GPA:", gpa);
console.log("Is Enrolled:", isEnrolled);
console.log("Graduation Date:", graduationDate);


firstName = "J-coder";

console.log("Updated First Name:", firstName);



// TASK 2 — OPERATORS


let totalScore = 0;
console.log("Initial Score:", totalScore);

totalScore += 45;
console.log("After First Test :", totalScore);


totalScore += 30;
console.log("After Second Test :", totalScore);

totalScore -= 5;
console.log("After Deduction :", totalScore);

totalScore *= 2;
console.log("After Bonus Round :", totalScore);

// Increment by 1
totalScore++;
console.log("After Increment (++):", totalScore);

// Remainder when divided by 7
console.log("Remainder when divided by 7:", totalScore % 7);


// TASK 3 — TYPE CONVERSION


let studentAge = "19";
let examScore = "74.5";
let passMark = "50";
let studentName = 101;


studentAge = parseInt(studentAge);

examScore = parseFloat(examScore);

passMark = Number(passMark);

studentName = String(studentName);

console.log("studentAge:", studentAge, "| Type:", typeof studentAge);
console.log("examScore:", examScore, "| Type:", typeof examScore);
console.log("passMark:", passMark, "| Type:", typeof passMark);
console.log("studentName:", studentName, "| Type:", typeof studentName);

// Compare score with pass mark
console.log("Did the student pass?", examScore > passMark);


// TASK 4A 


let score = 73;

if (score >= 70) {
    console.log(`Score: ${score} | Grade: A — Distinction`);
} else if (score >= 60) {
    console.log(`Score: ${score} | Grade: B — Merit`);
} else if (score >= 50) {
    console.log(`Score: ${score} | Grade: C — Pass`);
} else if (score >= 40) {
    console.log(`Score: ${score} | Grade: D — Near Pass`);
} else {
    console.log(`Score: ${score} | Grade: F — Fail`);
}

/*
// Test 2
score = 65;

if (score >= 70) {
    console.log(`Score: ${score} | Grade: A — Distinction`);
} else if (score >= 60) {
    console.log(`Score: ${score} | Grade: B — Merit`);
} else if (score >= 50) {
    console.log(`Score: ${score} | Grade: C — Pass`);
} else if (score >= 40) {
    console.log(`Score: ${score} | Grade: D — Near Pass`);
} else {
    console.log(`Score: ${score} | Grade: F — Fail`);
}
*/

/*
// Test 3
score = 38;

if (score >= 70) {
    console.log(`Score: ${score} | Grade: A — Distinction`);
} else if (score >= 60) {
    console.log(`Score: ${score} | Grade: B — Merit`);
} else if (score >= 50) {
    console.log(`Score: ${score} | Grade: C — Pass`);
} else if (score >= 40) {
    console.log(`Score: ${score} | Grade: D — Near Pass`);
} else {
    console.log(`Score: ${score} | Grade: F — Fail`);
}
*/


// TASK 4B 

// Test 1
let monthNumber = 2;

switch (monthNumber) {
    case 1:
        console.log("January");
        break;
    case 2:
        console.log("February");
        break;
    case 3:
        console.log("March");
        break;
    case 4:
        console.log("April");
        break;
    case 5:
        console.log("May");
        break;
    case 6:
        console.log("June");
        break;
    case 7:
        console.log("July");
        break;
    case 8:
        console.log("August");
        break;
    case 9:
        console.log("September");
        break;
    case 10:
        console.log("October");
        break;
    case 11:
        console.log("November");
        break;
    case 12:
        console.log("December");
        break;
    default:
        console.log("Invalid month number");
}

/*
// Test 2
monthNumber = 8;

switch (monthNumber) {
    case 1:
        console.log("January");
        break;
    case 8:
        console.log("August");
        break;
    default:
        console.log("Invalid month number");
}
*/

/*
// Test 3 (Invalid Value)
monthNumber = 15;

switch (monthNumber) {
    case 1:
        console.log("January");
        break;
    case 15:
        console.log("Not a valid month");
        break;
    default:
        console.log("Invalid month number");
}
*/


/*
console.log("THE END...............")
console.log("RESTART?!") */


//ADL