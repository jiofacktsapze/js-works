// lire et afficher le contenu de la balise h1
const contentsOfH1tags = document.getElementsByTagName("h1");

// afficher le contenu des balises h1
console.log(contentsOfH1tags);

// contenu de la première balise h1
let firstH1 = contentsOfH1tags[0];
console.log(firstH1.innerHTML);

// libelle du bouton
let button = document.getElementById("calculer");
let buttonLabel = button.innerText;
console.log(buttonLabel);
