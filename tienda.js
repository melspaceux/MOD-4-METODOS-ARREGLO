const productos = [
    { nombre: "Camiseta", precio: 25, categoria: "Ropa" },
    { nombre: "Zapatos", precio: 120, categoria: "Calzado" },
    { nombre: "Reloj", precio: 80, categoria: "Accesorios" },
    { nombre: "Pantalones", precio: 45, categoria: "Ropa" },
    { nombre: "Gorra", precio: 15, categoria: "Accesorios" },
    { nombre: "Chaqueta", precio: 150, categoria: "Ropa" }
];

const baratos = productos.filter(p => p.precio < 100);
console.log("Productos baratos:", baratos);

const ordenados = baratos.sort((a, b) => {
    if (a.nombre > b.nombre) return 1;
    if (a.nombre < b.nombre) return -1;
    return 0;
});
console.log("Ordenados alfabeticamente:", ordenados);

const nombres = ordenados.map(p => p.nombre);
console.log("Nombres de productos:", nombres);

const hayCaro = productos.some(p => p.precio > 100);
console.log("¿Hay productos caros?", hayCaro);

const total = productos.reduce((acc, p) => acc + p.precio, 0);
console.log("Precio total de inventario:", total);
