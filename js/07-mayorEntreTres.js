//Escribe un programa que pida 3 números y escriba en la pantalla el mayor de los tres.
n1 = Number(prompt("Ingrese el primer valor: "));
n2 = Number(prompt("Ingrese el segundo valor: "));
n3 = Number(prompt("Ingrese el tercer valor: "));
if (n1 >= n2 && n1 >= n3) {
  alert("El " + n1 + " es el número más grande");
} else if (n2 >= n1 && n2 >= n3) {
  alert("El " + n2 + " es el número más grande");
} else {
  alert("El " + n3 + " es el número más grande");
}
