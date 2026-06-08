// Variáveis de Controle
let faseAtual = 0;
let teclasDigitadas = "";
const palavraChave = "janus";
const sequenciaCliquesCorreta = ["esq", "dir", "esq"];
let cliquesAtuais = [];
let aguardandoEspaco = false;
let timerEspaco;

// Variáveis de Touch para Mobile
let timerToqueLongo;
let toqueLongoAtivo = false;

// Neutraliza o menu de opções nativo do navegador
document.addEventListener('contextmenu', evento => evento.preventDefault());

// Detector básico se é mobile/touch
const isTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);

function resetarEnigma() {
    if (faseAtual > 0) {
        setTimeout(() => {
            document.body.classList.remove("erro-ativo");
        }, 500);
    }
    faseAtual = 0;
    teclasDigitadas = "";
    cliquesAtuais = [];
    aguardandoEspaco = false;
    clearTimeout(timerEspaco);
    clearTimeout(timerToqueLongo);
    
    document.getElementById("ponto-1").classList.remove("ativo");
    document.getElementById("ponto-2").classList.remove("ativo");
    document.getElementById("ponto-3").classList.remove("ativo");
    console.log("SISTEMA RESETADO.");
}

// ---------------------------------------------------------
// FASE 1: (PC = Keylogger) e FASE 3: (PC = Espaço)
// ---------------------------------------------------------
document.addEventListener("keydown", function(evento) {
    if (isTouch) return; // Ignora se for celular
    const tecla = evento.key.toLowerCase();

    if (faseAtual === 0) {
        if (tecla.length === 1) {
            teclasDigitadas += tecla;
            if (teclasDigitadas.length > palavraChave.length) teclasDigitadas = teclasDigitadas.slice(-palavraChave.length);
            if (teclasDigitadas === palavraChave) completarFase1();
        }
    } else if (faseAtual === 2 && aguardandoEspaco) {
        if (tecla === " ") {
            completarFase3();
        } else {
            resetarEnigma();
        }
    } else {
        resetarEnigma();
    }
});

// ---------------------------------------------------------
// FASE 1 MOBILE: Toque Longo de 3 Segundos no Centro
// ---------------------------------------------------------
const areaLogo = document.getElementById("area-duplo-clique");

areaLogo.addEventListener("touchstart", function(evento) {
    if (faseAtual === 0) {
        toqueLongoAtivo = true;
        timerToqueLongo = setTimeout(() => {
            if (toqueLongoAtivo) completarFase1();
        }, 2000);
    }
});

areaLogo.addEventListener("touchend", function(evento) {
    toqueLongoAtivo = false;
    clearTimeout(timerToqueLongo);
});

function completarFase1() {
    faseAtual = 1;
    document.getElementById("ponto-1").classList.add("ativo");
    console.log("FASE 1 COMPLETADA");
}

// ---------------------------------------------------------
// FASE 2: CLIQUES/TOQUES NOS CANTOS (Funciona PC e Mobile)
// ---------------------------------------------------------
function registrarClique(local) {
    if (faseAtual === 1) {
        cliquesAtuais.push(local);
        let cliqueIndex = cliquesAtuais.length - 1;
        
        if (cliquesAtuais[cliqueIndex] !== sequenciaCliquesCorreta[cliqueIndex]) {
            resetarEnigma();
            return;
        }

        if (cliquesAtuais.length === sequenciaCliquesCorreta.length) {
            faseAtual = 2;
            document.getElementById("ponto-2").classList.add("ativo");
            console.log("FASE 2 COMPLETADA");
        }
    } else {
        resetarEnigma();
    }
}

// ---------------------------------------------------------
// FASE 3: PC (Duplo Clique) e MOBILE (Toque com 2 Dedos)
// ---------------------------------------------------------

// Rota PC
areaLogo.addEventListener("dblclick", function() {
    if (isTouch) return;
    if (faseAtual === 2) {
        aguardandoEspaco = true;
        timerEspaco = setTimeout(() => {
            if (faseAtual !== 3) resetarEnigma();
        }, 1500); 
    } else {
        resetarEnigma();
    }
});

// Rota Mobile: Toque com dois dedos em qualquer lugar da tela
document.addEventListener("touchstart", function(evento) {
    if (faseAtual === 2) {
        // Se a tela detectar 2 ou mais dedos tocando simultaneamente
        if (evento.touches.length >= 2) {
            completarFase3();
        }
    }
});

function completarFase3() {
    faseAtual = 3;
    document.getElementById("ponto-3").classList.add("ativo");
    
    // Pede ao navegador para esconder todas as barras e assumir o monitor
    // Nota: O navegador pode pedir uma confirmação ao usuário ("Permitir tela cheia?")
    document.documentElement.requestFullscreen().catch(e => {
        console.log("Tela cheia bloqueada pelo navegador, seguindo normalmente.");
    });

    setTimeout(() => {
        window.location.href = "leitor.php"; 
    }, 1500);
}