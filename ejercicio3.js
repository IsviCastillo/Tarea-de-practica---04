import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

function validarFecha(fechaString) {
    const fechaRegex = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;
    if (!fechaRegex.test(fechaString)) {
        console.log("Formato de fecha inválido. Usa YYYY-MM-DD.");
        rl.close();
        return;
    }
    
    const [year, month, day] = fechaString.split('-').map(num => parseInt(num));
    const fecha = new Date(year, month - 1, day);
    const esValida = (
        fecha.getFullYear() === year &&
        fecha.getMonth() === month - 1 &&
        fecha.getDate() === day
    );
    
    if (esValida) {
        const timestamp = Date.parse(fechaString);
        console.log("Fecha válida. Timestamp:", timestamp);
    } else {
        console.log("Fecha inválida.");
    }
    rl.close();
}

rl.question('Ingresa una fecha en formato YYYY-MM-DD: ', (fechaInput) => {
    validarFecha(fechaInput.trim()); 
});
