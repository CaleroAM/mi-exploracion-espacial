const planetas = require('./planetas');
const { mostrarPlaneta, mostrarResumen } = require('./reporte');

// Opcional: filtrar con un argumento, ej. "npm run explorar -- habitables"
const filtro = process.argv[2];
const lista = filtro === 'habitables' ? planetas.filter((p) => p.habitable) : planetas;

console.log('🚀 Reporte de la expedición espacial\n');
lista.forEach(mostrarPlaneta);
mostrarResumen(lista);
