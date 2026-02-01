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
import Swal from 'sweetalert2'

// IMPORTA EL MODAL
import CreateCliente from './CreateCliente'
import EditCliente from './EditCliente'

export default function ClientesIndex({ externalRefresh }) {

  const [clientes, setClientes] = useState([])
  const [loading, setLoading] = useState(true)

  const [currentPage, setCurrentPage] = useState(1)
  const [lastPage, setLastPage] = useState(1)

  // 👉 Estado de los modales
  const [showCreate, setShowCreate] = useState(false)
  const [showEdit, setShowEdit] = useState({ visible: false, clienteId: null })

  const onOpenCreateCliente = () => setShowCreate(true)

  const fetchClientes = async (page = 1) => {
    setLoading(true)
    try {
      const res = await axios.get(
        `http://localhost:8000/api/clientes?page=${page}`,
        { withCredentials: true }
      )

      setClientes(Array.isArray(res.data.data) ? res.data.data : [])
      setCurrentPage(res.data.current_page)
      setLastPage(res.data.last_page)

    } catch (error) {
      console.error('Error cargando clientes:', error)
      setClientes([])
    } finally {
      setLoading(false)
    }
  }

  const destroyCliente = async (id) => {
    const confirm = await Swal.fire({
      title: '¿Estás seguro?',
      text: 'No podrás deshacer esta acción',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
    })

    if (confirm.isConfirmed) {
      try {
        await axios.delete(`http://localhost:8000/api/clientes/${id}`, {
          withCredentials: true,
        })
        Swal.fire('Eliminado', 'Cliente eliminado correctamente', 'success')
        fetchClientes(currentPage)
      } catch (error) {
        console.error(error)
        Swal.fire('Error', 'No se pudo eliminar el cliente', 'error')
      }
    }
  }

  useEffect(() => {
    fetchClientes(currentPage)
  }, [currentPage])

  useEffect(() => {
    if (externalRefresh !== undefined) {
      fetchClientes(currentPage)
    }
  }, [externalRefresh])

  return (
    <>
      <CRow>
        <CCol xs={12}>
          <CCard className="shadow-sm">

            <CCardHeader className="d-flex justify-content-between align-items-center">
              <div className="d-flex align-items-center gap-3">
                <h5 className="m-0 fw-bold">Clientes</h5>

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

              {/* 👉 Botón para abrir el modal */}
              <CButton color="dark" onClick={onOpenCreateCliente}>
                Agregar Cliente
              </CButton>

            </CCardHeader>

            <CCardBody>
              {loading ? (
                <div className="text-center py-5">
                  <CSpinner />
                  <div className="mt-2">Cargando clientes...</div>
                </div>
              ) : (
                <CTable hover responsive align="middle">
                  <CTableHead color="dark">
                    <CTableRow>
                      <CTableHeaderCell>ID</CTableHeaderCell>
                      <CTableHeaderCell>Nombre</CTableHeaderCell>
                      <CTableHeaderCell>Email</CTableHeaderCell>
                      <CTableHeaderCell>N° Identificación</CTableHeaderCell>
                      <CTableHeaderCell>Teléfono</CTableHeaderCell>
                      <CTableHeaderCell>Acciones</CTableHeaderCell>
                    </CTableRow>
                  </CTableHead>

                  <CTableBody>
                    {clientes.length === 0 ? (
                      <CTableRow>
                        <CTableDataCell colSpan={6} className="text-center">
                          No hay clientes registrados
                        </CTableDataCell>
                      </CTableRow>
                    ) : (
                      clientes.map((c) => (
                        <CTableRow key={c.id}>
                          <CTableDataCell>{c.id}</CTableDataCell>
                          <CTableDataCell>
                            {c.nombre} {c.apellido_paterno}
                          </CTableDataCell>
                          <CTableDataCell>{c.email ?? '—'}</CTableDataCell>
                          <CTableDataCell>{c.numero_identificacion}</CTableDataCell>
                          <CTableDataCell>{c.telefono ?? '—'}</CTableDataCell>
                          <CTableDataCell>
                            <CButton
                              size="sm"
                              color="warning"
                              className="me-1"
                              onClick={() => setShowEdit({ visible: true, clienteId: c.id })}
                            >
                              Editar
                            </CButton>
                            <CButton
                              size="sm"
                              color="danger"
                              onClick={() => destroyCliente(c.id)}
                            >
                              Eliminar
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

      {/* 👉 MODALES */}
      <CreateCliente
        visible={showCreate}
        onClose={() => setShowCreate(false)}
        onCreated={fetchClientes}
      />

      <EditCliente
        visible={showEdit.visible}
        clienteId={showEdit.clienteId}
        onClose={() => setShowEdit({ visible: false, clienteId: null })}
        onUpdated={fetchClientes}
      />
    </>
  )
}
