//como mandar mensajes a la consola
console.log("Hola Mundo");
console.warn("Cuidado");
console.error("Error");
console.info("Informacion");

//como mostrar algo en el html
document.writeln("Hola Mundo en el HTML");

//como mostrar algo en una ventana emergente
// alert("Hola Mundo en una ventana emergente");

//variables var - let - const
const taiga = 'https://tree.taiga.io/project/earias08-comision-web16/us/83?kanban-status=10073550'; //no cambia

console.log(taiga);
document.writeln('<p>'+taiga+'</p>');

// Solicitar al usuario su nombre y saludarlo por pantalla
const nombreUsuario = prompt("Ingrese su nombre:");
console.log("Hola " + nombreUsuario);

document.writeln('<p>Hola '+nombreUsuario+'</p>');
document.writeln(`<p>Hola ${nombreUsuario}</p>`); //template string