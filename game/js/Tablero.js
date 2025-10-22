/* 
Se va a encargar de representar el modelo del tablero de juego, su nombre 
empieza por una T mayúscula para identificar que es una clase y no una variable
*/
class Tablero {
    constructor() {
        this.columnas = ColumasFilas[0] || 10;
        this.filas = ColumasFilas[1] || 20;
        this.lado_celda = 31;
        this.ancho = this.columnas * this.lado_celda;
        this.alto = this.filas * this.lado_celda;
        this.posición = createVector(
            MARGEN_TABLERO,
            MARGEN_TABLERO + 2*this.lado_celda
        );
        /* 
        minosAlmacenados es la variable que se encargará de representar los minos 
        almacenados en el tablero
        */
        this.minosAlmacenados = [];
        for (let fila = 0; fila < this.filas; fila++) {
            this.minosAlmacenados[fila] = [];
            for (let columna = 0; columna < this.columnas; columna++) {
                this.minosAlmacenados[fila][columna] = "";
            }
        }
    }
    set almacenarMino(tetrimino) {
        for (const pmino of tetrimino.mapaTablero) {
            if (pmino.y < 0) {
                //Juego términado
                StopMusic();
                start = false;
                gCopyScore = Score;
                tablero = new Tablero();
                tetrimino = new Tetrimino();
                backToNormality();
                gName = true;
                break;
            }
            this.minosAlmacenados[pmino.x][pmino.y] = tetrimino.nombre;
            holded = true;
        }
        this.buscarLineasHorizontalesBorrar();
    }

    buscarLineasHorizontalesBorrar() {
        let lineas = [];
        for (let fila = this.filas - 1; fila >= 0; fila--) {
            let agregar = true;
            for (let columna = 0; columna < this.columnas; columna++) {
                if (!this.minosAlmacenados[columna][fila]) {
                    agregar = false;
                    break;
                }
            }
            if (agregar) {
            lineas.push(fila);
            }
        }
        this.borrarLíneasHorizontales(lineas);
    }

    buscarTodasLasLineas() {
        let lineas = [];
        for (let fila = 0; fila < this.filas; fila++) {
            let tieneContenido = false;
            for (let columna = 0; columna < this.columnas; columna++) {
                if (this.minosAlmacenados[columna][fila]) {
                    tieneContenido = true;
                    break;
                }
            }
            if (tieneContenido) {
                lineas.push(fila);
            }
        }
        this.borrarLíneasHorizontales(lineas);
    }

    borrarLíneasHorizontales(lineas) {
        lineas_hechas += lineas.length;
        for (const linea of lineas) {
            for (let fila = linea; fila > 0; fila--) {
                for (let columna = 0; columna < this.columnas; columna++) {
                    this.minosAlmacenados[columna][fila] = this.minosAlmacenados[columna][fila - 1];
                    
                }
            }
            for (let columna = 0; columna < this.columnas; columna++) {
                this.minosAlmacenados[columna][0] = ""; // Borra la fila superior
            }
        }
    }
    

    /* 
    La coordenada es una transformación no lineal donde se aplica un
    escalamiento (multiplicación) para el ajuste de las medidas y una
traslación (suma) para el ajuste de las posiciones.
    En este caso, no usaremos rotaciones, no se necesita.
    */
    coordenada(x, y) {
        return createVector(x, y).mult(this.lado_celda).add(this.posición);
    }

    /* 
        Se encargará de procesamiento lógico para el dibujado 
    de este elemento 
    */
    dibujar() {
        push();
        noStroke();
        for (let columna = 0; columna < this.columnas; columna++) {
            for (let fila = 0; fila < this.filas; fila++) {
                if (Level === 3) {
                    if ((columna + fila) % 2 == 0) {
                        fill("#001b33");
                    } else {
                        fill("#001d66");
                    }
                }
                if (Level === 4) {
                    if ((columna + fila) % 2 == 0) {
                        fill("#004a00");
                    } else {
                        fill("#003300");
                    }
                }
                if (Level === 5) {
                    if ((columna + fila) % 2 == 0) {
                        fill("#8c7a5e");
                    } else {
                        fill("#7b694f");
                    }
                }
                if (Level === 6) {
                    if ((columna + fila) % 2 == 0) {
                        fill("#600000");
                    } else {
                        fill("#520000");
                    }
                }
                if (Level === 7) {
                    if ((columna + fila) % 2 == 0) {
                        fill("#525200");
                    } else {
                        fill("#3d3d00");
                    }
                }
                if (Level === 8) {
                    fill("black")
                }
                if (Level === 9){
                    fill("white");
                } else {
                    fill("#090404")
                }
                let c = this.coordenada(columna, fila);
                rect(c.x, c.y, this.lado_celda);
            }
        }
        pop();
        this.dibujarMinosAlmacenados();
    }

    dibujarMinosAlmacenados() {
        push();
        for (let columna = 0; columna < this.columnas; columna++) {
            for (let fila = 0; fila < this.filas; fila++) {
                let nombreMino = this.minosAlmacenados[columna][fila];
                if (nombreMino) {
                    fill(tetriminosBase[nombreMino].color);
                    Tetrimino.dibujarMino(this.coordenada(columna, fila));
            }
            }
        }
        pop();
    }
}