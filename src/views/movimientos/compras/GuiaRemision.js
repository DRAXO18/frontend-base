/* eslint-disable prettier/prettier */
import React, { useState, useEffect } from "react";
import axios from "axios";
import { CButton } from "@coreui/react";

const GuiaRemision = ({ compra, onClose, onUploaded }) => {
    const [imagenActual, setImagenActual] = useState(null);
    const [preview, setPreview] = useState(null);
    const [archivo, setArchivo] = useState(null);

    useEffect(() => {
        if (compra.guia_remision) {
            setImagenActual(`http://localhost:8000/storage/${compra.guia_remision}`);
        }
    }, [compra]);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setArchivo(file);
        setPreview(URL.createObjectURL(file));
    };

    const subirGuia = async () => {
        if (!archivo) return;

        const formData = new FormData();
        formData.append("guia_remision", archivo);

        try {
            const res = await axios.post(
                `http://localhost:8000/api/compras/${compra.id}/subir-guia`,
                formData,
                {
                    headers: { "Content-Type": "multipart/form-data" },
                    withCredentials: true,
                }
            );

            console.log("Guía subida:", res.data);

            onUploaded();
            onClose();
        } catch (error) {
            console.error("Error al subir guía:", error);
        }
    };

    return (
        <div>
            <h5 className="fw-bold mb-3">Guía de Remisión</h5>

            {/* Vista previa actual */}
            {imagenActual ? (
                <>
                    <p className="fw-bold">Guía actual:</p>
                    <img
                        src={imagenActual}
                        alt="Guía actual"
                        style={{ maxWidth: "100%", borderRadius: "8px", marginBottom: "15px" }}
                    />
                </>
            ) : (
                <p className="text-danger">No hay guía registrada.</p>
            )}

            {/* Preview de nueva imagen */}
            {preview && (
                <>
                    <p className="fw-bold">Nueva imagen seleccionada:</p>
                    <img
                        src={preview}
                        alt="Preview"
                        style={{ maxWidth: "100%", borderRadius: "8px", marginBottom: "15px" }}
                    />
                </>
            )}

            <input type="file" accept="image/*" onChange={handleFileChange} />

            <div className="mt-3 d-flex gap-2">
                <CButton color="success" onClick={subirGuia}>
                    Guardar Guía
                </CButton>
                <CButton color="secondary" onClick={onClose}>
                    Cerrar
                </CButton>
            </div>
        </div>
    );
};

export default GuiaRemision;
