function calculer(event) {
  event.preventDefault();
  console.log("Effectuer un calcul");
  const firstNumberInput = document.getElementById("firstNumber");
  const valueOfFirstNumberInput = firstNumberInput.value;
  console.log(valueOfFirstNumberInput);

  const secondNumberInput = document.getElementById("secondNumber");
  const valueOfSecondNumberInput = secondNumberInput.value;
  console.log(valueOfSecondNumberInput);

  const operation = document.getElementById("operation");
  const selectedOperation = operation.value;
  console.log(selectedOperation);
  let result = 0;

  console.log(typeof selectedOperation);

  if (Number(selectedOperation) === 1) {
    result = 1 * valueOfFirstNumberInput + 1 * valueOfSecondNumberInput;
  } else if (Number(selectedOperation) === 2) {
    result = Number(valueOfFirstNumberInput) * Number(valueOfSecondNumberInput);
  } else {
    result = Number(valueOfFirstNumberInput) - Number(valueOfSecondNumberInput);
  }

  console.log("result" + " " + result);
  const name = document.getElementById("name");
  const valueOfNameInput = name.value;
  console.log(`Name: ${valueOfNameInput}`);

  // Initiales
  const firstNameAndLastName = valueOfNameInput.split(" ");
  const initiales = `${firstNameAndLastName[0][0]}${firstNameAndLastName[1][0]}`;
  console.log(`Initiales: ${initiales}`);

  // concatenation
  let nameAndResult;
  nameAndResult = `${initiales} ${result}`;

  if (Number(selectedOperation) === 1) {
    nameAndResult =
      valueOfNameInput +
      " " +
      "La somme de " +
      1 * valueOfFirstNumberInput +
      " et " +
      1 * valueOfSecondNumberInput +
      " est " +
      result;
  } else if (Number(selectedOperation) === 2) {
    nameAndResult =
      valueOfNameInput +
      " " +
      "Le produit de " +
      Number(valueOfFirstNumberInput) +
      " et " +
      Number(valueOfSecondNumberInput) +
      " est " +
      result;
  } else {
    nameAndResult =
      valueOfNameInput +
      " " +
      "Le reste de " +
      Number(valueOfFirstNumberInput) +
      " et " +
      Number(valueOfSecondNumberInput) +
      " est " +
      result;
  }

  // longueur d'une chaîne
  const length = nameAndResult.length;
  console.log(length);

  document.getElementById("result").innerHTML = nameAndResult;
}
