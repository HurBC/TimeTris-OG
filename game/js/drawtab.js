const MARGEN_TABLERO = 110;
const DISPLAY_GLOBAL_WIDTH = 200;
let regulador_velocidad_teclas = 0;
let regulador_de_caida = 0;
let lineas_hechas = 0;
let Score = 0;
let ScoreSumn = 1;
let gCopyScore = 0;
let Level = 1;
let SubirNivel = 5;
let ColorsBack = [
    [`linear-gradient(152deg, #008eea 0%, #0026e9 35%, #25f4e9 100%)`],
    [`linear-gradient(152deg, #008f21 0%, #008f6f 35%, #219900 100%)`],
    ['linear-gradient(135deg, #FDF6E3 0%, #F8E9D6 100%)'],
    [`linear-gradient(152deg, #d30000 0%, #f37600 35%, #ff0080 100%)`],
    [`linear-gradient(152deg, #f4f500 0%, #ffff20 35%, #74f400 100%)`],
    [`#000`],
    [`#fff`],
    [`#0f380f`],
    [`linear-gradient(152deg, #ffff89 0%, #ffcc50 35%, #ff9800 100%)`],
]
let colorChoiced = 7;
let start = false;
let Music, Music2, Music3, Music4, Music5;
let musicPlayed = false;
let Blib;
let SpaceSound;
let ClearLineSound;
let levelUpTimer = 0;
let hold;
let holded = true;
let cooldown = false;
const levelUpDuration = 3000;
let caida = 600;
let caidaDiv = 2;
let ColumasFilas = [10, 20];
let myFont;
let PopUp = true;
let invControls = false;
let ClearS;
let ClearActivate = false;
let what = false;
let x;
let copyScor;
let Names = ['', '', '', '', '', '', '', '', '', ''];
let globalScores = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
let inputActivate = false;
let inputName = '';
let gName = false;
let TNS;
let TimeSTOP = false;

/* 
Generación de fondo dinámico
*/
let angulo_fondo = Math.random() * 360
let tono_fondo = Math.random() * 
setInterval(() => {
    colorSelected = colorChoiced
    document.body.style.background = ColorsBack[colorSelected]
    angulo_fondo += Math.random()
    tono_fondo += Math.random()
}, 20);

/* 
Dificultad, hacer caer las piezas cada determinada cantidad de tiempo,
simulando una especie de gravedad, esto se hace fácilmente con un setInterval
*/
setInterval(() => {
    if (start === true && TimeSTOP === false) {
        if (millis() - regulador_de_caida < caida) {
            return
        }
        regulador_de_caida = millis()
        tetrimino.moverAbajo()
    }
}, 0);

function preload() {
    myFont = loadFont('../font/Tetris.ttf');
    soundFormats('mp3', 'wav');
    Music = loadSound('sound/TetrisClassic.mp3');
    Music2 = loadSound('sound/TetrisMusic2.mp3');
    Music3 = loadSound('sound/NightCall.wav');
    Music4 = loadSound('sound/Hydrogen.wav');
    Music5 = loadSound('sound/Final.wav');
    Blib = loadSound('sound/blipSelect.wav');
    SpaceSound = loadSound('sound/space.wav');
    ClearLineSound = loadSound('sound/ClearLine.wav');
}

/* 
La función setup es nativa de p5.js
y sirve para ajustar las propiedades iniciales de nuestros objetos 
y variables
*/
function setup() {
    createCanvas(windowWidth, windowHeight); //crea un canvas
    /* 
    VARIABLES GLOBALES
    es importante que no le pongan let, ni var, ni const a las siguientes 
    variables. Para que puedan ser identificadas como globales
    */
    tablero = new Tablero()
    crearMapeoBaseTetriminos()
    tetrimino = new Tetrimino()
    resizeCanvas(
        tablero.ancho + 2 * MARGEN_TABLERO + DISPLAY_GLOBAL_WIDTH,
        tablero.alto + 2 * MARGEN_TABLERO + 2*tablero.lado_celda
    )
    textFont(myFont);
}

/* 
La función draw es nativa de p5.js
y sirve para dar instrucciones precisas de dibujo sobre el canvas
*/
function draw() {
    clear()
    dibuajarPuntajeScoreLevel()
    displayGlobal()
    dibujarHold()
    displayClear()
    tablero.dibujar()
    tetrimino.dibujar()
    keyEventsTetris()
    dibujarPopUp()
    guardarNombre()
    if (levelUpTimer > 0) {
        fill(255, 0, 0)
        rect(50, 50, 200, 100)

        fill(255)
        textSize(40)
        textAlign(CENTER, CENTER)
        text("Level UP", 150, 100);
        
        fill(255)
        textSize(35)
        textAlign(CENTER, CENTER)
        text(x, 260, 200);
    }
    if (lineas_hechas >= SubirNivel) {
        Level++;
        if (Level % 2 == 0) {
            caida = caida / caidaDiv;
        }
        SubirNivel *= 1.8;
        changeMusic();
        if (Level >= 3) {
            colorChoiced = (Level - 3);
            console.log(colorChoiced);
            crearMapeoBaseTetriminos();
            Mejoras();
        }
        levelUpTimer = levelUpDuration
    }
    if (levelUpTimer > 0) {
        levelUpTimer -= deltaTime;
        if (levelUpTimer < 0) {
            levelUpTimer = 0
        }
    }
    if (keyIsPressed && key === 's' && !gName) {
        startGame();
    }
}

function dibuajarPuntajeScoreLevel() {
    fill(0, 0, 0, 0);
    rect(0, 170, 100, 80);
    push();
    textSize(20);
    strokeWeight(2);
    stroke("black");
    fill("white");
    textAlign(LEFT, TOP); // Ajuste agregado

    text(
        "Líneas: \n" + lineas_hechas,
        tablero.posición.x - tablero.ancho / 2 + 60, // Ajuste agregado
        tablero.posición.y + tablero.lado_celda / 2.5// Ajuste agregado
    );
    pop();

    fill(0, 0, 0, 0);
    rect(0, tablero.posición.y + tablero.lado_celda * 3, 100, 80);
    push();
    textSize(20);
    strokeWeight(2);
    stroke("black");
    fill("white");
    textAlign(LEFT, TOP); // Ajuste agregado

    text(
        "Score: \n" + Score,
        tablero.posición.x - tablero.ancho / 2 + 60, // Ajuste agregado
        tablero.posición.y + tablero.lado_celda * 3.5 // Ajuste agregado
    );
    pop();

    fill(0, 0, 0, 0);
    rect(0, tablero.posición.y + tablero.lado_celda * 6, 100, 80);
    push();
    textSize(20);
    strokeWeight(2);
    stroke("black");
    fill("white");
    textAlign(LEFT, TOP); // Ajuste agregado
    text(
        "Level: \n" + Level,
        tablero.posición.x - tablero.ancho / 2 + 60, // Ajuste agregado
        tablero.posición.y + tablero.lado_celda * 6.5// Ajuste agregado
    );
    pop();
}

function displayGlobal() {
    var number = 1;
    var mBotton = 45;
    var mLeft = 1.39;
    var temp;
    var tempN;
    fill(0, 0, 0, 0)
    rect(
        tablero.posición.x + tablero.ancho + 40, // Coordenada x
        tablero.posición.y, // Coordenada y
        200, // Ancho
        400 // Alto
    );
    fill(255);
    push();
    textSize(20);
    textAlign(CENTER, CENTER);
    text('GLobal Score', tablero.posición.x + tablero.ancho * 1.45, tablero.posición.y + 20)
    for (var i = 0; i < globalScores.length - 1; i++) {
        if (globalScores[i] < globalScores[i + 1]) {
            temp = globalScores[i]; 
            tempN = Names[i]
            globalScores[i] = globalScores[i + 1];
            globalScores[i + 1] = temp;
            Names[i] = Names[i + 1];
            Names[i + 1] = tempN;
        }
        if (TNS) {
            if (TNS[0] > globalScores[i]) {
                globalScores.splice(i, 0, TNS[0]);
                globalScores.pop();
                Names.splice(i, 0, TNS[1]);
                Names.pop();
                TNS = undefined;
                break;
            }
        }
    }
    for (var i = 0; i < 10; i++) {
        let dd = str(number)
        if (dd.length === 2) {
            mLeft -= 0.02;
        }
        text(number + '.- ' + Names[i].substring(0, 3) + '  ' + globalScores[i], tablero.posición.x + tablero.ancho * mLeft , tablero.posición.y + mBotton)
        number++;
        mBotton = mBotton + 35;
    }
    pop();
}

function displayClear() {
    if (Score >= 500 || copyScor >= 500) {
        ClearS = 'Ready'
        ClearActivate = true;
    } else if (Score < 500  || copyScor < 500) {
        ClearS = 'off'
        ClearActivate = false;
    }
    fill(255)
    textSize(20)
    textAlign(CENTER, CENTER)
    text("Clear:\n" + ClearS, 45, 470)
}

function mostrarTexto(texto, duracion) {
    fill(255);
    textSize(20);
    textAlign(CENTER, CENTER);
    text(texto, 45, 470);
    
    setTimeout(function() {
      // Desvanecer el texto después de la duración especificada
      fill(0); // Cambiar el color de relleno al color de fondo para "borrar" el texto
      rect(0, 0, width, height); // Dibujar un rectángulo del tamaño de la pantalla para "borrar" el texto
    }, duracion);
}

function guardarNombre() {
    if (gName) {
        inputActivate = true;
        fill(colorChoiced);
        rect(tablero.posición.x / 4, tablero.posición.y * 2.25, tablero.ancho * 1.5, 100 * 1.5)
        fill(255);
        textAlign(CENTER, CENTER)
        text('Elije 3 caracteres:', tablero.posición.x * 2.5, tablero.posición.y * 2.4)
        textSize(30)
        text(inputName.substring(0, 3), tablero.posición.x * 2.5, tablero.posición.y * 2.79)
    }
}

function dibujarHold() {
    // ...
    if (hold) {
        push();
        translate(-100, tablero.posición.y + tablero.lado_celda * 9 + 40);
        scale(0.5); // Escala la pieza para que quepa en el espacio del hold
        hold.posición = createVector(int(tablero.columnas / 2), -1);
        hold.dibujar();
        pop();
    }
    // ...
}

function dibujarPopUp() {
    if (!start && PopUp) {
        fill('black');
        rect(tablero.posición.x, windowHeight / 2.4, tablero.ancho, 100);
        fill(255, 255, 255);
        noStroke();
        textSize(20);
        textAlign(CENTER, CENTER);
        text('Presiona la tecla S \n para jugar', 262, 450);
        stroke('black');
    } else {
        text('')
    }
}

function changeMusic() {
    if (Level === 3) {
        Music.stop()
        Music2.play()
    }
    if (Level === 5) {
        Music2.stop()
        Music3.play()
    }
    if (Level === 6) {
        Music3.stop()
        Music4.play()
    }
    if (Level === 8) {
        Music4.stop()
        Music5.play()
    }
}

function startGame() {
    start = true
    PopUp = false
    if (!musicPlayed) {
        Music.loop()
        musicPlayed = true
    }
}

function Holder() {
    if (holded) {
        if (!hold) {
            hold = tetrimino
            tetrimino = new Tetrimino()
            holded = false
        } else {
            newHold = tetrimino
            tetrimino = hold
            tetrimino.posición = createVector(int(tablero.columnas / 2), -1);
            hold = newHold
            holded = false
        }
    }
}

function resetCooldown() {
    cooldown = false
}

let límite_regulador_velocidad_teclas = 60

function keyEventsTetris() {
    if (millis() - regulador_velocidad_teclas < límite_regulador_velocidad_teclas) {
        return
    }
    límite_regulador_velocidad_teclas = 60
    regulador_velocidad_teclas = millis()
    if ( start === true) {
        if (keyIsDown(RIGHT_ARROW)) {
            if (!invControls) {
                tetrimino.moverDerecha()
                regulador_de_caida = millis()
                if (Level < 3) {
                    Blib.play()
                }
            } else {
                tetrimino.moverIzquierda()
                regulador_de_caida = millis()
                if (Level < 3) {
                    Blib.play()
                }
            }
        }
        if (keyIsDown(LEFT_ARROW)) {
            if (!invControls) {
                tetrimino.moverIzquierda()
                regulador_de_caida = millis()
                if (Level < 3) {
                    Blib.play()
                }
            } else {
                tetrimino.moverDerecha()
                regulador_de_caida = millis()
                if (Level < 3) {
                    Blib.play()
                }
            }
        }
        if (keyIsDown(DOWN_ARROW)) {
            tetrimino.moverAbajo()
            regulador_de_caida = millis()
            Score = Score + ScoreSumn;
            if (Level < 3) {
                Blib.play()
            }
        }
        if (keyIsDown(UP_ARROW)) {
            límite_regulador_velocidad_teclas = 150
            tetrimino.girar()
            regulador_de_caida = millis()
        }
        if (keyIsDown(32)) {
            límite_regulador_velocidad_teclas = 150
            tetrimino.ponerEnElFondo()
            regulador_de_caida = millis()
            if (Level < 3) {
                SpaceSound.play()
            }
        }
        if (keyIsDown(67) && !cooldown) {
            Holder()
            cooldown = true
            setTimeout(resetCooldown, 500)
        }
    }
}

function keyPressed() {
    if (inputActivate) {
        if (keyCode === ENTER) {
            for (var i = 0; i < globalScores.length; i++) {
                if (globalScores[i] === 0) {
                    globalScores[i] = gCopyScore;
                    Names[i] = inputName;
                    break;
                } else {
                    TNS = [gCopyScore, inputName];
                    break;
                }
            }
            inputName = '';
            gName = false;
            inputActivate = false;
        } else {
            inputName += key;
        }
    }
    if (keyIsDown(88)) {
        if (ClearActivate) {
            Score -= 500;
            tablero.buscarTodasLasLineas();
        } else {
            mostrarTexto('Puntaje insuficiente', 3000);
        }
    }
}