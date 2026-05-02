import React, { useState, useMemo } from 'react';
import { Plus, Search, Trash2, Edit2, AlertCircle, PlusSquare } from 'lucide-react';
import { useApp } from '../hooks/useApp';

const Inventario = () => {
  const { productos, agregarProducto, actualizarProducto, eliminarProducto, actualizarStock } = useApp();
  const [busqueda, setBusqueda] = useState('');
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('Todas');
  const [mostrarModal, setMostrarModal] = useState(false);
  const [editando, setEditando] = useState(null);
  const [formData, setFormData] = useState({
    codigo: '',
    descripcion: '',
    categoria: '',
    precio_compra: '',
    precio_venta: '',
    stock_actual: '',
    nivel_reorden: '',
    imagen: '',
  });

  // Modal ajuste de stock
  const [mostrarModalStock, setMostrarModalStock] = useState(false);
  const [stockModalProd, setStockModalProd] = useState(null);
  const [stockModalMode, setStockModalMode] = useState('add'); // 'add' or 'set'
  const [stockModalValue, setStockModalValue] = useState('');

  // Filtrar productos por búsqueda
  const categorias = useMemo(() => {
    const cats = Array.from(new Set(productos.map((p) => p.categoria || ''))).filter(Boolean);
    return ['Todas', ...cats];
  }, [productos]);

  const productosFiltrados = useMemo(() => {
    return productos.filter((prod) => {
      const matchesBusqueda =
        prod.descripcion.toLowerCase().includes(busqueda.toLowerCase()) ||
        prod.codigo.toLowerCase().includes(busqueda.toLowerCase()) ||
        prod.categoria.toLowerCase().includes(busqueda.toLowerCase());
      const matchesCategoria = categoriaSeleccionada === 'Todas' || prod.categoria === categoriaSeleccionada;
      return matchesBusqueda && matchesCategoria;
    });
  }, [productos, busqueda, categoriaSeleccionada]);

  // Calcular totales
  const totales = useMemo(() => {
    const totalValor = productos.reduce(
      (sum, prod) => sum + prod.precio_compra * prod.stock_actual,
      0
    );
    const productosStockBajo = productos.filter(
      (prod) => prod.stock_actual <= prod.nivel_reorden
    );
    return {
      totalValor,
      totalProductos: productos.length,
      stockBajo: productosStockBajo.length,
    };
  }, [productos]);

  // Manejar cambios en el formulario
  const handleChangeForm = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'codigo' ? value : value,
    }));
  };

  // Abrir modal para nuevo producto
  const handleNuevoProducto = () => {
    // autogenerar código: tomar el mayor código numérico e incrementar
    const numericCodes = productos
      .map((p) => (typeof p.codigo === 'string' && /^\d+$/.test(p.codigo) ? parseInt(p.codigo, 10) : NaN))
      .filter((n) => !isNaN(n));
    const maxCode = numericCodes.length > 0 ? Math.max(...numericCodes) : null;
    const nuevoCodigo = maxCode ? String(maxCode + 1) : `PROD${Date.now()}`;

    setFormData({
      codigo: nuevoCodigo,
      descripcion: '',
      categoria: '',
      precio_compra: '',
      precio_venta: '',
      stock_actual: '',
      nivel_reorden: '',
      imagen: '',
    });
    setEditando(null);
    setMostrarModal(true);
  };

  // Abrir modal para editar
  const handleEditar = (producto) => {
    setFormData(producto);
    setEditando(producto.codigo);
    setMostrarModal(true);
  };

  // Aplicar ajuste de stock desde modal
  const handleApplyStockAdjustment = () => {
    if (!stockModalProd) return;
    const valor = parseInt(stockModalValue) || 0;
    if (valor < 0) {
      alert('Ingresa un número válido');
      return;
    }

    const nuevoStock = stockModalMode === 'add'
      ? (stockModalProd.stock_actual || 0) + valor
      : valor;

    actualizarStock(stockModalProd.codigo, nuevoStock);
    setMostrarModalStock(false);
    setStockModalProd(null);
    setStockModalValue('');
  };

  // Guardar producto
  const handleGuardar = () => {
    if (
      !formData.codigo ||
      !formData.descripcion ||
      !formData.categoria ||
      !formData.precio_compra ||
      !formData.precio_venta ||
      !formData.stock_actual ||
      !formData.nivel_reorden
    ) {
      alert('Por favor completa todos los campos');
      return;
    }

    const datosProducto = {
      ...formData,
      precio_compra: parseFloat(formData.precio_compra),
      precio_venta: parseFloat(formData.precio_venta),
      stock_actual: parseInt(formData.stock_actual),
      nivel_reorden: parseInt(formData.nivel_reorden),
      imagen: formData.imagen || '',
    };

    if (editando) {
      actualizarProducto(editando, datosProducto);
    } else {
      agregarProducto(datosProducto);
    }

    setMostrarModal(false);
  };

  // Eliminar producto
  const handleEliminar = (codigo) => {
    if (confirm('¿Estás seguro de que deseas eliminar este producto?')) {
      eliminarProducto(codigo);
    }
  };

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Gestión de Inventario</h1>
          <p className="text-slate-600">Administra el catálogo de productos y control de stock</p>
        </div>

        {/* Controles Superiores */}
        <div className="flex gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Buscar por código, nombre o categoría..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <select
              value={categoriaSeleccionada}
              onChange={(e) => setCategoriaSeleccionada(e.target.value)}
              className="px-3 py-2 border border-slate-300 rounded-lg bg-white"
            >
              {categorias.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <button
            onClick={handleNuevoProducto}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus size={20} />
            Agregar Producto
          </button>
        </div>

        {/* Tabla de Productos */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-6">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-200 text-slate-900 font-semibold">
                <tr>
                  <th className="px-6 py-3 text-left">Código</th>
                  <th className="px-6 py-3 text-left">Producto</th>
                  <th className="px-6 py-3 text-left">Categoría</th>
                  <th className="px-6 py-3 text-right">Precio Compra</th>
                  <th className="px-6 py-3 text-right">Precio Venta</th>
                  <th className="px-6 py-3 text-right">Stock</th>
                  <th className="px-6 py-3 text-right">Nivel Reorden</th>
                  <th className="px-6 py-3 text-center">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {productosFiltrados.map((producto) => {
                  const stockBajo = producto.stock_actual <= producto.nivel_reorden;
                  return (
                    <tr key={producto.codigo} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-3 font-mono text-slate-700">{producto.codigo}</td>
                      <td className="px-6 py-3 text-slate-700">{producto.descripcion}</td>
                      <td className="px-6 py-3 text-slate-700">{producto.categoria}</td>
                      <td className="px-6 py-3 text-right text-slate-700">
                        ${producto.precio_compra.toFixed(2)}
                      </td>
                      <td className="px-6 py-3 text-right text-slate-700">
                        ${producto.precio_venta.toFixed(2)}
                      </td>
                      <td
                        className={`px-6 py-3 text-right font-semibold ${
                          stockBajo
                            ? 'text-red-600 bg-red-50'
                            : 'text-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-end gap-2">
                          {stockBajo && <AlertCircle size={16} className="text-red-600" />}
                          {producto.stock_actual}
                        </div>
                      </td>
                      <td className="px-6 py-3 text-right text-slate-700">
                        {producto.nivel_reorden}
                      </td>
                      <td className="px-6 py-3 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => handleEditar(producto)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Editar"
                          >
                            <Edit2 size={18} />
                          </button>
                          <button
                            onClick={() => {
                              setStockModalProd(producto);
                              setStockModalMode('add');
                              setStockModalValue('');
                              setMostrarModalStock(true);
                            }}
                            className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                            title="Ajustar Stock"
                          >
                            <PlusSquare size={18} />
                          </button>
                          <button
                            onClick={() => handleEliminar(producto.codigo)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Eliminar"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer - Resumen */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-200">
            <p className="text-sm text-blue-600 font-semibold">Total Productos Diferentes</p>
            <p className="text-3xl font-bold text-blue-900">{totales.totalProductos}</p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 border border-green-200">
            <p className="text-sm text-green-600 font-semibold">Valor Total Inventario</p>
            <p className="text-3xl font-bold text-green-900">${totales.totalValor.toFixed(2)}</p>
          </div>
          <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-lg p-6 border border-red-200">
            <p className="text-sm text-red-600 font-semibold">Productos Stock Bajo</p>
            <p className="text-3xl font-bold text-red-900">{totales.stockBajo}</p>
          </div>
        </div>
      </div>

      {/* Modal */}
      {mostrarModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
            <h2 className="text-2xl font-bold mb-6 text-slate-900">
              {editando ? 'Editar Producto' : 'Nuevo Producto'}
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  Código
                </label>
                <input
                  type="text"
                  name="codigo"
                  value={formData.codigo}
                  onChange={handleChangeForm}
                  disabled={editando ? true : false}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-100"
                  placeholder="Ej: 105"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  Descripción
                </label>
                <input
                  type="text"
                  name="descripcion"
                  value={formData.descripcion}
                  onChange={handleChangeForm}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Nombre del producto"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  Categoría
                </label>
                <input
                  type="text"
                  name="categoria"
                  value={formData.categoria}
                  onChange={handleChangeForm}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Ej: Papelería"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    Precio Compra
                  </label>
                  <input
                    type="number"
                    name="precio_compra"
                    value={formData.precio_compra}
                    onChange={handleChangeForm}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="0.00"
                    step="0.01"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    Precio Venta
                  </label>
                  <input
                    type="number"
                    name="precio_venta"
                    value={formData.precio_venta}
                    onChange={handleChangeForm}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="0.00"
                    step="0.01"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    Stock Actual
                  </label>
                  <input
                    type="number"
                    name="stock_actual"
                    value={formData.stock_actual}
                    onChange={handleChangeForm}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    Nivel Reorden
                  </label>
                  <input
                    type="number"
                    name="nivel_reorden"
                    value={formData.nivel_reorden}
                    onChange={handleChangeForm}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="0"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  URL Imagen (opcional)
                </label>
                <input
                  type="url"
                  name="imagen"
                  value={formData.imagen}
                  onChange={handleChangeForm}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="https://..."
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setMostrarModal(false)}
                className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-semibold"
              >
                Cancelar
              </button>
              <button
                onClick={handleGuardar}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Modal Ajuste Stock */}
      {mostrarModalStock && stockModalProd && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full mx-4">
            <h3 className="text-xl font-bold mb-4">Ajustar Stock - {stockModalProd.descripcion}</h3>

            <div className="mb-4">
              <label className="inline-flex items-center mr-4">
                <input
                  type="radio"
                  name="stockMode"
                  checked={stockModalMode === 'add'}
                  onChange={() => setStockModalMode('add')}
                  className="mr-2"
                />
                Aumentar por cantidad
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="stockMode"
                  checked={stockModalMode === 'set'}
                  onChange={() => setStockModalMode('set')}
                  className="mr-2"
                />
                Definir stock exacto
              </label>
            </div>

            <div className="mb-4">
              <input
                type="number"
                value={stockModalValue}
                onChange={(e) => setStockModalValue(e.target.value)}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg"
                placeholder={stockModalMode === 'add' ? 'Cantidad a agregar' : 'Nuevo stock'}
              />
              <p className="text-xs text-slate-500 mt-2">Stock actual: {stockModalProd.stock_actual}</p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setMostrarModalStock(false)}
                className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-semibold"
              >
                Cancelar
              </button>
              <button
                onClick={handleApplyStockAdjustment}
                className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-semibold"
              >
                Aplicar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inventario;
