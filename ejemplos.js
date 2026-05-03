const numeros = [10, 5, 8, 20, 3];

const mayores = numeros.filter(n => n > 10);
console.log(mayores);

const dobles = numeros.map(n => n * 2);
console.log(dobles);

const sumaTotal = numeros.reduce((total, n) => total + n, 0);
console.log(sumaTotal);

const frutas = ["manzana", "pera", "uva"];
const tieneUva = frutas.includes("uva");
console.log(tieneUva);

const todosPositivos = numeros.every(n => n > 0);
console.log(todosPositivos);
