# 🏗️ Arquitectura de Punto Creativo

## Diagrama de Flujo General

```
┌─────────────────────────────────────────────────────────────────┐
│                    NAVEGADOR / CLIENTE                          │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │                      App.jsx                             │   │
│  │  (Componente Raíz - Maneja rutas y tabs)                 │   │
│  └──────────────────────────────────────────────────────────┘   │
│                              │                                   │
│       ┌──────────────────────┼──────────────────────┐            │
│       │                      │                      │            │
│  ┌────▼──────┐         ┌─────▼─────┐         ┌────▼──────┐     │
│  │ Sidebar   │         │  Página   │         │ AppProvider│    │
│  │ (Nav)     │         │  Activa   │         │ (Context) │    │
│  └───────────┘         └───────────┘         └───────────┘     │
│                              │                                   │
│       ┌──────────────────────┼──────────────────────┐            │
│       │                      │                      │            │
│  ┌────▼──────┐   ┌──────────▼──────────┐   ┌───────▼────┐      │
│  │  Ventas   │   │   Inventario       │   │  Apartados │      │
│  │  del Día  │   │   (próximamente)   │   │ (próx)     │      │
│  └───────────┘   └────────────────────┘   └────────────┘      │
│        │                                                         │
│  ┌─────▼───────────────────────────┐                            │
│  │  SelectorProductos               │                            │
│  │  TablaCarrito                    │                            │
│  │  PanelTotales                    │                            │
│  └──────────────────────────────────┘                            │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
                    ┌─────────────────────┐
                    │  AppContext (Estado│
                    │  Global)           │
                    │                    │
                    │  • Productos      │
                    │  • Ventas         │
                    │  • Carrito        │
                    │  • Apartados      │
                    │  • Funciones      │
                    └────────────────────┘
```

## Arquitectura de Componentes

```
App.jsx (Raíz)
│
├── Sidebar
│   ├── Menu Items (4 módulos)
│   └── Footer (Fecha, Salir)
│
└── Página Actual (según activeTab)
    │
    ├── VentasDelDia.jsx
    │   ├── SelectorProductos.jsx
    │   │   ├── Input Búsqueda
    │   │   ├── Input Cantidad
    │   │   └── Grid de Productos
    │   │
    │   ├── TablaCarrito.jsx
    │   │   └── Tabla editable
    │   │
    │   └── PanelTotales.jsx
    │       ├── Panel de Estadísticas
    │       ├── Resumen Carrito
    │       ├── Input Monto Recibido
    │       └── Botón Registrar Venta
    │
    ├── Inventario.jsx (próximamente)
    │   ├── BuscadorProductos
    │   ├── TablaInventario
    │   ├── FormularioProducto
    │   └── Estadísticas
    │
    ├── Apartados.jsx (próximamente)
    │   ├── FormularioApartado
    │   ├── TablaApartados
    │   ├── Filtros
    │   └── ModalAbonar
    │
    └── Historial.jsx (próximamente)
        ├── FiltroFechas
        ├── TablaHistorial
        └── ResumenFinanciero
```

## Flujo de Datos - Context API

```
┌────────────────────────────────────────────────────────┐
│           AppContext - Estado Global                   │
│                                                        │
│  State:                                                │
│  ├── productos[]                                       │
│  ├── carritoActual[]                                   │
│  ├── ventas[]                                          │
│  ├── detalleVentas[]                                   │
│  ├── apartados[]                                       │
│  └── abonosApartados[]                                 │
│                                                        │
│  Funciones:                                            │
│  ├── Carrito: agregarAlCarrito(), eliminarDelCarrito()│
│  ├── Ventas: registrarVenta()                          │
│  ├── Inventario: agregarProducto(), actualizarStock() │
│  ├── Apartados: crearApartado(), agregarAbonoApartado│
│  └── Cálculos: calcularTotalesDelDia()               │
└────────────────────────────────────────────────────────┘
           ▲                         │
           │                         ▼
      useApp()           Actualiza Estado
           │                         │
      En cualquier       Dispara re-renders
      componente         en componentes suscritos
```

## Flujo de Venta - Paso a Paso

```
1. Usuario selecciona producto
        │
        ▼
2. agregarAlCarrito(producto, cantidad)
        │
        ├─ ¿Ya existe en carrito?
        │  ├─ Sí: Suma cantidad
        │  └─ No: Agrega nuevo item
        │
        ▼
3. Se actualiza carritoActual[]
        │
        ▼
4. TablaCarrito se re-renderiza
        │
        ├─ Usuario puede:
        │  ├─ Cambiar cantidad
        │  └─ Eliminar item
        │
        ▼
5. PanelTotales calcula totales
        │
        ├─ calcularTotalCarrito()
        ├─ Calcula cambio
        ├─ Muestra totales del día
        │
        ▼
6. Usuario ingresa monto recibido
        │
        ▼
7. Usuario hace click "Registrar Venta"
        │
        ├─ Validaciones:
        │  ├─ ¿Carrito vacío?
        │  └─ ¿Monto suficiente?
        │
        ▼
8. registrarVenta('Directa')
        │
        ├─ Crea objeto Venta
        ├─ Crea Detalles de Venta
        ├─ Actualiza stock de productos
        ├─ Agrega a ventas[]
        └─ Limpia carrito
        │
        ▼
9. Se re-renderiza:
   ├─ Carrito: vacío
   ├─ PanelTotales: actualiza contador
   ├─ Muestra confirmación
```

## Relaciones de Datos

```
PRODUCTOS
├─ codigo (PK)
├─ descripcion
├─ categoria
├─ precio_compra
├─ precio_venta
├─ stock_actual
└─ nivel_reorden

    ▲
    │ FK: codigo_producto
    │
DETALLE_VENTAS ◄─────────┐
├─ id_detalle (PK)       │
├─ id_venta (FK)         │
├─ codigo_producto (FK)  │
├─ cantidad              │
├─ precio_unitario       │
└─ subtotal              │
    ▲                    │
    │ FK: id_venta       │
    │                    │
    VENTAS ──────────────┘
    ├─ id_venta (PK)
    ├─ fecha_hora
    ├─ total_venta
    └─ tipo_venta


APARTADOS
├─ id_apartado (PK)
├─ nombre_cliente
├─ telefono_cliente
├─ descripcion_trabajo
├─ costo_total
├─ anticipo
├─ saldo_pendiente
├─ estado
└─ fecha_creacion
    ▲
    │ FK: id_apartado
    │
ABONOS_APARTADOS
├─ id_abono (PK)
├─ id_apartado (FK)
├─ fecha_abono
└─ monto_abono
```

## Componentes Visuales - Jerarquía

```
┌─ PÁGINA ─────────────────────────────────────────┐
│                                                   │
│  ┌─ HEADER ────────────────────────────────────┐  │
│  │ Título + Descripción                        │  │
│  └─────────────────────────────────────────────┘  │
│                                                   │
│  ┌─ CARD ──────────────────────────────────────┐  │
│  │ ┌─ GRID 3 COLUMNAS ────────────────────┐   │  │
│  │ │ Producto 1 | Producto 2 | Producto 3│   │  │
│  │ │ [...búsqueda...]                     │   │  │
│  │ └──────────────────────────────────────┘   │  │
│  └─────────────────────────────────────────────┘  │
│                                                   │
│  ┌─ CARD ──────────────────────────────────────┐  │
│  │ ┌─ TABLE ──────────────────────────────┐   │  │
│  │ │ Carrito Actual                       │   │  │
│  │ │ [Filas editables]                    │   │  │
│  │ └──────────────────────────────────────┘   │  │
│  └─────────────────────────────────────────────┘  │
│                                                   │
│  ┌─ CARD GRADIENT ──────────────────────────────┐ │
│  │ ┌─ GRID 4 COLUMNAS (Stats) ──────────┐      │ │
│  │ │ Ventas | Directas | Apartados | Día│      │ │
│  │ └───────────────────────────────────┘      │ │
│  │                                            │ │
│  │ ┌─ INPUT ────────────────────────────┐    │ │
│  │ │ Monto Recibido                      │    │ │
│  │ └─────────────────────────────────────┘    │ │
│  │                                            │ │
│  │ ┌─ BUTTON LARGE GREEN ───────────────┐    │ │
│  │ │ ✓ REGISTRAR VENTA                   │    │ │
│  │ └─────────────────────────────────────┘    │ │
│  └─────────────────────────────────────────────┘ │
│                                                   │
└───────────────────────────────────────────────────┘
```

## Paleta de Colores

```
Primarios:
├─ Azul (POS/Ventas):      #3b82f6
├─ Verde (Éxito/Stock):    #22c55e
├─ Rojo (Alertas/Peligro): #ef4444
├─ Naranja (Advertencia):  #f97316
└─ Púrpura (Apartados):    #a855f7

Neutrales:
├─ Blanco:       #ffffff
├─ Gris Claro:   #f1f5f9
├─ Gris Medio:   #cbd5e1
├─ Gris Oscuro:  #475569
└─ Negro:        #1e293b

Gradientes:
├─ Header:       from-slate-900 to-slate-800
└─ Panel:        from-blue-50 to-slate-100
```

## Stack de Tecnologías

```
Frontend:
├─ React 18.2.0          (Framework UI)
├─ Vite 5.0.8           (Build tool)
├─ Tailwind CSS 3.4.1   (Estilos)
├─ Lucide React 0.358   (Iconos)
└─ Context API           (Estado global)

Desarrollo:
├─ Node.js 16+           (Runtime)
├─ npm                   (Package manager)
├─ ES6+ JavaScript       (Lenguaje)
└─ JSX                   (Sintaxis)
```

---

Esta arquitectura está diseñada para ser:
- **Escalable**: Fácil de agregar más módulos
- **Mantenible**: Componentes separados y reutilizables
- **Performante**: Actualizaciones eficientes con Context
- **Simple**: Sin complejidades innecesarias

🚀 **¡Listo para crecer!**
