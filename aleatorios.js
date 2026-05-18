// Función principal
function generarAleatorios() {

    // a. Declarar arreglo
    let aleatorios = [];

    // b. Obtener número ingresado
    let cantidad = parseInt(
        document.getElementById("txtCantidad").value
    );

    // Validación
    if (isNaN(cantidad) || cantidad < 5 || cantidad > 20) {

        alert("Ingrese un número entre 5 y 20");
        return;
    }

    // c. Recorrer desde 0 hasta cantidad
    for (let i = 0; i < cantidad; i++) {

        // Imprimir índice
        console.log("Índice:", i);

        // Generar número aleatorio
        let numero = generarNumero();

        // Guardar en arreglo
        aleatorios.push(numero);
    }

    // Mostrar resultados
    mostrarResultados(aleatorios);
}


// Función para mostrar resultados
function mostrarResultados(arregloNumeros) {

    let tabla = `
        <table border="1" cellpadding="10">
            <tr>
                <th>Índice</th>
                <th>Número Aleatorio</th>
            </tr>
    `;

    // Recorrer arreglo
    for (let i = 0; i < arregloNumeros.length; i++) {

        tabla += `
            <tr>
                <td>${i}</td>
                <td>${arregloNumeros[i]}</td>
            </tr>
        `;
    }

    tabla += `</table>`;

    // Mostrar tabla
    document.getElementById("resultado").innerHTML = tabla;
}