console.log("\nEste programa compara tres números ordenándolos de mayor a menor y viceversa")

console.log("\nPor favor, ingrese tres números para ordenar: ");

// prompt("") -> Permite al usuario ingresar datos
// Number(value) -> convierte una cadena u otro valor al tipo Número
let num1 = Number(prompt("\nIngresa el primer número: "));
let num2 = Number(prompt("\nIngresa el segundo número: "));
let num3 = Number(prompt("\nIngresa el tercer número: "));

if (num1 == num2 && num1 == num3) {

    console.log("\nLos tres nímeros son iguales.")

} else {
    
    let mayor;
    let centro;
    let menor;

    if (num1 >= num2 && num1 >= num3){
        mayor = num1;
        if (num2 >= num3) {
            centro = num2;
            menor = num3;
        } else {
            centro = num3;
            menor = num2;
        }
    } else if (num2 >= num1 && num2 >= num3) {
        mayor = num2;
        if (num1 >= num3) {
            centro = num1;
            menor = num3;
        } else {
            centro = num3;
            menor = num1;
        }
    } else {
        mayor = num3;
        if (num1 >= num2) {
            centro = num1;
            menor = num2;
        } else {
            centro = num2;
            menor = num1;
        }
    }

    console.log("\nDe mayor a menor: " + mayor + ", " + centro + ", " + menor + ".");

    console.log("\nDe menor a mayor: " + menor + ", " + centro + ", " + mayor + ".");

}