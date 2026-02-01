/* eslint-disable prettier/prettier */
import React, { useState } from "react"
import {
  CModal, CModalBody, CModalFooter,
  CModalHeader, CButton, CFormInput
} from "@coreui/react"
import axios from "axios"
import Swal from "sweetalert2"

export default function EditCategoria({ item, onClose, onUpdated }) {

  const [form, setForm] = useState({
    nombre: item.nombre,
    descripcion: item.descripcion,
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.put(
        `http://localhost:8000/api/catalogos/categorias/${item.id}`,
        form,
        { withCredentials: true }
      )
      Swal.fire("Actualizado", "Categoría actualizada", "success")
      onUpdated()
      onClose()
    } catch (err) {
      Swal.fire("Error", "No se pudo actualizar", "error")
    }
  }

  return (
    <CModal visible={true} onClose={onClose} backdrop="static">
      <CModalHeader closeButton>Editar Categoría</CModalHeader>

      <form onSubmit={handleSubmit}>
        <CModalBody>

          <CFormInput
            label="Nombre"
            required
            value={form.nombre}
            onChange={(e) => setForm({ ...form, nombre: e.target.value })}
            className="mb-3"
          />

          <CFormInput
            label="Descripción"
            value={form.descripcion}
            onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
            className="mb-3"
          />

        </CModalBody>

        <CModalFooter>
          <CButton color="secondary" onClick={onClose}>Cerrar</CButton>
          <CButton color="primary" type="submit">Guardar</CButton>
        </CModalFooter>
      </form>

    </CModal>
  )
}
