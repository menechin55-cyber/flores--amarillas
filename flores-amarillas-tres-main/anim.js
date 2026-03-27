// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "All this is no coincidence just, just, by my feel", time: 100 },
  { text: "just, just, by my feel", time: 100 },
  { text: "Whole world is different now from yesterday just, just, by my feel", time: 100 },
  { text: "just, just, by my feel When you called me", time: 100 },
  { text: "I became your flower", time: 150 },
  { text: "As if i had been waiting", time: 200},
  { text: "WE bloom until we ache", time: 230 },
  { text: "Maybe it´s the providence of the universe", time: 206},
  { text: "It just had to be that", time: 302},
  { text: "You know, I know", time:308 },
  { text: "You are me, and I am you", time: 420 },
  { text: "As much as my heart flutters, I´m worried", time: 404 },
  { text: "Destiny is jealous of us", time: 506 },
  { text: "Just like you, I´m so scared", time: 601 },
  { text: "When you see me, when you touch me", time: 650 },
  { text: "The universe has moved for us", time: 609 },
  { text: "There wasn´t even a little miss", time: 704 },
  { text: "Our happiness was planned", time: 780},
  { text: "Cause you love me, and i love you", time: 802 },
  { text: "You´are my penicillium", time: 1100 },
  { text: "The one who saved me", time: 1108 },
  { text: "My angel, my world", time: 1023 },
  { text: "I´m your calico cat", time: 1301 },
  { text: "Who came to meet you", time: 1307 },
  { text: "Love me now, touch me now", time: 1041 },
  { text: "Just let me love you", time: 1510 },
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