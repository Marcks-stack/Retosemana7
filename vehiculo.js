class Vehiculo {
    constructor(marca, modelo, anio) {
        this.marca = marca;
        this.modelo = modelo;
        this.anio = anio;
        this.estado = 'detenido';
    }
    arrancar() {
        this.estado = 'en marcha';
        console.log(`El vehículo ${this.marca} ${this.modelo} ha arrancado.`);
    }

    detener() {
        this.estado = 'detenido';
        console.log(`El vehículo ${this.marca} ${this.modelo} se ha detenido.`);
    }




}
// Ejemplo de uso
const auto1 = new Vehiculo("Toyota", "Corolla", 2020);
auto1.arrancar(); 
auto1.detener(); // El vehículo Toyota Corolla se ha detenido.