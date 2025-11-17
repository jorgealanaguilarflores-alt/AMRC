const canciones = [
    {
        titulo: "I'm Glad There Is You - Julie London",
        archivo: "cancion1.mp3",
        mensaje:" ¿¿¿¿¿LETRAS?????",
        mensaje2:"Nah, mi preciosa, no necesito una letra para decir lo que siento, prefiero hacerlo yo mismo. Amorcito de mi vidaaaa, cada día que podemos estar juntos, realmente es mucho para mi, no te imaginas lo mucho que significa para mi reirnos juntos, hacernos bromas, comer lo que sea juntos, hacer cosas locas, pero que en realidad amoooo hacerlas y es que tus risas, tus abrazos, cuando te pones celosita o te enojas, todo eso, hasta lo más pequeñititito, me recuerda a ti, toooodo sin excepciones ni algún límite (no hay limites), me recuerda lo afortunado que soy de tenerte, lo afortunado que soy de estar con mi bella y preciosa cachetoncita. No hay palabras suficientes para describir lo que significas para mí no existe algo más poderoso que un TE AMO, no existe alguien mejor que tú, no existe ese nivel de mujer que tienes, y es que tú mi cachetoncita, ERES UN 1000000000000000000, perdon eh quise decir un INFINITO, y aunque suene cursi, cada momento que tengo contigo es el mejor momento que podré tener en mi vida. FELICES 13 MESES MI PRECIOSA ESTRELLITA AZUL",
        
        foto: "AMRC.jpeg"
    },
    {
        titulo: "Woman - John Lennon   (MY WOMAN - MICHELLE CATALÁN)",
        archivo: "WOMAN.mp3",
        mensaje: "P.D: TE AMO DE AQUÍ AL INFINITO Y MÁS ALLÁ",
        mensaje2: "CON TODO MI AMOR... TU RICITOS DE ORO",
        foto: "MICH.mp4"
    }
];

let indice = 0;
let isPlaying = false;

const coverImg = document.getElementById("coverImg");
const coverVideo = document.getElementById("coverVideo");
const titulo = document.getElementById("song-title");
const mensaje = document.getElementById("mensaje");
const mensaje2 = document.getElementById("mensaje2");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progress = document.getElementById("progress");

let audio = new Audio(canciones[indice].archivo);

function cargarCancion(i){
    const cancion = canciones[i];

    // Video o imagen
    if(cancion.foto.endsWith(".mp4")){
        coverVideo.src = cancion.foto;
        coverVideo.style.display = "block";
        coverImg.style.display = "none";
        coverVideo.muted = true;
        coverVideo.play();
    } else {
        coverImg.src = cancion.foto;
        coverImg.style.display = "block";
        coverVideo.style.display = "none";
        coverVideo.pause();
    }

    // Audio independiente
    audio.src = cancion.archivo;
    if(isPlaying) audio.play();

    // Mensajes
    titulo.textContent = cancion.titulo;
    mensaje.textContent = cancion.mensaje;
    mensaje2.textContent = cancion.mensaje2;
    progress.style.width = "0%";
}

function playPause(){
    if(isPlaying){
        audio.pause();
        playBtn.textContent = "▶️";
    } else {
        audio.play();
        playBtn.textContent = "❚❚";
    }
    isPlaying = !isPlaying;
}

function prevSong(){
    indice = (indice - 1 + canciones.length) % canciones.length;
    cargarCancion(indice);
}

function nextSong(){
    indice = (indice + 1) % canciones.length;
    cargarCancion(indice);
}

audio.addEventListener("timeupdate", ()=>{
    const porcentaje = (audio.currentTime / audio.duration) * 100;
    progress.style.width = porcentaje + "%";
});

playBtn.addEventListener("click", playPause);
prevBtn.addEventListener("click", prevSong);
nextBtn.addEventListener("click", nextSong);

cargarCancion(indice);
