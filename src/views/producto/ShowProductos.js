/* eslint-disable prettier/prettier */
import React from "react";
import { CModal, CModalHeader, CModalTitle, CModalBody } from "@coreui/react";

export default function ShowProductos({ visible, onClose, productos }) {
  return (
    <CModal visible={visible} onClose={onClose} size="xl">
      <CModalHeader>
        <CModalTitle>Productos - Tabla Completa</CModalTitle>
      </CModalHeader>
      <CModalBody>
        <div style={{ overflowX: "auto" }}>
          <table className="table table-striped table-bordered">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Código</th>
                <th>Descripción</th>
                <th>Imagen</th>
                <th>Precio Compra</th>
                <th>Precio Venta</th>
                <th>Stock Mínimo</th>
                <th>Activo</th>
                <th>Fecha Vencimiento</th>
                <th>Categoría</th>
                <th>Marca</th>
                <th>Proveedor</th>
                <th>Creado</th>
                <th>Actualizado</th>
              </tr>
            </thead>
            <tbody>
              {productos.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.nombre}</td>
                  <td>{p.codigo}</td>
                  <td>{p.descripcion}</td>
                  <td>
                    {p.imagen ? (
                      <img src={p.imagen} alt="" style={{ width: "50px" }} />
                    ) : (
                      "—"
                    )}
                  </td>
                  <td>{p.precio_compra}</td>
                  <td>{p.precio_venta}</td>
                  <td>{p.stock_minimo}</td>
                  <td>{p.activo}</td>
                  <td>{p.fecha_vencimiento ?? "—"}</td>
                  <td>{p.categoria?.nombre ?? "—"}</td>
                  <td>{p.marca?.nombre ?? "—"}</td>
                  <td>{p.proveedor?.nombre ?? "—"}</td>
                  <td>{p.created_at}</td>
                  <td>{p.updated_at}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CModalBody>
    </CModal>
  );
}
