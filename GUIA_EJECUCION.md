# 🚀 GUÍA DE EJECUCIÓN - TERCER AVANCE

## 📋 ANTES DE EMPEZAR

Verifica que tengas instalado:
- ✅ Node.js v18+ 
- ✅ npm v9+

Comando para verificar:
```bash
node --version
npm --version
```

---

## ⚡ INICIO RÁPIDO

### 1. Instalar dependencias (primera vez)
```bash
cd "c:\Users\erikl\Downloads\NuevoProyecto"
npm install
```

### 2. Iniciar servidor de desarrollo
```bash
npm run dev
```

**Output esperado:**
```
VITE v5.0.8  ready in XXX ms

➜  Local:   http://localhost:5173/
➜  press h to show help
```

### 3. Abrir en navegador
```
http://localhost:5173
```

---

## ✨ NAVEGACIÓN

Una vez en la app, usa la **Barra Lateral** para cambiar entre módulos:

### **📊 Ventas del Día** (Azul)
- Busca y agrega productos al carrito
- Registra ventas completadas
- Ve totales en tiempo real

### **📦 Inventario** (Verde)  
- Visualiza todo el catálogo
- Busca por código/nombre/categoría
- Agrega nuevos productos
- Edita/elimina existentes
- Alerta visual de stock bajo (⚠️ rojo)

### **💼 Apartados** (Púrpura)
- Filtra por estado (Pendiente/Listo/Entregado)
- Crea nuevos apartados con cliente y descripción
- Registra abonos (pagos parciales)
- Observa cálculo automático de saldo

### **📈 Historial** (Naranja)
- Selecciona fecha para ver ventas del día
- Visualiza desglose de ingresos
- Gráficos de composición (% ventas vs apartados)
- Resumen financiero diario

---

## 🧪 DATOS DE PRUEBA

El sistema viene con datos iniciales listos:

**Productos:**
- 101: Papel Bond A4 - Stock: 115
- 102: Cuaderno Rayado - Stock: 48
- 103: Goma Milan - Stock: 12
- 104: Marcadores Set 10 - Stock: **3 ⚠️** (bajo)

**Apartados:**
- #101: Carlos Mendoza - Saldo: $20 (Pendiente)
- #102: Ana Garza - Saldo: $0 (Listo)

**Historial:**
- 1 venta: 2026-05-02 09:15 → $90.00

---

## 🎮 PRUEBAS RECOMENDADAS

### Test 1: Agregar Producto al Carrito
1. Ve a **Ventas del Día**
2. Busca "Papel Bond"
3. Haz clic en el producto
4. Incrementa cantidad
5. ✅ Debe aparecer en tabla del carrito

### Test 2: Gestionar Inventario
1. Ve a **Inventario**
2. Observa el producto 104 (Marcadores) con ⚠️ rojo (stock bajo)
3. Haz clic "+ Agregar Producto"
4. Completa formulario
5. ✅ Nuevo producto aparece en tabla

### Test 3: Crear Apartado
1. Ve a **Apartados**
2. Haz clic "+ Nuevo Apartado"
3. Rellena datos (ej: Cliente "Juan Pérez", Costo: $100, Anticipo: $50)
4. ✅ Aparece en tabla con saldo: $50

### Test 4: Registrar Abono
1. En **Apartados**, busca apartado con saldo pendiente
2. Haz clic en botón $ (Abonar)
3. Ingresa monto (ej: $20)
4. ✅ Saldo se actualiza y estado puede cambiar

### Test 5: Ver Historial
1. Ve a **Historial**
2. Cambia la fecha (usa el selector de fecha)
3. ✅ Tabla muestra ventas de esa fecha
4. Observa resumen: Total ventas, ingresos, gráfico

---

## ⚙️ COMANDOS DISPONIBLES

```bash
# Instalar dependencias
npm install

# Desarrollar (con HMR - hot reload)
npm run dev

# Compilar para producción
npm run build

# Vista previa del build
npm run preview

# Limpiar dependencias (si hay problemas)
rm -r node_modules package-lock.json
npm install
```

---

## 🐛 SOLUCIÓN DE PROBLEMAS

### Problema: "Cannot find module 'react'"
**Solución:** 
```bash
npm install
```

### Problema: Puerto 5173 ya está en uso
**Solución:**
```bash
npm run dev -- --port 3000
```

### Problema: Los cambios no se reflejan
**Solución:**
- Presiona Ctrl+Shift+R (full refresh)
- Si persiste, mata el servidor y reinicia: `npm run dev`

### Problema: Error de sintaxis
**Solución:**
- Abre la consola (F12 en navegador)
- Lee el error específico
- Verifica que los archivos estén bien guardados

---

## 📁 ESTRUCTURA DEL PROYECTO

```
NuevoProyecto/
├── src/
│   ├── App.jsx                    ✅ Componente raíz
│   ├── main.jsx                   ✅ Punto de entrada
│   ├── index.css                  ✅ Estilos globales
│   │
│   ├── context/
│   │   └── AppContext.jsx         ✅ Estado global
│   │
│   ├── hooks/
│   │   └── useApp.js              ✅ Hook para contexto
│   │
│   ├── components/
│   │   ├── Sidebar.jsx            ✅ Navegación
│   │   ├── SelectorProductos.jsx  ✅ Búsqueda POS
│   │   ├── TablaCarrito.jsx       ✅ Carrito
│   │   └── PanelTotales.jsx       ✅ Resumen ventas
│   │
│   └── pages/
│       ├── VentasDelDia.jsx       ✅ Módulo POS
│       ├── Inventario.jsx         ✅ Gestión stock
│       ├── Apartados.jsx          ✅ Trabajos pendientes
│       └── Historial.jsx          ✅ Ventas completadas
│
├── index.html                     ✅ HTML base
├── vite.config.js                 ✅ Config Vite
├── tailwind.config.js             ✅ Config Tailwind
├── postcss.config.js              ✅ Config PostCSS
├── package.json                   ✅ Dependencias
│
└── TERCER_AVANCE_COMPLETADO.md    📊 Documentación completa
```

---

## 🎨 PERSONALIZACIÓN

### Cambiar colores
Edita `tailwind.config.js` o usa clases Tailwind en JSX

### Agregar más productos
En `AppContext.jsx`, aumenta el array `productos` inicial

### Modificar estilos
Usa clases Tailwind en los componentes o edita `index.css`

---

## 📊 MONITOREO

Mientras desarrollas:
- **Console** del navegador (F12): Errores/logs
- **Terminal**: Estado del servidor Vite
- **Red**: Verifica que no haya errores HTTP 404

---

## 🔐 DATOS EN MEMORIA

**Importante:**
- ✅ Los datos se guardan durante la sesión
- ❌ Se pierden al recargar la página (F5)
- ⏳ Fase 4: Integración con localStorage o BD

Para agregar persistencia:
```javascript
// Guardar al cambiar datos
useEffect(() => {
  localStorage.setItem('pos_data', JSON.stringify(datos));
}, [datos]);

// Cargar al iniciar
useEffect(() => {
  const saved = localStorage.getItem('pos_data');
  if (saved) setDatos(JSON.parse(saved));
}, []);
```

---

## ✅ VERIFICACIÓN FINAL

Antes de considerar completo el Tercer Avance, verifica:

- ✅ Vite compila sin errores (`npm run dev`)
- ✅ Sidebar muestra 4 módulos
- ✅ Puedes cambiar entre pestañas
- ✅ Inventario muestra tabla con 4 productos
- ✅ Apartados muestra 2 apartados
- ✅ Historial muestra 1 venta
- ✅ Puedes crear nuevos apartados
- ✅ Puedes registrar abonos
- ✅ Los cálculos son correctos
- ✅ Stock bajo tiene alerta visual (rojo)

---

## 📞 RESUMEN RÁPIDO

| Acción | Comando/Paso |
|--------|-------------|
| **Instalar** | `npm install` |
| **Ejecutar** | `npm run dev` |
| **URL** | `http://localhost:5173` |
| **Detener servidor** | `Ctrl + C` en terminal |
| **Limpiar cache** | `npm run build && npm run preview` |
| **Reportar error** | Ver consola (F12) |

---

## 🎯 PRÓXIMAS FASES

**Fase 4 (Próximo):**
- Persistencia con localStorage
- Exportación de reportes
- Mejoras visuales

**Fase 5 (Futuro):**
- Integración con base de datos MySQL
- API REST
- Autenticación de usuarios

---

## 📞 SOPORTE

Si encuentras problemas:
1. Revisa la **consola** del navegador (F12 → Console)
2. Verifica que Node.js esté actualizado
3. Intenta: `npm install` nuevamente
4. Revisa los archivos están en sus rutas correctas

---

## 🎉 ¡LISTO!

El sistema está 100% funcional. **¡A disfrutar el desarrollo!** 🚀

*Generado: Mayo 2, 2026 | Sistema: Punto Creativo POS*
