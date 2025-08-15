const input = require('readline-sync');

function absValue(num) {
    return Math.abs(num);
}
//console.log(absValue(-45.67));


function power(base,exp) {
    return Math.pow(base,exp);
}
//console.log(power(5,3));


function squareRoot(x) {
    return Math.sqrt(x);
}
//console.log(squareRoot(144));


function min(y) {
    return Math.min(...y);
}
// console.log(min([3, 78, -12, 0.5, 27]));


function max(y) {
    return Math.max(...y);
}
// console.log(max([3, 78, -12, 0.5, 27]));


function randomNum() {
    return Math.floor(Math.random() * 50);
}
// console.log(randomNum());


function rounding(float) {
    return Math.round(float * 100)/100
}
// console.log(rounding(23.67891));

let selection = input.question(
    `Which of the following functions would you like to execute? Make your selection from the below:
    "Absolute Value",
    "Evaluate Exponents",
    "Square Root",
    "Minimum",
    "Maximum",
    "Random Number"
`);

if (selection === "Absolute Value") {
    let calcValue = input.questionFloat(
        `What number would you like to find the ${selection} of?`
    )
    console.log(absValue(calcValue));
} else if (selection === "Evaluate Exponents") {
    let calcValue = input.questionFloat(
        `What number is the base of your exponent?`
    )
    let expValue = input.questionInt(
        `To what power?`
    )
    console.log(`${calcValue}^${expValue} equals ${power(calcValue,expValue)}`);
} else if (selection === "Square Root") {
    let calcValue = input.questionFloat(
        `What number would you like to find the ${selection} of?`
    )
    console.log(squareRoot(calcValue));
} else if (selection === "Maximum") {
    let calcValue = input.question(
        `What list of numbers would you like to find the ${selection} of? Please submit them separated by commas`
    )
    console.log(max(calcValue.split(",")));
} else if (selection === "Minimum") {
    let calcValue = input.question(
        `What lsit of numbers would you like to find the ${selection} of? Please submit them separated by commas`
    )
    console.log(min(calcValue.split(",")));
} else if (selection === "Rounding") {
    let calcValue = input.questionFloat(
        `What number would you like to round?`
    )
    console.log(rounding(calcValue));    
} else if (selection === "Random Number") {
    console.log(
        `Your Random Number between 1-50 is:
        ${randomNum()}`
    )
} else {
    console.log("Invalid Selection, please try again.");
}
