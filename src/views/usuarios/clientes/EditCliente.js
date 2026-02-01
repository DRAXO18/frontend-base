/* eslint-disable prettier/prettier */
import React, { useEffect, useState } from 'react'
import {
  CModal,
  CModalHeader,
  CModalBody,
  CModalFooter,
  CButton,
  CForm,
  CFormInput,
} from '@coreui/react'
import axios from 'axios'
import Swal from 'sweetalert2'

export default function EditCliente({ clienteId, visible, onClose, onUpdated }) {
  const emptyForm = {
    nombre: '',
    apellido_paterno: '',
    apellido_materno: '',
    email: '',
    numero_identificacion: '',
    telefono: '',
    idTipo_usuario: 2, // fijo para clientes
  }

  const [form, setForm] = useState(emptyForm)

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value ?? '',
    }))
  }

  const fetchCliente = async () => {
    try {
      const res = await axios.get(`http://localhost:8000/api/usuarios/${clienteId}`, {
        withCredentials: true,
      })
      const c = res.data ?? {}
      setForm({
        nombre: c.nombre ?? '',
        apellido_paterno: c.apellido_paterno ?? '',
        apellido_materno: c.apellido_materno ?? '',
        email: c.email ?? '',
        numero_identificacion: c.numero_identificacion ?? '',
        telefono: c.telefono ?? '',
        idTipo_usuario: 2,
      activo: 1,

      })
    } catch (error) {
      console.error('Error cargando cliente:', error)
      Swal.fire('Error', 'No se pudo cargar el cliente', 'error')
    }
  }

  useEffect(() => {
    if (visible && clienteId) fetchCliente()
    if (!visible) setForm(emptyForm)
  }, [visible, clienteId])

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.put(
        `http://localhost:8000/api/usuarios/edit/${clienteId}`,
        form,
        { withCredentials: true }
      )
      Swal.fire('Actualizado', 'Cliente actualizado correctamente', 'success')
      onUpdated()
      onClose()
    } catch (error) {
      console.error(error)
      Swal.fire('Error', 'No se pudo actualizar el cliente', 'error')
    }
  }

  const handleDelete = async () => {
    const confirm = await Swal.fire({
      title: '¿Eliminar cliente?',
      text: 'Esta acción no se puede deshacer',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
    })

    if (confirm.isConfirmed) {
      try {
        await axios.delete(`http://localhost:8000/api/clientes/${clienteId}`, {
          withCredentials: true,
        })
        Swal.fire('Eliminado', 'Cliente eliminado correctamente', 'success')
        onUpdated()
        onClose()
      } catch (error) {
        console.error(error)
        Swal.fire('Error', 'No se pudo eliminar el cliente', 'error')
      }
    }
  }

  return (
    <CModal visible={visible} onClose={onClose} alignment="center" backdrop="static" keyboard={false}>
      <CModalHeader closeButton>
        <h5 className="m-0">Editar Cliente</h5>
      </CModalHeader>

      <CForm onSubmit={handleSubmit}>
        <CModalBody>
          <CFormInput
            label="Nombre"
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            className="mb-3"
          />
          <CFormInput
            label="Apellido Paterno"
            name="apellido_paterno"
            value={form.apellido_paterno}
            onChange={handleChange}
            className="mb-3"
          />
          <CFormInput
            label="Apellido Materno"
            name="apellido_materno"
            value={form.apellido_materno}
            onChange={handleChange}
            className="mb-3"
          />
          <CFormInput
            label="Email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="mb-3"
          />
          <CFormInput
            label="N° Identificación"
            name="numero_identificacion"
            value={form.numero_identificacion}
            onChange={handleChange}
            className="mb-3"
          />
          <CFormInput
            label="Teléfono"
            name="telefono"
            value={form.telefono}
            onChange={handleChange}
            className="mb-3"
          />
        </CModalBody>

        <CModalFooter>
          <CButton color="secondary" onClick={onClose}>
            Cerrar
          </CButton>
          <CButton color="danger" onClick={handleDelete}>
            Eliminar
          </CButton>
          <CButton color="primary" type="submit">
            Guardar Cambios
          </CButton>
        </CModalFooter>
      </CForm>
    </CModal>
  )
}
