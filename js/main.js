
// Question 1: Personalized Greeting

let name = prompt("Enter your name:");
let age = Number(prompt("Enter your age:"));

let birthYear = new Date().getFullYear() - age;

console.log("Hello " + name + "! You are " + age +
" years old and you were born around " + birthYear);


// Question 2: Currency Converter

let egp = Number(prompt("Enter amount in EGP:"));

let usd = egp / 47.22;
let eur = egp / 54.35;
let gbp = egp / 61.95;

console.log(
    egp + " EGP = " +
    usd.toFixed(2) + " USD, " +
    eur.toFixed(2) + " EUR, " +
    gbp.toFixed(2) + " GBP"
);


// Question 3: Even or Odd Checker

let number = Number(prompt("Enter a number:"));

if (number % 2 === 0) {
    console.log(number + " is an even number");
} else {
    console.log(number + " is an odd number");
}


// Question 4: Time of Day Greeting

let hour = Number(prompt("Enter hour (0-23):"));

if (hour >= 0 && hour <= 11) {
    console.log("Good morning!");
} 
else if (hour >= 12 && hour <= 17) {
    console.log("Good afternoon!");
} 
else if (hour >= 18 && hour <= 23) {
    console.log("Good evening!");
} 
else {
    console.log("Invalid hour!");
}


// Question 5: Average Score Calculator

let score1 = Number(prompt("Enter first score:"));
let score2 = Number(prompt("Enter second score:"));
let score3 = Number(prompt("Enter third score:"));

let average = (score1 + score2 + score3) / 3;

if (average >= 60) {
    console.log("Average: " + average.toFixed(2) +
    ", Status: Pass");
} 
else {
    console.log("Average: " + average.toFixed(2) +
    ", Status: Fail");
}
// Question 6: Simple Calculator

let calcNum1 = Number(prompt("Enter first number:"));
let calcNum2 = Number(prompt("Enter second number:"));
let operator = prompt("Enter operator (+, -, *, /):");

switch (operator) {
    case "+":
        console.log(calcNum1 + " + " + calcNum2 + " = " + (calcNum1 + calcNum2));
        break;

    case "-":
        console.log(calcNum1 + " - " + calcNum2 + " = " + (calcNum1 - calcNum2));
        break;

    case "*":
        console.log(calcNum1 + " * " + calcNum2 + " = " + (calcNum1 * calcNum2));
        break;

    case "/":
        if (calcNum2 !== 0) {
            console.log(calcNum1 + " / " + calcNum2 + " = " + (calcNum1 / calcNum2));
        } else {
            console.log("Cannot divide by zero");
        }
        break;

    default:
        console.log("Invalid operator");
}
// Question 7: Multiplication Table

let tableNum = Number(prompt("Enter a number:"));

for (let i = 1; i <= 10; i++) {
    console.log(tableNum + " x " + i + " = " + (tableNum * i));
}
// Question 8: Even Numbers Printer

for (let i = 2; i <= 10; i += 2) {
    console.log(i);
}
// Question 9: Factorial Calculator

let factorial = 1;

for (let i = 1; i <= 5; i++) {
    factorial = factorial * i;
}

console.log(factorial);
// Question 10: Smallest Integer Finder

let n = 1;

while (n * n <= 50) {
    n++;
}

console.log(n);
// Question 11: Value Swapper

let swapNum1 = Number(prompt("Enter first number:"));
let swapNum2 = Number(prompt("Enter second number:"));

swapNum1 = swapNum1 + swapNum2;
swapNum2 = swapNum1 - swapNum2;
swapNum1 = swapNum1 - swapNum2;

console.log("After Swapping: num1=" + swapNum1 +
", num2=" + swapNum2);
// Question 12: Movie Access Checker

let movieAge = Number(prompt("Enter your age:"));
let hasTicket = prompt("Do you have a ticket? (yes/no)");

let accessGranted = movieAge >= 18 || hasTicket === "yes";

console.log("Access granted: " + accessGranted);
// Question 13: Largest Number Finder

let a = Number(prompt("Enter first number:"));
let b = Number(prompt("Enter second number:"));
let c = Number(prompt("Enter third number:"));

let largest;

if (a >= b) {
    if (a >= c) {
        largest = a;
    } else {
        largest = c;
    }
} else {
    if (b >= c) {
        largest = b;
    } else {
        largest = c;
    }
}

console.log("Largest number is: " + largest);
// Question 14: Salary Calculator

let workHours = Number(prompt("Enter hours worked:"));
let hourlyRate = Number(prompt("Enter hourly rate:"));

let regularPay = Math.min(workHours, 40) * hourlyRate;

let overtimeHours = Math.max(workHours - 40, 0);

let overtimePay = overtimeHours * hourlyRate * 1.5;

let totalSalary = regularPay + overtimePay;

console.log("Regular: $" + regularPay);
console.log("Overtime: $" + overtimePay);
console.log("Total: $" + totalSalary);
// Question 15: BMI Calculator

let weight = Number(prompt("Enter your weight in kg:"));
let height = Number(prompt("Enter your height in meters:"));

let bmi = weight / (height * height);

let category;

if (bmi < 18.5) {
    category = "Underweight";
}
else if (bmi <= 24.9) {
    category = "Normal weight";
}
else if (bmi <= 29.9) {
    category = "Overweight";
}
else {
    category = "Obese";
}

console.log("BMI: " + bmi.toFixed(2) + " - " + category);
// Question 16: Shopping Cart Total

let amount = Number(prompt("Enter purchase amount:"));

let subtotal = amount;

let tax = subtotal * 0.10;

let discount = 0;

if (subtotal > 100) {
    discount = subtotal * 0.05;
}

let finalPrice = subtotal + tax - discount;

console.log("Subtotal: $" + subtotal);
console.log("Tax: $" + tax);
console.log("Discount: $" + discount);
console.log("Final: $" + finalPrice);
// Question 17: ATM Simulator

let operation = Number(prompt(
    "Choose operation:\n1. Balance\n2. Withdraw\n3. Deposit"
));

let currentBalance = Number(prompt("Enter current balance:"));

let atmAmount;

switch (operation) {

    case 1:
        console.log("Your balance is: $" + currentBalance);
        break;

    case 2:
        atmAmount = Number(prompt("Enter amount to withdraw:"));

        if (atmAmount <= currentBalance && atmAmount > 0) {
            currentBalance = currentBalance - atmAmount;

            console.log("Withdrawn $" + atmAmount +
            ". New balance: $" + currentBalance);
        } else {
            console.log("Insufficient balance or invalid amount");
        }
        break;

    case 3:
        atmAmount = Number(prompt("Enter amount to deposit:"));

        if (atmAmount > 0) {
            currentBalance = currentBalance + atmAmount;

            console.log("Deposited $" + atmAmount +
            ". New balance: $" + currentBalance);
        } else {
            console.log("Invalid amount");
        }
        break;

    default:
        console.log("Invalid operation");
}
// Question 18: FizzBuzz

for (let i = 1; i <= 100; i++) {

    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    }
    else if (i % 3 === 0) {
        console.log("Fizz");
    }
    else if (i % 5 === 0) {
        console.log("Buzz");
    }
    else {
        console.log(i);
    }

}
// Question 19: Star Pattern Printer

let rows = Number(prompt("Enter number of rows:"));

for (let i = 1; i <= rows; i++) {

    let pattern = "";

    for (let j = 1; j <= i; j++) {
        pattern += "*";
    }

    console.log(pattern);
}
// Question 20: Sum of Digits

let num = prompt("Enter a number:");

let sum = 0;

for (let i = 0; i < num.length; i++) {

    sum += Number(num[i]);

}

console.log("Sum of digits: " + sum);