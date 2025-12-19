// CALCULATOR PROGRAM

const display = document.getElementById("display");

function appendToDisplay(input) {
  display.value += input;
}

function clearDisplay() {
  display.value = "";
}
function deleteLast() {
  display.value = display.value.slice(0, -1);
}
function calculate() {
  try {
    display.value = eval(display.value);
  } catch {}
  try {
    let expression = display.value;
    expression = expression.replaceAll("√", "**0.5");
    expression = expression.replaceAll("∛", "**(1/3)");
    display.value = eval(expression);
  } catch (error) {
    display.value = "Error";
  }
}
