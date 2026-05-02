import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import VentasDelDia from './pages/VentasDelDia';
import Inventario from './pages/Inventario';
import Apartados from './pages/Apartados';
import Historial from './pages/Historial';

function App() {
  const [activeTab, setActiveTab] = useState('ventas');

  return (
    <div className="flex bg-slate-100 h-screen">
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content */}
      <div className="ml-64 flex-1 flex flex-col">
        {/* Tab Content */}
        {activeTab === 'ventas' && <VentasDelDia />}
        {activeTab === 'inventario' && <Inventario />}
        {activeTab === 'apartados' && <Apartados />}
        {activeTab === 'historial' && <Historial />}
      </div>
    </div>
  );
}

export default App;
