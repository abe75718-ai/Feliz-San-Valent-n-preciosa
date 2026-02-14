// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "En ti descubrí una conexión que va más allá de las palabras, ", time: 15 },
  { text: "un amor puro y verdadero que llegó a mi vida cuando menos lo esperaba, ", time: 18 },
  { text: "para transformarlo todo.", time: 27 },
  { text: "Desde que estás conmigo, ", time: 32 },
  { text: "cada instante tiene sentido.", time: 33 },
  { text: "cada latido pronuncia tu nombre", time: 41 },
  { text: "y cada día florece con tu luz.", time: 47 },
  { text: "Quiero caminar a tu lado por siempre", time: 54 },
  { text: "porque no existe otro destino que desee ", time: 59 },
  { text: "más que el de tus pasos junto a los míos.", time: 67 },
  { text: "Gracias por iluminar mis días,", time: 72 },
  { text: "por abrazar mi corazón", time: 78 },
  { text: "y llenarlo de una felicidad ", time: 83 },
  { text: "que jamás imaginé sentir.", time: 91 },
  { text: "Te amo con toda mi alma,", time: 97 },
  { text: "con cada parte de mi ser,", time: 104 },
  { text: "hoy y siempre.", time: 108 },
  { text: "Siempre tuyo,", time: 112 },
  { text: "Erick 💖", time: 116 },
  { text: "Disfruta la canción,", time: 120 },
  { text: "representa todo lo que", time: 124 },
  { text: "hacer contigo", time: 128 },
  { text: "nos esperan muchas cosas, preciosa 💖", time: 132 },
  
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);