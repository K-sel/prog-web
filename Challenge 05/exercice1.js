"use strict";
const numbers = Object.freeze([3, 14, 15, 92, 65, 35, 89, 79, 32, 38]);

//Afficher tous les nombres dans la console
numbers.forEach((el) => console.log(el));

//Retourner un tableau avec les valeurs doublées
const doubledNums = numbers.map((el) => el * 2);
console.log(doubledNums);

//Retourner un tableau ne contenant que les valeurs impairs
console.log(numbers.filter((el) => el % 2 == 0));

//Retourner un tableau ne contenant pas le premier élément
const [, ...allothers] = numbers;
console.log(allothers);

//Retourner un tableau ne contenant pas le dernier élément
const sliced = numbers.slice(0, -1);
console.log(sliced);

//Retourner la somme des nombres
console.log(numbers.reduce((accum, el) => accum + el));

//Retourner le plus grand nombre
let biggest = numbers.reduce(
  (accum, el) => (el > accum ? (accum = el) : accum),
  numbers[0]
);
console.log(biggest);

/*
Indiquer si le tableau contient 
au moins un nombre multiple de 9
*/
const multiplOf9 = numbers.some((el) => el % 9 === 0);
if (multiplOf9) {
  console.log(`Oui il y'a un multiple de 9`);
} else {
  console.log(
    `non il n'y a pas de mutliple de 9 dans le tableau : [${numbers}]`
  );
}

//Indiquer si le tableau ne contient que des nombres positifs
const positive = numbers.filter((el) => el < 0);
if (positive.length === 0) {
  console.log(`Oui il y'a que des nombres positifs, dans le tableau ${numbers}`);
} else {
  console.log(
    `non il n'y a pas que des nombres positifs dans le tableau : [${numbers}]`
  );
}

/*
Retourner un tableau contenant les nombres 
pairs dans les premiers indices et 
les nombres impairs dans les indices restants
*/
const pairs = numbers.filter((el)=>el%2===0);
const impairs = numbers.filter((el)=>el%2!=0);
console.log(pairs.concat(impairs));

const tableaux = Object.groupBy(numbers,(el)=>el % 2 === 0);
console.log(tableaux[true].concat(tableaux[false]));

/*Retourner un tableau ordonné 
du plus grand au plus petit nombre
*/
console.log(numbers.toSorted((a,b)=> a-b));

