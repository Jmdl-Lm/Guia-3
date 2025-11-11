// Ejercicio 1
function serieFibonacci(){
    let cont1 = 0, cont2 = 1, serie = " ", nuevo = 0, n = 0
    n = parseInt(prompt("ingrese el número de terminos"))
    if (n === 1){
        serie = "0"
    } else {
        serie = "0, 1"
    }
    for (let i = 3; i <= n; i++){
        nuevo = cont1 + cont2
        serie += ", " + nuevo
        cont1 = cont2
        cont2 = nuevo
    }
    alert (`serie: ${serie}`)
}

// Ejercicio 2
function divisoresNumero(){
    let divisores = [], n = 0
    n = parseInt(prompt("Ingrese el número para mostrar sus divisores"))
    for (let i = 1; i <= n; i++){
        if (n % i === 0){
           divisores.push(i)
        }
    }
    alert (`Divisores: ${divisores}`)
}


// Ejercicio 3
function sumaDivisores (){
    let suma = 0, divisores = [], n = 0
    n = parseInt(prompt("Ingrese el número para mostrar sumar sus divisores"))
    for (let i = 1; i <= n; i++){
        if (n % i === 0){
           divisores.push(i)
        }
    }
    for (let i = 0; i < divisores.length; i++){
        suma += divisores[i]
    }
    alert (`Suma: ${suma}`)
}

// Ejercicio 4
function numeroPerfecto (){
    let n = 0, suma = 0
    n = parseInt(prompt("Ingrese el número a verificar"))
    for (let i = 1; i < n; i++){
        if (n % i === 0){
                suma += i
            }  
        }
    if (suma === n){
        alert (`${n} es perfecto`)
    } else {
        alert (`${n} no es perfecto`)
    }
}

// Ejercicio 5
function numeroPrimo (){
    let n = 0, primo = 0
    n = parseInt(prompt("Ingrese el número a verificar"))
    for (let i = 1; i <= n; i++){
        if (n % i === 0){
                primo++
            }
        }
    if (primo === 2){
        alert (`${n} es primo`)
    } else {
        alert (`${n} no es primo`)
    }
}

// Ejercicio 6
function invertirNumeros(){
    let n = 0, invertido = 0, digito = 0;
    n = parseInt(prompt("Ingrese el número a invertir"))
    while (n > 0){
        digito = n % 10
        invertido = invertido * 10 + digito
        n = Math.floor(n / 10)
  }
  alert (`Número invertido: ${invertido}`)
}

// Ejercicio 7
function contarNumeros(){
    let n = 0, cont = 0
    n = parseInt(prompt("Ingrese el numero a contar sus digitos"))
    while (n > 0){
        n = Math.floor(n/10)
        cont++
    }
    alert (` Cantidad de digitos: ${cont}`)
}

// Ejercicio 8
function factorial (){
    let factorial = 1, n = 0
    n = parseInt(prompt("Ingrese el numero para calcular su factorial"))
    for (let i = n; i > 1; i--){
        factorial *= i
    }
    alert (`${n}!: ${factorial}`)
}

// Ejercicio 9
function sumasSucesivas (){
    let numero = 0, veces = 0, acu = 0
    numero = parseInt(prompt("Ingrese el numero"))
    veces = parseInt(prompt("Ingrese la cantidad de veces a sumar"))
    while (veces > 0){
        acu += numero
        veces--
    }
    alert (`Resultado = ${acu}`)
}

// Ejercicio 10
function restasSucesivas (){
    let numero = 0, resta = 0, acu = 0
    numero = parseInt(prompt("Ingrese el numero"))
    resta = parseInt(prompt("Ingrese la cantidad a restar"))
    while (numero > resta){
        acu = numero - resta
        numero -= resta
    }
    alert (`Resultado = ${acu}`)
}