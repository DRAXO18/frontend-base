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
import CreateProveedor from './CreateProveedor'
import EditProveedor from './EditProveedor'

export default function ProveedoresIndex({ externalRefresh }) {

  const [proveedores, setProveedores] = useState([])
  const [loading, setLoading] = useState(true)
  const [showEdit, setShowEdit] = useState({ visible: false, proveedorId: null });

  const handleDeleteProveedor = async (id) => {
    const confirm = await Swal.fire({
      title: '¿Estás seguro?',
      text: 'No podrás deshacer esta acción',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
    });

    if (confirm.isConfirmed) {
      try {
        await axios.delete(`http://localhost:8000/api/proveedores/${id}`, {
          withCredentials: true,
        });
        Swal.fire('Eliminado', 'Proveedor eliminado correctamente', 'success');
        fetchProveedores(currentPage);
      } catch (error) {
        console.error(error);
        Swal.fire('Error', 'No se pudo eliminar el proveedor', 'error');
      }
    }
  };


  const [currentPage, setCurrentPage] = useState(1)
  const [lastPage, setLastPage] = useState(1)

  // 👉 Estado del modal
  const [showCreate, setShowCreate] = useState(false)

  const onOpenCreateProveedor = () => setShowCreate(true)

  const fetchProveedores = async (page = 1) => {
    setLoading(true)
    try {
      const res = await axios.get(
        `http://localhost:8000/api/proveedores?page=${page}`,
        { withCredentials: true }
      )

      setProveedores(Array.isArray(res.data.data) ? res.data.data : [])
      setCurrentPage(res.data.current_page)
      setLastPage(res.data.last_page)

    } catch (error) {
      console.error('Error cargando proveedores:', error)
      setProveedores([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProveedores(currentPage)
  }, [currentPage])

  useEffect(() => {
    if (externalRefresh !== undefined) {
      fetchProveedores(currentPage)
    }
  }, [externalRefresh])

  return (
    <>
      <CRow>
        <CCol xs={12}>
          <CCard className="shadow-sm">

            <CCardHeader className="d-flex justify-content-between align-items-center">
              <div className="d-flex align-items-center gap-3">
                <h5 className="m-0 fw-bold">Proveedores</h5>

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
              <CButton color="dark" onClick={onOpenCreateProveedor}>
                Agregar Proveedor
              </CButton>

            </CCardHeader>

            <CCardBody>
              {loading ? (
                <div className="text-center py-5">
                  <CSpinner />
                  <div className="mt-2">Cargando proveedores...</div>
                </div>
              ) : (
                <CTable hover responsive align="middle">
                  <CTableHead color="dark">
                    <CTableRow>
                      <CTableHeaderCell>ID</CTableHeaderCell>
                      <CTableHeaderCell>Nombre</CTableHeaderCell>
                      <CTableHeaderCell>Email</CTableHeaderCell>
                      <CTableHeaderCell>Teléfono</CTableHeaderCell>
                      <CTableHeaderCell>Acciones</CTableHeaderCell>
                    </CTableRow>
                  </CTableHead>

                  <CTableBody>
                    {proveedores.length === 0 ? (
                      <CTableRow>
                        <CTableDataCell colSpan={5} className="text-center">
                          No hay proveedores registrados
                        </CTableDataCell>
                      </CTableRow>
                    ) : (
                      proveedores.map((p) => (
                        <CTableRow key={p.id}>
                          <CTableDataCell>{p.id}</CTableDataCell>
                          <CTableDataCell>{p.nombre}</CTableDataCell>
                          <CTableDataCell>{p.email ?? '—'}</CTableDataCell>
                          <CTableDataCell>{p.telefono ?? '—'}</CTableDataCell>
                          <CTableDataCell>
                            <CButton
                              size="sm"
                              color="warning"
                              className="me-1"
                              onClick={() => setShowEdit({ visible: true, proveedorId: p.id })}
                            >
                              Editar
                            </CButton>
                            <CButton
                              size="sm"
                              color="danger"
                              onClick={() => handleDeleteProveedor(p.id)}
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

      {/* 👉 MODAL DE CREAR PROVEEDOR */}
      <CreateProveedor
        visible={showCreate}
        onClose={() => setShowCreate(false)}
        onCreated={fetchProveedores}
      />
      <EditProveedor
        visible={showEdit.visible}
        proveedorId={showEdit.proveedorId}
        onClose={() => setShowEdit({ visible: false, proveedorId: null })}
        onUpdated={fetchProveedores}
      />

    </>
  )
}
