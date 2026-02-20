const circles = Object.freeze([
  { x: 20, y: 10, r: 10, color: "red" },
  { x: 10, y: 10, r: 20, color: "green" },
  { x: 30, y: 25, r: 15, color: "blue" },
  { x: 10, y: 5, r: 5, color: "red" },
]);
circles.forEach(Object.freeze);

//Retourner toutes les aires des cercles
const PI = 3.14159265359;
console.log(circles.map((el) => (el.r * 2 * PI).toFixed(2)));

//Retourner tous les cercles de couleur rouge
console.log(circles.filter((el) => el.color === "red"));

//Retourner tous les centres des cercles
circles.forEach((el) => console.log(`Centre : (x = ${el.x} ; y = ${el.y})`));

/*
Retourner tous les cercles en opérant 
une translation de 10 unités
sur l'axe des abscisses
*/
const circlesTranslated = circles.map((el) => ({ ...el, x: el.x + 10 }));
console.log(circlesTranslated);
