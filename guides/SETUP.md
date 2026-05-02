# 🚀 Guía de Setup - Punto Creativo

## ✅ Requisitos Previos

- **Node.js** versión 16 o superior
- **npm** o **yarn**
- Un navegador web moderno

## 📦 Instalación y Ejecución

### Paso 1: Instalar dependencias

```bash
npm install
```

Esto instalará:
- React 18.2.0
- Vite 5.0.8
- Tailwind CSS 3.4.1
- Lucide React (iconos)
- Todas las dependencias necesarias

### Paso 2: Ejecutar en modo desarrollo

```bash
npm run dev
```

El navegador debería abrirse automáticamente en `http://localhost:5173`

Si no se abre, abre manualmente esa URL en tu navegador.

### Paso 3: Comenzar a desarrollar

La aplicación está lista para usar. Cada cambio en los archivos se reflejará automáticamente en el navegador (Hot Module Replacement).

## 🏗️ Compilar para Producción

```bash
npm run build
```

Esto creará una carpeta `dist/` con los archivos compilados y optimizados.

Para ver el build:
```bash
npm run preview
```

## 📁 Estructura del Proyecto

```
NewProject/
├── src/
│   ├── components/          ← Componentes reutilizables
│   ├── pages/               ← Pantallas principales
│   ├── context/             ← Context API para estado global
│   ├── hooks/               ← Hooks personalizados
│   ├── utils/               ← Funciones utilitarias
│   ├── App.jsx              ← Componente raíz
│   ├── main.jsx             ← Punto de entrada
│   └── index.css            ← Estilos globales
├── index.html               ← HTML base
├── vite.config.js           ← Configuración Vite
├── tailwind.config.js       ← Configuración Tailwind
├── postcss.config.js        ← Configuración PostCSS
├── package.json             ← Dependencias
└── README.md                ← Documentación
```

## 🎯 Funcionalidades Actuales

✅ **Módulo de Ventas del Día (POS)** - COMPLETO
- Selector rápido de productos
- Carrito editable
- Cálculo automático de cambio
- Registro de ventas
- Panel de totales

## 🚧 Próximos Pasos

1. **Módulo de Inventario** - Gestión de productos
2. **Módulo de Apartados** - Control de trabajos pendientes
3. **Módulo de Historial** - Reportes de ventas
4. **Persistencia de Datos** - Guardar datos localmente
5. **Exportación de Reportes** - PDF/Excel

## 📚 Documentación

- **README.md** - Descripción general del proyecto
- **DEVELOPMENT.md** - Guía de desarrollo y ejemplos de código
- **SETUP.md** - Este archivo

## 🐛 Solución de Problemas

### El navegador no abre automáticamente
→ Abre `http://localhost:5173` manualmente

### Los cambios no se reflejan en el navegador
→ Recarga la página (F5 o Ctrl+R)

### Error "port 5173 already in use"
→ Cambia el puerto en `vite.config.js` o cierra la aplicación anterior

### Los estilos de Tailwind no funcionan
→ Asegúrate de que PostCSS y Autoprefixer están instalados:
```bash
npm install -D tailwindcss postcss autoprefixer
```

## 💻 Comandos Útiles

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Compilar para producción
npm run build

# Preview del build
npm run preview

# Limpiar node_modules (si hay problemas)
rm -rf node_modules package-lock.json
npm install
```

## 🎨 Personalizaciones Comunes

### Cambiar puerto
En `vite.config.js`:
```javascript
server: {
  port: 3000  // Cambiar a tu puerto preferido
}
```

### Cambiar tema de colores
En `tailwind.config.js`, modificar la sección `theme.extend.colors`

### Agregar más iconos
Los iconos vienen de Lucide React. Ver: https://lucide.dev

## ✨ Tips de Productividad

1. **VS Code Extension - ES7+ React/Redux/React-Native snippets**
   - Autocompletamiento para React

2. **VS Code Extension - Tailwind CSS IntelliSense**
   - Autocompletamiento para clases Tailwind

3. **React Developer Tools**
   - Extensión del navegador para debugging

4. **Prettier** (Opcional)
   - Para formateo automático de código

## 📞 Soporte

Para reportar problemas o sugerencias, documenta:
- Error exacto o descripción del problema
- Pasos para reproducir
- Archivo y línea donde ocurre (si aplica)

---

**¡Tu entorno está listo! Comienza a desarrollar. 🎉**
