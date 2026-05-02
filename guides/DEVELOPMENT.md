# Guía de Desarrollo - Punto Creativo

## 📚 Cómo Usar el Context API

El `AppContext` proporciona todo el estado y funciones necesarias para manejar la lógica de negocio.

### Importar el Hook en cualquier Componente

```jsx
import { useApp } from '../hooks/useApp';

function MiComponente() {
  const {
    productos,
    carritoActual,
    registrarVenta,
    agregarAlCarrito,
    // ... más funciones y estado
  } = useApp();

  // Usar el estado y funciones
}
```

## 🔧 Funciones Disponibles en el Context

### Gestión del Carrito
```jsx
// Agregar producto al carrito
agregarAlCarrito(producto, cantidad = 1);

// Actualizar cantidad de un artículo
actualizarCantidadCarrito(codigo, nuevaCantidad);

// Eliminar artículo del carrito
eliminarDelCarrito(codigo);

// Vaciar el carrito
limpiarCarrito();

// Calcular total del carrito
const total = calcularTotalCarrito();
```

### Gestión de Ventas
```jsx
// Registrar una venta y limpiar carrito
const venta = registrarVenta(tipoVenta = 'Directa');

// Obtener totales del día
const totales = calcularTotalesDelDia();
// Retorna: { totalVentas, montoTotalDelDia, ventasDirectas, cobrosApartados }

// Obtener detalles de una venta específica
const detalles = obtenerDetalleVentasPorVenta(id_venta);
```

### Gestión de Inventario
```jsx
// Agregar nuevo producto
agregarProducto({
  codigo: 'PROD006',
  descripcion: 'Descripción',
  categoria: 'Papelería',
  precio_compra: 1000,
  precio_venta: 2500,
  stock_actual: 50,
  nivel_reorden: 10
});

// Actualizar producto
actualizarProducto(codigo, { stock_actual: 100 });

// Actualizar solo el stock
actualizarStock(codigo, nuevaCantidad);

// Eliminar producto
eliminarProducto(codigo);

// Obtener productos con stock bajo
const productosStockBajo = obtenerProductosStockBajo();

// Calcular valor total del inventario
const valorTotal = calcularValorInventario();
```

### Gestión de Apartados
```jsx
// Crear nuevo apartado
const apartado = crearApartado({
  nombre_cliente: 'Juan Pérez',
  telefono_cliente: '555-1234',
  descripcion_trabajo: 'Invitaciones personalizadas',
  costo_total: 50000,
  anticipo: 15000  // Se registra automáticamente como abono
});

// Agregar abono a un apartado
agregarAbonoApartado(id_apartado, monto);

// Cambiar estado del apartado
actualizarEstadoApartado(id_apartado, 'Listo para Entregar');

// Eliminar apartado (también elimina sus abonos)
eliminarApartado(id_apartado);
```

## 🎯 Expandir Módulos - Ejemplos

### Crear Página de Inventario

```jsx
// pages/Inventario.jsx
import React, { useState } from 'react';
import { useApp } from '../hooks/useApp';
import { Plus, Edit2, Trash2 } from 'lucide-react';

const Inventario = () => {
  const {
    productos,
    agregarProducto,
    actualizarProducto,
    eliminarProducto,
    obtenerProductosStockBajo,
    calcularValorInventario,
  } = useApp();

  const [busqueda, setBusqueda] = useState('');
  const [modalAbierto, setModalAbierto] = useState(false);

  const productosFiltrados = productos.filter((prod) =>
    prod.descripcion.toLowerCase().includes(busqueda.toLowerCase()) ||
    prod.codigo.toLowerCase().includes(busqueda.toLowerCase())
  );

  const productosStockBajo = obtenerProductosStockBajo();
  const valorInventario = calcularValorInventario();

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-8">
          Gestión de Inventario
        </h1>

        {/* Panel de Estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-slate-600 text-sm font-semibold">TOTAL PRODUCTOS</p>
            <p className="text-2xl font-bold text-blue-600">{productos.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-slate-600 text-sm font-semibold">VALOR TOTAL INVENTARIO</p>
            <p className="text-2xl font-bold text-green-600">
              ${valorInventario.toLocaleString('es-ES')}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-slate-600 text-sm font-semibold">PRODUCTOS STOCK BAJO</p>
            <p className="text-2xl font-bold text-red-600">{productosStockBajo.length}</p>
          </div>
        </div>

        {/* Buscador y Botón Agregar */}
        <div className="flex gap-4 mb-6">
          <input
            type="text"
            placeholder="Buscar producto..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="flex-1 px-4 py-2 border rounded-lg"
          />
          <button
            onClick={() => setModalAbierto(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus size={20} /> Agregar Producto
          </button>
        </div>

        {/* Tabla de Productos */}
        <div className="bg-white rounded-lg shadow overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b-2">
              <tr>
                <th className="text-left px-6 py-3 font-semibold">Código</th>
                <th className="text-left px-6 py-3 font-semibold">Descripción</th>
                <th className="text-left px-6 py-3 font-semibold">Categoría</th>
                <th className="text-right px-6 py-3 font-semibold">Precio Compra</th>
                <th className="text-right px-6 py-3 font-semibold">Precio Venta</th>
                <th className="text-center px-6 py-3 font-semibold">Stock</th>
                <th className="text-center px-6 py-3 font-semibold">Reorden</th>
                <th className="text-center px-6 py-3 font-semibold">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productosFiltrados.map((prod) => {
                const esStockBajo = prod.stock_actual <= prod.nivel_reorden;
                return (
                  <tr
                    key={prod.codigo}
                    className={`border-b hover:bg-slate-50 ${
                      esStockBajo ? 'bg-red-50' : ''
                    }`}
                  >
                    <td className="px-6 py-3 font-semibold text-slate-800">
                      {prod.codigo}
                    </td>
                    <td className="px-6 py-3 text-slate-700">{prod.descripcion}</td>
                    <td className="px-6 py-3 text-slate-700">{prod.categoria}</td>
                    <td className="px-6 py-3 text-right">
                      ${prod.precio_compra.toLocaleString('es-ES')}
                    </td>
                    <td className="px-6 py-3 text-right">
                      ${prod.precio_venta.toLocaleString('es-ES')}
                    </td>
                    <td className="px-6 py-3 text-center font-bold">
                      <span
                        className={
                          esStockBajo
                            ? 'text-red-600 badge-danger'
                            : 'text-green-600'
                        }
                      >
                        {prod.stock_actual}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-center text-slate-600">
                      {prod.nivel_reorden}
                    </td>
                    <td className="px-6 py-3 text-center space-x-2">
                      <button className="text-blue-600 hover:bg-blue-100 p-2 rounded">
                        <Edit2 size={18} />
                      </button>
                      <button className="text-red-600 hover:bg-red-100 p-2 rounded">
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Inventario;
```

### Crear Página de Apartados

```jsx
// pages/Apartados.jsx
import React, { useState } from 'react';
import { useApp } from '../hooks/useApp';
import { Plus, Edit2, Trash2 } from 'lucide-react';

const Apartados = () => {
  const {
    apartados,
    crearApartado,
    agregarAbonoApartado,
    actualizarEstadoApartado,
    eliminarApartado,
  } = useApp();

  const [filtro, setFiltro] = useState('Todos');
  const [montoAbono, setMontoAbono] = useState('');
  const [apartadoSeleccionado, setApartadoSeleccionado] = useState(null);

  const apartadosFiltrados =
    filtro === 'Todos'
      ? apartados
      : apartados.filter((apt) => apt.estado === filtro);

  const handleAbonar = (id_apartado) => {
    if (montoAbono > 0) {
      agregarAbonoApartado(id_apartado, parseInt(montoAbono));
      setMontoAbono('');
      setApartadoSeleccionado(null);
    }
  };

  const getEstadoColor = (estado) => {
    switch (estado) {
      case 'Pendiente':
        return 'text-orange-600 bg-orange-100';
      case 'Listo para Entregar':
        return 'text-green-600 bg-green-100';
      case 'Entregado':
        return 'text-slate-600 bg-slate-100';
      default:
        return '';
    }
  };

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-8">
          Gestión de Apartados
        </h1>

        {/* Filtros */}
        <div className="flex gap-2 mb-6">
          {['Todos', 'Pendiente', 'Listo para Entregar', 'Entregado'].map((f) => (
            <button
              key={f}
              onClick={() => setFiltro(f)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filtro === f
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-200 text-slate-800 hover:bg-slate-300'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Tabla */}
        <div className="bg-white rounded-lg shadow overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b-2">
              <tr>
                <th className="text-left px-6 py-3">Folio</th>
                <th className="text-left px-6 py-3">Cliente</th>
                <th className="text-left px-6 py-3">Descripción</th>
                <th className="text-right px-6 py-3">Costo Total</th>
                <th className="text-right px-6 py-3">Anticipo</th>
                <th className="text-right px-6 py-3">Saldo</th>
                <th className="text-center px-6 py-3">Estado</th>
                <th className="text-center px-6 py-3">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {apartadosFiltrados.map((apt) => (
                <tr key={apt.id_apartado} className="border-b hover:bg-slate-50">
                  <td className="px-6 py-3 font-semibold">{apt.id_apartado}</td>
                  <td className="px-6 py-3">
                    <div className="text-slate-800 font-medium">{apt.nombre_cliente}</div>
                    <div className="text-sm text-slate-500">{apt.telefono_cliente}</div>
                  </td>
                  <td className="px-6 py-3 text-slate-700">{apt.descripcion_trabajo}</td>
                  <td className="px-6 py-3 text-right">
                    ${apt.costo_total.toLocaleString('es-ES')}
                  </td>
                  <td className="px-6 py-3 text-right">
                    ${apt.anticipo.toLocaleString('es-ES')}
                  </td>
                  <td className={`px-6 py-3 text-right font-bold ${apt.saldo_pendiente > 0 ? 'text-red-600' : 'text-green-600'}`}>
                    ${apt.saldo_pendiente.toLocaleString('es-ES')}
                  </td>
                  <td className="px-6 py-3 text-center">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getEstadoColor(apt.estado)}`}>
                      {apt.estado}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-center space-x-2">
                    {apt.saldo_pendiente > 0 && (
                      <button
                        onClick={() => setApartadoSeleccionado(apt.id_apartado)}
                        className="text-green-600 hover:bg-green-100 p-2 rounded"
                        title="Agregar abono"
                      >
                        + Abono
                      </button>
                    )}
                    <button className="text-blue-600 hover:bg-blue-100 p-2 rounded">
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => eliminarApartado(apt.id_apartado)}
                      className="text-red-600 hover:bg-red-100 p-2 rounded"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Modal para Abonar */}
        {apartadoSeleccionado && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg p-6 max-w-md w-full">
              <h3 className="text-xl font-bold mb-4">Registrar Abono</h3>
              <input
                type="number"
                placeholder="Monto del abono"
                value={montoAbono}
                onChange={(e) => setMontoAbono(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg mb-4"
              />
              <div className="flex gap-4">
                <button
                  onClick={() => handleAbonar(apartadoSeleccionado)}
                  className="btn-success flex-1"
                >
                  Abonar
                </button>
                <button
                  onClick={() => setApartadoSeleccionado(null)}
                  className="btn-secondary flex-1"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Apartados;
```

## 📝 Estructura de Datos

### Producto
```javascript
{
  codigo: string (PK),
  descripcion: string,
  categoria: string,
  precio_compra: number,
  precio_venta: number,
  stock_actual: number,
  nivel_reorden: number
}
```

### Venta
```javascript
{
  id_venta: string (PK),
  fecha_hora: Date,
  total_venta: number,
  tipo_venta: "Directa" | "Cobro de Apartado"
}
```

### Detalle Venta
```javascript
{
  id_detalle: string (PK),
  id_venta: string (FK),
  codigo_producto: string (FK),
  cantidad: number,
  precio_unitario: number,
  subtotal: number
}
```

### Apartado
```javascript
{
  id_apartado: string (PK),
  nombre_cliente: string,
  telefono_cliente: string,
  descripcion_trabajo: string,
  costo_total: number,
  anticipo: number,
  saldo_pendiente: number,
  estado: "Pendiente" | "Listo para Entregar" | "Entregado",
  fecha_creacion: Date
}
```

### Abono
```javascript
{
  id_abono: string (PK),
  id_apartado: string (FK),
  fecha_abono: Date,
  monto_abono: number
}
```

## 🎨 Componentes Utilitarios a Crear

- `FormularioProducto.jsx` - Modal para agregar/editar productos
- `FormularioApartado.jsx` - Modal para crear apartados
- `TablaHistorial.jsx` - Tabla para historial de ventas
- `ModalCambio.jsx` - Modal para ingresar monto recibido

## 💡 Tips de Desarrollo

1. **Siempre usa `useApp()`** para acceder al contexto
2. **Componentes pequeños y reutilizables** - facilita mantenimiento
3. **Props para configuración** - aumenta flexibilidad
4. **Validaciones en el formulario** - mejor UX
5. **Feedback visual** - usuarios saben qué pasó (confirmaciones, errores)

---

¡Listo para expandir el proyecto! 🚀
