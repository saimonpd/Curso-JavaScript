//  short-circuit

// Son los llamados falsy
// false
// 00
// ''
// null
// undefined
// NaN

let nombre = 'Chanchito feliz';
let username = nombre || 'Anonimo';
console.log(username);

function fn1(){
    console.log('soy funcion 1');
    return true;
}

function fn2(){
    console.log('soy funcon 2');
    return true;
}

let x = fn1() && fn2();

// Como ambas funciones son trues ejecuta las dos funciones, pero si la primera devuelve falso entonces solo imprime la 1, no la 2.