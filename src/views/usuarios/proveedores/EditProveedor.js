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

export default function EditProveedor({ proveedorId, visible, onClose, onUpdated }) {
  const emptyForm = {
    nombre: '',
    email: '',
    telefono: '',
  }

  const [form, setForm] = useState(emptyForm)

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value ?? '',
    }))
  }

  const fetchProveedor = async () => {
  try {
    const res = await axios.get(`http://localhost:8000/api/usuarios/${proveedorId}`, {
      withCredentials: true,
    });
    const p = res.data ?? {};
    setForm({
      nombre: p.nombre ?? "",
      apellido_paterno: p.apellido_paterno ?? "",
      apellido_materno: p.apellido_materno ?? "",
      email: p.email ?? "",
      numero_identificacion: p.numero_identificacion ?? "",
      idTipo_identificacion: p.idTipo_identificacion ?? "",
      fecha_nacimiento: p.fecha_nacimiento ?? "",
      telefono: p.telefono ?? "",
      idTipo_usuario: 3, // fijo para proveedores
      activo: p.activo ?? 1,
    });
  } catch (error) {
    console.error("Error cargando proveedor:", error);
    Swal.fire("Error", "No se pudo cargar el proveedor", "error");
  }
};


  useEffect(() => {
    if (visible && proveedorId) fetchProveedor()
    if (!visible) setForm(emptyForm)
  }, [visible, proveedorId])

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.put(
        `http://localhost:8000/api/usuarios/edit/${proveedorId}`,
        form,
        { withCredentials: true }
      )
      Swal.fire('Actualizado', 'Proveedor actualizado correctamente', 'success')
      onUpdated()
      onClose()
    } catch (error) {
      console.error(error)
      Swal.fire('Error', 'No se pudo actualizar el proveedor', 'error')
    }
  }

  return (
    <CModal visible={visible} onClose={onClose} alignment="center" backdrop="static" keyboard={false}>
      <CModalHeader closeButton>
        <h5 className="m-0">Editar Proveedor</h5>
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
            label="Email"
            name="email"
            value={form.email}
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
          <CButton color="primary" type="submit">
            Guardar Cambios
          </CButton>
        </CModalFooter>
      </CForm>
    </CModal>
  )
}
