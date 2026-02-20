"use strict";
const strings = Object.freeze(["Sator", "Arepo", "Tenet", "Opera", "Rotas"]);

///Retourner tous les mots contenant au moins un r
console.log(strings.filter((el) => el.includes("r")));

//Indiquer si tous les mots font 5 lettres
console.log(strings.filter((el) => el.length === 5));

//Retourner un tableau avec un mot de plus en début du tableau
let stringsAddedStart = ["Added"].concat(strings);
console.log(stringsAddedStart);

//Retourner un tableau avec un mot de plus en fin de tableau
let stringsAddedEnd = strings.concat(["Added"]);
console.log(stringsAddedEnd);

/*
Retourner un tableau en remplaçant 
le mot du milieu par le mot radar 
(si le tableau à un nombre de mots pair, 
remplacer le mot qui se situe 
à l'indice juste avant le milieu)
*/
let middleIndex = Math.floor(strings.length / 2);
let copyStrings = [...strings];
copyStrings[middleIndex] = "Radar";
console.log(copyStrings);

///Retourner la concaténation de tous les mots
let bigString = strings.join("-");
console.log(bigString);

/*
Retourner le mot qui vient en premier 
selon l'ordre alphabétique 
(localeCompare peut être utile)
*/
copyStrings.sort();
console.log(copyStrings[0]);

/*Indiquer si les chaines du 
tableau forment un palindrome 
(si elle sont lues dans 
l'ordre des indices du tableau).
*/
function isPalindrome(array) {
}

isPalindrome(strings);


