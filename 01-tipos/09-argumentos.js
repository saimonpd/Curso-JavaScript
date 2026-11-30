function suma(a, b){
    // Sirve para poder acceder a todos los valores que se estan pasando a la funcion, pero no es la mejor manera
    console.log(arguments);
    return a + b
}

let resultado = suma(5,6,1,2,3);
console.log(resultado);
console.log(typeof suma )