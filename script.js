document.addEventListener("DOMContentLoaded", () => {
  const instrumento = document.getElementById("instrumento");
  const medida = document.getElementById("medida");
  const enviarBtn = document.getElementById("enviarBtn");
  const tablaBody = document.querySelector("#tablaDatos tbody");

  // Cargar datos guardados
  let datos = JSON.parse(localStorage.getItem("instrumentos")) || [];

  function mostrarDatos() {
    tablaBody.innerHTML = "";
    datos.forEach(d => {
      const fila = `
        <tr>
          <td>${d.instrumento}</td>
          <td>${d.medida}</td>
          <td>${d.fecha}</td>
        </tr>`;
      tablaBody.innerHTML += fila;
    });
  }

  mostrarDatos();

  // Enviar dato
  enviarBtn.addEventListener("click", () => {
    if (medida.value === "") {
      alert("Ingrese una medida válida.");
      return;
    }

    const nuevoDato = {
      instrumento: instrumento.value,
      medida: medida.value,
      fecha: new Date().toLocaleString()
    };

    datos.push(nuevoDato);
    localStorage.setItem("instrumentos", JSON.stringify(datos));

    medida.value = "";
    mostrarDatos();
  });
});