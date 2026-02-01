/* eslint-disable prettier/prettier */
import React, { useEffect, useState } from "react"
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

export default function EditUsuario({ userId, visible, onClose, onUpdated }) {

    const emptyForm = {
        nombre: "",
        apellido_paterno: "",
        apellido_materno: "",
        email: "",
        numero_identificacion: "",
        idTipo_identificacion: "",
        fecha_nacimiento: "",
        telefono: "",
        idTipo_usuario: "",
        activo: 1,
    }

    const [form, setForm] = useState(emptyForm)
    const [tiposIdentificacion, setTiposIdentificacion] = useState([])
    const [tiposUsuario, setTiposUsuario] = useState([])

    const handleChange = (e) => {
        setForm((prev) => ({
            ...prev,
            [e.target.name]: e.target.value ?? "",
        }))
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
            console.error("Error catálogos:", error)
        }
    }

    const fetchUser = async () => {
        try {
            const res = await axios.get(
                `http://localhost:8000/api/usuarios/${userId}`,
                { withCredentials: true }
            )

            const u = res.data ?? {}

            setForm({
                nombre: u.nombre ?? "",
                apellido_paterno: u.apellido_paterno ?? "",
                apellido_materno: u.apellido_materno ?? "",
                email: u.email ?? "",
                numero_identificacion: u.numero_identificacion ?? "",
                idTipo_identificacion: u.idTipo_identificacion ?? "",
                fecha_nacimiento: u.fecha_nacimiento ?? "",
                telefono: u.telefono ?? "",
                idTipo_usuario: u.idTipo_usuario ?? 1,
                activo: u.activo ?? 1,
            })

        } catch (error) {
            console.error("Error cargando usuario:", error)
        }
    }

    useEffect(() => {
        if (visible && userId) {
            fetchCatalogos()
            fetchUser()
        }

        // limpiamos al cerrar
        if (!visible) {
            setForm(emptyForm)
        }

    }, [visible, userId])

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            await axios.put(
                `http://localhost:8000/api/usuarios/edit/${userId}`,
                form,
                { withCredentials: true }
            )

            Swal.fire("Actualizado", "El usuario ha sido actualizado correctamente", "success")
            onUpdated()
            onClose()

        } catch (error) {
            console.error(error)
            Swal.fire("Error", "No se pudo actualizar el usuario", "error")
        }
    }

    return (
        <CModal visible={visible} onClose={onClose} alignment="center" backdrop="static" keyboard={false}>
            <CModalHeader closeButton>
                <h5 className="m-0">Editar Usuario</h5>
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
                        type="number"
                        label="Número de Identificación"
                        name="numero_identificacion"
                        value={form.numero_identificacion}
                        onChange={handleChange}
                        className="mb-3"
                    />

                    <CFormInput
                        type="number"
                        hidden
                        name="idTipo_usuario"
                        value="1"
                        onChange={handleChange}
                        className="mb-3"
                    />

                    <CFormSelect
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
                        type="email"
                        label="Email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        className="mb-3"
                    />

                    <CFormInput
                        type="date"
                        label="Fecha de Nacimiento"
                        name="fecha_nacimiento"
                        value={form.fecha_nacimiento || ""}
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

                    <CFormSelect
                        label="Tipo de Usuario"
                        name="idTipo_usuario"
                        value={form.idTipo_usuario}
                        onChange={handleChange}
                        className="mb-3"
                    >
                        <option value="">Seleccione...</option>
                        {tiposUsuario.map((t) => (
                            <option key={t.id} value={t.id}>{t.nombre}</option>
                        ))}
                    </CFormSelect>

                    <CFormSelect
                        label="Activo"
                        name="activo"
                        value={form.activo}
                        onChange={handleChange}
                        className="mb-3"
                    >
                        <option value={1}>Sí</option>
                        <option value={0}>No</option>
                    </CFormSelect>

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
