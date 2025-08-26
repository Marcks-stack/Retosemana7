
class Producto {
    constructor(nombre, precio, stock) {
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }

    vender(cantidad) {
        if (cantidad <= this.stock) {
            this.stock -= cantidad;
            console.log(`Se vendieron ${cantidad} unidades de ${this.nombre}.
            stock restante: ${this.stock}`)
        } else {
    console.log(`No hay suficiente stock de ${this.nombre}`);
}

}
}
//ejemplo de uso 
const producto1 = new Producto("Laptop", 1500, 10);
producto1.vender(3); // Se vendieron 3 unidades de Laptop. Stock restante
disponible : (7)
