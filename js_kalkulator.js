const display = document.getElementById("display");


function addToDisplay(value) {
display.value += value;
}


function clearDisplay() {
display.value = "";
}


function delChar() {
display.value = display.value.slice(0, -1);
}


function calculate() {
try {
display.value = eval(display.value);
} catch {
display.value = "Error";
}
}


// Menggunakan event listener untuk menangani input keyboard

document.addEventListener("keydown", (event) => {
const key = event.key;


if (/^[0-9]$/.test(key)) {
addToDisplay(key);
}


if (["+", "-", "*", "/", "."].includes(key)) {
addToDisplay(key);
}


if (key === "Enter") {
event.preventDefault();
calculate();
}


if (key === "Backspace") {
delChar();
}


if (key === "Escape") {
clearDisplay();
}
});