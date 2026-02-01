/* eslint-disable prettier/prettier */
import React, { useState, useEffect } from "react"
import {
  CModal,
  CModalHeader,
  CModalBody,
  CModalFooter,
  CButton,
  CForm,
  CFormInput,
  CFormSelect,
} from "@coreui/react"
import axios from "axios"
import Swal from "sweetalert2"

export default function CreateProveedor({ visible, onClose, onCreated }) {
  const [tiposIdentificacion, setTiposIdentificacion] = useState([])

  const [form, setForm] = useState({
    nombre: "",
    apellido_paterno: "",
    numero_identificacion: "",
    idTipo_identificacion: "",
    email: "",
    telefono: "",
    idTipo_usuario: 3, // PROVEEDOR
    password: "", // ← AGREGADO
  })

  // Genera contraseña random
  const generarPassword = () => {
    return Math.random().toString(36).slice(-10)
  }

  // Reset al abrir modal
  useEffect(() => {
    if (visible) {
      setForm({
        nombre: "",
        apellido_paterno: "",
        numero_identificacion: "",
        idTipo_identificacion: "",
        email: "",
        telefono: "",
        idTipo_usuario: 3,
        password: generarPassword(), // ← AGREGADO
      })

      fetchCatalogos()
    }
  }, [visible])

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  const fetchCatalogos = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8000/api/tipo-identificacion",
        { withCredentials: true }
      )

      setTiposIdentificacion(res.data || [])
    } catch (error) {
      console.error("Error cargando catálogos:", error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      await axios.post(
        "http://localhost:8000/api/usuarios/new",
        form,
        { withCredentials: true }
      )

      Swal.fire("Éxito", "Proveedor registrado correctamente", "success")
      onCreated()
      onClose()
    } catch (error) {
      console.error(error)
      Swal.fire("Error", "No se pudo registrar el proveedor", "error")
    }
  }

  return (
    <CModal
      visible={visible}
      onClose={onClose}
      alignment="center"
      backdrop="static"
      keyboard={false}
    >
      <CModalHeader closeButton>
        <h5 className="m-0">Registrar Proveedor</h5>
      </CModalHeader>

      <CForm onSubmit={handleSubmit}>
        <CModalBody>

          <CFormInput
            id="nombre"
            label="Razón Social*"
            name="nombre"
            required
            value={form.nombre}
            onChange={handleChange}
            className="mb-3"
          />

          <CFormInput
            id="apellido_paterno"
            label="Nombre Comercial"
            name="apellido_paterno"
            value={form.apellido_paterno}
            onChange={handleChange}
            className="mb-3"
          />

          <CFormInput
            id="numero_identificacion"
            type="number"
            label="RUC / Nº Identificación*"
            name="numero_identificacion"
            required
            value={form.numero_identificacion}
            onChange={handleChange}
            className="mb-3"
          />

          <CFormSelect
            id="idTipo_identificacion"
            label="Tipo de Identificación"
            name="idTipo_identificacion"
            value={form.idTipo_identificacion}
            onChange={handleChange}
            className="mb-3"
          >
            <option value="">Seleccione...</option>
            {tiposIdentificacion.map((t) => (
              <option key={t.id} value={t.id}>
                {t.nombre}
              </option>
            ))}
          </CFormSelect>

          <CFormInput
            id="email"
            type="email"
            label="Email (opcional)"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="mb-3"
          />

          <CFormInput
            id="telefono"
            type="text"
            label="Teléfono*"
            name="telefono"
            value={form.telefono}
            onChange={handleChange}
            className="mb-3"
          />

          {/* Password oculto */}
          <CFormInput
            type="hidden"
            name="password"
            value={form.password}
          />

          <CFormInput
            type="hidden"
            name="idTipo_usuario"
            value="3"
          />

        </CModalBody>

        <CModalFooter>
          <CButton color="secondary" onClick={onClose}>
            Cerrar
          </CButton>
          <CButton color="primary" type="submit">
            Registrar
          </CButton>
        </CModalFooter>
      </CForm>
    </CModal>
  )
}
