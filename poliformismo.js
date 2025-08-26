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
            Stock restante: ${this.stock}`);
        } else {
            console.log(`No hay suficiente stock de ${this.nombre}`);
        }
        }
    }
    // child
    class Serie extends Producto {
        constructor(nombre, precio, stock, temporadas) {
            super(nombre, precio, stock);
            this.temporadas = temporadas;
        }

        mostrarEpisodios(numerotemporada, numeroepisodios) {
            const temporadaIndex = numerotemporada - 1;
            const episodioIndex  = numeroepisodios - 1;

            if (this.temporadas[temporadaIndex] && 
               this.temporadas[temporadaIndex].episodios[episodioIndex]) {
                const episodio = this.temporadas[temporadaIndex].episodios[episodioIndex];
                if (episodio.visto) {
                    episodio.visto = true;
                    console.log(`Has visto el episodio ${numeroepisodios} de la temporada ${numerotemporada} de ${this.nombre}`);
                } else {
                    console.log(`No has visto el episodio ${numeroepisodios} de la temporada ${numerotemporada} de ${this.nombre}`);
                }
            } else {
                console.log(`La temporada no existe o no tiene episodios.`);
            }
        }

        epiciodoPorVer() {
            let total = 0;
            for (let temporada of this.temporadas) {
                for (let episodio of temporada.episodios) {
                    if (!episodio.visto) total++; 
                }
            }
            return total;
        }
        vender(cantidad) {
            super.vender(cantidad);
            console.log(`episodios restantes por ver: ${this.epiciodoPorVer()}`);
        }


    }        
        
 // Ejemplo de uso
 const temporada = [
     {
         numero: 1,
         episodios: [
             { numero: 1, visto: false },
             { numero: 2, visto: true },
             { numero: 3, visto: false }
         ]
     },
     {
         numero: 2,
         episodios: [
             { numero: 1, visto: true },     
             { numero: 2, visto: true },
             { numero: 3, visto: false }
         ]
     }
 ];
const miSerie = new Serie("Mi Serie Favorita", 20, 100, temporada);
miSerie.mostrarEpisodios(1,1); 
miSerie.mostrarEpisodios(2,1);