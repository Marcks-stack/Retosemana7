class Animal {
    constructor(nombre, eddad) {
        this.nombre = nombre;
        this.eddad = eddad;
    }

        presentarse() {
            this.console.log(`Hola, soy ${this.nombre} y tengo ${this.eddad} años.`);
        }
}

//crea la clase hija que hereda de Animal

class perro extends Animal {
    constructor(nombre, eddad, raza) {
        super(nombre, eddad);
        this.raza = raza;
    }
    ladrar() {
        this.console.log(`¡guau guau !! grrr`)
    }

    
}

//ejemplo de uso
const miPerro = new perro("Firulais", 5, "Labrador");
miPerro.presentarse(); // Hola, soy Firulais y tengo 5 años.
console.log(miPerro.raza); // Labrador
miPerro.ladrar(); // ¡guau guau !! grrr
