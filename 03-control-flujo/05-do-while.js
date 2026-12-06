let  i = 0;


// En el while primero comprueba y luego ejecuta el codigo si es necesario. 
while (i < 10){
    if (i % 2 == 0){
        console.log("Numero par", i);
        i++;    
    } 
    i++;
}


// En el do primero ejecuta el codigo y luego comprueba
do {
    if (i % 2 == 0){
        console.log("Numero par", i);
        i++;    
    } 
    i++;
} while (i <2);