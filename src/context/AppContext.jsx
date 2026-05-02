import React, { createContext, useState, useCallback } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // ==================== ESTADO DE PRODUCTOS ====================
  const [productos, setProductos] = useState([
    {
      codigo: '101',
      descripcion: 'Papel Bond A4 (Paquete 500)',
      categoria: 'Papel',
      precio_compra: 65.00,
      precio_venta: 90.00,
      stock_actual: 115,
      nivel_reorden: 30,
      imagen: 'https://www.scribe.com.mx/wp-content/uploads/2024/07/CopyPaperPlus-A4-Caja-10-1-1.png',
    },
    {
      codigo: '102',
      descripcion: 'Cuaderno Professional Rayado',
      categoria: 'Cuadernos',
      precio_compra: 35.00,
      precio_venta: 55.00,
      stock_actual: 48,
      nivel_reorden: 15,
      imagen: 'https://officemax.vtexassets.com/arquivos/ids/1346786/12948_2.jpg?v=638158805889100000',
    },
    {
      codigo: '103',
      descripcion: 'Goma de Borrar Milan',
      categoria: 'Accesorios',
      precio_compra: 5.00,
      precio_venta: 8.00,
      stock_actual: 12,
      nivel_reorden: 10,
      imagen: 'https://http2.mlstatic.com/D_NQ_NP_905077-MLU72477459201_102023-O.webp',
    },
    {
      codigo: '104',
      descripcion: 'Marcadores de Colores (Set 10)',
      categoria: 'Marcadores',
      precio_compra: 110.00,
      precio_venta: 160.00,
      stock_actual: 3,
      nivel_reorden: 10,
      imagen: 'https://i5.walmartimages.com.mx/samsmx/images/product-images/img_large/981029752l.jpg?odnHeight=612&odnWidth=612&odnBg=FFFFFF',
    },
  ]);

  // ==================== ESTADO DE CARRITO ACTUAL ====================
  const [carritoActual, setCarritoActual] = useState([]);

  // ==================== ESTADO DE VENTAS ====================
  const [ventas, setVentas] = useState([
    {
      id_venta: 1,
      fecha_hora: new Date('2026-05-02T09:15:00'),
      total_venta: 90.00,
      tipo_venta: 'Directa',
    },
  ]);

  // ==================== ESTADO DE DETALLES DE VENTAS ====================
  const [detalleVentas, setDetalleVentas] = useState([
    {
      id_detalle: 1,
      id_venta: 1,
      codigo_producto: '101',
      cantidad: 1,
      precio_unitario: 90.00,
      subtotal: 90.00,
    },
  ]);

  // ==================== ESTADO DE APARTADOS ====================
  const [apartados, setApartados] = useState([
    {
      id_apartado: 101,
      nombre_cliente: 'Carlos Mendoza',
      telefono_cliente: '8115145876',
      descripcion_trabajo: '50 Copias Color + Engargolado',
      costo_total: 110.00,
      anticipo: 90.00,
      saldo_pendiente: 20.00,
      estado: 'Pendiente',
      fecha_creacion: new Date('2026-05-02'),
    },
    {
      id_apartado: 102,
      nombre_cliente: 'Ana Garza',
      telefono_cliente: '8123456789',
      descripcion_trabajo: '100 Tarjetas de Presentación',
      costo_total: 90.00,
      anticipo: 90.00,
      saldo_pendiente: 0.00,
      estado: 'Listo para Entregar',
      fecha_creacion: new Date('2026-05-02'),
    },
  ]);

  // ==================== ESTADO DE ABONOS ====================
  const [abonosApartados, setAbonosApartados] = useState([
    {
      id_abono: 1,
      id_apartado: 101,
      fecha_abono: new Date('2026-05-02T10:00:00'),
      monto_abono: 90.00,
    },
  ]);

  // ==================== HISTORIAL DE APARTADOS (EVENTOS) ====================
  const [historialApartados, setHistorialApartados] = useState([]);

  // ==================== FUNCIONES DE CARRITO ====================
  const agregarAlCarrito = useCallback(
    (producto, cantidad = 1) => {
      setCarritoActual((prev) => {
        const existe = prev.find((item) => item.codigo === producto.codigo);
        const disponible =
          productos.find((p) => p.codigo === producto.codigo)
            ?.stock_actual || 0;

        if (existe) {
          const nuevaCantidad = Math.min(existe.cantidad + cantidad, disponible);
          return prev.map((item) =>
            item.codigo === producto.codigo
              ? {
                  ...item,
                  cantidad: nuevaCantidad,
                  subtotal: item.precio_unitario * nuevaCantidad,
                }
              : item
          );
        }

        const qtyToAdd = Math.min(cantidad, disponible);
        if (qtyToAdd <= 0) return prev;

        return [
          ...prev,
          {
            codigo: producto.codigo,
            descripcion: producto.descripcion,
            cantidad: qtyToAdd,
            precio_unitario: producto.precio_venta,
            subtotal: producto.precio_venta * qtyToAdd,
            imagen: producto.imagen || '',
          },
        ];
      });
    },
    [productos]
  );

  const eliminarDelCarrito = useCallback((codigo) => {
    setCarritoActual((prev) => prev.filter((item) => item.codigo !== codigo));
  }, []);

  const limpiarCarrito = useCallback(() => {
    setCarritoActual([]);
  }, []);

  const actualizarCantidadCarrito = useCallback(
    (codigo, nuevaCantidad) => {
      const producto = productos.find((p) => p.codigo === codigo);
      const disponible = producto ? producto.stock_actual : 0;

      if (nuevaCantidad <= 0) {
        eliminarDelCarrito(codigo);
        return;
      }

      const cantidadLimitada = Math.min(nuevaCantidad, disponible);

      setCarritoActual((prev) =>
        prev.map((item) =>
          item.codigo === codigo
            ? {
                ...item,
                cantidad: cantidadLimitada,
                subtotal: item.precio_unitario * cantidadLimitada,
              }
            : item
        )
      );
    },
    [productos, eliminarDelCarrito]
  );

  // ==================== FUNCIONES DE VENTAS ====================
  const registrarVenta = useCallback(
    (tipoVenta = 'Directa', idApartadoAsociado = null) => {
      if (carritoActual.length === 0) {
        console.warn('El carrito está vacío');
        return null;
      }

      const id_venta = `VENTA${Date.now()}`;
      const fecha_hora = new Date();
      const total_venta = carritoActual.reduce(
        (sum, item) => sum + item.subtotal,
        0
      );

      // Crear venta
      const nuevaVenta = {
        id_venta,
        fecha_hora,
        total_venta,
        tipo_venta: tipoVenta,
      };

      // Crear detalles de venta
      const detalles = carritoActual.map((item) => ({
        id_detalle: `DET${Date.now()}${Math.random()}`,
        id_venta,
        codigo_producto: item.codigo,
        cantidad: item.cantidad,
        precio_unitario: item.precio_unitario,
        subtotal: item.subtotal,
      }));

      // Actualizar stock
      setProductos((prev) =>
        prev.map((prod) => {
          const itemCarrito = carritoActual.find(
            (item) => item.codigo === prod.codigo
          );
          if (itemCarrito) {
            return {
              ...prod,
              stock_actual: Math.max(0, prod.stock_actual - itemCarrito.cantidad),
            };
          }
          return prod;
        })
      );

      // Agregar venta y detalles
      setVentas((prev) => [...prev, nuevaVenta]);
      setDetalleVentas((prev) => [...prev, ...detalles]);

      // Limpiar carrito
      limpiarCarrito();

      return nuevaVenta;
    },
    [carritoActual, limpiarCarrito]
  );

    // ==================== FUNCIÓN: Registrar Venta Directa con Cambio ====================
    const registrarVentaDirecta = useCallback(
      (carrito, totalRecibido) => {
        if (!carrito || carrito.length === 0) {
          console.warn('El carrito está vacío');
          return null;
        }

        const totalVenta = carrito.reduce((sum, item) => sum + item.subtotal, 0);
        const cambio = parseFloat((totalRecibido - totalVenta).toFixed(2));

        if (cambio < 0) {
          console.warn('Monto insuficiente');
          return null;
        }

        const id_venta = `VENTA${Date.now()}`;
        const fecha_hora = new Date();

        const nuevaVenta = {
          id_venta,
          fecha_hora,
          total_venta: totalVenta,
          tipo_venta: 'Directa',
          // Solo se registra lo cobrado, no el excedente entregado por cliente.
          monto_recibido: totalVenta,
          cambio,
        };

        const detalles = carrito.map((item) => ({
          id_detalle: `DET${Date.now()}${Math.random()}`,
          id_venta,
          codigo_producto: item.codigo,
          cantidad: item.cantidad,
          precio_unitario: item.precio_unitario,
          subtotal: item.subtotal,
        }));

        // Actualizar stock
        setProductos((prev) =>
          prev.map((prod) => {
            const itemCarrito = carrito.find((c) => c.codigo === prod.codigo);
            if (itemCarrito) {
              return {
                ...prod,
                stock_actual: Math.max(0, prod.stock_actual - itemCarrito.cantidad),
              };
            }
            return prod;
          })
        );

        // Agregar venta y detalles
        setVentas((prev) => [...prev, nuevaVenta]);
        setDetalleVentas((prev) => [...prev, ...detalles]);

        // Limpiar carrito para la siguiente venta
        limpiarCarrito();

        return { venta: nuevaVenta, detalles, cambio };
      },
      [limpiarCarrito]
    );

    // ==================== FUNCIÓN: Registrar Abono (nuevo nombre registrarAbono) ====================
    const registrarAbono = useCallback(
      (id_apartado, monto) => {
        if (!id_apartado) return null;
        const montoNum = parseFloat(monto);
        if (isNaN(montoNum) || montoNum <= 0) {
          console.warn('Monto inválido');
          return null;
        }

        const apt = apartados.find((a) => a.id_apartado === id_apartado);
        if (!apt) {
          console.warn('Apartado no encontrado');
          return null;
        }

        if (montoNum > apt.saldo_pendiente) {
          console.warn('El monto excede el saldo pendiente');
          return null;
        }

        const nuevoAbono = {
          id_abono: `ABO${Date.now()}`,
          id_apartado,
          fecha_abono: new Date(),
          monto_abono: montoNum,
        };

        setAbonosApartados((prev) => [...prev, nuevoAbono]);

        setApartados((prev) =>
          prev.map((a) => {
            if (a.id_apartado === id_apartado) {
              const nuevoSaldo = Math.max(0, a.saldo_pendiente - montoNum);
              return {
                ...a,
                saldo_pendiente: nuevoSaldo,
                anticipo: (a.anticipo || 0) + montoNum,
                estado: nuevoSaldo === 0 ? 'Listo para Entregar' : a.estado,
              };
            }
            return a;
          })
        );

        // Registrar evento en historial
        setHistorialApartados((prev) => [
          ...prev,
          {
            id_evento: `EVT${Date.now()}`,
            id_apartado,
            fecha: new Date(),
            tipo: 'Abono',
            notas: `Abono de $${montoNum.toFixed(2)}`,
          },
        ]);

        // Si saldo queda en 0, agregar evento 'Listo para Entregar'
        if (apt) {
          const nuevoSaldo = Math.max(0, apt.saldo_pendiente - montoNum);
          if (nuevoSaldo === 0) {
            setHistorialApartados((prev) => [
              ...prev,
              {
                id_evento: `EVT${Date.now()}-LPE`,
                id_apartado,
                fecha: new Date(),
                tipo: 'Listo para Entregar',
                notas: 'Saldo cubierto. Listo para entregar.',
              },
            ]);
          }
        }

        // Registrar venta de tipo 'Cobro de Apartado' para contabilizar ingresos
        try {
          const id_venta = `VENTA${Date.now()}`;
          const nuevaVenta = {
            id_venta,
            fecha_hora: new Date(),
            total_venta: montoNum,
            tipo_venta: 'Cobro de Apartado',
          };
          const detalle = {
            id_detalle: `DET${Date.now()}${Math.random()}`,
            id_venta,
            codigo_producto: `APART-${id_apartado}`,
            cantidad: 1,
            precio_unitario: montoNum,
            subtotal: montoNum,
          };
          setVentas((prev) => [...prev, nuevaVenta]);
          setDetalleVentas((prev) => [...prev, detalle]);
        } catch (e) {
          console.warn('No se pudo registrar venta de cobro de apartado', e);
        }

        return nuevoAbono;
      },
      [apartados]
    );

    // ==================== FUNCIONES DE INVENTARIO ====================
  const agregarProducto = useCallback((nuevoProducto) => {
    setProductos((prev) => [
      ...prev,
      {
        ...nuevoProducto,
        codigo: nuevoProducto.codigo || `PROD${Date.now()}`,
      },
    ]);
  }, []);

  const actualizarProducto = useCallback((codigo, productoActualizado) => {
    setProductos((prev) =>
      prev.map((prod) =>
        prod.codigo === codigo ? { ...prod, ...productoActualizado } : prod
      )
    );
  }, []);

  const eliminarProducto = useCallback((codigo) => {
    setProductos((prev) => prev.filter((prod) => prod.codigo !== codigo));
  }, []);

  const actualizarStock = useCallback((codigo, nuevaCantidad) => {
    actualizarProducto(codigo, { stock_actual: nuevaCantidad });
  }, [actualizarProducto]);

  // ==================== FUNCIONES DE APARTADOS ====================
  const crearApartado = useCallback((datosApartado) => {
    const nuevoApartado = {
      id_apartado: `APT${Date.now()}`,
      nombre_cliente: datosApartado.nombre_cliente,
      telefono_cliente: datosApartado.telefono_cliente,
      descripcion_trabajo: datosApartado.descripcion_trabajo,
      costo_total: datosApartado.costo_total,
      anticipo: datosApartado.anticipo,
      saldo_pendiente: datosApartado.costo_total - datosApartado.anticipo,
      estado: 'Pendiente',
      fecha_creacion: new Date(),
    };

    setApartados((prev) => [...prev, nuevoApartado]);

    // Registrar evento en historial de apartados
    setHistorialApartados((prev) => [
      ...prev,
      {
        id_evento: `EVT${Date.now()}`,
        id_apartado: nuevoApartado.id_apartado,
        fecha: new Date(),
        tipo: 'Creado',
        notas: `Apartado creado. Anticipo: ${nuevoApartado.anticipo}`,
      },
    ]);

    // Registrar abono inicial
    if (datosApartado.anticipo > 0) {
      agregarAbonoApartado(nuevoApartado.id_apartado, datosApartado.anticipo);
    }

    return nuevoApartado;
  }, []);

  const agregarAbonoApartado = useCallback((id_apartado, monto) => {
    const nuevoAbono = {
      id_abono: `ABO${Date.now()}`,
      id_apartado,
      fecha_abono: new Date(),
      monto_abono: monto,
    };

    setAbonosApartados((prev) => [...prev, nuevoAbono]);

    // Registrar evento de abono
    setHistorialApartados((prev) => [
      ...prev,
      {
        id_evento: `EVT${Date.now()}`,
        id_apartado,
        fecha: new Date(),
        tipo: 'Abono',
        notas: `Abono de $${monto.toFixed ? monto.toFixed(2) : monto}`,
      },
    ]);

    // Actualizar saldo pendiente del apartado
    setApartados((prev) =>
      prev.map((apt) => {
        if (apt.id_apartado === id_apartado) {
          const nuevoSaldo = Math.max(
            0,
            apt.saldo_pendiente - monto
          );
          return {
            ...apt,
            saldo_pendiente: nuevoSaldo,
            anticipo: apt.anticipo + monto,
            estado:
              nuevoSaldo === 0
                ? 'Listo para Entregar'
                : apt.estado,
          };
        }
        return apt;
      })
    );

    // Registrar venta de tipo 'Cobro de Apartado' para contabilizar ingresos (anticipo inicial)
    try {
      const id_venta = `VENTA${Date.now()}`;
      const nuevaVenta = {
        id_venta,
        fecha_hora: new Date(),
        total_venta: monto,
        tipo_venta: 'Cobro de Apartado',
      };
      const detalle = {
        id_detalle: `DET${Date.now()}${Math.random()}`,
        id_venta,
        codigo_producto: `APART-${id_apartado}`,
        cantidad: 1,
        precio_unitario: monto,
        subtotal: monto,
      };
      setVentas((prev) => [...prev, nuevaVenta]);
      setDetalleVentas((prev) => [...prev, detalle]);
    } catch (e) {
      console.warn('No se pudo registrar venta de anticipo de apartado', e);
    }

    return nuevoAbono;
  }, []);

  const actualizarEstadoApartado = useCallback((id_apartado, nuevoEstado) => {
    setApartados((prev) =>
      prev.map((apt) =>
        apt.id_apartado === id_apartado ? { ...apt, estado: nuevoEstado } : apt
      )
    );
  }, []);

  const eliminarApartado = useCallback((id_apartado) => {
    setApartados((prev) =>
      prev.filter((apt) => apt.id_apartado !== id_apartado)
    );
    setAbonosApartados((prev) =>
      prev.filter((abono) => abono.id_apartado !== id_apartado)
    );
  }, []);

  const marcarEntregadoApartado = useCallback((id_apartado) => {
    setApartados((prev) =>
      prev.map((a) =>
        a.id_apartado === id_apartado ? { ...a, estado: 'Entregado' } : a
      )
    );

    setHistorialApartados((prev) => [
      ...prev,
      {
        id_evento: `EVT${Date.now()}-${Math.random()}`,
        id_apartado,
        fecha: new Date(),
        tipo: 'Entregado',
        notas: 'Apartado entregado al cliente',
      },
    ]);
  }, []);

  // ==================== FUNCIONES DE CÁLCULOS ====================
  const calcularTotalCarrito = useCallback(() => {
    return carritoActual.reduce((sum, item) => sum + item.subtotal, 0);
  }, [carritoActual]);

  const calcularTotalesDelDia = useCallback(() => {
    const ventasHoy = ventas.filter((venta) => {
      const hoy = new Date();
      return venta.fecha_hora.toDateString() === hoy.toDateString();
    });

    
    const ventasDirectas = ventasHoy
      .filter((v) => v.tipo_venta === 'Directa')
      .reduce((sum, v) => sum + v.total_venta, 0);

    const cobrosApartados = ventasHoy
      .filter((v) => v.tipo_venta === 'Cobro de Apartado')
      .reduce((sum, v) => sum + v.total_venta, 0);

    return {
      totalVentas: ventasHoy.length,
      montoTotalDelDia: ventasHoy.reduce((sum, v) => sum + v.total_venta, 0),
      ventasDirectas,
      cobrosApartados,
    };
  }, [ventas]);

  const obtenerDetalleVentasPorVenta = useCallback(
    (id_venta) => {
      return detalleVentas.filter((det) => det.id_venta === id_venta);
    },
    [detalleVentas]
  );

  const calcularValorInventario = useCallback(() => {
    return productos.reduce(
      (total, prod) => total + prod.precio_compra * prod.stock_actual,
      0
    );
  }, [productos]);

  const obtenerProductosStockBajo = useCallback(() => {
    return productos.filter(
      (prod) => prod.stock_actual <= prod.nivel_reorden
    );
  }, [productos]);

  // ==================== CONTEXTO ====================
  const value = {
    // Estado
    productos,
    carritoActual,
    ventas,
    detalleVentas,
    apartados,
    abonosApartados,
    historialApartados,

    // Funciones de Carrito
    agregarAlCarrito,
    actualizarCantidadCarrito,
    eliminarDelCarrito,
    limpiarCarrito,

    // Funciones de Ventas
    registrarVenta,
      registrarVentaDirecta,
      registrarAbono,

    // Funciones de Inventario
    agregarProducto,
    actualizarProducto,
    eliminarProducto,
    actualizarStock,

    // Funciones de Apartados
    crearApartado,
    agregarAbonoApartado,
    actualizarEstadoApartado,
    eliminarApartado,
    marcarEntregadoApartado,

    // Funciones de Cálculos
    calcularTotalCarrito,
    calcularTotalesDelDia,
    obtenerDetalleVentasPorVenta,
    calcularValorInventario,
    obtenerProductosStockBajo,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};
