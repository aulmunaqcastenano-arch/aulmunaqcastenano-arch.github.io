// Estilo global
document.body.style.backgroundColor = "";
document.body.style.margin = "0";
document.body.style.fontFamily = "monospace";
document.body.style.overflow = "hidden";

// Crear título
const titulo = document.createElement("h1");
titulo.innerText = "🔴 Sistema de Vigilancia - Cámaras en Vivo";
titulo.style.color = "red";
titulo.style.textAlign = "center";
titulo.style.margin = "20px 0";
document.body.appendChild(titulo);

// Contenedor principal
const grid = document.createElement("div");
grid.style.display = "grid";
grid.style.gridTemplateColumns = "repeat(3, 1fr)";
grid.style.gap = "10px";
grid.style.padding = "10px";
document.body.appendChild(grid);

// Crear múltiples cámaras
const numCamaras = 6;

for (let i = 1; i <= numCamaras; i++) {
  const camDiv = document.createElement("div");
  camDiv.style.border = "3px solid red";
  camDiv.style.borderRadius = "10px";
  camDiv.style.position = "relative";
  camDiv.style.overflow = "hidden";
  camDiv.style.boxShadow = "0 0 20px red";

  const etiqueta = document.createElement("div");
  etiqueta.innerText = `CAM-${i} [LIVE]`;
  etiqueta.style.position = "absolute";
  etiqueta.style.top = "5px";
  etiqueta.style.left = "10px";
  etiqueta.style.color = "lime";
  etiqueta.style.fontSize = "14px";
  etiqueta.style.backgroundColor = "rgba(34, 124, 20, 0.17)";
  etiqueta.style.padding = "2px 6px";
  etiqueta.style.borderRadius = "4px";
  etiqueta.style.zIndex = "10";

  const video = document.createElement("video");
  video.autoplay = true;
  video.muted = true;
  video.style.width = "100%";
  video.style.transform = "scaleX(-1)"; // efecto espejo
  video.style.filter = "grayscale(100%) contrast(1.2) brightness(0.9)";
  video.style.opacity = "0.95";

  camDiv.appendChild(etiqueta);
  camDiv.appendChild(video);
  grid.appendChild(camDiv);
}

// Activar cámara (la misma en todos los monitores)
async function iniciarCamara() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    const videos = document.querySelectorAll("video");
    videos.forEach(video => {
      video.srcObject = stream;
    });
  } catch (error) {
    alert("No se pudo acceder a la cámara: " + error.message);
  }
}

iniciarCamara();
