function calculer() {
  console.log("Effectuer un calcul");
  const firstNumberInput = document.getElementById("firstNumber");
  const valueOfFirstValueInput = firstNumberInput.value;
  console.log(valueOfFirstValueInput);

  const secondNumberInput = document.getElementById("secondNumber");
  const valueOfSecondValueInput = secondNumberInput.value;
  console.log(valueOfSecondValueInput);

  const result = 1 * valueOfFirstValueInput + 1 * valueOfSecondValueInput;
  console.log(result);

  document.getElementById("result").innerHTML = result;
}
