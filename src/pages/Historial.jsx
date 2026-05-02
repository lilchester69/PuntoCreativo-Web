import React, { useState, useMemo } from 'react';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { useApp } from '../hooks/useApp';

const Historial = () => {
  const { ventas, detalleVentas, productos, historialApartados } = useApp();
  const [fechaSeleccionada, setFechaSeleccionada] = useState(
    new Date().toISOString().split('T')[0]
  );

  const cambiarFecha = (dias) => {
    const d = new Date(fechaSeleccionada);
    d.setDate(d.getDate() + dias);
    setFechaSeleccionada(d.toISOString().split('T')[0]);
  };

  // Filtrar ventas por fecha seleccionada
  const ventasPorFecha = useMemo(() => {
    return ventas.filter((venta) => {
      const fechaVenta = new Date(venta.fecha_hora).toISOString().split('T')[0];
      return fechaVenta === fechaSeleccionada;
    });
  }, [ventas, fechaSeleccionada]);

  // Calcular totales
  const totales = useMemo(() => {
    const ventasDirectas = ventasPorFecha
      .filter((v) => v.tipo_venta === 'Directa')
      .reduce((sum, v) => sum + v.total_venta, 0);

    const cobrosApartados = ventasPorFecha
      .filter((v) => v.tipo_venta === 'Cobro de Apartado')
      .reduce((sum, v) => sum + v.total_venta, 0);

    const totalRecaudado = ventasDirectas + cobrosApartados;

    return {
      totalVentas: ventasPorFecha.length,
      ventasDirectas,
      cobrosApartados,
      totalRecaudado,
    };
  }, [ventasPorFecha]);

  // Obtener descripción del producto
  const obtenerDescripcionProducto = (codigoProducto) => {
    if (!codigoProducto) return 'Producto desconocido';
    // Cobros de apartados usan código como 'APART-<id>'
    if (String(codigoProducto).startsWith('APART-')) {
      const id = String(codigoProducto).split('-')[1];
      return `Cobro Apartado #${id}`;
    }
    const producto = productos.find((p) => p.codigo === codigoProducto);
    return producto ? producto.descripcion : 'Producto desconocido';
  };

  // Formatear hora
  const formatHora = (fecha) => {
    return new Date(fecha).toLocaleTimeString('es-MX', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  // Obtener color del tipo de venta
  const getTipoVentaColor = (tipo) => {
    return tipo === 'Directa'
      ? 'bg-blue-100 text-blue-800'
      : 'bg-purple-100 text-purple-800';
  };

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Historial de Ventas</h1>
          <p className="text-slate-600">Consulta el registro completo de transacciones</p>
        </div>

        {/* Selector de Fecha */}
        <div className="mb-6 flex items-center gap-4">
          <div className="flex items-center gap-2 bg-white p-4 rounded-lg shadow-sm border border-slate-200">
            <Calendar size={20} className="text-blue-600" />
            <label className="text-sm font-semibold text-slate-700">Selecciona una fecha:</label>
            <div className="flex items-center gap-2">
              <button
                onClick={() => cambiarFecha(-1)}
                className="p-2 rounded hover:bg-slate-100"
                title="Día anterior"
              >
                <ChevronLeft size={16} />
              </button>
              <input
                type="date"
                value={fechaSeleccionada}
                onChange={(e) => setFechaSeleccionada(e.target.value)}
                className="px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={() => cambiarFecha(1)}
                className="p-2 rounded hover:bg-slate-100"
                title="Día siguiente"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <div className="flex-1 text-right text-slate-600">
            <p className="text-sm">
              Mostrando transacciones del{' '}
              <span className="font-semibold">
                {new Date(fechaSeleccionada).toLocaleDateString('es-MX', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
            </p>
          </div>
        </div>

        {/* Tabla de Ventas */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-6">
          {ventasPorFecha.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-200 text-slate-900 font-semibold">
                  <tr>
                    <th className="px-6 py-3 text-left">Nº Venta</th>
                    <th className="px-6 py-3 text-left">Hora</th>
                    <th className="px-6 py-3 text-left">Producto/Descripción</th>
                    <th className="px-6 py-3 text-right">Cantidad</th>
                    <th className="px-6 py-3 text-right">P. Unitario</th>
                    <th className="px-6 py-3 text-right">Subtotal</th>
                    <th className="px-6 py-3 text-center">Tipo de Venta</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {ventasPorFecha.map((venta) => {
                    const detalles = detalleVentas.filter((d) => d.id_venta === venta.id_venta);
                    return detalles.map((detalle, index) => (
                      <tr key={`${venta.id_venta}-${index}`} className="hover:bg-slate-50 transition-colors">
                        {index === 0 ? (
                          <>
                            <td
                              className="px-6 py-3 font-mono font-semibold text-slate-700"
                              rowSpan={detalles.length}
                            >
                              #{venta.id_venta}
                            </td>
                            <td
                              className="px-6 py-3 text-slate-600"
                              rowSpan={detalles.length}
                            >
                              {formatHora(venta.fecha_hora)}
                            </td>
                          </>
                        ) : null}
                        <td className="px-6 py-3 text-slate-700">
                          {obtenerDescripcionProducto(detalle.codigo_producto)}
                        </td>
                        <td className="px-6 py-3 text-right text-slate-700">
                          {detalle.cantidad}
                        </td>
                        <td className="px-6 py-3 text-right text-slate-700">
                          ${detalle.precio_unitario.toFixed(2)}
                        </td>
                        <td className="px-6 py-3 text-right font-semibold text-slate-700">
                          ${detalle.subtotal.toFixed(2)}
                        </td>
                        {index === 0 ? (
                          <td
                            className="px-6 py-3 text-center"
                            rowSpan={detalles.length}
                          >
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-semibold ${getTipoVentaColor(
                                venta.tipo_venta
                              )}`}
                            >
                              {venta.tipo_venta}
                            </span>
                          </td>
                        ) : null}
                      </tr>
                    ));
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12 text-slate-500">
              <p className="text-lg font-semibold">No hay ventas registradas para esta fecha</p>
            </div>
          )}
        </div>

        {/* Eventos de Apartados */}
        <div className="mt-6 mb-6 bg-white rounded-lg shadow-lg p-4">
          <h3 className="text-lg font-bold text-slate-900 mb-3">Eventos de Apartados</h3>
          {historialApartados.filter((ev) => new Date(ev.fecha).toISOString().split('T')[0] === fechaSeleccionada).length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-100 text-slate-800 font-semibold">
                  <tr>
                    <th className="px-4 py-2 text-left">Hora</th>
                    <th className="px-4 py-2 text-left">Tipo</th>
                    <th className="px-4 py-2 text-left">Apartado</th>
                    <th className="px-4 py-2 text-left">Notas</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {historialApartados
                    .filter((ev) => new Date(ev.fecha).toISOString().split('T')[0] === fechaSeleccionada)
                    .map((ev) => (
                      <tr key={ev.id_evento} className="hover:bg-slate-50">
                        <td className="px-4 py-2 text-slate-600">{new Date(ev.fecha).toLocaleTimeString('es-MX')}</td>
                        <td className="px-4 py-2 font-semibold text-slate-800">{ev.tipo}</td>
                        <td className="px-4 py-2 font-mono text-slate-700">#{ev.id_apartado}</td>
                        <td className="px-4 py-2 text-slate-700">{ev.notas}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-slate-500">No hay eventos de apartados para esta fecha</div>
          )}
        </div>

        {/* Resumen Financiero */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-200">
            <p className="text-sm text-blue-600 font-semibold">Total Ventas del Día</p>
            <p className="text-3xl font-bold text-blue-900">{totales.totalVentas}</p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 border border-green-200">
            <p className="text-sm text-green-600 font-semibold">Ventas Directas</p>
            <p className="text-2xl font-bold text-green-900">
              ${totales.ventasDirectas.toFixed(2)}
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 border border-purple-200">
            <p className="text-sm text-purple-600 font-semibold">Cobros de Apartados</p>
            <p className="text-2xl font-bold text-purple-900">
              ${totales.cobrosApartados.toFixed(2)}
            </p>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-6 border border-orange-200">
            <p className="text-sm text-orange-600 font-semibold">Monto Total Recaudado</p>
            <p className="text-3xl font-bold text-orange-900">
              ${totales.totalRecaudado.toFixed(2)}
            </p>
          </div>
        </div>

        {/* Gráfico Pie Chart Simulado */}
        {totales.totalRecaudado > 0 && (
          <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Composición de Ingresos</h3>
            <div className="flex gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-4 h-4 rounded-full bg-blue-600"></div>
                  <p className="text-slate-700">Ventas Directas</p>
                  <span className="ml-auto font-semibold text-blue-600">
                    {(
                      (totales.ventasDirectas / totales.totalRecaudado) *
                      100
                    ).toFixed(1)}
                    %
                  </span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{
                      width: `${
                        (totales.ventasDirectas / totales.totalRecaudado) * 100
                      }%`,
                    }}
                  ></div>
                </div>
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-4 h-4 rounded-full bg-purple-600"></div>
                  <p className="text-slate-700">Cobros de Apartados</p>
                  <span className="ml-auto font-semibold text-purple-600">
                    {(
                      (totales.cobrosApartados / totales.totalRecaudado) *
                      100
                    ).toFixed(1)}
                    %
                  </span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className="bg-purple-600 h-2 rounded-full"
                    style={{
                      width: `${
                        (totales.cobrosApartados / totales.totalRecaudado) * 100
                      }%`,
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Historial;
