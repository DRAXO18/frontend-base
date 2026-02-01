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

import ShowVenta from "./ShowVenta";
import CreateVenta from "./CreateVenta";

const Index = () => {
    const [ventas, setVentas] = useState([]);
    const [pagination, setPagination] = useState({
        current_page: 1,
        last_page: 1,
    });

    const [loading, setLoading] = useState(true);

    const [showModalDetalle, setShowModalDetalle] = useState(false);
    const [ventaSeleccionada, setVentaSeleccionada] = useState(null);

    const [showModalCrear, setShowModalCrear] = useState(false);

    const fetchVentas = async (page = 1) => {
        try {
            setLoading(true);
            const res = await axios.get(`http://localhost:8000/api/ventas?page=${page}`, {
                withCredentials: true,
            });

            setVentas(res.data.data);
            setPagination({
                current_page: res.data.current_page,
                last_page: res.data.last_page,
            });
        } catch (error) {
            console.error("Error al obtener ventas:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchVentas();
    }, []);

    const abrirModalDetalle = (venta) => {
        setVentaSeleccionada(venta);
        setShowModalDetalle(true);
    };

    const abrirModalCrear = () => {
        setShowModalCrear(true);
    };

    return (
        <CCard>
            <CCardHeader className="d-flex justify-content-between align-items-center">
                <h4 className="fw-bold m-0">Ventas</h4>
                <CButton color="primary" onClick={abrirModalCrear}>
                    Registrar Venta
                </CButton>
            </CCardHeader>

            <CCardBody>
                {loading ? (
                    <p>Cargando ventas...</p>
                ) : (
                    <>
                        <CTable bordered hover responsive>
                            <CTableHead color="dark">
                                <CTableRow>
                                    <CTableHeaderCell>ID</CTableHeaderCell>
                                    <CTableHeaderCell>Cliente</CTableHeaderCell>
                                    <CTableHeaderCell>Total</CTableHeaderCell>
                                    <CTableHeaderCell>Fecha</CTableHeaderCell>
                                    <CTableHeaderCell>Acciones</CTableHeaderCell>
                                </CTableRow>
                            </CTableHead>

                            <CTableBody>
                                {ventas.map((v) => (
                                    <CTableRow key={v.id}>
                                        <CTableDataCell>{v.id}</CTableDataCell>
                                        <CTableDataCell>{v.cliente}</CTableDataCell>
                                        <CTableDataCell>S/ {parseFloat(v.total).toFixed(2)}</CTableDataCell>
                                        <CTableDataCell>
                                            {new Date(v.created_at).toLocaleString()}
                                        </CTableDataCell>
                                        <CTableDataCell>
                                            <CButton
                                                size="sm"
                                                color="info"
                                                className="text-white"
                                                onClick={() => abrirModalDetalle(v)}
                                            >
                                                Ver Detalles
                                            </CButton>
                                            <CButton
    size="sm"
    color="secondary"
    className="text-white ms-2"
    onClick={() => window.open(`http://localhost:8000/api/ventas/${v.id}/pdf`, "_blank")}
>
    Ticket PDF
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
                                            onClick={() => fetchVentas(idx + 1)}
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

            {/* MODAL DETALLE DE VENTA */}
            <CModal visible={showModalDetalle} onClose={() => setShowModalDetalle(false)} size="lg">
                <CModalHeader closeButton>
                    <CModalTitle>Detalle de Venta #{ventaSeleccionada?.id}</CModalTitle>
                </CModalHeader>
                <CModalBody>
                    {ventaSeleccionada && (
                        <ShowVenta
                            visible={showModalDetalle}
                            onClose={() => setShowModalDetalle(false)}
                            ventaId={ventaSeleccionada.id}
                        />
                    )}
                </CModalBody>
            </CModal>

            {/* MODAL CREAR VENTA */}
            <CModal visible={showModalCrear} onClose={() => setShowModalCrear(false)} size="lg">
                <CModalHeader closeButton>
                    <CModalTitle>Nueva Venta</CModalTitle>
                </CModalHeader>

                <CModalBody>
                    <CreateVenta onClose={() => setShowModalCrear(false)} onVentaCreada={() => fetchVentas()} />
                </CModalBody>
            </CModal>
        </CCard>
    );
};

export default Index;
