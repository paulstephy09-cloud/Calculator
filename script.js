
let expression = "";

const input = document.getElementById("input");
const result = document.getElementById("result");

// Display the entered values
function updateDisplay() {
    input.textContent = expression;
}

// Add numbers and operators
function appendValue(value) {

    if (result.textContent === "Error") {
        expression = "";
        result.textContent = "0";
    }

    // Check decimal point
    if (value === ".") {
        let lastNumber = expression.split(/[+\-*/]/).pop();

        if (lastNumber.includes(".")) {
            return;
        }
    }

    // Handle operators
    if ("+-*/".includes(value) && expression !== "") {
        if (/[+\-*/]$/.test(expression)) {
            expression = expression.slice(0, -1);
        }
    }

    expression += value;
    updateDisplay();
}

// Clear the calculator
function clearDisplay() {
    expression = "";
    input.textContent = "";
    result.textContent = "0";
}

// Delete the last character
function deleteLast() {
    expression = expression.slice(0, -1);
    updateDisplay();
}

// Calculate the result
function calculate() {
    try {

        if (expression === "") {
            return;
        }

        if (!/^[0-9+\-*/. ]+$/.test(expression)) {
            throw new Error("Invalid");
        }

        if (/[+\-*/.]$/.test(expression)) {
            throw new Error("Invalid");
        }

        let answer = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(answer)) {
            throw new Error("Invalid");
        }

        input.textContent = expression + " =";
        result.textContent = Number(answer.toFixed(10));

        expression = String(Number(answer.toFixed(10)));

    } catch (error) {
        result.textContent = "Error";
        expression = "";
    }
}
