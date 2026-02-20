"use strict";
// Utilise le mode strict pour capturer des erreurs courantes et des pratiques dangereuses dans le code.

// Définitions des URLs
const URL_PREFIX = "https://progweb-todo-api.onrender.com/";

const urls = {
  login: `${URL_PREFIX}users/login`, // URL pour la connexion.
  signup: `${URL_PREFIX}users`, // URL pour l'inscription.
  todo: `${URL_PREFIX}todos` // URL pour les tâches (todos).
};

// Fonctions utilitaires
const isAuthenticated = () => !!localStorage.getItem("authToken");
// Vérifie si l'utilisateur est authentifié en cherchant le token d'authentification dans le localStorage.

const apiRequest = async (method, url, body = null) => {
  // Effectue une requête API asynchrone.
  const headers = {
    "Content-Type": "application/json", // Définit le type de contenu attendu.
    Authorization: `Bearer ${localStorage.getItem("authToken")}` // Ajoute le token d'authentification dans les en-têtes.
  };
  const options = { method, headers }; // Configure les options de la requête.
  if (body) options.body = JSON.stringify(body); // Ajoute le corps de la requête si présent.

  const response = await fetch(url, options); // Effectue la requête.
  const data = await response.json();

  if (data.message) {
    displayMessage(data.message);
  }

  return data; // Retourne la réponse sous forme de JSON.
};

// Fonctions d'affichage

const displayTodos = (todos) => {
  // Affiche la liste des tâches (todos).
  const container = document.querySelector("main > ul"); // Sélectionne le conteneur des tâches.
  container.innerHTML = ""; // Efface le contenu actuel du conteneur.

  todos.forEach((todo) => {
    // Pour chaque tâche dans la liste...
    const todoItem = document.createElement("li"); // Crée un élément de liste pour la tâche.
    todoItem.id = todo.id; // Attribue l'ID de la tâche à l'élément.

    const bodyParagraph = document.createElement("p"); // Crée un paragraphe pour le corps de la tâche.
    bodyParagraph.classList.add("body"); // Ajoute la classe 'body'.
    bodyParagraph.textContent = todo.body; // Ajoute le corps de la tâche au paragraphe.

    const tagsParagraph = document.createElement("p"); // Crée un paragraphe pour les tags.
    tagsParagraph.classList.add("tags"); // Ajoute la classe 'tags'.
    tagsParagraph.textContent = todo.tags; // Ajoute les tags au paragraphe.

    const deleteButton = document.createElement("div"); // Crée un bouton de suppression.
    deleteButton.classList.add("delete"); // Ajoute la classe 'delete'.

    // Ajoute les éléments créés à l'élément de la tâche.
    todoItem.appendChild(bodyParagraph);
    todoItem.appendChild(tagsParagraph);
    todoItem.appendChild(deleteButton);

    // Ajoute l'élément de la tâche au conteneur.
    container.appendChild(todoItem);
  });
};

const displayMessage = (message) => {
  // Affiche un message à l'utilisateur.
  document.querySelector(".message").textContent = message; // Sélectionne l'élément de message et met à jour son texte.
};

// Gestion de l'interface
const handleInterfaceAuth = () => {
  // Gère l'affichage des éléments de l'interface en fonction de l'état d'authentification.
  const auth = isAuthenticated(); // Vérifie si l'utilisateur est authentifié.
  document
    .querySelectorAll(".requires-auth")
    .forEach((el) => el.classList.toggle("hidden", !auth)); // Cache ou montre les éléments nécessitant une authentification.
  document
    .querySelectorAll(".requires-unauth")
    .forEach((el) => el.classList.toggle("hidden", auth)); // Cache ou montre les éléments ne nécessitant pas d'authentification.
};

const toggleForm = (formName) => {
  // Basculer entre les formulaires de connexion et d'inscription.
  document
    .querySelectorAll("form")
    .forEach((form) => form.classList.remove("active")); // Désactive tous les formulaires.
  document.querySelector(`form[name='${formName}']`).classList.add("active"); // Active le formulaire spécifié.

  document
    .querySelectorAll(".tab")
    .forEach((tab) => tab.classList.remove("active")); // Désactive tous les onglets.
  document.querySelector(`.tab#${formName}`).classList.add("active"); // Active l'onglet spécifié.
};

// Gestion des événements
const handleFormSubmission = async (event, formType) => {
  // Gère la soumission des formulaires.
  event.preventDefault(); // Empêche le comportement par défaut du formulaire.
  try {
    // Tente d'exécuter le code suivant.
    const formData = Object.fromEntries(new FormData(document.forms[formType])); // Récupère les données du formulaire.
    const url = urls[formType]; // Obtient l'URL appropriée pour le formulaire.
    const response = await apiRequest("POST", url, formData); // Effectue la requête API.
    console.log(formData);
    // Actions spécifiqueus en fonction du type de formulaire.
    if (formType === "login" && response.status === "success") {
      // Si le formulaire est de type 'login' et la réponse est un succès...
      localStorage.setItem("authToken", response.token); // Stocke le token dans localStorage.
      displayTodos(await getTodos()); // Affiche la liste des tâches.
      handleInterfaceAuth(); // Met à jour l'interface en fonction de l'état d'authentification.

    }

    if (formType === "todo" && response.status === "success") {
      // Si le formulaire est de type 'todo' et la réponse est un succès...
      displayTodos(await getTodos()); // Met à jour et affiche la liste des tâches.
    }

    if (formType === "signup" && response.status === "success") {
      // Si le formulaire est de type 'signup' et la réponse est un succès...
      toggleForm("login"); // Bascule vers le formulaire de connexion.
    }

  [...document.forms].forEach(form => form.reset)

  } catch (err) {
    // En cas d'erreur...
    displayMessage(err.message || "An error occurred"); // Affiche le message d'erreur.
  }
};

// Récupération des données
const getTodos = async () => {
  // Récupère la liste des tâches depuis le serveur.
  const { todos } = await apiRequest("GET", urls.todo); // Effectue une requête API pour obtenir les tâches.
  return todos;
};

// Initialisation de la page
const addEventListeners = () => {
  // Ajoute des écouteurs d'événements aux éléments.
  document
    .querySelector("form[name='signup']")
    .addEventListener("submit", (e) => handleFormSubmission(e, "signup")); // Gère la soumission du formulaire d'inscription.
  document
    .querySelector("form[name='login']")
    .addEventListener("submit", (e) => handleFormSubmission(e, "login")); // Gère la soumission du formulaire de connexion.
  document
    .querySelector("form[name='todo']")
    .addEventListener("submit", (e) => handleFormSubmission(e, "todo")); // Gère la soumission du formulaire de tâches.
  document
    .querySelector("button[name='logout']")
    .addEventListener("click", () => {
      localStorage.removeItem("authToken"); // Supprime le token de localStorage.
      handleInterfaceAuth();
    });
  document.querySelector(".tab-container").addEventListener("click", (e) => {
    // Gère les clics sur les onglets.
    if (e.target.classList.contains("tab")) {
      toggleForm(e.target.id); // Bascule le formulaire actif en fonction de l'onglet cliqué.
    }
  });
  document.querySelector("ul").addEventListener("click", async (e) => {
    // Gère les clics sur la liste des tâches.
    if (e.target.classList.contains("delete")) {
      // Si le clic est sur un bouton de suppression...
      const todo = e.target.closest("li"); // Trouve l'élément de liste correspondant à la tâche.
      todo.remove(); // puis l'efface
      await apiRequest("DELETE", `${urls.todo}/${todo.id}`, {}); // Effectue une requête de suppression.
      displayTodos(await getTodos()); // Met à jour l'affichage des tâches.
    }
  });
};

const pageLoad = async () => {
  handleInterfaceAuth();
  if (isAuthenticated()) {
    displayTodos(await getTodos());
  }
  addEventListeners();
};

pageLoad();