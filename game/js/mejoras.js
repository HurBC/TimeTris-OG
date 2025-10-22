function Mejoras() {
    var Aleatorie = Math.floor(random(1, 5));
    var intervalID = null;
    var posCopy = null;
    var linCopy = lineas_hechas;
    var scorCopy = Score;
    var levCopy = Level;
    var colorCopy = colorChoiced

    if (Aleatorie === 1) {
        var NameUpgrade = 'Mas puntaje'
        x = NameUpgrade;
        console.log(x);
        if (ScoreSumn === 1) {
            ScoreSumn++;
        } else {
            ScoreSumn = ScoreSumn + 2;
        }
    }
    if (Aleatorie === 2) {
        var NameUpgrade = 'inverted controls';
        x = NameUpgrade;
        invControls = true;
        console.log(x);
    
        // Cancelar el intervalo anterior, si existe
        if (intervalID !== null) {
            clearInterval(intervalID);
        }
    
        intervalID = setInterval(function () {
            invControls = false;
            clearInterval(intervalID);
        }, 10000);
    }
    if (Aleatorie === 3 && Level > 3) {
        var NameUpgrade = generarCaracteresAleatorios(4);
        x = NameUpgrade;
        console.log(x);

        what = true;

        if (intervalID !== null) {
            clearInterval(intervalID);
        }

        intervalID = setInterval(function () {
            if (what === true) {
                lineas_hechas = linCopy;
                Level = levCopy;
                Score = scorCopy;
        
                if (intervalID !== null) {
                    clearInterval(intervalID);
                }
                what = false;
                clearInterval(intervalID)
            }
        }, 10000)

        setInterval(function () {
            if (what === true) {
                posCopy = tetrimino.posición
                Level = generarCaracteresAleatorios(4);
                lineas_hechas = generarCaracteresAleatorios(4);
                Score = generarCaracteresAleatorios(4);
                tetrimino = new Tetrimino();
                tetrimino.posición = posCopy
                colorChoiced = random([0,1,2,3,4,5,6])
                crearMapeoBaseTetriminos();
                tetrimino.moverDerecha();
                tetrimino.moverDerecha();
                tetrimino.moverIzquierda();
                tetrimino.moverIzquierda();
            }
        }, 50)
    }
    if (Aleatorie === 4){
        var NameUpgrade = 'Time STOP';
        x = NameUpgrade;

        colorChoiced = 8
        crearMapeoBaseTetriminos();

        TimeSTOP = true;

        setInterval(function () {
            if (TimeSTOP === true) {
                colorChoiced = colorCopy;
                crearMapeoBaseTetriminos();
                console.log('TimeSTOP is false');
                clearInterval();
                TimeSTOP = false;
            }
        }, 10000)
    }
}

function generarCaracteresAleatorios(cantidad) {
    const caracteres = "!@#$%^&*()-_+=[]{}|;:,.<>?";
    let resultado = "";
    for (let i = 0; i < cantidad; i++) {
        const indiceAzar = Math.floor(random(caracteres.length));
        const caracterAzar = caracteres.charAt(indiceAzar);
        resultado += caracterAzar;
    }
    return resultado;
}

function StopMusic() {
    musicPlayed = false;
    Music.stop();
    Music2.stop();
    Music3.stop();
    Music4.stop();
    Music5.stop();
}

function backToNormality() {
    ScoreSumn = 1;
    lineas_hechas = 0;
    Score = 0;
    Level = 1;
    SubirNivel = 5;
    PopUp = true;
    colorChoiced = 7;
    crearMapeoBaseTetriminos();
    hold = undefined;
    caida = 600;
    caidaDiv = 2;
    colorChoiced = 7
    holded = true;
    cooldown = false;
    PopUp = true;
    invControls = false;
}