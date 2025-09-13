import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

function formatearPrecio(numero, moneda) {
    return new Intl.NumberFormat('es-ES', { 
        style: 'currency', 
        currency: moneda 
    }).format(numero);
}

rl.question('Ingresa un número decimal: ', (numInput) => {
    rl.question('Ingresa un código de moneda (por ejemplo, USD o EUR): ', (moneda) => {
        const numero = parseFloat(numInput);
        console.log(`Precio formateado: ${formatearPrecio(numero, moneda)}`);
        rl.close();
    });
});
