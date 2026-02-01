/* eslint-disable prettier/prettier */
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Pencil, Trash2 } from "lucide-react";

import {
  CRow, CCol, CCard, CModal, CCardBody, CButton, CFormInput, CFormSelect, CModalHeader, CModalTitle, CModalBody
} from "@coreui/react";
import Swal from "sweetalert2";
import CreateProducto from "./CreateProducto";
import EditProducto from "./EditProducto";
import ShowProductos from "./ShowProductos";

const Index = () => {
  const [productos, setProductos] = useState([]);
  const [marcas, setMarcas] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(false);

  const [filtroNombre, setFiltroNombre] = useState("");
  const [filtroMarca, setFiltroMarca] = useState("");
  const [filtroCategoria, setFiltroCategoria] = useState("");

  const [createModal, setCreateModal] = useState(false);
  const [editModal, setEditModal] = useState(false);
  const [productoEdit, setProductoEdit] = useState(null);

  const [showProductosModal, setShowProductosModal] = useState(false);

  const axiosCfg = { withCredentials: true };

  const fetchProductos = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:8000/api/productos", axiosCfg);
      setProductos(res.data.data);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  const fetchCatalogos = async () => {
    try {
      const m = await axios.get("http://localhost:8000/api/marcas", axiosCfg);
      const c = await axios.get("http://localhost:8000/api/categorias", axiosCfg);
      setMarcas(m.data.data || m.data);
      setCategorias(c.data.data || c.data);
    } catch (e) {
      console.error("Error cargando catálogos: ", e);
    }
  };

  const exportExcel = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8000/api/productos/export/excel",
        {
          responseType: "blob",
          withCredentials: true,
        }
      );

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "productos.xlsx");
      document.body.appendChild(link);
      link.click();
    } catch (error) {
      Swal.fire("Error", "No se pudo exportar el archivo", "error");
    }
  };


  useEffect(() => {
    fetchProductos();
    fetchCatalogos();
  }, []);

  const handleDelete = async (id) => {
    Swal.fire({
      title: "¿Eliminar producto?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí",
      cancelButtonText: "No",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axios.delete(`http://localhost:8000/api/productos/${id}`, axiosCfg);
          fetchProductos();
          Swal.fire("Eliminado", "Producto eliminado correctamente", "success");
        } catch (e) {
          Swal.fire("Error", "Ocurrió un error", "error");
        }
      }
    });
  };

  const filteredProductos = productos.filter((p) => {
    return (
      p.nombre.toLowerCase().includes(filtroNombre.toLowerCase()) &&
      (filtroMarca ? p.marca_id == filtroMarca : true) &&
      (filtroCategoria ? p.categoria_id == filtroCategoria : true)
    );
  });

  return (
    <>
      <CRow>
        {/* FILTROS */}
        <CCol md={3} style={{ position: "sticky", top: "130px", height: "fit-content" }}>
          <CCard className="mb-3">
            <CCardBody>
              <h5>Filtros</h5>

              <CFormInput
                placeholder="Buscar por nombre..."
                value={filtroNombre}
                onChange={(e) => setFiltroNombre(e.target.value)}
                className="mb-3"
              />

              <CFormSelect
                value={filtroMarca}
                onChange={(e) => setFiltroMarca(e.target.value)}
                className="mb-3"
              >
                <option value="">Todas las marcas</option>
                {marcas.map((m) => (
                  <option key={m.id} value={m.id}>{m.nombre}</option>
                ))}
              </CFormSelect>

              <CFormSelect
                value={filtroCategoria}
                onChange={(e) => setFiltroCategoria(e.target.value)}
              >
                <option value="">Todas las categorías</option>
                {categorias.map((c) => (
                  <option key={c.id} value={c.id}>{c.nombre}</option>
                ))}
              </CFormSelect>

              <CButton
                className="mt-3 w-100"
                onClick={() => setCreateModal(true)}
                style={{
                  background: "#1976D2",
                  border: "none",
                  color: "white",
                  padding: "10px 0",
                  fontWeight: "600",
                  borderRadius: "8px"
                }}
              >
                Nuevo Producto
              </CButton>


              <CButton
                className="mt-2 w-100"
                onClick={() => setShowProductosModal(true)}
                style={{
                  background: "#2f2f2f",
                  border: "none",
                  color: "white",
                  padding: "10px 0",
                  fontWeight: "600",
                  borderRadius: "8px"
                }}
              >
                Ver Tabla Completa
              </CButton>


              <CButton
                className="mt-2 w-100"
                onClick={exportExcel}
                style={{
                  background: "#1B5E20",
                  border: "none",
                  color: "white",
                  padding: "10px 0",
                  fontWeight: "600",
                  borderRadius: "8px"
                }}
              >
                Exportar a Excel
              </CButton>


            </CCardBody>
          </CCard>
        </CCol>

        {/* LISTA PRODUCTOS */}
        <CCol md={9}>
          <CRow>
            {filteredProductos.map((p) => (
              <CCol md={4} key={p.id} className="mb-4">
                <CCard>
                  <img
                    src={p.imagen ? p.imagen : "https://via.placeholder.com/200"}
                    alt=""
                    style={{ width: "100%", height: "180px", objectFit: "cover" }}
                  />
                  <CCardBody>
                    <h6 className="fw-bold">{p.nombre}</h6>
                    <p className="text-muted">{p.codigo}</p>
                    <p><b>S/ {p.precio_venta}</b></p>

                    <div className="d-flex gap-2 mt-2">

                      <CButton
                        size="sm"
                        onClick={() => {
                          setProductoEdit(p);
                          setEditModal(true);
                        }}
                        color="secondary"
                        className="d-flex align-items-center justify-content-center"
                        style={{
                          background: "#f5f5f5",
                          border: "1px solid #dcdcdc",
                          color: "#333",
                          padding: "6px 10px",
                          borderRadius: "6px"
                        }}
                      >
                        <Pencil size={18} strokeWidth={2.5} />
                      </CButton>

                      <CButton
                        size="sm"
                        color="danger"
                        className="d-flex align-items-center justify-content-center"
                        onClick={() => handleDelete(p.id)}
                        style={{
                          padding: "6px 10px",
                          borderRadius: "6px"
                        }}
                      >
                        <Trash2 size={18} strokeWidth={2.5} color="#fff" />
                      </CButton>

                    </div>
                  </CCardBody>

                </CCard>
              </CCol>
            ))}
          </CRow>
        </CCol>
      </CRow>

      {/* MODAL CREATE */}
      <CModal visible={createModal} onClose={() => setCreateModal(false)} backdrop="static" keyboard={false}>
        <CModalHeader>
          <CModalTitle>Nuevo Producto</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <CreateProducto
            onClose={() => {
              setCreateModal(false);
              fetchProductos();
            }}
          />
        </CModalBody>
      </CModal>

      {/* MODAL EDIT */}
      <CModal visible={editModal} onClose={() => setEditModal(false)}>
        <CModalHeader>
          <CModalTitle>Editar Producto</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <EditProducto
            producto={productoEdit}
            onClose={() => {
              setEditModal(false);
              fetchProductos();
            }}
          />
        </CModalBody>
      </CModal>

      {/* MODAL SHOW PRODUCTOS */}
      <ShowProductos
        visible={showProductosModal}
        onClose={() => setShowProductosModal(false)}
        productos={productos}
      />
    </>
  );
};

export default Index;
