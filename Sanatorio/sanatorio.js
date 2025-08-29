// Función para parsear números
function parseNumber(val) {
  val = val.replace(/\./g, "").replace(/,/g, ".");
  return parseFloat(val) || 0;
}

// Función para formatear números como moneda
function formatCurrency(amount) {
  return amount.toLocaleString("es-AR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

// Función para calcular subtotal de una fila
function calcularSubtotal(row) {
  const cantidad = parseNumber(row.querySelector('input[name="cantidad[]"]').value);
  const unitario = parseNumber(row.querySelector('input[name="unitario[]"]').value);
  const subtotal = cantidad * unitario;
  
  row.querySelector('input[name="subtotal[]"]').value = formatCurrency(subtotal);
  calcularTotalGeneral();
}

// Función para calcular subtotal de una tarjeta móvil
function calcularSubtotalMobile(card) {
  const cantidad = parseNumber(card.querySelector('input[name="cantidad-mobile[]"]').value);
  const unitario = parseNumber(card.querySelector('input[name="unitario-mobile[]"]').value);
  const subtotal = cantidad * unitario;
  
  card.querySelector('input[name="subtotal-mobile[]"]').value = formatCurrency(subtotal);
  calcularTotalGeneral();
}

// Función para calcular el total general
function calcularTotalGeneral() {
  let total = 0;
  
  // Calcular desde la tabla desktop
  const subtotales = document.querySelectorAll('input[name="subtotal[]"]');
  subtotales.forEach(input => {
    total += parseNumber(input.value);
  });
  
  // Calcular desde las tarjetas móviles
  const subtotalesMobile = document.querySelectorAll('input[name="subtotal-mobile[]"]');
  subtotalesMobile.forEach(input => {
    total += parseNumber(input.value);
  });
  
  // Actualizar ambos totales
  document.getElementById('totalGeneral').value = formatCurrency(total);
  document.getElementById('totalGeneralMobile').value = formatCurrency(total);
}

// Función para agregar nueva fila de servicio
function agregarServicio() {
  const tabla = document.getElementById('tabla-servicios').getElementsByTagName('tbody')[0];
  const index = tabla.rows.length;
  const row = tabla.rows[0].cloneNode(true);
  
  // Limpiar valores
  row.querySelectorAll('input').forEach((input) => {
    if (input.type === 'date') {
      input.value = '';
    } else if (input.type === 'number') {
      input.value = '1';
    } else {
      input.value = '';
    }
  });
  
  // Mostrar botón eliminar
  row.querySelector('button').style.display = '';
  
  // Agregar event listeners
  agregarEventListenersFila(row);
  
  tabla.appendChild(row);
  
  // Sincronizar con vista móvil
  sincronizarDesktopAMobile();
}

// Función para agregar nueva tarjeta móvil
function agregarServicioMobile() {
  const mobileCards = document.querySelector('.mobile-cards');
  const index = mobileCards.children.length;
  const firstCard = mobileCards.querySelector('.mobile-card');
  const newCard = firstCard.cloneNode(true);
  
  // Actualizar número de servicio
  newCard.querySelector('.mobile-card-title').textContent = `Servicio #${index + 1}`;
  newCard.setAttribute('data-index', index);
  
  // Limpiar valores
  newCard.querySelectorAll('input').forEach((input) => {
    if (input.type === 'date') {
      input.value = '';
    } else if (input.type === 'number') {
      input.value = '1';
    } else {
      input.value = '';
    }
  });
  
  // Mostrar botón eliminar
  newCard.querySelector('.btn-eliminar-mobile').style.display = '';
  
  // Agregar event listeners
  agregarEventListenersTarjeta(newCard);
  
  mobileCards.appendChild(newCard);
  
  // Sincronizar con vista desktop
  sincronizarMobileADesktop();
}

// Función para eliminar fila de servicio
function eliminarServicio(btn) {
  const row = btn.closest('tr');
  const tabla = document.getElementById('tabla-servicios').getElementsByTagName('tbody')[0];
  
  if (tabla.rows.length > 1) {
    row.remove();
    calcularTotalGeneral();
    
    // Sincronizar con vista móvil
    sincronizarDesktopAMobile();
  }
}

// Función para eliminar tarjeta móvil
function eliminarServicioMobile(btn) {
  const card = btn.closest('.mobile-card');
  const mobileCards = document.querySelector('.mobile-cards');
  
  if (mobileCards.children.length > 1) {
    card.remove();
    calcularTotalGeneral();
    
    // Renumerar servicios
    renumerarServiciosMobile();
    
    // Sincronizar con vista desktop
    sincronizarMobileADesktop();
  }
}

// Función para renumerar servicios móviles
function renumerarServiciosMobile() {
  const cards = document.querySelectorAll('.mobile-card');
  cards.forEach((card, index) => {
    card.querySelector('.mobile-card-title').textContent = `Servicio #${index + 1}`;
    card.setAttribute('data-index', index);
  });
}

// Función para agregar event listeners a una fila
function agregarEventListenersFila(row) {
  const cantidadInput = row.querySelector('input[name="cantidad[]"]');
  const unitarioInput = row.querySelector('input[name="unitario[]"]');
  
  cantidadInput.addEventListener('input', () => calcularSubtotal(row));
  unitarioInput.addEventListener('input', () => calcularSubtotal(row));
}

// Función para agregar event listeners a una tarjeta
function agregarEventListenersTarjeta(card) {
  const cantidadInput = card.querySelector('input[name="cantidad-mobile[]"]');
  const unitarioInput = card.querySelector('input[name="unitario-mobile[]"]');
  
  cantidadInput.addEventListener('input', () => calcularSubtotalMobile(card));
  unitarioInput.addEventListener('input', () => calcularSubtotalMobile(card));
}

// Función para sincronizar desktop a móvil
function sincronizarDesktopAMobile() {
  const tabla = document.getElementById('tabla-servicios').getElementsByTagName('tbody')[0];
  const mobileCards = document.querySelector('.mobile-cards');
  
  // Limpiar tarjetas existentes
  mobileCards.innerHTML = '';
  
  // Crear tarjetas basadas en la tabla
  for (let i = 0; i < tabla.rows.length; i++) {
    const row = tabla.rows[i];
    const card = crearTarjetaDesdeFila(row, i);
    mobileCards.appendChild(card);
  }
}

// Función para sincronizar móvil a desktop
function sincronizarMobileADesktop() {
  const mobileCards = document.querySelectorAll('.mobile-card');
  const tabla = document.getElementById('tabla-servicios').getElementsByTagName('tbody')[0];
  
  // Limpiar tabla existente
  tabla.innerHTML = '';
  
  // Crear filas basadas en las tarjetas
  mobileCards.forEach((card, index) => {
    const row = crearFilaDesdeTarjeta(card, index);
    tabla.appendChild(row);
  });
}

// Función para crear tarjeta desde fila
function crearTarjetaDesdeFila(row, index) {
  const card = document.createElement('div');
  card.className = 'mobile-card';
  card.setAttribute('data-index', index);
  
  const fecha = row.querySelector('input[name="fecha[]"]').value;
  const origen = row.querySelector('input[name="origen[]"]').value;
  const destino = row.querySelector('input[name="destino[]"]').value;
  const cantidad = row.querySelector('input[name="cantidad[]"]').value;
  const unitario = row.querySelector('input[name="unitario[]"]').value;
  const subtotal = row.querySelector('input[name="subtotal[]"]').value;
  
  card.innerHTML = `
    <div class="mobile-card-header">
      <span class="mobile-card-title">Servicio #${index + 1}</span>
      <div class="mobile-card-actions">
        <button
          type="button"
          class="btn-eliminar-mobile"
          onclick="eliminarServicioMobile(this)"
          title="Eliminar servicio"
          style="display: ${index === 0 ? 'none' : ''}"
        >
          <i class="bi bi-trash"></i>
        </button>
      </div>
    </div>
    
    <div class="mobile-card-row">
      <label>Fecha</label>
      <input
        type="date"
        class="form-control"
        name="fecha-mobile[]"
        value="${fecha}"
        required
      />
    </div>
    
    <div class="mobile-card-row">
      <label>Origen</label>
      <input
        type="text"
        class="form-control"
        name="origen-mobile[]"
        value="${origen}"
        placeholder="Origen del servicio"
        required
      />
    </div>
    
    <div class="mobile-card-row">
      <label>Destino</label>
      <input
        type="text"
        class="form-control"
        name="destino-mobile[]"
        value="${destino}"
        placeholder="Destino del servicio"
        required
      />
    </div>
    
    <div class="mobile-card-row">
      <label>Cantidad</label>
      <input
        type="number"
        class="form-control"
        name="cantidad-mobile[]"
        min="1"
        value="${cantidad}"
        required
      />
    </div>
    
    <div class="mobile-card-row">
      <label>Precio Unitario</label>
      <div class="input-group">
        <span class="input-group-text">$</span>
        <input
          type="text"
          class="form-control"
          name="unitario-mobile[]"
          value="${unitario}"
          placeholder="0.00"
          required
        />
      </div>
    </div>
    
    <div class="mobile-card-subtotal">
      <label>SubTotal</label>
      <input
        type="text"
        name="subtotal-mobile[]"
        value="${subtotal}"
        readonly
        placeholder="$0.00"
      />
    </div>
  `;
  
  // Agregar event listeners
  agregarEventListenersTarjeta(card);
  
  return card;
}

// Función para crear fila desde tarjeta
function crearFilaDesdeTarjeta(card, index) {
  const row = document.createElement('tr');
  
  const fecha = card.querySelector('input[name="fecha-mobile[]"]').value;
  const origen = card.querySelector('input[name="origen-mobile[]"]').value;
  const destino = card.querySelector('input[name="destino-mobile[]"]').value;
  const cantidad = card.querySelector('input[name="cantidad-mobile[]"]').value;
  const unitario = card.querySelector('input[name="unitario-mobile[]"]').value;
  const subtotal = card.querySelector('input[name="subtotal-mobile[]"]').value;
  
  row.innerHTML = `
    <td>
      <input
        type="date"
        class="form-control"
        name="fecha[]"
        value="${fecha}"
        required
      />
    </td>
    <td>
      <input
        type="text"
        class="form-control"
        name="origen[]"
        value="${origen}"
        placeholder="Origen del servicio"
        required
      />
    </td>
    <td>
      <input
        type="text"
        class="form-control"
        name="destino[]"
        value="${destino}"
        placeholder="Destino del servicio"
        required
      />
    </td>
    <td>
      <input
        type="number"
        class="form-control"
        name="cantidad[]"
        min="1"
        value="${cantidad}"
        required
      />
    </td>
    <td>
      <div class="input-group">
        <span class="input-group-text">$</span>
        <input
          type="text"
          class="form-control"
          name="unitario[]"
          value="${unitario}"
          placeholder="0.00"
          required
        />
      </div>
    </td>
    <td>
      <div class="input-group">
        <span class="input-group-text">$</span>
        <input
          type="text"
          class="form-control"
          name="subtotal[]"
          value="${subtotal}"
          readonly
        />
      </div>
    </td>
    <td>
      <button
        type="button"
        class="btn btn-danger btn-sm"
        onclick="eliminarServicio(this)"
        title="Eliminar servicio"
        style="display: ${index === 0 ? 'none' : ''}"
      >
        <i class="bi bi-trash"></i>
      </button>
    </td>
  `;
  
  // Agregar event listeners
  agregarEventListenersFila(row);
  
  return row;
}

// Función para sincronizar datos hacia la vista previa PDF
function sincronizarHaciaPDF() {
  // Fecha del detalle
  const fechaDetalle = document.getElementById('fechaDetalle').value;
  document.getElementById('pdf-fechaDetalle').innerText = fechaDetalle;
  
  // Tabla de servicios
  const tbody = document.getElementById('pdf-servicios-tbody');
  tbody.innerHTML = '';
  
  // Obtener datos de la vista activa
  let datos = [];
  
  if (window.innerWidth <= 768) {
    // Vista móvil
    const cards = document.querySelectorAll('.mobile-card');
    cards.forEach(card => {
      const fecha = card.querySelector('input[name="fecha-mobile[]"]').value;
      const origen = card.querySelector('input[name="origen-mobile[]"]').value;
      const destino = card.querySelector('input[name="destino-mobile[]"]').value;
      const cantidad = card.querySelector('input[name="cantidad-mobile[]"]').value;
      const unitario = card.querySelector('input[name="unitario-mobile[]"]').value;
      const subtotal = card.querySelector('input[name="subtotal-mobile[]"]').value;
      
      if (fecha && origen && destino && cantidad && unitario) {
        datos.push({ fecha, origen, destino, cantidad, unitario, subtotal });
      }
    });
  } else {
    // Vista desktop
    const tablaOriginal = document.getElementById('tabla-servicios').getElementsByTagName('tbody')[0];
    for (let i = 0; i < tablaOriginal.rows.length; i++) {
      const rowO = tablaOriginal.rows[i];
      const fecha = rowO.querySelector('input[name="fecha[]"]').value;
      const origen = rowO.querySelector('input[name="origen[]"]').value;
      const destino = rowO.querySelector('input[name="destino[]"]').value;
      const cantidad = rowO.querySelector('input[name="cantidad[]"]').value;
      const unitario = rowO.querySelector('input[name="unitario[]"]').value;
      const subtotal = rowO.querySelector('input[name="subtotal[]"]').value;
      
      if (fecha && origen && destino && cantidad && unitario) {
        datos.push({ fecha, origen, destino, cantidad, unitario, subtotal });
      }
    }
  }
  
  // Generar filas PDF
  datos.forEach(dato => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${dato.fecha}</td>
      <td>${dato.origen}</td>
      <td>${dato.destino}</td>
      <td>${dato.cantidad}</td>
      <td>$${formatCurrency(parseNumber(dato.unitario))}</td>
      <td>$${dato.subtotal}</td>
    `;
    tbody.appendChild(tr);
  });
  
  // Total general
  const totalGeneral = document.getElementById('totalGeneral').value;
  document.getElementById('pdf-totalGeneral').innerText = totalGeneral;
}

// Función para imprimir el detalle
function imprimirDetalle() {
  sincronizarHaciaPDF();
  const pdfPreview = document.getElementById("pdf-preview");
  
  // Crear un contenedor temporal solo para la impresión
  const tempContainer = document.createElement('div');
  tempContainer.innerHTML = pdfPreview.innerHTML;
  tempContainer.style.position = 'absolute';
  tempContainer.style.left = '-9999px';
  tempContainer.style.top = '0';
  tempContainer.style.width = '100%';
  tempContainer.style.background = '#fff';
  tempContainer.style.fontSize = '12px';
  tempContainer.style.lineHeight = '1.2';
  
  // Limpiar cualquier elemento del head que pueda estar presente
  const headElements = tempContainer.querySelectorAll('head, title, meta, link');
  headElements.forEach(function(el) { el.remove(); });
  
  // Optimizar el contenido para impresión
  const logo = tempContainer.querySelector('.sanatorio-logo');
  if (logo) logo.style.maxWidth = '80px';
  
  const title = tempContainer.querySelector('.sanatorio-title');
  if (title) title.style.fontSize = '18px';
  
  const contactSpans = tempContainer.querySelectorAll('.sanatorio-contacto span');
  contactSpans.forEach(span => {
    span.style.fontSize = '10px';
    span.style.lineHeight = '1.1';
    span.style.marginBottom = '2px';
  });
  
  const sections = tempContainer.querySelectorAll('.sanatorio-section');
  sections.forEach(section => {
    section.style.padding = '15px';
    section.style.marginBottom = '15px';
    section.style.boxShadow = 'none';
    section.style.border = '1px solid #ddd';
  });
  
  const table = tempContainer.querySelector('table');
  if (table) {
    table.style.fontSize = '10px';
    table.style.marginBottom = '10px';
  }
  
  const tableCells = tempContainer.querySelectorAll('th, td');
  tableCells.forEach(cell => {
    cell.style.padding = '4px 6px';
    cell.style.fontSize = '10px';
  });
  
  document.body.appendChild(tempContainer);
  
  // Ocultar todo el contenido principal
  const mainContainer = document.querySelector('.container.sanatorio-sheet');
  const originalDisplay = mainContainer.style.display;
  mainContainer.style.display = 'none';
  
  // Mostrar solo el contenedor temporal
  tempContainer.style.position = 'static';
  tempContainer.style.left = 'auto';
  tempContainer.style.top = 'auto';
  
  // Configurar estilos de impresión
  const style = document.createElement('style');
  style.textContent = `
    @media print {
      body { margin: 0 !important; padding: 0 !important; }
      * { page-break-inside: avoid !important; orphans: 0 !important; widows: 0 !important; }
      .container { max-width: 100% !important; padding: 10px !important; }
      .sanatorio-header { margin-bottom: 15px !important; }
      .sanatorio-section { margin-bottom: 15px !important; }
      .table { font-size: 10px !important; }
      .table th, .table td { padding: 4px 6px !important; font-size: 10px !important; }
    }
  `;
  document.head.appendChild(style);
  
  setTimeout(() => {
    window.print();
    setTimeout(() => {
      // Restaurar todo
      mainContainer.style.display = originalDisplay;
      document.body.removeChild(tempContainer);
      document.head.removeChild(style);
    }, 100);
  }, 100);
}

// Función para generar PDF
async function generarPDF() {
  sincronizarHaciaPDF();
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
      filename: "Detalle-Sanatorio.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
    };
    
    const pdfBlob = await html2pdf()
      .set(opt)
      .from(tempContainer)
      .outputPdf("blob");
      
    const fecha = document.getElementById("fechaDetalle").value || "Detalle";
    const file = new File(
      [pdfBlob],
      `Detalle-Sanatorio-${fecha}.pdf`,
      { type: "application/pdf" }
    );
    
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({
          title: `Detalle Sanatorio - ${fecha}`,
          text: "Te envío el detalle sanatorial generado.",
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
  // Set default date for fechaDetalle
  const fechaInput = document.getElementById("fechaDetalle");
  if (fechaInput && !fechaInput.value) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    fechaInput.value = yyyy + "-" + mm + "-" + dd;
  }
  
  // Agregar event listeners a la primera fila
  const primeraFila = document.querySelector('#tabla-servicios tbody tr');
  if (primeraFila) {
    agregarEventListenersFila(primeraFila);
  }
  
  // Agregar event listeners a la primera tarjeta móvil
  const primeraTarjeta = document.querySelector('.mobile-card');
  if (primeraTarjeta) {
    agregarEventListenersTarjeta(primeraTarjeta);
  }
  
  // Calcular total inicial
  calcularTotalGeneral();
  
  // Sincronizar vistas inicialmente
  sincronizarDesktopAMobile();
  
  // Event listener para cambios de tamaño de ventana
  window.addEventListener('resize', function() {
    if (window.innerWidth <= 768) {
      sincronizarDesktopAMobile();
    } else {
      sincronizarMobileADesktop();
    }
  });
});
