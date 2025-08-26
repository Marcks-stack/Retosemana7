class producto{
  constructor(titulo, autor,resumen, anioPublicacion, precio,) {
    this.titulo = titulo;
    this.autor = autor;
    this.resumen = resumen;
    this.anioPublicacion = anioPublicacion;
    this.precio = precio;
    this.estado = 'disponible';
  }
    mostrarInformacion() {
        
        console.log(`Título: ${this.titulo}, Autor: ${this.autor}, resumen: ${this.resumen} Año de Publicación: ${this.anioPublicacion} Precio: ${this.precio}`);

    }

    prestar() {
        if (this.estado === 'disponible') {
            this.estado = 'prestado';
            console.log(`El libro "${this.titulo}" ha sido prestado.`);
        } else {
            console.log(`El libro "${this.titulo}" no está disponible para préstamo.`);
        }
    }
}
// Ejemplo de uso
class libro extends producto {
    constructor(titulo, autor, resumen, anioPublicacion, precio) {
        super(titulo, autor, resumen, anioPublicacion, precio);
    }

    resumen() {
        console.log(`${this.titulo} - ${this.autor}: ${this.resumen}`);
    };
}
// Ejemplo de uso
const libro1 = new libro("El Principito", "Antoine de Saint-Exupéry", "Un joven príncipe explora el universo y aprende lecciones sobre la vida.", 1943, 10);
libro1.mostrarInformacion(); // Título: El Principito, Autor: Antoine de Saint-Exupéry, resumen: Un joven príncipe explora el universo y aprende lecciones sobre la vida. Año de Publicación: 1943 Precio: 10
libro1.prestar(); // El libro "El Principito" ha sido prestado
libro1.resumen(); // El Principito - Antoine de Saint-Exupéry: Un joven príncipe explora el universo y aprende lecciones sobre la vida.
libro1.prest