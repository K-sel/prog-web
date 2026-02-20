"use strict";

const createSondage = (prompt) => {

  const votes = [];
  prompt.options.forEach(() => votes.push(0));

  return function (answer) {
    if ( 
      typeof answer === "number" &&
      answer >= 1 &&
      answer <= prompt.options.length
    ) {
      votes[answer - 1]++;
      console.log(prompt.question);
      prompt.options.forEach((option, index) => {
        console.log(`${option}: ${votes[index]} votes`);
      });
    } else {
      console.error("Valeur erronée, voici les options à disposition");
      console.log(this.options);
    }
  };
};

const languagePrompt = {
  question: "What is your favorite programming language",
  options: [
    "1. JavaScript",
    "2. PHP",
    "3. Java",
    "4. Assembly",
    "5. Rust",
    "6. TypeScript",
  ],};

const coursePrompt = {
  question: "Ce challenge est-il difficile?",
  options: ["Oui", "Non"],
};


