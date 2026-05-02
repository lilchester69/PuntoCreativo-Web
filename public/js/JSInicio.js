// Reloj y fecha en tiempo real
function updateClock() {
  const now = new Date();
  const date = now.toLocaleDateString('es-MX');
  const time = now.toLocaleTimeString('es-MX', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  const fechaEl = document.getElementById('fecha');
  const horaEl = document.getElementById('hora');

  if (fechaEl) fechaEl.textContent = date;
  if (horaEl) horaEl.textContent = time;
}
setInterval(updateClock, 1000);
updateClock();

// Botones de accesos directos de Punto Creativo
document.getElementById("BtnNuevaVenta").addEventListener("click", function () {
  window.location.href = "Ventas.html";
});

document.getElementById("BtnNuevoApartado").addEventListener("click", function () {
  window.location.href = "Apartados.html";
});

document.getElementById("BtnNuevoProducto").addEventListener("click", function () {
  window.location.href = "AñadirProducto.html";
});

document.getElementById("BtnCorteCaja").addEventListener("click", function () {
  window.location.href = "Historial.html";
});

// Alertas de inventario
async function cargarAvisos() {
    const lista = document.getElementById('lista-avisos');
    lista.innerHTML = '<li class="placeholder">Verificando stock de artículos...</li>';

    try {
        const res = await fetch('/api/avisos/stock-bajo');
        
        if (!res.ok) throw new Error('Error de red');
        
        const productos = await res.json();

        lista.innerHTML = '';

        if (productos.length === 0) {
            lista.innerHTML = '<li class="placeholder" style="color: green;">Inventario estable. Sin alertas.</li>';
            return;
        }

        productos.forEach(prod => {
            const li = document.createElement('li');
            
            const estilo = prod.stock === 0 ? 'color: red; font-weight: bold;' : 'color: #d9534f;';

            // Cambiado a prod.nombre para artículos de papelería
            li.innerHTML = `
                <span style="${estilo}">
                    <strong>${prod.nombre}</strong>
                </span>
                <br>
                <span style="font-size: 0.9em; color: #555;">
                    (Quedan: ${prod.stock} pzs)
                </span>
            `;
            
            li.style.marginBottom = "10px";
            li.style.borderBottom = "1px solid #eee";
            li.style.paddingBottom = "5px";

            lista.appendChild(li);
        });

    } catch (err) {
        console.error('Error cargando avisos:', err);
        lista.innerHTML = '<li class="placeholder">Error al conectar con la base de datos.</li>';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    cargarAvisos();
});