/*//---Exercice 1-------------------------------
const addTwo = (args) => args + 2;
console.log(addTwo(3));

///---Exercice 2-------------------------------
const pluralize = (string) => string + "s";
console.log(pluralize("pizza"));

///---Exercice 3-------------------------------
const map = function (array, fn) {
  mapped = [];
  for (let index = 0; index < array.length; index++) {
    mapped.push(fn(array[index]));
  }
  return mapped;
};
console.log(map([1, 2, 3, 4], addTwo));

///---Exercice 4-------------------------------
const forEach = function (array, fn) {
  for (let index = 0; index < array.length; index++) {
    fn(array[index]);
  }
};

const add = function (char) {
  alphabet += char;
};

let alphabet = "";
const letters = ["a", "b", "c", "d"];

forEach(letters, add);

console.log(alphabet);
*/
//---Exercice 5-------------------------------
let nombres = [1, 2, 3, 4];
const mapped = nombres.map(element => element+2)

console.log(nombres);
console.log(mapped);

nombres.forEach(el => console.log(el));

const fn = (arg1, arg2) => arg1 + arg2;
console.log(fn(1,1))