// Calculator elements
const display = document.getElementById('display');
let currentInput = '';
let operator = '';
let previousInput = '';

// Append value to display
function appendToDisplay(value) {
    removeActiveOperator();

    if (['Error', 'Cannot divide by zero'].includes(display.value)) {
        clearDisplay();
    }

    // Decimal handling
    if (value === '.') {
        if (currentInput.includes('.')) return;
        if (currentInput === '') currentInput = '0';
    }

    // Operator handling
    if (['+', '-', '*', '/'].includes(value)) {
        highlightOperator(value);
        if (!currentInput && !previousInput) return;

        if (currentInput) {
            if (previousInput && operator) {
                calculate();
            } else {
                previousInput = currentInput;
            }
            currentInput = '';
        }
        operator = value;
        updateDisplay();
        return;
    }

    // Append numbers
    currentInput += value;
    updateDisplay();
}

// Perform calculation
function calculate() {
    removeActiveOperator();
    if (!previousInput || !currentInput || !operator) return;

    let prev = parseFloat(previousInput);
    let curr = parseFloat(currentInput);
    let result;

    try {
        switch (operator) {
            case '+': result = prev + curr; break;
            case '-': result = prev - curr; break;
            case '*': result = prev * curr; break;
            case '/':
                if (curr === 0) {
                    display.value = 'Cannot divide by zero';
                    resetCalculator();
                    return;
                }
                result = prev / curr;
                break;
            default: return;
        }

        result = Math.round(result * 1e8) / 1e8; // rounding
        display.value = result;
        previousInput = result.toString();
        currentInput = '';
        operator = '';

    } catch {
        display.value = 'Error';
        resetCalculator();
    }
}

// Clear all
function clearDisplay() {
    display.value = '';
    resetCalculator();
    removeActiveOperator();
}

// Delete last character
function deleteLast() {
    if (['Error', 'Cannot divide by zero'].includes(display.value)) {
        clearDisplay();
        return;
    }
    if (currentInput) {
        currentInput = currentInput.slice(0, -1);
        updateDisplay();
    }
}

// Reset variables
function resetCalculator() {
    currentInput = '';
    operator = '';
    previousInput = '';
}

// Update display text
function updateDisplay() {
    display.value = operator && previousInput
        ? `${previousInput} ${operator === '*' ? '×' : operator} ${currentInput}`
        : currentInput || previousInput;
}

// Highlight active operator button
function highlightOperator(op) {
    document.querySelectorAll('.operator').forEach(btn => {
        if (btn.dataset.op === op) {
            btn.classList.add('active-operator');
        }
    });
}

// Remove operator highlight
function removeActiveOperator() {
    document.querySelectorAll('.operator').forEach(btn => btn.classList.remove('active-operator'));
}

// Keyboard support
document.addEventListener('keydown', (e) => {
    const key = e.key;
    if (!isNaN(key) || key === '.') appendToDisplay(key);
    else if (['+', '-', '*', '/'].includes(key)) appendToDisplay(key);
    else if (key === 'Enter' || key === '=') {
        e.preventDefault();
        calculate();
    }
    else if (['Escape', 'c', 'C'].includes(key)) clearDisplay();
    else if (key === 'Backspace') deleteLast();
});

// Button click animation
document.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
        btn.classList.add('clicked');
        setTimeout(() => btn.classList.remove('clicked'), 150);
    });
});


