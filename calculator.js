const display = document.getElementById("display");

function makeDisplay(inp) {
    display.value += inp;
};

function clearDisplay() {
    display.value = "";
};

function calculate() {
    try {
        display.value = eval(display.value);
    }
    catch(error) {
        display.value = "Error";
    }
   
};

