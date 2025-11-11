// Ejercicio 11
function serieFibonacciArrreglo(){
    let n_valores = [5, 8, 10], cont1 = 0, cont2 = 1, serie = " ", nuevo = 0
    for (let i = 0; i < n_valores.length; i++){
        serie = " "
        cont1 = 0
        cont2 = 1
        if (n_valores[i] === 1){
            serie = "0"
        } else {
            serie = "0, 1"
        }
        for (let c = 3; c <= n_valores[i]; c++){
            nuevo = cont1 + cont2
            serie += ", " + nuevo
            cont1 = cont2
            cont2 = nuevo
        }
        alert (`serie(${n_valores[i]}): ${serie}`)
    }
}

// Ejercicio 12
function divisoresVarios (){
    let divisores = [], numeros = [6, 10, 15]
    for (let i = 0; i < numeros.length; i++){
        divisores = []
        for (let c = 1; c <= numeros[i]; c++){
            if (numeros[i] % c === 0){
                divisores.push(c)
            }
        }
        alert (`Divisores de ${numeros[i]}: ${divisores}`)
    }
}

// Ejercicio 13
function sumaVariosDivisores (){
    let suma = 0, divisores = [], numeros = [6, 12, 28]
    for (let i = 0; i < numeros.length; i++){
        divisores = []
        suma = 0
        for (let c = 1; c <= numeros[i]; c++){
            if (numeros[i] % c === 0){
                divisores.push(c)
            }
        }
        for (let s = 0; s < divisores.length; s++){
            suma += divisores[s]
        }
        alert (`Suma de divisores de ${numeros[i]}: ${suma}`)
    }
}

// Ejercicio 14
function numerosPerfectosLista (){
    let suma = 0, numeros = [6, 10, 28, 30] 
    for (let i = 0; i < numeros.length; i++){
        suma = 0
        for (let c = 0; c < numeros[i]; c++){
            if (numeros[i] % c === 0){
                suma += c
            }  
        }
        if (suma === numeros[i]){
            alert (`${numeros[i]} es perfecto`)
        } else {
            alert (`${numeros[i]} no es perfecto`)
        }
    }
}

// Ejercicio 15
function numerosPrimosLista(){
    let primo = 0, numeros = [5, 6, 7, 8, 11] 
    for (let i = 0; i < numeros.length; i++){
        primo = 0
        for (let c = 1; c <= numeros[i]; c++){
            if (numeros.length % c === 0){
                primo++
            }
        }
        if (primo === 2){
            alert (`${numeros[i]} es primo`)
        } else {
            alert (`${numeros[i]} no es primo`)
        }
    }
}

// Ejercicio 16
function invertirVariosNumeros(){
    let invertido = 0, digito = 0, numeros = [123, 456, 780], original = 0, c = 0
    for (let i = 0; i < numeros.length; i++){
        invertido = 0
        original = numeros[i]
        while (original > 0){
            digito = original % 10
            invertido = invertido * 10 + digito
            original = Math.floor(original / 10)
        }
        alert (`Número ${numeros[c]} invertido: ${invertido}`)
        c++
    }
}

// Ejercicio 17
function contarVariosDigitos (){
    let cont = 0, numeros = [45, 678, 12345]
    for (let i = 0; i < numeros.length; i++){
        original = numeros[i]
        cont = 0
        while (original > 0){
        original = Math.floor(original/10)
        cont++
    }
    alert (` Cantidad de digitos de ${numeros[i]}: ${cont}`)
    }
}

// Ejercicio 18
function factorial (){
    let factorial = 1, numeros = [3, 4, 5] 
    for (let i = 0; i < numeros.length; i++){
        factorial = 1
        for (let c = numeros[i]; c > 1; c--){
            factorial *= c
        }
    alert (`${numeros[i]}!: ${factorial}`)
    }
}

// Ejercicio 19
function sumasSucesivasLista (){
    let numeros = [2, 3, 4] , veces = 0, acu = 0
    veces = parseInt(prompt("Ingrese la cantidad de veces a sumar"))
    for (let i = 0; i < numeros.length; i++){
        acu = 0
        originalVeces = veces
        while (originalVeces > 0){
            acu += numeros[i]
            originalVeces--
        }
        alert (`Resultado de sumas de ${numeros[i]} = ${acu}`)
    }
}

// Ejercicio 20
function restasSucesivasLista (){
    let numeros = [15, 22, 30] , resta = 0, acu = 0
    resta = parseInt(prompt("Ingrese la cantidad a restar"))
    for (let i = 0; i < numeros.length; i++){
        original = numeros[i]
        acu = 0
        while (original > resta){
        acu = original - resta
        original -= resta
    }
    alert (`Resultado de resta sucesiva de ${numeros[i]} = ${acu}`)
    }
}