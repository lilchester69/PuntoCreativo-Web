import React, { useState, useMemo } from 'react';
import { Plus, DollarSign, Trash2, Check } from 'lucide-react';
import { useApp } from '../hooks/useApp';

const Apartados = () => {
  const {
    apartados,
    crearApartado,
    registrarAbono,
    eliminarApartado,
    actualizarEstadoApartado,
    marcarEntregadoApartado,
  } = useApp();

  const [filtro, setFiltro] = useState('Todos');
  const [mostrarModal, setMostrarModal] = useState(false);
  const [mostrarModalAbono, setMostrarModalAbono] = useState(false);
  const [apartadoSeleccionado, setApartadoSeleccionado] = useState(null);
  const [montoAbono, setMontoAbono] = useState('');
  const [formData, setFormData] = useState({
    nombre_cliente: '',
    telefono_cliente: '',
    descripcion_trabajo: '',
    costo_total: '',
    anticipo: '',
  });

  // Filtrar apartados
  const apartadosFiltrados = useMemo(() => {
    if (filtro === 'Todos') {
      return apartados.filter((apt) => apt.estado !== 'Entregado');
    }
    return apartados.filter((apt) => apt.estado === filtro);
  }, [apartados, filtro]);

  // Manejar cambios en el formulario
  const handleChangeForm = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Abrir modal para nuevo apartado
  const handleNuevoApartado = () => {
    setFormData({
      nombre_cliente: '',
      telefono_cliente: '',
      descripcion_trabajo: '',
      costo_total: '',
      anticipo: '',
    });
    setMostrarModal(true);
  };

  // Guardar nuevo apartado
  const handleGuardarApartado = () => {
    if (
      !formData.nombre_cliente ||
      !formData.descripcion_trabajo ||
      !formData.costo_total ||
      !formData.anticipo
    ) {
      alert('Por favor completa todos los campos');
      return;
    }

    const datosApartado = {
      nombre_cliente: formData.nombre_cliente,
      telefono_cliente: formData.telefono_cliente,
      descripcion_trabajo: formData.descripcion_trabajo,
      costo_total: parseFloat(formData.costo_total),
      anticipo: parseFloat(formData.anticipo),
    };

    crearApartado(datosApartado);
    setMostrarModal(false);
  };

  // Abrir modal de abono
  const handleAbrirAbono = (apartado) => {
    setApartadoSeleccionado(apartado);
    setMontoAbono('');
    setMostrarModalAbono(true);
  };

  // Registrar abono
  const handleRegistrarAbono = () => {
    if (!montoAbono || parseFloat(montoAbono) <= 0) {
      alert('Por favor ingresa un monto válido');
      return;
    }

    const monto = parseFloat(montoAbono);
    if (monto > apartadoSeleccionado.saldo_pendiente) {
      alert('El monto excede el saldo pendiente');
      return;
    }

    registrarAbono(apartadoSeleccionado.id_apartado, monto);
    setMostrarModalAbono(false);
    setMontoAbono('');
  };

  // Cambiar estado del apartado
  const handleCambiarEstado = (idApartado, nuevoEstado) => {
    actualizarEstadoApartado(idApartado, nuevoEstado);
  };

  // Eliminar apartado
  const handleEliminar = (idApartado) => {
    if (confirm('¿Estás seguro de que deseas eliminar este apartado?')) {
      eliminarApartado(idApartado);
    }
  };

  // Función auxiliar para formatear fecha
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('es-MX', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
  };

  // Obtener color del estado
  const getEstadoColor = (estado) => {
    switch (estado) {
      case 'Pendiente':
        return 'bg-yellow-100 text-yellow-800';
      case 'Listo para Entregar':
        return 'bg-blue-100 text-blue-800';
      case 'Entregado':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Gestión de Apartados</h1>
          <p className="text-slate-600">Administra trabajos pendientes y abonos de clientes</p>
        </div>

        {/* Controles Superiores */}
        <div className="flex gap-4 mb-6">
          <div className="flex gap-2">
            {['Todos', 'Pendiente', 'Listo para Entregar', 'Entregado'].map((estado) => (
              <button
                key={estado}
                onClick={() => setFiltro(estado)}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                  filtro === estado
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
              >
                {estado}
              </button>
            ))}
          </div>

          <button
            onClick={handleNuevoApartado}
            className="ml-auto flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            <Plus size={20} />
            Nuevo Apartado
          </button>
        </div>

        {/* Tabla de Apartados */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-200 text-slate-900 font-semibold">
                <tr>
                  <th className="px-6 py-3 text-left">ID</th>
                  <th className="px-6 py-3 text-left">Cliente</th>
                  <th className="px-6 py-3 text-left">Teléfono</th>
                  <th className="px-6 py-3 text-left">Descripción</th>
                  <th className="px-6 py-3 text-right">Costo Total</th>
                  <th className="px-6 py-3 text-right">Anticipo</th>
                  <th className="px-6 py-3 text-right">Saldo</th>
                  <th className="px-6 py-3 text-center">Estado</th>
                  <th className="px-6 py-3 text-left">Fecha</th>
                  <th className="px-6 py-3 text-center">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {apartadosFiltrados.map((apartado) => (
                  <tr key={apartado.id_apartado} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-3 font-mono font-semibold text-slate-700">
                      #{apartado.id_apartado}
                    </td>
                    <td className="px-6 py-3 text-slate-700 font-semibold">
                      {apartado.nombre_cliente}
                    </td>
                    <td className="px-6 py-3 text-slate-600">{apartado.telefono_cliente}</td>
                    <td className="px-6 py-3 text-slate-700">{apartado.descripcion_trabajo}</td>
                    <td className="px-6 py-3 text-right text-slate-700">
                      ${apartado.costo_total.toFixed(2)}
                    </td>
                    <td className="px-6 py-3 text-right text-green-600 font-semibold">
                      ${apartado.anticipo.toFixed(2)}
                    </td>
                    <td
                      className={`px-6 py-3 text-right font-semibold ${
                        apartado.saldo_pendiente > 0 ? 'text-red-600' : 'text-green-600'
                      }`}
                    >
                      ${apartado.saldo_pendiente.toFixed(2)}
                    </td>
                    <td className="px-6 py-3 text-center">
                      {apartado.estado === 'Listo para Entregar' ? (
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${getEstadoColor(
                            'Listo para Entregar'
                          )}`}
                        >
                          Listo
                        </span>
                      ) : (
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${getEstadoColor(
                            apartado.estado
                          )}`}
                        >
                          {apartado.estado}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-3 text-slate-600">
                      {formatDate(apartado.fecha_creacion)}
                    </td>
                    <td className="px-6 py-3 text-center">
                      <div className="flex items-center justify-center gap-2">
                        {apartado.saldo_pendiente > 0 && (
                          <button
                            onClick={() => handleAbrirAbono(apartado)}
                            className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                            title="Abonar"
                          >
                            <DollarSign size={18} />
                          </button>
                        )}
                        {apartado.estado === 'Listo para Entregar' && (
                          <button
                            onClick={() => marcarEntregadoApartado(apartado.id_apartado)}
                            className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                            title="Marcar como Entregado"
                          >
                            Entregar
                          </button>
                        )}
                        <button
                          onClick={() => handleEliminar(apartado.id_apartado)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Eliminar"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {apartadosFiltrados.length === 0 && (
            <div className="text-center py-8 text-slate-500">
              <p className="text-lg font-semibold">No hay apartados en esta categoría</p>
            </div>
          )}
        </div>
      </div>

      {/* Modal Nuevo Apartado */}
      {mostrarModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
            <h2 className="text-2xl font-bold mb-6 text-slate-900">Crear Nuevo Apartado</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  Nombre del Cliente
                </label>
                <input
                  type="text"
                  name="nombre_cliente"
                  value={formData.nombre_cliente}
                  onChange={handleChangeForm}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="Nombre completo"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  Teléfono (Opcional)
                </label>
                <input
                  type="tel"
                  name="telefono_cliente"
                  value={formData.telefono_cliente}
                  onChange={handleChangeForm}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="8115145876"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  Descripción del Trabajo
                </label>
                <textarea
                  name="descripcion_trabajo"
                  value={formData.descripcion_trabajo}
                  onChange={handleChangeForm}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="Describe el trabajo a realizar"
                  rows="3"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    Costo Total
                  </label>
                  <input
                    type="number"
                    name="costo_total"
                    value={formData.costo_total}
                    onChange={handleChangeForm}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="0.00"
                    step="0.01"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    Anticipo
                  </label>
                  <input
                    type="number"
                    name="anticipo"
                    value={formData.anticipo}
                    onChange={handleChangeForm}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="0.00"
                    step="0.01"
                  />
                </div>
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
                onClick={handleGuardarApartado}
                className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold"
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Registrar Abono */}
      {mostrarModalAbono && apartadoSeleccionado && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
            <h2 className="text-2xl font-bold mb-6 text-slate-900">Registrar Abono</h2>

            <div className="bg-slate-100 p-4 rounded-lg mb-6">
              <p className="text-sm text-slate-600">Cliente: {apartadoSeleccionado.nombre_cliente}</p>
              <p className="text-sm text-slate-600">
                Saldo pendiente: ${apartadoSeleccionado.saldo_pendiente.toFixed(2)}
              </p>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Monto del Abono
              </label>
              <input
                type="number"
                value={montoAbono}
                onChange={(e) => setMontoAbono(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-lg"
                placeholder="0.00"
                step="0.01"
              />
              <p className="text-xs text-slate-500 mt-2">
                Máximo: ${apartadoSeleccionado.saldo_pendiente.toFixed(2)}
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setMostrarModalAbono(false)}
                className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-semibold"
              >
                Cancelar
              </button>
              <button
                onClick={handleRegistrarAbono}
                className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold"
              >
                Registrar Abono
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Apartados;
