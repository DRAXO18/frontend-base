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

export default function CreateUsuario({ visible, onClose, onCreated }) {
  const [tiposIdentificacion, setTiposIdentificacion] = useState([])
  const [tiposUsuario, setTiposUsuario] = useState([])

  const [form, setForm] = useState({
    nombre: "",
    apellido_paterno: "",
    numero_identificacion: "",
    idTipo_identificacion: "",
    email: "",
    password: "",
    idTipo_usuario: 1,
  })

  // Reset completo al abrir modal
  useEffect(() => {
    if (visible) {
      setForm({
        nombre: "",
        apellido_paterno: "",
        numero_identificacion: "",
        idTipo_identificacion: "",
        email: "",
        password: "",
        idTipo_usuario: 1,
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
      const [res1, res2] = await Promise.all([
        axios.get("http://localhost:8000/api/tipo-identificacion", { withCredentials: true }),
        axios.get("http://localhost:8000/api/tipos-usuarios", { withCredentials: true }),
      ])

      setTiposIdentificacion(res1.data || [])
      setTiposUsuario(res2.data || [])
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

      Swal.fire("Éxito", "Usuario creado correctamente", "success")
      onCreated()
      onClose()
    } catch (error) {
      console.error(error)
      Swal.fire("Error", "No se pudo crear el usuario", "error")
    }
  }

  return (
    <CModal visible={visible} onClose={onClose} alignment="center" backdrop="static"
      keyboard={false}>
      <CModalHeader closeButton>
        <h5 className="m-0">Crear Usuario</h5>
      </CModalHeader>

      <CForm onSubmit={handleSubmit} autoComplete="on">
        <CModalBody>

          <CFormInput
            id="nombre"
            label="Nombre*"
            name="nombre"
            required
            autoComplete="name"
            value={form.nombre}
            onChange={handleChange}
            className="mb-3"
          />

          <CFormInput
            id="apellido_paterno"
            label="Apellido Paterno*"
            name="apellido_paterno"
            required
            autoComplete="family-name"
            value={form.apellido_paterno}
            onChange={handleChange}
            className="mb-3"
          />

          <CFormInput
            id="numero_identificacion"
            type="number"
            label="Número de Identificación*"
            name="numero_identificacion"
            required
            autoComplete="off"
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
              <option key={t.id} value={t.id}>{t.nombre}</option>
            ))}
          </CFormSelect>

          <CFormInput
            id="email"
            type="email"
            label="Email (opcional)"
            name="email"
            autoComplete="username"
            value={form.email}
            onChange={handleChange}
            className="mb-3"
          />

          <CFormInput
            id="password"
            type="password"
            label="Contraseña*"
            name="password"
            required
            autoComplete="new-password"
            value={form.password}
            onChange={handleChange}
            className="mb-3"
          />

          <CFormInput type="hidden" name="idTipo_usuario" value="1" />

        </CModalBody>

        <CModalFooter>
          <CButton color="secondary" onClick={onClose}>
            Cerrar
          </CButton>
          <CButton color="primary" type="submit">
            Crear
          </CButton>
        </CModalFooter>
      </CForm>
    </CModal>
  )
}
