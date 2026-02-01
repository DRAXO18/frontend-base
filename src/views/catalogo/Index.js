/* eslint-disable prettier/prettier */
import React, { useEffect, useState } from "react"
import { Pencil, Trash2 } from "lucide-react";

import {
  CRow, CCol, CCard, CCardHeader, CCardBody,
  CForm, CFormInput, CButton
} from "@coreui/react"
import axios from "axios"
import Swal from "sweetalert2"
import EditMarca from "./EditMarca"
import EditCategoria from "./EditCategoria"

export default function IndexCatalogo() {

  // ──────────── STATE GENERAL ────────────
  const [marcas, setMarcas] = useState([])
  const [categorias, setCategorias] = useState([])

  const [marcaForm, setMarcaForm] = useState({ nombre: "", descripcion: "" })
  const [categoriaForm, setCategoriaForm] = useState({ nombre: "", descripcion: "" })

  const [marcaPage, setMarcaPage] = useState(1)
  const [categoriaPage, setCategoriaPage] = useState(1)

  const [editMarca, setEditMarca] = useState(null)
  const [editCategoria, setEditCategoria] = useState(null)


  // ──────────── FETCH ────────────
  const fetchMarcas = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/marcas", {
        withCredentials: true,
      })
      setMarcas(res.data ?? [])
    } catch (e) {
      console.error("Error cargando marcas:", e)
    }
  }

  const fetchCategorias = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/categorias", {
        withCredentials: true,
      })
      setCategorias(res.data ?? [])
    } catch (e) {
      console.error("Error cargando categorías:", e)
    }
  }

  useEffect(() => {
    fetchMarcas()
    fetchCategorias()
  }, [])


  // ──────────── CREAR MARCA ────────────
  const handleCreateMarca = async (e) => {
    e.preventDefault()
    try {
      await axios.post("http://localhost:8000/api/marcas", marcaForm, {
        withCredentials: true
      })
      Swal.fire("Éxito", "Marca creada", "success")
      setMarcaForm({ nombre: "", descripcion: "" })
      fetchMarcas()
    } catch (err) {
      Swal.fire("Error", "No se pudo crear la marca", "error")
    }
  }

  // ──────────── CREAR CATEGORÍA ────────────
  const handleCreateCategoria = async (e) => {
    e.preventDefault()
    try {
      await axios.post("http://localhost:8000/api/categorias", categoriaForm, {
        withCredentials: true
      })
      Swal.fire("Éxito", "Categoría creada", "success")
      setCategoriaForm({ nombre: "", descripcion: "" })
      fetchCategorias()
    } catch (err) {
      Swal.fire("Error", "No se pudo crear la categoría", "error")
    }
  }


  // ──────────── DELETE ────────────
  const deleteMarca = async (id) => {
    const ok = await Swal.fire({
      title: "¿Eliminar marca?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí",
    })
    if (!ok.isConfirmed) return

    try {
      await axios.delete(`http://localhost:8000/api/marcas/${id}}`, {
        withCredentials: true
      })
      fetchMarcas()
    } catch (err) {
      Swal.fire("Error", "No se pudo eliminar", "error")
    }
  }

  const deleteCategoria = async (id) => {
    const ok = await Swal.fire({
      title: "¿Eliminar categoría?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí",
    })
    if (!ok.isConfirmed) return

    try {
      await axios.delete(`http://localhost:8000/api/categorias/${id}`, {
        withCredentials: true
      })
      fetchCategorias()
    } catch (err) {
      Swal.fire("Error", "No se pudo eliminar", "error")
    }
  }


  // ──────────── PAGINACIÓN SIMPLE ────────────
  const paginate = (items, page = 1, size = 5) =>
    items.slice((page - 1) * size, page * size)


  return (
    <CRow className="mt-4">

      {/* ─────── MARCAS ─────── */}
      <CCol md={6}>
        <CCard>
          <CCardHeader><strong>Marcas</strong></CCardHeader>
          <CCardBody>

            {/* FORM CREAR MARCA */}
            <CForm onSubmit={handleCreateMarca} className="mb-3">
              <CFormInput
                label="Nombre"
                required
                value={marcaForm.nombre}
                onChange={(e) => setMarcaForm({ ...marcaForm, nombre: e.target.value })}
                className="mb-2"
              />
              <CFormInput
                label="Descripción"
                value={marcaForm.descripcion}
                onChange={(e) => setMarcaForm({ ...marcaForm, descripcion: e.target.value })}
                className="mb-2"
              />
              <CButton color="dark" type="submit">Agregar</CButton>
            </CForm>

            {/* LISTA MINIMALISTA */}
            {paginate(marcas, marcaPage).map((m) => (
              <div key={m.id}
                className="d-flex justify-content-between align-items-center border-bottom py-2">
                <div>
                  <strong>{m.nombre}</strong>
                  <div className="text-muted small">{m.descripcion}</div>
                </div>

                <div className="d-flex align-items-center" style={{ gap: "8px" }}>
  <CButton
    size="sm"
    className="d-flex align-items-center justify-content-center"
    onClick={() => setEditMarca(m)}
    style={{
      background: "#FFC107",
      border: "none",
      color: "#333",
      padding: "6px 12px",
      borderRadius: "8px"
    }}
  >
    <Pencil size={18} strokeWidth={2.5} color="#333" />
  </CButton>

  <CButton
    size="sm"
    className="d-flex align-items-center justify-content-center"
    onClick={() => deleteMarca(m.id)}
    style={{
      background: "#D32F2F",
      border: "none",
      color: "white",
      padding: "6px 12px",
      borderRadius: "8px"
    }}
  >
    <Trash2 size={18} strokeWidth={2.5} color="white" />
  </CButton>
</div>

              </div>
            ))}

            {/* PAGINACIÓN */}
            <div className="mt-2 d-flex gap-2">
              <CButton disabled={marcaPage === 1}
                onClick={() => setMarcaPage(marcaPage - 1)}>
                ←
              </CButton>

              <CButton disabled={paginate(marcas, marcaPage + 1).length === 0}
                onClick={() => setMarcaPage(marcaPage + 1)}>
                →
              </CButton>
            </div>

          </CCardBody>
        </CCard>
      </CCol>


      {/* ─────── CATEGORÍAS ─────── */}
      <CCol md={6}>
        <CCard>
          <CCardHeader><strong>Categorías</strong></CCardHeader>
          <CCardBody>

            {/* FORM CREAR CATEGORÍA */}
            <CForm onSubmit={handleCreateCategoria} className="mb-3">
              <CFormInput
                label="Nombre"
                required
                value={categoriaForm.nombre}
                onChange={(e) => setCategoriaForm({ ...categoriaForm, nombre: e.target.value })}
                className="mb-2"
              />
              <CFormInput
                label="Descripción"
                value={categoriaForm.descripcion}
                onChange={(e) => setCategoriaForm({ ...categoriaForm, descripcion: e.target.value })}
                className="mb-2"
              />
              <CButton color="dark" type="submit">Agregar</CButton>
            </CForm>

            {/* LISTA MINIMALISTA */}
            {paginate(categorias, categoriaPage).map((c) => (
              <div key={c.id}
                className="d-flex justify-content-between align-items-center border-bottom py-2">
                <div>
                  <strong>{c.nombre}</strong>
                  <div className="text-muted small">{c.descripcion}</div>
                </div>

                <div className="d-flex align-items-center" style={{ gap: "8px" }}>
  <CButton
    size="sm"
    className="d-flex align-items-center justify-content-center"
    onClick={() => setEditCategoria(c)}
    style={{
      background: "#FFC107",     // Amarillo profesional
      border: "none",
      color: "#333",
      padding: "6px 12px",
      borderRadius: "8px"
    }}
  >
    <Pencil size={18} strokeWidth={2.5} color="#333" />
  </CButton>

  <CButton
    size="sm"
    className="d-flex align-items-center justify-content-center"
    onClick={() => deleteCategoria(c.id)}
    style={{
      background: "#D32F2F",     // Rojo elegante
      border: "none",
      color: "white",
      padding: "6px 12px",
      borderRadius: "8px"
    }}
  >
    <Trash2 size={18} strokeWidth={2.5} color="white" />
  </CButton>
</div>

              </div>
            ))}

            {/* PAGINACIÓN */}
            <div className="mt-2 d-flex gap-2">
              <CButton disabled={categoriaPage === 1}
                onClick={() => setCategoriaPage(categoriaPage - 1)}>
                ←
              </CButton>

              <CButton disabled={paginate(categorias, categoriaPage + 1).length === 0}
                onClick={() => setCategoriaPage(categoriaPage + 1)}>
                →
              </CButton>
            </div>

          </CCardBody>
        </CCard>
      </CCol>


      {/* ───── MODALES DE EDICIÓN ───── */}
      {editMarca && (
        <EditMarca
          item={editMarca}
          onClose={() => setEditMarca(null)}
          onUpdated={fetchMarcas}
        />
      )}

      {editCategoria && (
        <EditCategoria
          item={editCategoria}
          onClose={() => setEditCategoria(null)}
          onUpdated={fetchCategorias}
        />
      )}

    </CRow>
  )
}
