// script.js

var display = document.getElementById("display");

function showBasic() {
  document.getElementById("sci").style.display = "none";
}

function showScientific() {
  document.getElementById("sci").style.display = "block";
}

function addToDisplay(x) {
  if (display.value == "0" || display.value == "Error") {
    display.value = "";
  }
  display.value = display.value + x;
}

function clearAll() {
  display.value = "0";
}

function backspace() {
  display.value = display.value.slice(0, -1);
  if (display.value == "") {
    display.value = "0";
  }
}

// gets the number on the screen (does the math first if needed), and if it doesn't work, then it will display Error.
function getNum() {
  try {
    return eval(display.value);
  } catch (e) {
    display.value = "Error";
    return null;
  }
}

function show(n) {
  if (n === null || isNaN(n) || !isFinite(n)) {
    display.value = "Error";
  } else {
    display.value = Math.round(n * 1000000000) / 1000000000;
  }
}

function equals() {
  var expr = display.value;
  var n = getNum();
  if (n !== null) {
    show(n);
    if (display.value != "Error") {
      addHistory(expr + " = " + display.value);
    }
  }
}
// Used AI to understand how to implement the function by using sin, cos, tan, etc. and their formulas/their calculation since it was hard to implement. Then, I used what I know to create the function and the if statement and just add the actual math equation into there.
function doSin() {
  var n = getNum();
  if (n !== null) show(Math.sin(n * Math.PI / 180));
}

function doCos() {
  var n = getNum();
  if (n !== null) show(Math.cos(n * Math.PI / 180));
}

function doTan() {
  var n = getNum();
  if (n !== null) show(Math.tan(n * Math.PI / 180));
}

function doSquare() {
  var n = getNum();
  if (n !== null) show(n * n);
}

function doSqrt() {
  var n = getNum();
  if (n !== null) show(Math.sqrt(n));
}

function doLog() {
  var n = getNum();
  if (n !== null) show(Math.log10(n));
}

function doLn() {
  var n = getNum();
  if (n !== null) show(Math.log(n));
}

function doInverse() {
  var n = getNum();
  if (n !== null) show(1 / n);
}

function factorial(n) {
  if (n < 0 || n != Math.floor(n) || n > 170) {
    return null;
  }
  var result = 1;
  for (var i = 2; i <= n; i++) {
    result = result * i;
  }
  return result;
}

function doFact() {
  var n = getNum();
  if (n === null) return;
  show(factorial(n));
}

// empty array to add the history of the calculations
var calcHistory = [];
// Used AI to Understand how I would implement the history function, then used my knowledge to implement it using element creation pushing it to the HTML. This can be shown as my list (the unordered list)
function addHistory(text) {
  calcHistory.push(text);
  renderHistory();
}

function renderHistory() {
  var list = document.getElementById("history");
  list.innerHTML = "";
  for (var i = calcHistory.length - 1; i >= 0; i--) {
    var li = document.createElement("li");
    li.textContent = calcHistory[i];
    list.appendChild(li);
  }
}