function calculate(operator) {
  const num1 = parseFloat(document.getElementById("num1").value);
  const num2 = parseFloat(document.getElementById("num2").value);
  const resultEl = document.getElementById("result");

  if (Number.isNaN(num1) || Number.isNaN(num2)) {
    resultEl.textContent = "Result: Please enter both numbers.";
    return;
  }

  let output;
  switch (operator) {
    case "+":
      output = num1 + num2;
      break;
    case "-":
      output = num1 - num2;
      break;
    case "*":
      output = num1 * num2;
      break;
    case "/":
      if (num2 === 0) {
        resultEl.textContent = "Result: Cannot divide by zero.";
        return;
      }
      output = num1 / num2;
      break;
    default:
      output = "Invalid operation";
  }

  resultEl.textContent = `Result: ${output}`;
}