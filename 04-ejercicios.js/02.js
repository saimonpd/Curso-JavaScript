function nombreResolucion(ancho, alto){
    if (ancho>= 1280 && alto>=720){
        return True
    } else { return False}
}

let nombre = nombreResolucion(1366, 768);
console.log(nombre)