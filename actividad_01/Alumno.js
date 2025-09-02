class Alumno {
    nombre = "";
    apellido = "";
    edad = 0;
    carrera = "";
    materias = [];

    constructor(nombre, apellido, edad, carrera, materias=[]) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.edad = edad;
        this.carrera = carrera;
        this.materias = materias;
    }

    obtenerCarrera(){
        return `Nombre de la carrera cursando: ${this.carrera}`;
    }

    obtenerDatos(){
        return `Alumn@: ${this.nombre} ${this.apellido}`;
    }

    modificarEdad(edadActualizada){
        this.edad = edadActualizada;
    }

    agregarMateria(materia){
        this.materias.push(materia);
    }

    mostrarMaterias(){
        return this.materias;
    }

    retornarEdad(){
        return this.edad;
    }
}

module.exports = Alumno;
