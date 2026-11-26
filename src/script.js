const cartas = [
    ["El Jira", "jira.png"], ["Holding", "holding.png"], ["La Documentación", "documentacion.png"],
    ["La Plataforma", "plataforma.png"], ["El Bug", "bug.png"], ["El ChatBot", "chatbot.png"],
    ["Blue", "blue.png"], ["El ProductOwner", "productOwner.png"], ["El ScrumMaster", "scrum_master.png"],
    ["El Andromeda", "andromeda.png"], ["La Review", "review.png"], ["La Daily", "daily.png"],
    ["La Deuda Técnica", "dt.png"], ["El Desarrollador", "desarrollador.png"], ["Las Derivaciones", "derivaciones.png"],
    ["Los TyC", "tyc.png"], ["La Instalación", "instalacion.png"], ["El Despliegue", "despliegue.png"],
    ["Producción", "produccion.png"], ["La Program Manager", "program_manager.png"], ["El App Owner", "appowner.png"],
    ["El Release Manager", "releasemanager.png"], ["El What if", "whatif.png"], ["La PR", "pr.png"],
    ["El Rapid prototyping", "rappidprototyping.png"], ["Conversa", "conversa.png"], ["OpenAI", "openai.png"],
    ["El modelo", "modelo.png"], ["El figma", "figma.png"], ["El becario", "becario.png"],
    ["El Team UX", "teamUX.png"], ["La Usabilidad", "usabilidad.png"], ["El Funcional", "funcional.png"],
    ["La Personalidad", "personalidad.png"], ["Blue Voz", "blue_voz.png"], ["El Avatar", "avatar.png"],
    ["El Product Designer", "productDesigner.png"], ["El Monolito", "monolito.png"], ["El Warrom", "warrom.png"],
    ["Las Entradillas", "entradillas.png"]
].map(([nombre, imagen]) => ({ nombre, imagen }));

console.log(cartas.length);

function mezclarBaraja(baraja) {
    const copia = [...baraja];

    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }

    return copia;
}

const barajaBarajada = mezclarBaraja(cartas);
let indiceCarta = -1;

function mostrarCarta(carta) {
    const mazo = document.getElementById("mazo");
    mazo.replaceChildren();

    const imagen = document.createElement("img");
    imagen.className = "carta-barajada";
    imagen.src = `src/img/${carta.imagen}`;
    imagen.alt = carta.nombre;
    imagen.title = carta.nombre;
    mazo.appendChild(imagen);
}

function mostrarCartasRestantes() {
    const lista = document.getElementById("lista-cartas-restantes");
    const contador = document.getElementById("contador-restantes");
    const restantes = barajaBarajada.slice(indiceCarta + 1);

    lista.replaceChildren();
    contador.textContent = `(${restantes.length})`;

    const desplazamientoPorCarta = Math.min(0.8, lista.clientWidth * 0.003);
    const profundidadPila = desplazamientoPorCarta * Math.max(restantes.length - 1, 0);

    restantes.forEach((carta, indice) => {
        const imagen = document.createElement("img");
        imagen.className = "carta-restante";
        imagen.src = "src/img/back_cover.png";
        imagen.alt = "Carta oculta";
        imagen.style.setProperty("--desplazamiento", `${desplazamientoPorCarta * indice}px`);
        imagen.style.setProperty("--profundidad-pila", `${profundidadPila}px`);
        imagen.style.zIndex = String(restantes.length - indice);
        lista.appendChild(imagen);
    });
}

const botonBarajar = document.getElementById("btn-barajar");

mostrarCartasRestantes();

botonBarajar.addEventListener("click", () => {
    if (indiceCarta >= barajaBarajada.length - 1) {
        return;
    }

    indiceCarta += 1;
    mostrarCarta(barajaBarajada[indiceCarta]);
    mostrarCartasRestantes();

    if (indiceCarta === barajaBarajada.length - 1) {
        botonBarajar.disabled = true;
        botonBarajar.textContent = "Fin de la baraja";
    }
});
