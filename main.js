const barra = document.getElementById("barra");
const loadingText = document.getElementById("loading-text");

let progreso = 0;

const intervalo = setInterval(() => {
    if(progreso < 100) {
        progreso += 5;
        console.log(progreso);
        barra.style.width = `${progreso}%`;
    } else {
        loadingText.innerText = "CARGADO";
    }
    return;
}, 300);
