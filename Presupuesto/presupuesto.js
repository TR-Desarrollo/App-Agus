function parseNumber(val) {
  val = val.replace(/\./g, "").replace(/,/g, ".");
  return parseFloat(val) || 0;
}

function updateTotal() {
  const base = parseNumber(document.getElementById("tarifaBase").value);
  const espera = parseNumber(
    document.getElementById("horasEspera").value
  );
  const peajes = parseNumber(
    document.getElementById("peajesCosto").value
  );
  const otros = parseNumber(
    document.getElementById("otrosCargos").value
  );
  const total = base + espera + peajes + otros;
  document.getElementById("total").value =
    total > 0
      ? total.toLocaleString("es-AR", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })
      : "";
}

function agregarViaje() {
  const tabla = document
    .getElementById("tabla-viajes")
    .getElementsByTagName("tbody")[0];
  const index = tabla.rows.length;
  const row = tabla.rows[0].cloneNode(true);
  // Limpiar valores y setear data-labels
  const labels = [
    "Origen",
    "Destino",
    "Horario",
    "Días",
    "Espera",
    "Peajes",
    "",
  ];
  row
    .querySelectorAll("td")
    .forEach((td, i) => td.setAttribute("data-label", labels[i]));
  row.querySelectorAll("input").forEach((input) => {
    if (input.type === "checkbox") {
      input.checked = false;
      input.name = "dias" + index + "[]";
    } else if (input.type === "radio") {
      input.checked = false;
      input.name = input.name.replace(/\d+/, index);
    } else {
      input.value = "";
    }
  });
  // Mostrar botón eliminar
  row.querySelector("button").style.display = "";
  tabla.appendChild(row);
  
  // Actualizar vista previa del paso 4 si está visible
  if (document.getElementById("paso4").style.display !== "none") {
    sincronizarHaciaPaso4();
  }
}

function eliminarViaje(btn) {
  const row = btn.closest("tr");
  const tabla = document
    .getElementById("tabla-viajes")
    .getElementsByTagName("tbody")[0];
  if (tabla.rows.length > 1) row.remove();
  
  // Actualizar vista previa del paso 4 si está visible
  if (document.getElementById("paso4").style.display !== "none") {
    sincronizarHaciaPaso4();
  }
}

// Wizard navigation
function siguientePaso(n) {
  document.getElementById("paso1").style.display =
    n === 1 ? "" : "none";
  document.getElementById("paso2").style.display =
    n === 2 ? "" : "none";
  document.getElementById("paso3").style.display =
    n === 3 ? "" : "none";
  document.getElementById("paso4").style.display =
    n === 4 ? "" : "none";
  // Barra de progreso
  const bar = document.getElementById("wizardBar");
  bar.style.width =
    n === 1 ? "25%" : n === 2 ? "50%" : n === 3 ? "75%" : "100%";
}

// Mostrar/ocultar formularios según tipo de viaje
function toggleTipoViaje() {
  const unico = document.getElementById("viajeUnico").checked;
  document.getElementById("formViajeUnico").style.display = unico
    ? ""
    : "none";
  document.getElementById("formViajeVarios").style.display = unico
    ? "none"
    : "";
  
  // También actualizar el paso 4 si está visible
  if (document.getElementById("paso4").style.display !== "none") {
    document.getElementById("viajeUnico4").checked = unico;
    document.getElementById("viajeVarios4").checked = !unico;
    
    if (unico) {
      document.getElementById("formViajeUnico4").style.display = "";
      document.getElementById("formViajeVarios4").style.display = "none";
    } else {
      document.getElementById("formViajeUnico4").style.display = "none";
      document.getElementById("formViajeVarios4").style.display = "";
    }
  }
}

function sincronizarHaciaPDFPreview() {
  // Cliente
  document.getElementById("pdf-nombre").innerText = document.getElementById("nombre").value;
  document.getElementById("pdf-dni").innerText = document.getElementById("dni").value;
  document.getElementById("pdf-telefono").innerText = document.getElementById("telefono").value;
  document.getElementById("pdf-email").innerText = document.getElementById("email").value;
  // Fecha presupuesto
  var fecha = document.getElementById("fechaPresupuesto").value;
  document.getElementById("pdf-fechaPresupuesto").innerText = fecha;
  // Costos
  document.getElementById("pdf-tarifaBase").innerText = document.getElementById("tarifaBase").value;
  document.getElementById("pdf-horasEspera").innerText = document.getElementById("horasEspera").value;
  document.getElementById("pdf-peajesCosto").innerText = document.getElementById("peajesCosto").value;
  document.getElementById("pdf-otrosCargos").innerText = document.getElementById("otrosCargos").value;
  document.getElementById("pdf-total").innerText = document.getElementById("total").value;
  // Tipo de viaje
  var unico = document.getElementById("viajeUnico").checked;
  var varios = document.getElementById("viajeVarios").checked;
  document.getElementById("pdf-viaje-unico").style.display = unico ? "" : "none";
  document.getElementById("pdf-viaje-varios").style.display = varios ? "" : "none";
  if (unico) {
    document.getElementById("pdf-fechaUnico").innerText = document.getElementById("fechaUnico").value;
    document.getElementById("pdf-origenUnico").innerText = document.getElementById("origenUnico").value;
    document.getElementById("pdf-destinoUnico").innerText = document.getElementById("destinoUnico").value;
    document.getElementById("pdf-horaUnico").innerText = document.getElementById("horaUnico").value;
    document.getElementById("pdf-esperaUnico").innerText = document.getElementById("esperaUnicoSi").checked ? "Sí" : "No";
    document.getElementById("pdf-peajesUnico").innerText = document.getElementById("peajesUnicoSi").checked ? "Sí" : "No";
  }
  if (varios) {
    var tbody = document.getElementById("pdf-viajes-tbody");
    tbody.innerHTML = "";
    var tablaOriginal = document.getElementById("tabla-viajes").getElementsByTagName("tbody")[0];
    for (var i = 0; i < tablaOriginal.rows.length; i++) {
      var rowO = tablaOriginal.rows[i];
      var origen = rowO.querySelector("input[name^=origen]").value;
      var destino = rowO.querySelector("input[name^=destino]").value;
      var hora = rowO.querySelector("input[name^=hora]").value;
      var dias = Array.from(rowO.querySelectorAll("input[type=checkbox]:checked")).map(cb => cb.value.substr(0, 2)).join(", ");
      var esperaVal = rowO.querySelector("input[type=radio][name^=espera]:checked")?.value || "";
      var peajesVal = rowO.querySelector("input[type=radio][name^=peajes]:checked")?.value || "";
      var tr = document.createElement("tr");
      tr.innerHTML = `<td>${origen}</td><td>${destino}</td><td>${hora}</td><td>${dias}</td><td>${esperaVal}</td><td>${peajesVal}</td>`;
      tbody.appendChild(tr);
    }
  }
}

// Función para sincronizar datos hacia el paso 4 (vista previa editable)
function sincronizarHaciaPaso4() {
  // Cliente
  document.getElementById("nombre4").value = document.getElementById("nombre").value;
  document.getElementById("dni4").value = document.getElementById("dni").value;
  document.getElementById("telefono4").value = document.getElementById("telefono").value;
  document.getElementById("email4").value = document.getElementById("email").value;
  
  // Fecha presupuesto
  document.getElementById("fechaPresupuesto4").value = document.getElementById("fechaPresupuesto").value;
  
  // Tipo de viaje
  var unico = document.getElementById("viajeUnico").checked;
  var varios = document.getElementById("viajeVarios").checked;
  
  document.getElementById("viajeUnico4").checked = unico;
  document.getElementById("viajeVarios4").checked = varios;
  
  if (unico) {
    document.getElementById("formViajeUnico4").style.display = "";
    document.getElementById("formViajeVarios4").style.display = "none";
    
    document.getElementById("fechaUnico4").value = document.getElementById("fechaUnico").value;
    document.getElementById("origenUnico4").value = document.getElementById("origenUnico").value;
    document.getElementById("destinoUnico4").value = document.getElementById("destinoUnico").value;
    document.getElementById("horaUnico4").value = document.getElementById("horaUnico").value;
    
    // Mostrar texto de espera y peajes
    var esperaTexto = document.getElementById("esperaUnicoSi").checked ? "Sí" : "No";
    var peajesTexto = document.getElementById("peajesUnicoSi").checked ? "Sí" : "No";
    document.getElementById("esperaUnico4Texto").innerText = esperaTexto;
    document.getElementById("peajesUnico4Texto").innerText = peajesTexto;
  }
  
  if (varios) {
    document.getElementById("formViajeUnico4").style.display = "none";
    document.getElementById("formViajeVarios4").style.display = "";
    
    // Sincronizar tabla de viajes
    var tablaPreview = document.getElementById("tabla-viajes4-preview").getElementsByTagName("tbody")[0];
    var tablaOriginal = document.getElementById("tabla-viajes").getElementsByTagName("tbody")[0];
    
    tablaPreview.innerHTML = "";
    
    for (var i = 0; i < tablaOriginal.rows.length; i++) {
      var rowO = tablaOriginal.rows[i];
      var origen = rowO.querySelector("input[name^=origen]").value;
      var destino = rowO.querySelector("input[name^=destino]").value;
      var hora = rowO.querySelector("input[name^=hora]").value;
      
      var dias = Array.from(rowO.querySelectorAll("input[type=checkbox]:checked")).map(cb => cb.value.substr(0, 2)).join(", ");
      var esperaVal = rowO.querySelector("input[type=radio][name^=espera]:checked")?.value || "No";
      var peajesVal = rowO.querySelector("input[type=radio][name^=peajes]:checked")?.value || "No";
      
      var tr = document.createElement("tr");
      tr.innerHTML = `<td>${origen}</td><td>${destino}</td><td>${hora}</td><td>${dias}</td><td>${esperaVal}</td><td>${peajesVal}</td>`;
      tablaPreview.appendChild(tr);
    }
  }
  
  // Costos
  document.getElementById("tarifaBase4").value = document.getElementById("tarifaBase").value;
  document.getElementById("horasEspera4").value = document.getElementById("horasEspera").value;
  document.getElementById("peajesCosto4").value = document.getElementById("peajesCosto").value;
  document.getElementById("otrosCargos4").value = document.getElementById("otrosCargos").value;
  document.getElementById("total4").value = document.getElementById("total").value;
}

function imprimirVistaPrevia() {
  sincronizarHaciaPDFPreview();
  var pdfPreview = document.getElementById("pdf-preview");
  
  // Crear un contenedor temporal solo para la impresión
  var tempContainer = document.createElement('div');
  tempContainer.innerHTML = pdfPreview.innerHTML;
  tempContainer.style.position = 'absolute';
  tempContainer.style.left = '-9999px';
  tempContainer.style.top = '0';
  tempContainer.style.width = '100%';
  tempContainer.style.background = '#fff';
  
  // Limpiar cualquier elemento del head que pueda estar presente
  var headElements = tempContainer.querySelectorAll('head, title, meta, link');
  headElements.forEach(function(el) { el.remove(); });
  
  document.body.appendChild(tempContainer);
  
  // Ocultar todo el contenido principal
  var mainContainer = document.querySelector('.container.presupuesto-sheet');
  var originalDisplay = mainContainer.style.display;
  mainContainer.style.display = 'none';
  
  // Mostrar solo el contenedor temporal
  tempContainer.style.position = 'static';
  tempContainer.style.left = 'auto';
  tempContainer.style.top = 'auto';
  
  setTimeout(() => {
    window.print();
    setTimeout(() => {
      // Restaurar todo
      mainContainer.style.display = originalDisplay;
      document.body.removeChild(tempContainer);
    }, 100);
  }, 100);
}

async function compartirPDF() {
  sincronizarHaciaPDFPreview();
  const pdfPreview = document.getElementById("pdf-preview");
  
  // Crear un contenedor temporal solo para el PDF
  const tempContainer = document.createElement('div');
  tempContainer.innerHTML = pdfPreview.innerHTML;
  tempContainer.style.position = 'absolute';
  tempContainer.style.left = '-9999px';
  tempContainer.style.top = '0';
  tempContainer.style.width = '100%';
  tempContainer.style.background = '#fff';
  
  // Limpiar cualquier elemento del head que pueda estar presente
  const headElements = tempContainer.querySelectorAll('head, title, meta, link');
  headElements.forEach(el => el.remove());
  
  document.body.appendChild(tempContainer);
  
  try {
    const opt = {
      margin: 0,
      filename: "Presupuesto.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
    };
    
    const pdfBlob = await html2pdf()
      .set(opt)
      .from(tempContainer)
      .outputPdf("blob");
      
    const nombreCliente = document.getElementById("nombre").value || "Remises Bruno";
    const file = new File(
      [pdfBlob],
      `Presupuesto - ${nombreCliente}.pdf`,
      { type: "application/pdf" }
    );
    
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({
          title: `Presupuesto - ${nombreCliente}`,
          text: "Te envío el presupuesto generado.",
          files: [file],
        });
      } catch (err) {
        alert("No se pudo compartir el PDF: " + err);
      }
    } else {
      // Alternativa: descarga automática
      const url = URL.createObjectURL(file);
      const a = document.createElement("a");
      a.href = url;
      a.download = file.name;
      a.click();
      URL.revokeObjectURL(url);
      alert("No se puede compartir, pero el PDF se descargó.");
    }
  } catch (error) {
    alert("Error al generar el PDF: " + error.message);
  } finally {
    // Limpiar el contenedor temporal
    document.body.removeChild(tempContainer);
  }
}

// Función para volver al dashboard principal
function volverAlDashboard() {
  window.location.href = '../index.html';
}

// Event listeners y configuración inicial
document.addEventListener('DOMContentLoaded', function () {
  // Event listeners para costos
  ["tarifaBase", "horasEspera", "peajesCosto", "otrosCargos"].forEach(
    (id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("input", updateTotal);
    }
  );
  
  // Set default date for fechaPresupuesto
  var fechaInput = document.getElementById("fechaPresupuesto");
  if (fechaInput && !fechaInput.value) {
    var today = new Date();
    var yyyy = today.getFullYear();
    var mm = String(today.getMonth() + 1).padStart(2, "0");
    var dd = String(today.getDate()).padStart(2, "0");
    fechaInput.value = yyyy + "-" + mm + "-" + dd;
  }
  
  // Agregar event listeners para sincronización automática
  var camposCliente = ["nombre", "dni", "telefono", "email"];
  camposCliente.forEach(function(campo) {
    var el = document.getElementById(campo);
    if (el) {
      el.addEventListener("input", function() {
        var campo4 = document.getElementById(campo + "4");
        if (campo4) campo4.value = this.value;
      });
    }
  });
  
  // Event listener para fecha presupuesto
  var fechaPresupuesto = document.getElementById("fechaPresupuesto");
  if (fechaPresupuesto) {
    fechaPresupuesto.addEventListener("input", function() {
      var fecha4 = document.getElementById("fechaPresupuesto4");
      if (fecha4) fecha4.value = this.value;
    });
  }
  
  // Event listeners para campos de viaje único
  var camposViajeUnico = ["fechaUnico", "origenUnico", "destinoUnico", "horaUnico"];
  camposViajeUnico.forEach(function(campo) {
    var el = document.getElementById(campo);
    if (el) {
      el.addEventListener("input", function() {
        var campo4 = document.getElementById(campo + "4");
        if (campo4) campo4.value = this.value;
      });
    }
  });
  
  // Event listeners para radios de espera y peajes
  var radiosEspera = document.querySelectorAll('input[name="esperaUnico"]');
  var radiosPeajes = document.querySelectorAll('input[name="peajesUnico"]');
  
  radiosEspera.forEach(function(radio) {
    radio.addEventListener("change", function() {
      var esperaTexto = document.getElementById("esperaUnico4Texto");
      if (esperaTexto) esperaTexto.innerText = this.value;
    });
  });
  
  radiosPeajes.forEach(function(radio) {
    radio.addEventListener("change", function() {
      var peajesTexto = document.getElementById("peajesUnico4Texto");
      if (peajesTexto) peajesTexto.innerText = this.value;
    });
  });
  
  // Event listeners para costos
  var camposCostos = ["tarifaBase", "horasEspera", "peajesCosto", "otrosCargos"];
  camposCostos.forEach(function(campo) {
    var el = document.getElementById(campo);
    if (el) {
      el.addEventListener("input", function() {
        var campo4 = document.getElementById(campo + "4");
        if (campo4) campo4.value = this.value;
        // También actualizar total
        var total4 = document.getElementById("total4");
        if (total4) total4.value = document.getElementById("total").value;
      });
    }
  });
  
  const labels = [
    "Origen",
    "Destino",
    "Horario",
    "Días",
    "Espera",
    "Peajes",
    "",
  ];
  document.querySelectorAll("#tabla-viajes tbody tr").forEach((tr) => {
    tr.querySelectorAll("td").forEach((td, i) =>
      td.setAttribute("data-label", labels[i])
    );
    
    // Agregar event listeners para sincronización en tiempo real
    var inputs = tr.querySelectorAll("input");
    inputs.forEach(function(input) {
      input.addEventListener("input", function() {
        if (document.getElementById("paso4").style.display !== "none") {
          sincronizarHaciaPaso4();
        }
      });
      
      if (input.type === "checkbox" || input.type === "radio") {
        input.addEventListener("change", function() {
          if (document.getElementById("paso4").style.display !== "none") {
            sincronizarHaciaPaso4();
          }
        });
      }
    });
  });
  
  // Event listeners para tipo de viaje
  document
    .getElementById("viajeUnico")
    .addEventListener("change", toggleTipoViaje);
  document
    .getElementById("viajeVarios")
    .addEventListener("change", toggleTipoViaje);
  
  // Llamar a la sincronización al pasar al paso 4
  const oldSiguientePasoSync = window.siguientePaso;
  window.siguientePaso = function (n) {
    oldSiguientePasoSync(n);
    if (n === 4) {
      sincronizarHaciaPaso4();
      sincronizarHaciaPDFPreview();
    }
  };
});
