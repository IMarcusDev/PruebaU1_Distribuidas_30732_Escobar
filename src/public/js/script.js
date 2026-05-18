const socket = io();

const alertMap = {
  Incendio: "incendio",
  Médica: "medica",
  Seguridad: "seguridad",
  Evacuación: "evacuacion",
  General: "general",
  Sismos: "sismos",
};

function obtenerCookie(nombre) {
  const listaCookies = document.cookie.split("; ");
  const cookieEncontrada = listaCookies.find((c) => c.startsWith(nombre + "="));
  return cookieEncontrada ? cookieEncontrada.split("=")[1] : null;
}

document.getElementById("usernameDisplay").textContent =
  obtenerCookie("username") || "Emisor";

function selectType(boton, tipo) {
  document.querySelectorAll(".alert-type-btn").forEach((b) =>
    b.classList.remove("selected")
  );
  boton.classList.add("selected");
  document.getElementById("alertType").value = tipo;
}

selectType(document.querySelector(".alert-type-btn"), "General");

function sendAlert() {
  const tipo = document.getElementById("alertType").value;
  const mensaje = document.getElementById("alertMessage").value.trim();
  socket.emit("alert", { type: tipo, message: mensaje });
  document.getElementById("alertMessage").value = "";
}

let contadorAlertas = 0;

socket.on("alert", (datos) => {
  const estadoVacio = document.getElementById("emptyState");
  if (estadoVacio) estadoVacio.remove();

  contadorAlertas++;

  document.getElementById("totalAlerts").textContent = contadorAlertas;

  const tipoAlert = alertMap[datos.type] || "general";

  const tarjeta = document.createElement("div");
  tarjeta.className = `alert-card tipo-${tipoAlert}`;
  tarjeta.innerHTML = `
    <div class="alert-card-header">
      <div class="alert-meta">
        <span class="alert-type-tag tipo-${tipoAlert}">${datos.type || "General"}</span>
        <span class="alert-sender">&#128100; ${datos.sender || "Desconocido"}</span>
      </div>
      <span class="alert-time">${datos.time || "--:--:--"}</span>
    </div>
    <div class="alert-message">${datos.message || "<em>Sin descripción</em>"}</div>
  `;

  document.getElementById("alertList").prepend(tarjeta);
});
