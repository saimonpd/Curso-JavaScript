// Persona de TV
let nombre = "Tanjiro";
let anime = "Demon slayer";
let edad = 16;

let personaje = {
    nombre: "Tanjiro",
    anime: "Demon slayer",
    edad: 16,
};

console.log(personaje);
console.log(personaje.nombre);
console.log(personaje["nombre"]);

personaje.edad = 10;
personaje["edad"] = 12;


// Elimina la propiedad
delete personaje.anime;
console.log(personaje);