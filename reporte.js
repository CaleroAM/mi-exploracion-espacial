// Funciones para mostrar los planetas en la consola
const cowsay = require('cowsay');

function mostrarPlaneta(planeta) {
  console.log(`🪐 ¡Planeta ${planeta.nombre} descubierto!`);
  console.log(`   Descripción: ${planeta.descripcion}`);
  console.log(`   Descubierto en: ${planeta.descubiertoEn}`);
  console.log(`   Distancia: ${planeta.distanciaAL} años luz`);
  console.log(`   ¿Posiblemente habitable?: ${planeta.habitable ? 'Sí 🌱' : 'No ❄️'}`);
  console.log('---');
}

function mostrarResumen(planetas) {
  const habitables = planetas.filter((p) => p.habitable).length;
  const masLejano = planetas.reduce((a, b) => (a.distanciaAL > b.distanciaAL ? a : b));

  console.log(
    cowsay.say({
      text: `Registramos ${planetas.length} planetas. ${habitables} podrían ser habitables. El más lejano es ${masLejano.nombre}.`,
      e: 'oO'
    })
  );
}

module.exports = { mostrarPlaneta, mostrarResumen };
