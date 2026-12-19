function Usuario(nombre){
    this.nombre = nombre;
}

console.log(Usuario.name)
// Cantidad de elementos que recibe una funcion
console.log(Usuario.length)

const U = Usuario
let user = new U("Saimon");

console.log(user)

// 
function of(Fn, arg){
    return new Fn(arg);
}

let user1 = of(Usuario, "SaImon");
console.log(user1);

// Podemos retornar dentro de las funciones
function returned(){
    return function(){
        console.log("Hola Mundo");
    }
}

let saludo = returned();

saludo()