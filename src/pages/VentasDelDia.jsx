import React from 'react';
import SelectorProductos from '../components/SelectorProductos';
import TablaCarrito from '../components/TablaCarrito';
import PanelTotales from '../components/PanelTotales';
import { useApp } from '../hooks/useApp';

const VentasDelDia = () => {
  const { actualizarCantidadCarrito } = useApp();

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">
            Punto de Venta (POS)
          </h1>
          <p className="text-slate-600">
            Registra ventas rápidas y controla el inventario
          </p>
        </div>

        {/* Contenido Principal: selector al centro, carrito + totales a la derecha */}
        <div className="flex gap-6">
          <div className="flex-1">
            <SelectorProductos />
          </div>

          <div className="w-96 flex flex-col gap-4">
            <TablaCarrito onEditarCantidad={actualizarCantidadCarrito} />
            <PanelTotales />
          </div>
        </div>
      </div>
    </div>
  );
};

export default VentasDelDia;
