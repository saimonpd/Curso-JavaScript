let user = {
    id: 1,
    name: "Dragon",
    age: 25,
};

for (let propiedad in user){
    console.log(propiedad, user[propiedad]);
}

// Tambien te puedes encontrar con esto
let animales = ["Perro", "Gato", "Rata"]
for (let indice in animales){
    console.log(indice, animales[indice]);
}