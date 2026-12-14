console.clear();

let operand1 = 12;
const operand2 = 4;

// ----- Mathematical Operations -----

// Step 1: Use `document.querySelector` to select each button by its `data-js` attribute.

// --v-- write your code here --v--
const add = document.querySelector('[data-js="add"]');
const subtract = document.querySelector('[data-js="subtract"]');
const multiply = document.querySelector('[data-js="multiply"]');
const divide = document.querySelector('[data-js="divide"]');
const exponent = document.querySelector('[data-js="exponent"]');
const modulo = document.querySelector('[data-js="modulo"]');

// --^-- write your code here --^--

/* 
Step 2: Add event listeners for each mathematical operation:

For each operation (add, subtract, multiply, divide, exponent, and modulo):
1. Add an event listener to the corresponding button.
2. Within the event listener, perform the operation using `operand1` and `operand2`.
3. Store the result in a variable.
4. Log the result to the console.
*/

// --v-- write your code here --v--
add.addEventListener("click", () => {
  const addOperand = `${operand1 + operand2} `;
  console.log(addOperand);
});

subtract.addEventListener("click", () => {
  const substractOperand = `${operand1 - operand2} `;
  console.log(substractOperand);
});
multiply.addEventListener("click", () => {
  const multiplyOperand = `${operand1 * operand2} `;
  console.log(multiplyOperand);
});
divide.addEventListener("click", () => {
  const divideOperand = `${operand1 / operand2} `;
  console.log(divideOperand);
});
exponent.addEventListener("click", () => {
  const exponentOperand = `${operand1 ** operand2} `;
  console.log(exponentOperand);
});
modulo.addEventListener("click", () => {
  const moduloOperand = `${operand1 % operand2} `;
  console.log(moduloOperand);
});
// --^-- write your code here --^--

// ----- Update the First Operand -----

/*
In the following section, update the value of `operand1` using the buttons in the "Update the First Operand" section.
Each button should adjust the value of `operand1` and log the new value to the console.

Hint: To allow `operand1` to be updated, you might need to change its declaration.

Step 1: Select each button for updating `operand1` by its `data-js` attribute.
Step 2: Add event listeners to update `operand1` based on the button clicked. Log the updated value to the console.
*/

// --v-- write your code here --v--
const increaseBy1 = document.querySelector('[data-js="increase-by-one"]');
const increaseBy5 = document.querySelector('[data-js="increase-by-five"]');
const decreaseBy1 = document.querySelector('[data-js="decrease-by-one"]');
const decreaseBy5 = document.querySelector('[data-js="decrease-by-five"]');
const multiplyBy2 = document.querySelector('[data-js="multiply-by-two"]');
const divideBy2 = document.querySelector('[data-js="divide-by-two"]');

increaseBy1.addEventListener("click", () => {
  operand1++;
  console.log(operand1);
});
increaseBy5.addEventListener("click", () => {
  let increaseOperand1By5 = `${operand1 + 5}`;
  console.log(increaseOperand1By5);
});
decreaseBy1.addEventListener("click", () => {
  let decreaseOperand1By1 = `${operand1 - 1}`;
  console.log(decreaseOperand1By1);
});
decreaseBy5.addEventListener("click", () => {
  let decreaseOperand1By5 = `${operand1 - 5}`;
  console.log(decreaseOperand1By5);
});
multiplyBy2.addEventListener("click", () => {
  operand1 *= 2;
  console.log(operand1);
});
divideBy2.addEventListener("click", () => {
  operand1 /= 2;
  console.log(operand1);
});
// --^-- write your code here --^--
