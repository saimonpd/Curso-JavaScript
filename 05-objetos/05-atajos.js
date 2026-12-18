let obj = {};
let obj2 = new Object();

/**
 * new Array(); []
 * new String(); "" '' ```
 * new Number(); 12
 * new Boolean(); true false
 */

function Usuario() {
    this.name = "Mario";
}

let user = new Usuario();
console.log(user.constructor);

const s1 = "1+1";
// Hay que llevar cuidado al usar el new porque siempre te dara la informacion en {}
const s2 = new String("1+1"); 
// Para que aparezca bien tienes que usar el valueOf
console.log(s2.valueOf())