let display = document.getElementById('display');
let currentInput = '';
let operator = null;
let previousInput = '';
let shouldResetDisplay = false;

// Initialize display
display.value = '0';

function appendToDisplay(value) {
    if (shouldResetDisplay) {
        display.value = '';
        shouldResetDisplay = false;
    }
    
    if (display.value === '0' && value !== '.') {
        display.value = value;
    } else {
        display.value += value;
    }
    
    currentInput = display.value;
}

function clearDisplay() {
    display.value = '0';
    currentInput = '';
    operator = null;
    previousInput = '';
    shouldResetDisplay = false;
}

function deleteLast() {
    if (display.value.length > 1) {
        display.value = display.value.slice(0, -1);
    } else {
        display.value = '0';
    }
    currentInput = display.value;
}

function calculate() {
    try {
        // Replace display symbols with JavaScript operators
        let expression = display.value
            .replace(/×/g, '*')
            .replace(/÷/g, '/');
        
        // Basic validation to prevent code injection
        if (!/^[0-9+\-*/.() ]+$/.test(expression)) {
            throw new Error('Invalid characters');
        }
        
        let result = eval(expression);
        
        // Check for division by zero or invalid results
        if (!isFinite(result)) {
            throw new Error('Invalid operation');
        }
        
        // Round to avoid floating point precision issues
        result = Math.round(result * 1000000000) / 1000000000;
        
        display.value = result.toString();
        currentInput = display.value;
        shouldResetDisplay = true;
        
    } catch (error) {
        display.value = 'Error';
        shouldResetDisplay = true;
    }
}

// Keyboard support
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    // Prevent default behavior for calculator keys
    if ('0123456789+-*/.=Enter'.includes(key) || key === 'Backspace' || key === 'Delete' || key === 'Escape') {
        event.preventDefault();
    }
    
    // Number keys
    if ('0123456789'.includes(key)) {
        appendToDisplay(key);
    }
    
    // Operator keys
    else if (key === '+') {
        appendToDisplay('+');
    }
    else if (key === '-') {
        appendToDisplay('-');
    }
    else if (key === '*') {
        appendToDisplay('*');
    }
    else if (key === '/') {
        appendToDisplay('/');
    }
    
    // Decimal point
    else if (key === '.') {
        appendToDisplay('.');
    }
    
    // Calculate
    else if (key === '=' || key === 'Enter') {
        calculate();
    }
    
    // Clear
    else if (key === 'Escape') {
        clearDisplay();
    }
    
    // Delete/Backspace
    else if (key === 'Backspace' || key === 'Delete') {
        deleteLast();
    }
});

// Prevent multiple decimal points
function appendToDisplay(value) {
    if (shouldResetDisplay) {
        display.value = '';
        shouldResetDisplay = false;
    }
    
    // Prevent multiple decimal points in the current number
    if (value === '.') {
        const currentNumber = display.value.split(/[\+\-\*\/]/).pop();
        if (currentNumber.includes('.')) {
            return; // Don't add another decimal point
        }
    }
    
    if (display.value === '0' && value !== '.') {
        display.value = value;
    } else {
        display.value += value;
    }
    
    currentInput = display.value;
}