const Alumno = require('./Alumno.js');

a1 = new Alumno('Priscila', 'Delli Carpini', 22, 'Desarrollo Web');

carrera = a1.obtenerCarrera();
nombreCompleto = a1.obtenerDatos();

edadActual = a1.retornarEdad();
edadMod = a1.modificarEdad(24);
edadActualMod = a1.retornarEdad();

console.log(edadActual, edadActualMod);

materia = a1.agregarMateria('Aplicaciones Híbridas');
materias = a1.mostrarMaterias();

console.table(materias);