// Clase base Libro
class Libro {
    constructor(titulo, autor, anio, disponible = true) {
        this.titulo = titulo;
        this.autor = autor;
        this.anio = anio;
        this.disponible = disponible;
    }
    mostrarInfo() {
        return `${this.titulo} (${this.anio}) - ${this.autor}`;
    }
}

// Clase hija LibroInfantil
class LibroInfantil extends Libro {
    constructor(titulo, autor, anio, edadMinima, disponible = true) {
        super(titulo, autor, anio, disponible);
        this.edadMinima = edadMinima;
    }
    mostrarInfo() {
        return `${super.mostrarInfo()} - Edad mínima: ${this.edadMinima} años`;
    }
}

// Clase Biblioteca
class Biblioteca {
    constructor() {
        this.libros = [];
    }

    agregarLibro(libro) {
        this.libros.push(libro);
        console.log(`Libro agregado: ${libro.mostrarInfo()}`);
    }

    buscarPorTitulo(titulo) {
        return this.libros.filter(
            libro => libro.titulo.toLowerCase().includes(titulo.toLowerCase())
        );
    }

    prestarLibro(titulo) {
        const libro = this.libros.find(
            l => l.titulo.toLowerCase() === titulo.toLowerCase()
        );
        if (!libro) return ` No se encontró el libro "${titulo}".`;
        if (libro.disponible) {
            libro.disponible = false;
            return `Has prestado el libro: "${libro.titulo}".`;
        }
        return ` El libro "${libro.titulo}" no está disponible.`;
    }
}

// Instancia única de biblioteca
const miBiblioteca = new Biblioteca();


// Funcion para agregar un libro
function agregarLibro() {
    
    if (titulo && autor && anio) {
        if (edadMinima) {
            miBiblioteca.agregarLibro(new LibroInfantil(titulo, autor, anio, parseInt(edadMinima)));
        } else {
            miBiblioteca.agregarLibro(new Libro(titulo, autor, anio));
        }
    } else {
        mostrar(" Por favor completa título, autor y año.");
    }
}

function buscarLibro() {
    const titulo = document.getElementById("buscar").value;
    const resultados = miBiblioteca.buscarPorTitulo(titulo);
    if (resultados.length > 0) {
        resultados.forEach(libro => mostrar(`${libro.mostrarInfo()} - Disponible: ${libro.disponible}`));
    } else {
        mostrar(" No se encontraron libros con ese título.");
    }
}

function prestarLibro() {
    const titulo = document.getElementById("prestar").value;
    mostrar(miBiblioteca.prestarLibro(titulo));
}
// Ejemplo de uso
const libro1 = new Libro("1984", "George Orwell", 1949);
const libro2 = new LibroInfantil("Harry Potter y la piedra filosofal", "J.K. Rowling", 1997, 8);
miBiblioteca.agregarLibro(libro1);
miBiblioteca.agregarLibro(libro2);
console.log(miBiblioteca);
// Mostrar información de los libros
console.log(libro1.mostrarInfo()); // 1984 (1949) - George Orwell
console.log(libro2.mostrarInfo()); // Harry Potter y la piedra filosofal (1997) - J.K. Rowling
console.log(miBiblioteca.buscarPorTitulo("Harry Potter"));
// Mostrar información de los libros en la consola
console.log(miBiblioteca.prestarLibro("1984")); // Has prestado el libro: "1984".
console.log(miBiblioteca.prestarLibro("Harry Potter y la piedra filosofal")); // Has prestado el libro: "Harry Potter y la piedra filosofal".
console.log(miBiblioteca.prestarLibro("El Hobbit")); // No se encontró el libro: "El Hobbit".
// Mostrar información de los libros en la consola
console.log(miBiblioteca.buscarPorTitulo("Harry Potter")); // [LibroInfantil {titulo
//: "Harry Potter y la piedra filosofal", autor: "J.K. Rowling", anio: 1997, edadMinima: 8, disponible: true}]
