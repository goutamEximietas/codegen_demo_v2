/* calculator.js - JavaScript logic for calculator operations, input validation, error handling, and UI updates */

// Calculator state
const calculator = {
    expression: '',
    result: null,
    lastInputType: null, // 'number', 'operator', 'decimal'
};

// DOM elements
const expressionDisplay = document.getElementById('expression');
const resultDisplay = document.getElementById('result');
const buttons = document.querySelectorAll('.btn');

// Utility functions

/**
 * Updates the display area with current expression and result
 */
function updateDisplay() {
    expressionDisplay.textContent = calculator.expression;
    resultDisplay.textContent = calculator.result !== null ? calculator.result : '0';
}

/**
 * Checks if a character is an operator
 * @param {string} char
 * @returns {boolean}
 */
function isOperator(char) {
    return ['+', '-', '*', '/'].includes(char);
}

/**
 * Validates input to prevent multiple decimals and consecutive operators
 * @param {string} input
 * @returns {boolean} true if input is valid
 */
function validateInput(input) {
    const expr = calculator.expression;
    const lastChar = expr.slice(-1);

    if (input === '.') {
        // Prevent multiple decimals in the current number segment
        // Find last operator index
        let lastOperatorIndex = -1;
        for (let i = expr.length - 1; i >= 0; i--) {
            if (isOperator(expr[i])) {
                lastOperatorIndex = i;
                break;
            }
        }
        const currentNumber = expr.slice(lastOperatorIndex + 1);
        if (currentNumber.includes('.')) {
            return false;
        }
        if (currentNumber.length === 0) {
            // Prevent starting a number with '.' without leading zero
            calculator.expression += '0';
        }
    }

    if (isOperator(input)) {
        // Prevent consecutive operators
        if (expr === '' && input !== '-') {
            // Expression cannot start with operator except minus
            return false;
        }
        if (isOperator(lastChar)) {
            return false;
        }
    }

    return true;
}

/**
 * Evaluates the current expression safely
 * @returns {string} result or error message
 */
function evaluateExpression() {
    try {
        // Prevent evaluation if expression ends with operator
        if (calculator.expression === '') return '';
        if (isOperator(calculator.expression.slice(-1))) {
            return 'Error: Incomplete expression';
        }
        // Use Function constructor to evaluate expression safely
        // Replace any accidental multiple operators handled by validation
        const result = Function(`"use strict"; return (${calculator.expression})`)();
        if (result === Infinity || result === -Infinity) {
            return 'Error: Division by zero';
        }
        if (isNaN(result)) {
            return 'Error: Invalid calculation';
        }
        return result.toString();
    } catch (e) {
        return 'Error: Invalid expression';
    }
}

/**
 * Handles button clicks
 * @param {Event} e
 */
function handleButtonClick(e) {
    const button = e.target;
    const action = button.getAttribute('data-action');
    const value = button.textContent;

    switch (action) {
        case 'number':
        case 'operator':
            if (!validateInput(value)) {
                // Invalid input, ignore
                return;
            }
            calculator.expression += value;
            calculator.lastInputType = action;
            calculator.result = evaluateExpression();
            if (calculator.result.startsWith('Error')) {
                calculator.result = null;
            }
            break;
        case 'clear':
            calculator.expression = '';
            calculator.result = null;
            calculator.lastInputType = null;
            break;
        case 'backspace':
            if (calculator.expression.length > 0) {
                calculator.expression = calculator.expression.slice(0, -1);
                calculator.result = evaluateExpression();
                if (calculator.result.startsWith('Error')) {
                    calculator.result = null;
                }
            }
            break;
        case 'equal':
            const evalResult = evaluateExpression();
            if (evalResult.startsWith('Error')) {
                calculator.result = evalResult;
            } else {
                calculator.result = evalResult;
                calculator.expression = evalResult;
            }
            break;
        default:
            break;
    }

    updateDisplay();
}

// Attach event listeners
buttons.forEach(button => {
    button.addEventListener('click', handleButtonClick);
});

// Initialize display
updateDisplay();

// Smooth button animations are handled by CSS :active and :hover states

// Export functions for unit testing (if needed)
if (typeof module !== 'undefined') {
    module.exports = {
        isOperator,
        validateInput,
        evaluateExpression,
        calculator
    };
}
