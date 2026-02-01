/* eslint-disable prettier/prettier */
import React, { useState, useEffect } from "react";
import axios from "axios";
import { CFormInput, CModal, CModalHeader, CModalBody, CModalFooter, CFormSelect, CButton } from "@coreui/react";
import Swal from "sweetalert2";

const CreateProducto = ({ onClose }) => {
  const [marcas, setMarcas] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [showProveedorModal, setShowProveedorModal] = useState(false);
  const [proveedores, setProveedores] = useState([]);
  const [busqueda, setBusqueda] = useState("");


  const [form, setForm] = useState({
    nombre: "",
    codigo: "",
    imagen: "",
    precio_compra: "",
    precio_venta: "",
    categoria_id: "",
    marca_id: "",
    stock_minimo: "",
    proveedor_id: "",
    fecha_vencimiento: "",
  });

  const fetchCatalogos = async () => {
    const m = await axios.get(
      "http://localhost:8000/api/marcas",
      { withCredentials: true }
    );

    const c = await axios.get(
      "http://localhost:8000/api/categorias",
      { withCredentials: true }
    );

    setMarcas(m.data.data || m.data);
    setCategorias(c.data.data || c.data);
  };
  useEffect(() => {
    if (showProveedorModal) fetchProveedores();
  }, [showProveedorModal, busqueda]);

  const fetchProveedores = async () => {
    const res = await axios.get(
      "http://localhost:8000/api/usuarios/proveedores",
      {
        params: { search: busqueda }
        , withCredentials: true
      }
    );
    setProveedores(res.data.data || res.data);
  };




  useEffect(() => {
    fetchCatalogos();
  }, []);

  const handleSubmit = async () => {
    try {
      await axios.post(
        "http://localhost:8000/api/productos/new",
        form,
        { withCredentials: true }
      );

      Swal.fire("Éxito", "Producto registrado correctamente", "success");
      onClose();
    } catch (e) {
      Swal.fire("Error", "No se pudo registrar el producto", "error");
    }
  };

  return (
    <>
      <CFormInput
        label="Nombre"
        value={form.nombre}
        onChange={(e) => setForm({ ...form, nombre: e.target.value })}
        className="mb-2"
      />

      <CFormInput
        label="Código"
        value={form.codigo}
        onChange={(e) => setForm({ ...form, codigo: e.target.value })}
        className="mb-2"
      />

      <CFormInput
        type="date"
        label="Fecha de vencimiento (opcional)"
        value={form.fecha_vencimiento}
        onChange={(e) => setForm({ ...form, fecha_vencimiento: e.target.value })}
        className="mb-2"
      />


      <div className="mb-3 d-flex gap-2 align-items-end">
        <CFormInput
          label="Proveedor seleccionado"
          value={form.proveedor_id}
          placeholder="Ninguno"
          disabled
        />

        <CButton color="dark" onClick={() => setShowProveedorModal(true)}>
          Seleccionar Proveedor
        </CButton>
      </div>


      <CFormInput
        label="Imagen (URL)"
        value={form.imagen}
        onChange={(e) => setForm({ ...form, imagen: e.target.value })}
        className="mb-2"
      />

      <CFormInput
        label="Precio Compra"
        value={form.precio_compra}
        onChange={(e) => setForm({ ...form, precio_compra: e.target.value })}
        className="mb-2"
      />

      <CFormInput
        label="Precio Venta"
        value={form.precio_venta}
        onChange={(e) => setForm({ ...form, precio_venta: e.target.value })}
        className="mb-2"
      />

      <CFormInput
        label="Stock Mínimo"
        value={form.stock_minimo}
        onChange={(e) => setForm({ ...form, stock_minimo: e.target.value })}
        className="mb-2"
      />

      <CFormSelect
        label="Categoría"
        value={form.categoria_id}
        onChange={(e) => setForm({ ...form, categoria_id: e.target.value })}
        className="mb-2"
      >
        <option value="">Seleccione</option>
        {categorias.map((c) => (
          <option key={c.id} value={c.id}>{c.nombre}</option>
        ))}
      </CFormSelect>

      <CFormSelect
        label="Marca"
        value={form.marca_id}
        onChange={(e) => setForm({ ...form, marca_id: e.target.value })}
        className="mb-3"
      >
        <option value="">Seleccione</option>
        {marcas.map((m) => (
          <option key={m.id} value={m.id}>{m.nombre}</option>
        ))}
      </CFormSelect>

      <CButton onClick={handleSubmit}>Guardar</CButton>
      <CModal visible={showProveedorModal} onClose={() => setShowProveedorModal(false)}>
        <CModalHeader><h5>Seleccionar Proveedor</h5></CModalHeader>

        <CModalBody>
          <CFormInput
            placeholder="Buscar proveedor..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="mb-3"
          />

          <div style={{ maxHeight: "250px", overflowY: "auto" }}>
            {proveedores.length === 0 ? (
              <p className="text-muted">No hay resultados...</p>
            ) : (
              proveedores.map((p) => (
                <div
                  key={p.id}
                  className="border rounded p-2 mb-2 d-flex justify-content-between"
                >
                  <div>
                    <strong>{p.nombre} {p.apellido_paterno}</strong>
                    <br />
                    <small>DNI: {p.numero_identificacion}</small>
                  </div>

                  <CButton
                    size="sm"
                    color="primary"
                    onClick={() => {
                      setForm({ ...form, proveedor_id: p.id });
                      Swal.fire("Proveedor asignado", "", "success");
                      setShowProveedorModal(false);
                    }}
                  >
                    Elegir
                  </CButton>
                </div>
              ))
            )}
          </div>
        </CModalBody>

        <CModalFooter>
          <CButton color="secondary" onClick={() => setShowProveedorModal(false)}>
            Cerrar
          </CButton>
        </CModalFooter>
      </CModal>

    </>
  );
};

export default CreateProducto;
