function compteMoutons() {
  console.log("1er mouton");
  let max = 23;
  let i = 2;
  for (i; i < max; i++) {
    console.log(i + "e mouton");
  }

  if ((i = max)) {
    console.log("Dernier mouton");
  }
}

function calcRayon(rayon) {
  const PI = 3.14;
  return 2 * PI * rayon;
}
compteMoutons();
console.log(calcRayon(9));

function java() {
  let array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  let temp;
  let tabFinal = new Array();

  for (let i = 0; i < array.length; i++) {
    tabFinal.unshift(array[i]);
  }

  for (let i = 0; i <= tabFinal.length; i++) {
    let text;
    if ((i = 0)) {
      text = "[";
    } else if ((i = tabFinal.length)) {
      text.concat(tabFinal[i] + "]");
    } else {
      text.concat(tabFinal[i] + ",");
    }
  }
}
java();
