const display = document.getElementById('display');

function adjustDisplayFont() {
    if(display.value.length > 12){
        display.style.fontSize = '2rem';
    } else {
        display.style.fontSize = '3rem';
    }
}

function appendValue(value) {
    display.value += value;
    adjustDisplayFont();
}

function clearDisplay() {
    display.value = '';
    adjustDisplayFont();
}

function deleteChar() {
    display.value = display.value.slice(0, -1);
    adjustDisplayFont();
}

function calculateResult() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = 'Error';
    }
    adjustDisplayFont();
}

// Keyboard support
document.addEventListener('keydown', (e) => {
    if ((e.key >= '0' && e.key <= '9') || ['+', '-', '*', '/', '.'].includes(e.key)) {
        appendValue(e.key);
    } else if (e.key === 'Enter') {
        e.preventDefault();
        calculateResult();
    } else if (e.key === 'Backspace') {
        deleteChar();
    } else if (e.key === 'Escape') {
        clearDisplay();
    }
});
