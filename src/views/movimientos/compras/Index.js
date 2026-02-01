/* eslint-disable prettier/prettier */
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
    CCard,
    CCardBody,
    CCardHeader,
    CRow,
    CCol,
    CButton,
    CTable,
    CTableBody,
    CTableHead,
    CTableRow,
    CTableHeaderCell,
    CTableDataCell,
    CPagination,
    CPaginationItem,
    CModal,
    CModalHeader,
    CModalTitle,
    CModalBody,
} from "@coreui/react";

import ShowCompra from "./ShowCompra";
import GuiaRemision from "./GuiaRemision";
import CreateCompra from "./CreateCompra";

const Index = () => {
    const [compras, setCompras] = useState([]);
    const [pagination, setPagination] = useState({
        current_page: 1,
        last_page: 1,
    });

    const [loading, setLoading] = useState(true);

    const [showModalDetalle, setShowModalDetalle] = useState(false);
    const [compraSeleccionada, setCompraSeleccionada] = useState(null);

    const [showModalGuia, setShowModalGuia] = useState(false);
    const [compraGuia, setCompraGuia] = useState(null);

    const abrirModalGuia = (compra) => {
        setCompraGuia(compra);
        setShowModalGuia(true);
    };


    const [showModalCrear, setShowModalCrear] = useState(false);

    const fetchCompras = async (page = 1) => {
        try {
            setLoading(true);
            const res = await axios.get(`http://localhost:8000/api/compras?page=${page}`, {
                withCredentials: true,
            });

            setCompras(res.data.data);
            setPagination({
                current_page: res.data.current_page,
                last_page: res.data.last_page,
            });
        } catch (error) {
            console.error("Error al obtener compras:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCompras();
    }, []);

    const abrirModalDetalle = (compra) => {
        setCompraSeleccionada(compra);
        setShowModalDetalle(true);
    };

    const abrirModalCrear = () => {
        setShowModalCrear(true);
    };

    return (
        <CCard>
            <CCardHeader className="d-flex justify-content-between align-items-center">
                <h4 className="fw-bold m-0">Compras</h4>
                <CButton color="primary" onClick={abrirModalCrear}>
                    Registrar Compra
                </CButton>
            </CCardHeader>

            <CCardBody>
                {loading ? (
                    <p>Cargando compras...</p>
                ) : (
                    <>
                        <CTable bordered hover responsive>
                            <CTableHead color="dark">
                                <CTableRow>
                                    <CTableHeaderCell>ID</CTableHeaderCell>
                                    <CTableHeaderCell>Proveedor</CTableHeaderCell>
                                    <CTableHeaderCell>Total</CTableHeaderCell>
                                    <CTableHeaderCell>Fecha</CTableHeaderCell>
                                    <CTableHeaderCell>Acciones</CTableHeaderCell>
                                </CTableRow>
                            </CTableHead>

                            <CTableBody>
                                {compras.map((c) => (
                                    <CTableRow key={c.id}>
                                        <CTableDataCell>{c.id}</CTableDataCell>
                                        <CTableDataCell>{c.proveedor}</CTableDataCell>
                                        <CTableDataCell>S/ {parseFloat(c.total).toFixed(2)}</CTableDataCell>
                                        <CTableDataCell>
                                            {new Date(c.created_at).toLocaleString()}
                                        </CTableDataCell>
                                        <CTableDataCell>
                                            <CButton
                                                size="sm"
                                                color="info"
                                                className="text-white"
                                                onClick={() => abrirModalDetalle(c)}
                                            >
                                                Ver Detalles
                                            </CButton>
                                            <CButton
                                                size="sm"
                                                color="secondary"
                                                className="text-white ms-2"
                                                onClick={() => window.open(`http://localhost:8000/api/compras/${c.id}/pdf`, "_blank")}
                                            >
                                                Exportar PDF
                                            </CButton>
                                            <CButton
                                                size="sm"
                                                color="warning"
                                                className="text-white ms-2"
                                                onClick={() => abrirModalGuia(c)}
                                            >
                                                Guía
                                            </CButton>


                                        </CTableDataCell>
                                    </CTableRow>
                                ))}
                            </CTableBody>
                        </CTable>

                        {/* PAGINACIÓN */}
                        <CRow className="mt-3">
                            <CCol className="d-flex justify-content-center">
                                <CPagination align="center">
                                    {[...Array(pagination.last_page)].map((_, idx) => (
                                        <CPaginationItem
                                            key={idx}
                                            active={pagination.current_page === idx + 1}
                                            onClick={() => fetchCompras(idx + 1)}
                                        >
                                            {idx + 1}
                                        </CPaginationItem>
                                    ))}
                                </CPagination>
                            </CCol>
                        </CRow>
                    </>
                )}
            </CCardBody>

            {/* MODAL DETALLE DE COMPRA */}
            <CModal visible={showModalDetalle} onClose={() => setShowModalDetalle(false)} size="lg">
                <CModalHeader closeButton>
                    <CModalTitle>Detalle de Compra #{compraSeleccionada?.id}</CModalTitle>
                </CModalHeader>
                <CModalBody>
                    {compraSeleccionada && (
                        <ShowCompra
                            visible={showModalDetalle}
                            onClose={() => setShowModalDetalle(false)}
                            compraId={compraSeleccionada.id}
                        />
                    )}
                </CModalBody>
            </CModal>

            <CModal visible={showModalGuia} onClose={() => setShowModalGuia(false)} size="lg">
                <CModalHeader closeButton>
                    <CModalTitle>Guía de Remisión</CModalTitle>
                </CModalHeader>

                <CModalBody>
                    {compraGuia && (
                        <GuiaRemision
                            compra={compraGuia}
                            onClose={() => setShowModalGuia(false)}
                            onUploaded={() => fetchCompras()}
                        />
                    )}
                </CModalBody>
            </CModal>



            {/* MODAL CREAR COMPRA */}
            <CModal visible={showModalCrear} onClose={() => setShowModalCrear(false)} size="lg">
                <CModalHeader closeButton>
                    <CModalTitle>Nueva Compra</CModalTitle>
                </CModalHeader>

                <CModalBody>
                    <CreateCompra onClose={() => setShowModalCrear(false)} onCompraCreada={() => fetchCompras()} />

                </CModalBody>
            </CModal>

        </CCard>
    );
};

export default Index;
