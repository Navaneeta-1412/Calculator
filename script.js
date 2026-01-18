let display = document.getElementById('display');


function appendToDisplay(input) {
    display.value += input;
}


function clearScreen() {
    display.value = "";
}


function deleteLast() {
    display.value = display.value.slice(0, -1);
}


function calculate() {
    try {
        let expression = document.getElementById('display').value;
        let finalResult = eval(expression);
        document.getElementById('display').value = finalResult;
        
        
        if (expression !== "") {
            addToHistory(expression, finalResult);
        }
    } catch (error) {
        document.getElementById('display').value = "Error";
    }
}

function addToHistory(expression, result) {
    let list = document.getElementById('history-list');
    let entry = document.createElement('li');
    entry.innerText = expression + " = " + result;
    list.prepend(entry); 
}

function clearHistory() {
    document.getElementById('history-list').innerHTML = "";
}

function toggleTheme() {
    
    document.body.classList.toggle('light-theme');
    
    let btn = document.getElementById('theme-btn');
    
    
    if (document.body.classList.contains('light-theme')) {
        btn.innerText = "Switch to Dark Mode";
    } else {
        btn.innerText = "Switch to Light Mode";
    }
}


document.addEventListener('keydown', (e) => {
    if (e.key >= 0 && e.key <= 9) appendToDisplay(e.key);
    if (['+', '-', '*', '/'].includes(e.key)) appendToDisplay(e.key);
    if (e.key === 'Enter') calculate();
    if (e.key === 'Backspace') deleteLast();
    if (e.key === 'Escape') clearScreen();
});