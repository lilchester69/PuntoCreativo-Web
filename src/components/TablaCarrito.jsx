import React from 'react';
import { Trash2, Edit2 } from 'lucide-react';
import { useApp } from '../hooks/useApp';

const TablaCarrito = ({ onEditarCantidad }) => {
  const { carritoActual, eliminarDelCarrito, productos } = useApp();

  if (carritoActual.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-bold text-slate-800 mb-4">
          Carrito Actual
        </h2>
        <div className="text-center py-12 text-slate-500">
          <p className="text-lg">El carrito está vacío</p>
          <p className="text-sm">Selecciona productos para comenzar</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-xl font-bold text-slate-800 mb-4">Carrito Actual</h2>

      {/* Tabla con scroll horizontal en móvil */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b-2 border-slate-300 bg-slate-50">
              <th className="text-left px-4 py-3 font-semibold text-slate-700">
                Producto
              </th>
              <th className="text-center px-4 py-3 font-semibold text-slate-700">
                Cantidad
              </th>
              <th className="text-right px-4 py-3 font-semibold text-slate-700">
                Precio Unit.
              </th>
              <th className="text-right px-4 py-3 font-semibold text-slate-700">
                Total
              </th>
              <th className="text-center px-4 py-3 font-semibold text-slate-700">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody>
            {carritoActual.map((item, idx) => (
              <tr key={idx} className="border-b border-slate-200 hover:bg-blue-50 transition-colors">
                <td className="px-4 py-3 text-slate-800 font-medium">
                  <div className="flex items-center gap-3">
                    {item.imagen && (
                      <img
                        src={item.imagen}
                        alt={item.descripcion}
                        className="w-10 h-10 object-cover rounded"
                      />
                    )}
                    <span>{item.descripcion}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-center">
                  <input
                    type="number"
                    min="1"
                    max={
                      (productos.find((p) => p.codigo === item.codigo)
                        ?.stock_actual) || item.cantidad
                    }
                    value={item.cantidad}
                    onChange={(e) =>
                      onEditarCantidad(item.codigo, parseInt(e.target.value) || 1)
                    }
                    className="w-16 px-2 py-1 border border-slate-300 rounded text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </td>
                <td className="px-4 py-3 text-right text-slate-700">
                  ${item.precio_unitario.toLocaleString('es-ES')}
                </td>
                <td className="px-4 py-3 text-right font-bold text-blue-600">
                  ${item.subtotal.toLocaleString('es-ES')}
                </td>
                <td className="px-4 py-3 text-center">
                  <button
                    onClick={() => eliminarDelCarrito(item.codigo)}
                    className="inline-flex items-center justify-center p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                    title="Eliminar del carrito"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Resumen */}
      <div className="mt-4 p-4 bg-slate-50 rounded-lg">
        <p className="text-right text-slate-700">
          <span className="font-semibold">Total de Artículos:</span> {carritoActual.length}
        </p>
      </div>
    </div>
  );
};

export default TablaCarrito;
