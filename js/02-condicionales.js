//pedir al usuario una edad  decir si es mayor o menor de edad
//edad mayor o igual a 18
let edad =parseInt( prompt("Ingrese su edad:"))
console.log("Edad ingresada: "+edad)

if (edad >= 18) {
console.log("Es mayor de edad")
    document.writeln('Es mayor de edad 😁')
}else {
    document.writeln('Es menor de edad 😢')
}
