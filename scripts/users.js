function handleResponse (response) {
    return response.json();
}

// Variable qui contiendra les utilisateurs récupérés depuis l'API
let users = [];
// Récupération des utilisateurs
function fetchUsers() {
    fetch('https://jsonplaceholder.typicode.com/users')
        .then((response) => response.json())
        .then((data) => {
            users = data;
            // Affichage initial sous forme de tableau
            handleData(users);
        })
        .catch((error) => {
            console.error("Erreur lors de la récupération des utilisateurs :", error);
        });
}

// Affichage des utilisateurs sous forme de tableau
function handleData(data) {
    let tableLines = '';
    for (let index = 0; index < data.length; index++) {
        const user = data[index];
        const tableLine = `
            <tr>
                <td>${user.name}</td>
                <td>${user.phone}</td>
                <td>${user.email}</td>
            </tr>
        `;
        tableLines = tableLines + tableLine;
    }
    document.getElementById("users-body").innerHTML = tableLines;
}

// Affichage des utilisateurs sous forme de grille
function handleGrid(data) {
    let gridLines = '';
    for (let index = 0; index < data.length; index++) {
        const user = data[index];
        const gridLine = `
            <div class="col-md-6 mb-3">
                <div class="card h-100">
                    <div class="card-body">
                        <h5 class="card-title">
                            ${user.name}
                        </h5>
                        <p class="card-text">
                            ${user.phone}
                        </p>
                        <p class="card-text">
                            ${user.email}
                        </p>
                    </div>
                </div>
            </div>
        `;
        gridLines = gridLines + gridLine;
    }
    document.getElementById("users-grid").innerHTML = gridLines;
}

// Afficher les utilisateurs sous forme de tableau
function displayUsersTable() {
    document.getElementById("users-table-container")
        .classList.remove("d-none");
    document.getElementById("users-grid-container")
        .classList.add("d-none");
    document.getElementById("table-button")
        .classList.add("active");
    document.getElementById("grid-button")
        .classList.remove("active");
}

// Afficher les utilisateurs sous forme de grille
function displayUsersGrid() {
    // Génération des cartes
    handleGrid(users);
    document.getElementById("users-table-container")
        .classList.add("d-none");
    document.getElementById("users-grid-container")
        .classList.remove("d-none");
    document.getElementById("grid-button")
        .classList.add("active");
    document.getElementById("table-button")
        .classList.remove("active");
}
