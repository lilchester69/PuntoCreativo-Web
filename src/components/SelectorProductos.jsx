import React, { useState } from 'react';
import { Search, Plus } from 'lucide-react';
import { useApp } from '../hooks/useApp';

const SelectorProductos = () => {
  const { productos, agregarAlCarrito } = useApp();
  const [busqueda, setBusqueda] = useState('');
  const [cantidad, setCantidad] = useState(1);

  const productosFiltrados = productos.filter(
    (prod) =>
      prod.descripcion.toLowerCase().includes(busqueda.toLowerCase()) ||
      prod.codigo.toLowerCase().includes(busqueda.toLowerCase())
  );

  const handleAgregar = (producto) => {
    const disponible = producto.stock_actual || 0;
    const qty = Math.min(cantidad, disponible);
    if (qty <= 0) return;
    agregarAlCarrito(producto, qty);
    setBusqueda('');
    setCantidad(1);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-2xl font-bold text-slate-800 mb-4">
        Seleccionar Productos
      </h2>

      {/* Buscador */}
      <div className="flex gap-3 mb-4">
        <div className="flex-1 relative">
          <Search
            size={20}
            className="absolute left-3 top-3 text-slate-400"
          />
          <input
            type="text"
            placeholder="Buscar por nombre o código..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <input
          type="number"
          min="1"
          value={cantidad}
          onChange={(e) => setCantidad(Math.max(1, parseInt(e.target.value) || 1))}
          className="w-20 px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Cant."
        />
      </div>

      {/* Productos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-h-64 overflow-y-auto">
          {productosFiltrados.length > 0 ? (
          productosFiltrados.map((prod) => (
            <div
              key={prod.codigo}
              className="border border-slate-200 rounded-lg p-3 hover:bg-blue-50 transition-colors"
            >
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    {prod.imagen && (
                      <img
                        src={prod.imagen}
                        alt={prod.descripcion}
                        className="w-12 h-12 object-cover rounded"
                      />
                    )}
                    <div>
                      <p className="font-semibold text-slate-800 text-sm">
                        {prod.descripcion}
                      </p>
                      <p className="text-xs text-slate-500">{prod.codigo}</p>
                    </div>
                  </div>
                </div>
                {prod.stock_actual <= prod.nivel_reorden && (
                  <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">
                    Stock Bajo
                  </span>
                )}
              </div>

              <div className="flex justify-between items-center">
                <div>
                  <p className="text-xs text-slate-500">Precio</p>
                  <p className="font-bold text-slate-800">
                    ${prod.precio_venta.toLocaleString('es-ES')}
                  </p>
                </div>
                <button
                  onClick={() => handleAgregar(prod)}
                  disabled={prod.stock_actual === 0}
                  className={`p-2 rounded-lg transition-colors ${
                    prod.stock_actual === 0
                      ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      : 'bg-blue-500 text-white hover:bg-blue-600'
                  }`}
                >
                  <Plus size={20} />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-8 text-slate-500">
            {busqueda
              ? 'No se encontraron productos'
              : 'Escribe para buscar productos'}
          </div>
        )}
      </div>
    </div>
  );
};

export default SelectorProductos;
