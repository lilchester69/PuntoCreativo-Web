import React from 'react';
import { ShoppingCart, Package, FileText, Clock, LogOut } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    {
      id: 'ventas',
      label: 'Ventas del Día',
      icon: ShoppingCart,
      color: 'text-blue-600',
    },
    {
      id: 'inventario',
      label: 'Inventario',
      icon: Package,
      color: 'text-green-600',
    },
    {
      id: 'apartados',
      label: 'Apartados',
      icon: FileText,
      color: 'text-purple-600',
    },
    {
      id: 'historial',
      label: 'Historial',
      icon: Clock,
      color: 'text-orange-600',
    },
  ];

  return (
    <div className="w-64 bg-gradient-to-b from-slate-900 to-slate-800 text-white h-screen flex flex-col shadow-2xl fixed left-0 top-0">
      {/* Header */}
      <div className="p-6 border-b border-slate-700">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center">
            <span className="text-xl font-bold">PC</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Punto Creativo</h1>
            <p className="text-xs text-slate-400">POS & Inventario</p>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-white text-slate-900 shadow-md'
                  : 'text-slate-300 hover:bg-slate-700 hover:text-white'
              }`}
            >
              <IconComponent
                size={22}
                className={isActive ? 'text-slate-900' : item.color}
              />
              <span className="font-medium">{item.label}</span>
              {isActive && (
                <div className="ml-auto w-2 h-2 bg-slate-900 rounded-full"></div>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-700">
        <div className="mb-4 p-3 bg-slate-700 bg-opacity-50 rounded-lg">
          <p className="text-xs text-slate-400">Fecha</p>
          <p className="text-sm font-semibold text-white">
            {new Date().toLocaleDateString('es-ES', {
              weekday: 'short',
              month: 'short',
              day: 'numeric',
            })}
          </p>
        </div>
        <button className="w-full flex items-center gap-2 px-4 py-2 text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg transition-all duration-200">
          <LogOut size={20} />
          <span className="text-sm">Salir</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
