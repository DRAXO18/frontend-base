/* eslint-disable prettier/prettier */
import React, { useState, useEffect, useMemo } from 'react'
import axios from 'axios'
import {
  CRow, CCol, CButton, CFormInput, CFormSelect,
  CTable, CTableHead, CTableRow, CTableHeaderCell, CTableBody, CTableDataCell,
} from '@coreui/react'
import Swal from 'sweetalert2'
import ProviderPicker from './ProviderPicker'

axios.defaults.withCredentials = true

const CreateCompra = ({ onClose, onCompraCreada  }) => {
  // logged user
  const [user, setUser] = useState(null)

  // proveedor
  const [providerModal, setProviderModal] = useState(false)
  const [proveedor, setProveedor] = useState(null) // objeto seleccionado

  // productos + filtros + búsqueda
  const [productos, setProductos] = useState([])
  const [marcas, setMarcas] = useState([])
  const [categorias, setCategorias] = useState([])

  const [searchProducto, setSearchProducto] = useState('')
  const [filterMarca, setFilterMarca] = useState('')
  const [filterCategoria, setFilterCategoria] = useState('')

  // tabla items
  const [items, setItems] = useState([])

  // cargar usuario logueado, productos, marcas, categorias UNA VEZ
  useEffect(() => {
    const fetchInit = async () => {
      try {
        const [uRes, pRes, mRes, cRes] = await Promise.all([
          axios.get('http://localhost:8000/api/user'),
          axios.get('http://localhost:8000/api/productos'),
          axios.get('http://localhost:8000/api/marcas'),
          axios.get('http://localhost:8000/api/categorias'),
        ])
        setUser(uRes.data || null)
        setProductos(pRes.data.data || [])
        setMarcas(mRes.data.data || mRes.data || [])
        setCategorias(cRes.data.data || cRes.data || [])
      } catch (err) {
        console.error('Error init create compra:', err)
      }
    }
    fetchInit()
  }, [])

  // búsqueda/filtrado de productos (no pedimos API extra, filtramos localmente)
  const productosFiltrados = useMemo(() => {
    const q = searchProducto.trim().toLowerCase()
    return productos.filter((p) => {
      const matchQ = q.length < 2 ? true : (
        p.nombre.toLowerCase().includes(q) ||
        (p.codigo || '').toLowerCase().includes(q)
      )
      const matchMarca = filterMarca ? (p.marca_id == filterMarca) : true
      const matchCat = filterCategoria ? (p.categoria_id == filterCategoria) : true
      return matchQ && matchMarca && matchCat
    })
  }, [productos, searchProducto, filterMarca, filterCategoria])

  // agregar producto desde resultados a la tabla
  const addProductToItems = (p) => {
    // comprobar duplicado
    const exists = items.find(i => i.producto_id === p.id)
    if (exists) {
      Swal.fire('Atención', 'El producto ya está en la tabla', 'warning')
      return
    }

    const newItem = {
      producto_id: p.id,
      imagen: p.imagen || null,
      nombre: p.nombre,
      cantidad: 1,
      precio_unitario: Number(p.precio_compra) || 0,
      subtotal: Number(p.precio_compra) || 0,
      categoria: p.categoria?.nombre || '',
      marca: p.marca?.nombre || '',
      codigo: p.codigo || '',
    }

    setItems(prev => [...prev, newItem])
  }

  const updateItem = (index, field, value) => {
    setItems(prev => {
      const copy = [...prev]
      copy[index][field] = field === 'cantidad' ? Number(value) : Number(value)
      copy[index].subtotal = Number(copy[index].cantidad) * Number(copy[index].precio_unitario)
      return copy
    })
  }

  const removeItem = (index) => {
    setItems(prev => prev.filter((_, i) => i !== index))
  }

  const total = items.reduce((s, it) => s + Number(it.subtotal || 0), 0).toFixed(2)

  // abrir selector proveedor y asignar
  const handleSelectProveedor = (p) => {
    setProveedor(p)
  }

  // submit
  const handleSubmit = async () => {
    if (!user || !user.id) {
      Swal.fire('Error', 'No se detectó usuario logueado', 'error')
      return
    }
    if (!proveedor) {
      Swal.fire('Error', 'Selecciona un proveedor', 'error')
      return
    }
    if (items.length === 0) {
      Swal.fire('Error', 'Agrega al menos un producto', 'error')
      return
    }

    // construir detalles en la forma esperada por el backend
    const detalles = items.map(it => ({
      producto_id: it.producto_id,
      cantidad: it.cantidad,
      precio_unitario: it.precio_unitario,
      subtotal: it.subtotal,
    }))

    // campo 'proveedor' = nombre + " - " + numero_identificacion (según pediste)
    const proveedorText = `${proveedor.nombre} - ${proveedor.numero_identificacion || ''}`

    const payload = {
      user_id: user.id,
      proveedor_id: proveedor.id,
      proveedor: proveedorText,
      detalles: detalles
    }

    try {
      const res = await axios.post('http://localhost:8000/api/compras', payload, { withCredentials: true })
      Swal.fire('Éxito', 'Compra registrada', 'success')
        if (onCompraCreada) onCompraCreada(res.data) 
      onClose()
    } catch (err) {
      console.error('Error guardando compra:', err)
      Swal.fire('Error', 'No se pudo registrar la compra', 'error')
    }
  }

  return (
    <div>
      {/* FILA: buscador producto + filtros + boton proveedor */}
      <CRow className="align-items-end mb-3">
        <CCol md={5}>
          <CFormInput
            label="Buscar producto por nombre o código (2+ letras)"
            placeholder="Escribe para buscar..."
            value={searchProducto}
            onChange={(e) => setSearchProducto(e.target.value)}
          />
        </CCol>

        <CCol md={3}>
          <CFormSelect
            label="Filtrar por marca"
            value={filterMarca}
            onChange={(e) => setFilterMarca(e.target.value)}
          >
            <option value="">Todas</option>
            {marcas.map(m => <option key={m.id} value={m.id}>{m.nombre}</option>)}
          </CFormSelect>
        </CCol>

        <CCol md={3}>
          <CFormSelect
            label="Filtrar por categoría"
            value={filterCategoria}
            onChange={(e) => setFilterCategoria(e.target.value)}
          >
            <option value="">Todas</option>
            {categorias.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
          </CFormSelect>
        </CCol>

        <CCol md={1}>
          <CButton color="primary" onClick={() => setProviderModal(true)}>Proveedor</CButton>
        </CCol>
      </CRow>

      {/* botón que muestra proveedor seleccionado */}
      <div className="mb-3">
        <strong>Proveedor:</strong>{' '}
        {proveedor ? (
          <span>{proveedor.nombre} — {proveedor.numero_identificacion}</span>
        ) : (
          <span className="text-muted">No seleccionado</span>
        )}
      </div>

      {/* RESULTADOS RAPIDOS */}
      <div style={{ maxHeight: 240, overflowY: 'auto' }} className="mb-3 border p-2">
        {productosFiltrados.length === 0 ? (
          <div className="text-muted">No hay coincidencias</div>
        ) : (
          productosFiltrados.slice(0, 30).map(p => (
            <div key={p.id} className="d-flex align-items-center justify-content-between py-2 border-bottom">
              <div className="d-flex align-items-center">
                <img src={p.imagen || 'https://via.placeholder.com/60'} alt="" style={{ width: 60, height: 60, objectFit: 'cover', marginRight: 12 }} />
                <div>
                  <div className="fw-bold">{p.nombre}</div>
                  <div style={{ fontSize: 12, color: '#666' }}>{p.marca?.nombre || ''} • {p.categoria?.nombre || ''}</div>
                  <div style={{ fontSize: 12, color: '#999' }}>Código: {p.codigo}</div>
                </div>
              </div>

              <div className="d-flex align-items-center gap-2">
                <div style={{ minWidth: 120, textAlign: 'right' }}>
                  <div style={{ fontSize: 12, color: '#666' }}>P. Compra</div>
                  <div className="fw-bold">S/ {Number(p.precio_compra || 0).toFixed(2)}</div>
                </div>

                <CButton color="primary" size="sm" onClick={() => addProductToItems(p)}>Agregar</CButton>
              </div>
            </div>
          ))
        )}
      </div>

      {/* TABLA ITEMS */}
      <CTable hover responsive>
        <CTableHead>
          <CTableRow>
            <CTableHeaderCell>Imagen</CTableHeaderCell>
            <CTableHeaderCell>Producto</CTableHeaderCell>
            <CTableHeaderCell>Cantidad</CTableHeaderCell>
            <CTableHeaderCell>Precio Unit.</CTableHeaderCell>
            <CTableHeaderCell>Subtotal</CTableHeaderCell>
            <CTableHeaderCell></CTableHeaderCell>
          </CTableRow>
        </CTableHead>
        <CTableBody>
          {items.map((it, idx) => (
            <CTableRow key={it.producto_id}>
              <CTableDataCell style={{ width: 80 }}>
                <img src={it.imagen || 'https://via.placeholder.com/60'} alt="" style={{ width: 60, height: 60, objectFit: 'cover' }} />
              </CTableDataCell>
              <CTableDataCell>
                <div className="fw-bold">{it.nombre}</div>
                <div style={{ fontSize: 12, color: '#666' }}>{it.marca} • {it.categoria}</div>
                <div style={{ fontSize: 12, color: '#999' }}>Código: {it.codigo}</div>
              </CTableDataCell>
              <CTableDataCell style={{ width: 120 }}>
                <CFormInput type="number" min="1" value={it.cantidad} onChange={(e) => updateItem(idx, 'cantidad', e.target.value)} />
              </CTableDataCell>
              <CTableDataCell style={{ width: 140 }}>
                <CFormInput type="number" step="0.01" value={it.precio_unitario} onChange={(e) => updateItem(idx, 'precio_unitario', e.target.value)} />
              </CTableDataCell>
              <CTableDataCell style={{ width: 140 }}>
                <strong>S/ {Number(it.subtotal || 0).toFixed(2)}</strong>
              </CTableDataCell>
              <CTableDataCell style={{ width: 80 }}>
                <CButton color="danger" size="sm" onClick={() => removeItem(idx)}>X</CButton>
              </CTableDataCell>
            </CTableRow>
          ))}
        </CTableBody>
      </CTable>

      <div className="d-flex justify-content-end mt-3">
        <div className="me-4 align-self-center">
          <div style={{ fontSize: 12, color: '#666' }}>Total</div>
          <div className="fw-bold">S/ {total}</div>
        </div>

        <CButton color="secondary" className="me-2" onClick={onClose}>Cancelar</CButton>
        <CButton color="success" onClick={handleSubmit}>Registrar Compra</CButton>
      </div>

      <ProviderPicker
        visible={providerModal}
        onClose={() => setProviderModal(false)}
        onSelect={handleSelectProveedor}
      />
    </div>
  )
}

export default CreateCompra
