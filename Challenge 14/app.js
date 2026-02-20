"use strict";

// Définition de la classe User
const User = function (name) {
  this.name = name;
};

// Définition de la classe Conversation
const Conversation = function (users = []) {
  this.users = [...users];
  this.messages = [];
};

// Définition de la classe Message
const Message = function (sender, content) {
  this.sender = sender;
  this.content = content;
};

// Création de deux utilisateurs
const anna = new User("Anna");
const jon = new User("Jon");

// Utilisateur courant
let currentUser = anna;

// Ajout de la méthode sendMessage à la classe User
User.prototype.sendMessage = function (messageContent, conversation) {
  // Vérifie si l'utilisateur fait partie de la conversation
  if (conversation.users.includes(this)) {
    let message = new Message(this, messageContent);
    conversation.messages.push(message);
    message.display(this.sender, this.content);
  } else {
    console.log("cet utilisateur ne fait pas partie de la conversation");
  }
};

// Ajout de la méthode addUser à la classe Conversation
Conversation.prototype.addUser = function (user) {
  // Vérifie si l'utilisateur n'est pas déjà dans la conversation et si c'est bien une instance de User
  if (!this.users.includes(user) && user instanceof User) {
    this.users.push(user);
    console.log(user.name + " ajouté avec succès à la conversation");
  } else {
    console.log("cet utilisateur est déjà dans la conversation");
  }
};

// Ajout de la méthode display à la classe Message
Message.prototype.display = function () {
  let who = this.sender === currentUser ? "me" : "them";
  let html = `<div>
                <span class="from-${who}">${this.sender.name}</span>
                <p class="from-${who}">${this.content}</p>
              </div>`;

  document.querySelector(".conversation").insertAdjacentHTML("beforeend", html);
};

// Création d'une nouvelle conversation avec Anna et Jon
let conv = new Conversation([anna, jon]);
