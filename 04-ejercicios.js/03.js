function getbyIdx(arr, idx) {
    if ( idx < 0 || arr.lenght <= idx){
        return "El elemento no existe"
    }

    return arr[idx];
}

let resultado = getbyIdx([1, 2], 1);
console.log(resultado);