class Libro {
    constructor(titulo, autor, anio) {
        this.titulo = titulo;
        this.autor = autor;
        this.anio = anio;
        this.prestado = false; 
    }
}

class Biblioteca {
    constructor() {
        this.libros = [];
    }

    agregarLibro(libro) {
        this.libros.push(libro);
    }

    buscarLibro(titulo) {
        return this.libros.find(libro => libro.titulo === titulo);
    }

    prestarLibro(titulo) {
        const libro = this.buscarLibro(titulo);
        if (libro) {
            // Lógica para prestar el libro (por ejemplo, marcarlo como prestado)
            console.log(`Se ha prestado el libro: ${titulo}`);
        } else {
            console.log(`El libro: ${titulo} no está disponible.`);
        }
    }
}

class LibroInfantil extends Libro {
    constructor(titulo, autor, anio, edadMinima) {
        super(titulo, autor, anio);
        this.edadMinima = edadMinima;
    }
}

// Exportar las clases
export { Libro, Biblioteca, LibroInfantil };
export default Biblioteca;

// Código de demostración/prueba
const biblioteca = new Biblioteca();

// Agregar libros a la biblioteca
biblioteca.agregarLibro(new Libro("El Principito", "Antoine de Saint-Exupéry", 1943));
biblioteca.agregarLibro(new LibroInfantil("Harry Potter y la piedra filosofal", "J.K. Rowling", 1997, 8));

// Buscar un libro
const libroBuscado = biblioteca.buscarLibro("El Principito");
console.log("Libro encontrado:", libroBuscado);

// Prestar un libro
biblioteca.prestarLibro("Harry Potter y la piedra filosofal");
biblioteca.prestarLibro("El Hobbit");

// Mostrar todos los libros en la biblioteca
console.log("Todos los libros:", biblioteca.libros);
