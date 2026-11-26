
const display = document.getElementById("display");

let currentInput = "0";
let firstNumber = null;
let operator = null;
let resetScreen = false;

// Update calculator display
function updateDisplay() {
    display.value = currentInput;
}

// Enter numbers
function inputNumber(number) {

    if (resetScreen) {
        currentInput = "";
        resetScreen = false;
    }

    if (number === "." && currentInput.includes(".")) {
        return;
    }

    if (currentInput === "0" && number !== ".") {
        currentInput = number;
    } else {
        currentInput += number;
    }

    updateDisplay();
}

// Select an operator
function chooseOperator(nextOperator) {

    if (operator !== null && !resetScreen) {
        calculate();
    }

    firstNumber = Number(currentInput);
    operator = nextOperator;
    resetScreen = true;
}

// Perform calculation
function calculate() {

    if (operator === null) return;

    let secondNumber = Number(currentInput);
    let result;

    switch (operator) {

        case "+":
            result = firstNumber + secondNumber;
            break;

        case "-":
            result = firstNumber - secondNumber;
            break;

        case "*":
            result = firstNumber * secondNumber;
            break;

        case "/":
            if (secondNumber === 0) {
                currentInput = "Cannot divide by 0";
                operator = null;
                firstNumber = null;
                resetScreen = true;
                updateDisplay();
                return;
            }

            result = firstNumber / secondNumber;
            break;
    }

    currentInput = String(Number(result.toFixed(10)));
    operator = null;
    firstNumber = null;
    resetScreen = true;

    updateDisplay();
}

// Handle button clicks
document.querySelector(".buttons").addEventListener("click", function(event) {

    const button = event.target;

    if (button.dataset.number !== undefined) {
        inputNumber(button.dataset.number);
    }

    if (button.dataset.action === "operator") {
        chooseOperator(button.dataset.value);
    }

    if (button.dataset.action === "equals") {
        calculate();
    }

    if (button.dataset.action === "clear") {
        currentInput = "0";
        firstNumber = null;
        operator = null;
        resetScreen = false;
        updateDisplay();
    }

    if (button.dataset.action === "delete") {
        if (resetScreen) return;

        currentInput = currentInput.slice(0, -1);

        if (currentInput === "" || currentInput === "-") {
            currentInput = "0";
        }

        updateDisplay();
    }

});

// Keyboard support
document.addEventListener("keydown", function(event) {

    if ("0123456789.".includes(event.key)) {
        inputNumber(event.key);
    }

    if (["+", "-", "*", "/"].includes(event.key)) {
        chooseOperator(event.key);
    }

    if (event.key === "Enter" || event.key === "=") {
        calculate();
    }

    if (event.key === "Backspace") {
        currentInput = currentInput.slice(0, -1) || "0";
        resetScreen = false;
        updateDisplay();
    }

    if (event.key === "Escape") {
        currentInput = "0";
        firstNumber = null;
        operator = null;
        resetScreen = false;
        updateDisplay();
    }

});
