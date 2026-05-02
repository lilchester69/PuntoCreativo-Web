# Punto Creativo - Sistema POS e Inventario

Sistema administrativo y punto de venta (POS) para una papelería y tienda de regalos llamada "Punto Creativo".

## 🎯 Características

- **Punto de Venta (POS)**: Registro rápido de ventas con selector de productos y cálculo automático de cambio
- **Gestión de Inventario**: Control de stock, niveles de reorden y alertas de stock bajo
- **Apartados y Trabajos**: Sistema de registros con abonos sucesivos
- **Historial de Ventas**: Consolidación de ventas diarias y reportes financieros

## 🏗️ Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── Sidebar.jsx     # Barra de navegación lateral
│   ├── SelectorProductos.jsx
│   ├── TablaCarrito.jsx
│   └── PanelTotales.jsx
├── pages/              # Páginas/pantallas principales
│   └── VentasDelDia.jsx
├── context/            # Context API para estado global
│   └── AppContext.jsx
├── hooks/              # Hooks personalizados
│   └── useApp.js
├── utils/              # Funciones utilitarias
├── App.jsx             # Componente raíz
├── main.jsx            # Punto de entrada
└── index.css           # Estilos globales
```

## 🛠️ Stack Tecnológico

- **React** 18.2.0 - Framework UI
- **Vite** 5.0.8 - Herramienta de build
- **Tailwind CSS** 3.4.1 - Framework de estilos
- **Lucide React** 0.358.0 - Iconos
- **Context API** - Manejo de estado global

## 📊 Arquitectura de Datos (Context)

El estado global incluye las siguientes entidades:

1. **Productos**: Código, descripción, categoría, precios, stock
2. **Ventas**: ID, fecha/hora, total, tipo
3. **Detalle de Ventas**: Relaciona ventas con productos
4. **Apartados**: Trabajo pendiente con cliente
5. **Abonos**: Pagos parciales de apartados

## 🚀 Inicio Rápido

### Instalación

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Compilar para producción
npm run build

# Ver preview de build
npm run preview
```

### Uso

1. Abre http://localhost:5173 en tu navegador
2. Usa la barra lateral para navegar entre módulos
3. En "Ventas del Día" puedes:
   - Buscar y seleccionar productos
   - Ajustar cantidades en el carrito
   - Calcular cambio automáticamente
   - Registrar la venta

## 📋 Funcionalidades Implementadas

✅ Barra de navegación lateral con 4 módulos
✅ Selector rápido de productos con búsqueda
✅ Carrito editable con cálculo de totales
✅ Cálculo automático de cambio
✅ Registro de ventas con persistencia en Context
✅ Control de inventario con actualización automática
✅ Panel de totales del día
✅ Alertas visuales de stock bajo
✅ Interfaz responsive y profesional

## 📦 Módulos Disponibles

### 1. Ventas del Día (POS) ✅ COMPLETO
- Selector de productos con búsqueda en tiempo real
- Carrito editable
- Cálculo de cambio
- Registro de ventas
- Panel de totales

### 2. Inventario 🚧 PRÓXIMAMENTE
- Tabla de productos con filtros
- Agregar/Editar/Eliminar productos
- Actualizar stock
- Alertas de stock bajo
- Cálculo de valor total del inventario

### 3. Apartados 🚧 PRÓXIMAMENTE
- Registro de trabajos/apartados
- Sistema de abonos
- Cambio de estado (Pendiente → Listo → Entregado)
- Cálculo automático de saldo pendiente

### 4. Historial 🚧 PRÓXIMAMENTE
- Filtros de fecha
- Tabla con todas las ventas
- Resumen financiero
- Desglose por tipo de venta

## 🎨 Diseño

- **Tema**: Light Mode profesional
- **Colores**: Paleta azul/gris/verde
- **Tipografía**: Sistema sans-serif moderno
- **Componentes**: Botones grandes y legibles para operación rápida

## 💾 Persistencia

Actualmente el estado se almacena en React Context (memoria). Para persistencia permanente, considera:
- LocalStorage para datos simples
- IndexedDB para bases de datos locales
- SQLite con Electron si necesitas funcionalidad local avanzada

## 🔧 Próximas Mejoras

- [ ] Completar módulo de Inventario
- [ ] Completar módulo de Apartados
- [ ] Completar módulo de Historial
- [ ] Exportar reportes (PDF, Excel)
- [ ] Persistencia en base de datos local
- [ ] Respaldo de datos
- [ ] Temas personalizables
- [ ] Soporte multiidioma

## 📝 Licencia

Proyecto privado - Punto Creativo

---

**Creado para optimizar las operaciones de una papelería y tienda de regalos.**
