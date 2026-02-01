/* eslint-disable prettier/prettier */
import React, { useState, useEffect } from "react";
import axios from "axios";
import { CFormInput, CFormSelect, CButton } from "@coreui/react";
import Swal from "sweetalert2";

const EditProducto = ({ producto, onClose }) => {
  const [marcas, setMarcas] = useState([]);
  const [categorias, setCategorias] = useState([]);

  const [form, setForm] = useState({ ...producto });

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
    setForm({ ...producto });
    fetchCatalogos();
  }, [producto]);

  const handleSubmit = async () => {
    try {
      await axios.put(
        `http://localhost:8000/api/productos/${producto.id}`,
        form,
        { withCredentials: true }
      );

      Swal.fire("Actualizado", "Producto actualizado correctamente", "success");
      onClose();
    } catch (e) {
      Swal.fire("Error", "No se pudo actualizar el producto", "error");
    }
  };

  return (
    <>
      <CFormInput
        label="Nombre"
        value={form.nombre || ""}
        onChange={(e) => setForm({ ...form, nombre: e.target.value })}
        className="mb-2"
      />

      <CFormInput
        label="Código"
        value={form.codigo || ""}
        onChange={(e) => setForm({ ...form, codigo: e.target.value })}
        className="mb-2"
      />

      <CFormInput
        label="Imagen (URL)"
        value={form.imagen || ""}
        onChange={(e) => setForm({ ...form, imagen: e.target.value })}
        className="mb-2"
      />

      <CFormInput
        label="Precio Compra"
        value={form.precio_compra || ""}
        onChange={(e) => setForm({ ...form, precio_compra: e.target.value })}
        className="mb-2"
      />

      <CFormInput
        label="Precio Venta"
        value={form.precio_venta || ""}
        onChange={(e) => setForm({ ...form, precio_venta: e.target.value })}
        className="mb-2"
      />

      <CFormInput
        label="Stock Mínimo"
        value={form.stock_minimo || ""}
        onChange={(e) => setForm({ ...form, stock_minimo: e.target.value })}
        className="mb-2"
      />

      <CFormSelect
        label="Categoría"
        value={form.categoria_id || ""}
        onChange={(e) => setForm({ ...form, categoria_id: e.target.value })}
        className="mb-2"
      >
        {categorias.map((c) => (
          <option key={c.id} value={c.id}>
            {c.nombre}
          </option>
        ))}
      </CFormSelect>

      <CFormSelect
        label="Marca"
        value={form.marca_id || ""}
        onChange={(e) => setForm({ ...form, marca_id: e.target.value })}
        className="mb-3"
      >
        {marcas.map((m) => (
          <option key={m.id} value={m.id}>
            {m.nombre}
          </option>
        ))}
      </CFormSelect>

      <CButton onClick={handleSubmit}>Actualizar</CButton>
    </>
  );
};

export default EditProducto;
