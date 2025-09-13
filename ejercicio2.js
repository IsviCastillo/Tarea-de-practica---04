import readline from 'readline';
 const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
 });

 function analizarParrafo(parrafo) {
    const numerosEncontrados = parrafo.match(/\d+(\.\d+)?/g);
    if (!numerosEncontrados) {
        console.log("No se encontraron números en el párrafo.");
        rl.close();
        return;
    }
    const numeros = numerosEncontrados.map(num => parseFloat(num));
    const suma = numeros.reduce((acc, num) => acc + num, 0);
    const promedio = suma / numeros.length;

    const mayoresQuePromedio = numeros.filter(num => num > promedio).length;

    console.log(`Texto ingresado: ${parrafo}`);
    console.log(`Números encontrados: ${numeros}`);
    console.log(`Promedio: ${promedio}`);
    console.log(`Cantidad de números mayores que el promedio: ${mayoresQuePromedio}`);
    rl.close();
}

rl.question('Ingresa un párrafo que contenga números: ', (parrafo) => {
    analizarParrafo(parrafo);
});
