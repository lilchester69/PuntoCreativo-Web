import React, { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { useApp } from '../hooks/useApp';

const PanelTotales = () => {
  const {
    carritoActual,
    calcularTotalCarrito,
    calcularTotalesDelDia,
    registrarVentaDirecta,
  } = useApp();

  const [montoRecibido, setMontoRecibido] = useState('');
  const [mostrarConfirmacion, setMostrarConfirmacion] = useState(false);
  const [cambioPendiente, setCambioPendiente] = useState(null);

  const totalCarrito = calcularTotalCarrito();
  const totalesDelDia = calcularTotalesDelDia();
  const montoNum = parseFloat(montoRecibido);
  const cambioPreview = !isNaN(montoNum) ? Math.max(0, montoNum - totalCarrito) : 0;

  // Cuando inicia una nueva venta (se agrega producto al carrito), ocultar cambio anterior.
  useEffect(() => {
    if (carritoActual.length > 0 && cambioPendiente !== null) {
      setCambioPendiente(null);
    }
  }, [carritoActual.length, cambioPendiente]);

  const handleRegistrarVenta = () => {
    if (carritoActual.length === 0) {
      alert('El carrito está vacío');
      return;
    }

    if (montoRecibido === '' || isNaN(montoNum)) {
      alert('Debes ingresar el monto recibido');
      return;
    }

    if (montoNum < totalCarrito) {
      alert('El monto recibido es insuficiente');
      return;
    }

    const resultado = registrarVentaDirecta(carritoActual, montoNum);
    if (!resultado) {
      alert('No fue posible registrar la venta');
      return;
    }

    setCambioPendiente(resultado.cambio || 0);
    
    // Mostrar confirmación
    setMostrarConfirmacion(true);
    setMontoRecibido('');
    
    setTimeout(() => setMostrarConfirmacion(false), 3000);
  };

  return (
    <div className="bg-gradient-to-b from-blue-50 to-slate-100 rounded-lg shadow-lg p-6 mb-6">
      {/* Totales del Día: solo total visible */}
      <div className="mb-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-4 shadow text-white">
          <p className="text-xs font-semibold opacity-90">TOTAL DEL DÍA</p>
          <p className="text-2xl font-bold">
            ${totalesDelDia.montoTotalDelDia.toLocaleString('es-ES')}
          </p>
        </div>
      </div>

      {/* Carrito Actual */}
      <div className="bg-white rounded-lg p-4 mb-6 border-2 border-blue-200">
        <div className="flex justify-between items-center mb-2">
          <span className="text-slate-700 font-semibold">Total Actual:</span>
          <span className="text-3xl font-bold text-blue-600">
            ${totalCarrito.toLocaleString('es-ES')}
          </span>
        </div>
        <p className="text-sm text-slate-500">
          {carritoActual.length} artículo{carritoActual.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Monto Recibido y Cambio */}
      {carritoActual.length > 0 && (
        <div className="bg-white rounded-lg p-4 mb-6 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Monto Recibido
            </label>
            <input
              type="number"
              placeholder="Ingresa el monto"
              value={montoRecibido}
              onChange={(e) => setMontoRecibido(e.target.value)}
              className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 text-lg font-semibold"
            />
          </div>

          {montoRecibido && (
            <div className="flex gap-4">
              <div className="flex-1">
                <p className="text-xs text-slate-600 font-semibold">TOTAL</p>
                <p className="text-xl font-bold text-slate-800">
                  ${totalCarrito.toLocaleString('es-ES')}
                </p>
              </div>
              <div className="flex-1">
                <p className="text-xs text-slate-600 font-semibold">CAMBIO</p>
                <p
                  className={`text-xl font-bold ${
                    cambioPreview >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  ${cambioPreview.toLocaleString('es-ES')}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Botón Registrar Venta */}
      <button
        onClick={handleRegistrarVenta}
        disabled={carritoActual.length === 0}
        className={`w-full py-4 rounded-lg font-bold text-lg transition-all duration-200 flex items-center justify-center gap-2 ${
          carritoActual.length === 0
            ? 'bg-slate-300 text-slate-600 cursor-not-allowed'
            : 'bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700 shadow-lg hover:shadow-xl'
        }`}
      >
        <Check size={24} />
        REGISTRAR VENTA
      </button>

      {/* Confirmación */}
      {mostrarConfirmacion && (
        <div className="mt-4 p-4 bg-green-100 border-2 border-green-500 rounded-lg text-center">
          <p className="text-green-800 font-bold text-lg">
            ✓ Venta registrada exitosamente
          </p>
          <p className="text-green-700 text-sm">El carrito se ha limpiado</p>
        </div>
      )}

      {cambioPendiente !== null && (
        <div className="mt-4 p-4 bg-amber-100 border-2 border-amber-400 rounded-lg">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-amber-900 font-bold">Cambio a entregar</p>
              <p className="text-2xl font-bold text-amber-800">
                ${cambioPendiente.toLocaleString('es-ES', { minimumFractionDigits: 2 })}
              </p>
            </div>
            <button
              onClick={() => setCambioPendiente(null)}
              className="p-1 rounded hover:bg-amber-200 text-amber-800"
              title="Cerrar"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PanelTotales;
