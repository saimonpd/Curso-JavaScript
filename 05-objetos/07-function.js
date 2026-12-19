function Punto(x, y){
    this.x = x;
    this.y = y;
    this.dibujar = function() { console.log("Dibujando...");}
    return 1
}
// Nos ayuda aumentar objetos para la funcion
let punto = {z:7}
Punto.call(punto, 1, 2);
// Es lo mismo peor hay que pasarselo en forma de array
Punto.apply(punto, [1,2]);

console.log(punto);



// Eso nunca se usa
// const Point = new Function("x", "y", `
//     this.x = x;
//     this.y = y;
//     this.dibujar = function() { console.log("Dibujando...");}
// `);

// const p = new Point(1,2);
// console.log(p);