const user = {id: 1};

user.name = "Nico";
user.guardar = function() {
    console.log("Guardado", user.name)
}

user.guardar()

delete user.name();
delete user.guardar();
console.log(user);

// Ni su variable ni su descripcion cambia
const user1 = Object.freeze({id:1})
// Cantidad variable pero descripcion fija
const user2 = Object.seal({ id:1}); 

