const boton = document.getElementById("btn-tema");
const raiz = document.documentElement;

function aplicarTema(tema) {
  raiz.setAttribute("data-tema", tema);
  boton.textContent = tema === "claro" ? "🌙" : "☀️";
  localStorage.setItem("tema", tema);
}

// Al cargar la página, usa el tema guardado (o el oscuro por defecto)
aplicarTema(localStorage.getItem("tema") || "oscuro");

boton.addEventListener("click", () => {
  const actual = raiz.getAttribute("data-tema");
  aplicarTema(actual === "claro" ? "oscuro" : "claro");
});