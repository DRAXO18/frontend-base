/* eslint-disable prettier/prettier */
import React, { useEffect, useState } from 'react'
import {
  CCard,
  CCardBody,
  CCardHeader,
  CRow,
  CCol,
  CButton,
  CSpinner,
  CTable,
  CTableHead,
  CTableRow,
  CTableHeaderCell,
  CTableBody,
  CTableDataCell,
} from '@coreui/react'
import axios from 'axios'

// MODALES
import CreateUsuario from './CreateUsuario'
import EditUsuario from './EditUsuario'

export default function Index({ externalRefresh }) {
  // DATA
  const [usuarios, setUsuarios] = useState([])
  const [loading, setLoading] = useState(true)

  // PAGINACIÓN
  const [currentPage, setCurrentPage] = useState(1)
  const [lastPage, setLastPage] = useState(1)

  // MODALES
  const [showCreate, setShowCreate] = useState(false)
  const [showEdit, setShowEdit] = useState(false)
  const [editId, setEditId] = useState(null)

  // ============================
  // FETCH API
  // ============================
  const fetchUsuarios = async (page = 1) => {
    setLoading(true)
    try {
      const res = await axios.get(
        `http://localhost:8000/api/usuarios?page=${page}`,
        { withCredentials: true }
      )

      setUsuarios(Array.isArray(res.data.data) ? res.data.data : [])
      setCurrentPage(res.data.current_page)
      setLastPage(res.data.last_page)
    } catch (error) {
      console.error('Error cargando usuarios:', error)
      setUsuarios([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsuarios(currentPage)
  }, [currentPage])

  useEffect(() => {
    if (externalRefresh !== undefined) {
      fetchUsuarios(currentPage)
    }
  }, [externalRefresh])

  // ============================
  // MANEJO DE MODALES
  // ============================
  const onOpenCreate = () => setShowCreate(true)

  const onCloseCreate = () => {
    setShowCreate(false)
  }

  const onOpenEdit = (id) => {
    setEditId(id)
    setShowEdit(true)
  }

  const onCloseEdit = () => {
    setShowEdit(false)
    setEditId(null)
  }

  // Refrescar tabla después de crear/editar
  const refreshAfterAction = () => {
    fetchUsuarios(currentPage)
  }

  // ============================
  // RENDER
  // ============================
  return (
    <>
      <CRow>
        <CCol xs={12}>
          <CCard className="shadow-sm">

            <CCardHeader className="d-flex justify-content-between align-items-center">
              <div className="d-flex align-items-center gap-3">
                <h5 className="m-0 fw-bold">Usuarios</h5>

                <div className="d-flex align-items-center">
                  <CButton
                    color="dark"
                    variant="outline"
                    size="sm"
                    disabled={currentPage <= 1}
                    onClick={() => setCurrentPage(currentPage - 1)}
                    className="px-2 py-0"
                  >
                    {'<'}
                  </CButton>

                  <span className="mx-2 text-dark fw-semibold">
                    {currentPage} / {lastPage}
                  </span>

                  <CButton
                    color="dark"
                    variant="outline"
                    size="sm"
                    disabled={currentPage >= lastPage}
                    onClick={() => setCurrentPage(currentPage + 1)}
                    className="px-2 py-0"
                  >
                    {'>'}
                  </CButton>
                </div>
              </div>

              <CButton color="dark" onClick={onOpenCreate}>
                Agregar Usuario
              </CButton>
            </CCardHeader>

            <CCardBody>
              {loading ? (
                <div className="text-center py-5">
                  <CSpinner />
                  <div className="mt-2">Cargando usuarios...</div>
                </div>
              ) : (
                <CTable hover responsive align="middle">
                  <CTableHead color="dark">
                    <CTableRow>
                      <CTableHeaderCell>ID</CTableHeaderCell>
                      <CTableHeaderCell>Nombre</CTableHeaderCell>
                      <CTableHeaderCell>Email</CTableHeaderCell>
                      <CTableHeaderCell>Rol</CTableHeaderCell>
                      <CTableHeaderCell>Activo</CTableHeaderCell>
                      <CTableHeaderCell>Acciones</CTableHeaderCell>
                    </CTableRow>
                  </CTableHead>

                  <CTableBody>
                    {usuarios.length === 0 ? (
                      <CTableRow>
                        <CTableDataCell colSpan={6} className="text-center">
                          No hay usuarios
                        </CTableDataCell>
                      </CTableRow>
                    ) : (
                      usuarios.map((u) => (
                        <CTableRow key={u.id}>
                          <CTableDataCell>{u.id}</CTableDataCell>
                          <CTableDataCell>{u.nombre}</CTableDataCell>
                          <CTableDataCell>{u.email ?? '—'}</CTableDataCell>
                          <CTableDataCell>{u.rol ?? '—'}</CTableDataCell>
                          <CTableDataCell>{u.activo ? 'Sí' : 'No'}</CTableDataCell>
                          <CTableDataCell>
                            <CButton
                              color="warning"
                              size="sm"
                              onClick={() => onOpenEdit(u.id)}
                            >
                              Editar
                            </CButton>
                          </CTableDataCell>
                        </CTableRow>
                      ))
                    )}
                  </CTableBody>
                </CTable>
              )}
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      {/* MODALES */}
      <CreateUsuario
        visible={showCreate}
        onClose={onCloseCreate}
        onCreated={refreshAfterAction}
      />

      <EditUsuario
        visible={showEdit}
        onClose={onCloseEdit}
        userId={editId}
        onUpdated={refreshAfterAction}
      />
    </>
  )
}
