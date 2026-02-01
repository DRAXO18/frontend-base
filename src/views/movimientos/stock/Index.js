/* eslint-disable prettier/prettier */
import React, { useState, useEffect } from "react"
import axios from "axios"
import ShowMovimientos from "./ShowMovimientos.js"
import {
  CCard,
  CCardBody,
  CRow,
  CCol,
  CFormInput,
  CFormSelect,
  CTable,
  CTableBody,
  CTableHead,
  CTableRow,
  CTableHeaderCell,
  CTableDataCell,
} from "@coreui/react"

const Index = () => {
  const [stocks, setStocks] = useState([])
  const [marcas, setMarcas] = useState([])
  const [categorias, setCategorias] = useState([])
  const [productos, setProductos] = useState([])
  const [modalProducto, setModalProducto] = useState(null)

  const [filtroMarca, setFiltroMarca] = useState("")
  const [filtroCategoria, setFiltroCategoria] = useState("")
  const [busqueda, setBusqueda] = useState("")

  // === Obtener datos desde API ===
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [resStock, resProd, resMarcas, resCats] = await Promise.all([
          axios.get("http://localhost:8000/api/stocks", { withCredentials: true }),
          axios.get("http://localhost:8000/api/productos", { withCredentials: true }),
          axios.get("http://localhost:8000/api/marcas", { withCredentials: true }),
          axios.get("http://localhost:8000/api/categorias", { withCredentials: true }),
        ])

        setStocks(resStock.data?.data ?? [])
        setProductos(resProd.data?.data ?? [])

        // Marcas y Categorías vienen como ARRAY plano
        setMarcas(Array.isArray(resMarcas.data) ? resMarcas.data : resMarcas.data?.data ?? [])
        setCategorias(Array.isArray(resCats.data) ? resCats.data : resCats.data?.data ?? [])


      } catch (error) {
        console.error("Error cargando stock:", error)
        setStocks([])
        setProductos([])
        setMarcas([])
        setCategorias([])
      }
    }

    fetchData()
  }, [])

  // Evitamos errores si algo no llegó
  const safeStocks = Array.isArray(stocks) ? stocks : []
  const safeProductos = Array.isArray(productos) ? productos : []
  const safeMarcas = Array.isArray(marcas) ? marcas : []
  const safeCategorias = Array.isArray(categorias) ? categorias : []

  // === Lógica de filtrado ===
  const filtrados = safeStocks.filter((item) => {
    const producto = safeProductos.find((p) => p.id === item.producto_id)
    if (!producto) return false

    const coincideMarca = filtroMarca ? producto.marca_id == filtroMarca : true
    const coincideCategoria = filtroCategoria ? producto.categoria_id == filtroCategoria : true
    const coincideBusqueda = producto.nombre
      .toLowerCase()
      .includes(busqueda.toLowerCase())

    return coincideMarca && coincideCategoria && coincideBusqueda
  })

  return (
    <CRow>
      <CCol xs={12}>
        <CCard className="mb-4 shadow-sm">
          <CCardBody>

            {/* === FILTROS === */}
            <CRow className="mb-3">
              <CCol md={4}>
                <CFormInput
                  label="Buscar producto"
                  placeholder="Nombre del producto..."
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                />
              </CCol>

              <CCol md={4}>
                <CFormSelect
                  label="Filtrar por marca"
                  value={filtroMarca}
                  onChange={(e) => setFiltroMarca(e.target.value)}
                >
                  <option value="">Todas</option>
                  {safeMarcas.map((m) => (
                    <option key={m.id} value={m.id}>{m.nombre}</option>
                  ))}
                </CFormSelect>
              </CCol>

              <CCol md={4}>
                <CFormSelect
                  label="Filtrar por categoría"
                  value={filtroCategoria}
                  onChange={(e) => setFiltroCategoria(e.target.value)}
                >
                  <option value="">Todas</option>
                  {safeCategorias.map((c) => (
                    <option key={c.id} value={c.id}>{c.nombre}</option>
                  ))}
                </CFormSelect>
              </CCol>
            </CRow>

            {/* === TABLA === */}
            <CTable bordered hover responsive align="middle">
              <CTableHead color="dark">
                <CTableRow>
                  <CTableHeaderCell>#</CTableHeaderCell>
                  <CTableHeaderCell>Producto</CTableHeaderCell>
                  <CTableHeaderCell>Marca</CTableHeaderCell>
                  <CTableHeaderCell>Categoría</CTableHeaderCell>
                  <CTableHeaderCell>Cantidad</CTableHeaderCell>
                  <CTableHeaderCell>Ubicación</CTableHeaderCell>
                  <CTableHeaderCell>Movimientos</CTableHeaderCell>
                </CTableRow>
              </CTableHead>

              <CTableBody>
                {filtrados.map((item, index) => {
                  const producto = safeProductos.find((p) => p.id === item.producto_id)
                  const marca = safeMarcas.find((m) => m.id === producto?.marca_id)
                  const categoria = safeCategorias.find((c) => c.id === producto?.categoria_id)

                  return (
                    <CTableRow key={item.id}>
                      <CTableHeaderCell>{index + 1}</CTableHeaderCell>
                      <CTableDataCell>{producto?.nombre ?? "—"}</CTableDataCell>
                      <CTableDataCell>{marca?.nombre ?? "—"}</CTableDataCell>
                      <CTableDataCell>{categoria?.nombre ?? "—"}</CTableDataCell>
                      <CTableDataCell><strong>{item.cantidad}</strong></CTableDataCell>
                      <CTableDataCell>{item.ubicacion ?? "—"}</CTableDataCell>
                      <CTableDataCell>
                        <button
                          className="btn btn-dark btn-sm"
                          onClick={() => setModalProducto(producto)}
                        >
                          Ver movimientos
                        </button>
                      </CTableDataCell>

                    </CTableRow>
                  )
                })}
              </CTableBody>
            </CTable>
{modalProducto && (
  <ShowMovimientos
    producto={modalProducto}
    onClose={() => setModalProducto(null)}
  />
)}

          </CCardBody>
        </CCard>
      </CCol>
    </CRow>

  )
}

export default Index
