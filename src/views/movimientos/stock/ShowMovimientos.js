/* eslint-disable prettier/prettier */
import React, { useEffect, useState } from "react"
import axios from "axios"
import {
  CModal,
  CModalHeader,
  CModalBody,
  CModalTitle,
  CTable,
  CTableHead,
  CTableRow,
  CTableHeaderCell,
  CTableBody,
  CTableDataCell,
} from "@coreui/react"

const ShowMovimientos = ({ producto, onClose }) => {
  const [movimientos, setMovimientos] = useState([])

  useEffect(() => {
    const fetchMovimientos = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8000/api/stock-movimientos/${producto.id}`,
          { withCredentials: true }
        )

        setMovimientos(res.data.data ?? [])
      } catch (err) {
        console.error("Error cargando movimientos:", err)
        setMovimientos([])
      }
    }

    fetchMovimientos()
  }, [producto.id])

  return (
    <CModal visible={true} onClose={onClose} size="lg">
      <CModalHeader closeButton>
        <CModalTitle>Movimientos - {producto.nombre}</CModalTitle>
      </CModalHeader>

      <CModalBody>
        {/* Si NO hay movimientos, mostrar mensaje */}
        {movimientos.length === 0 ? (
          <p className="text-center text-muted mt-3">
            No hay movimientos registrados aún
          </p>
        ) : (
          <CTable bordered hover responsive>
            <CTableHead color="dark">
              <CTableRow>
                <CTableHeaderCell>#</CTableHeaderCell>
                <CTableHeaderCell>Tipo</CTableHeaderCell>
                <CTableHeaderCell>Cantidad</CTableHeaderCell>
                <CTableHeaderCell>Origen</CTableHeaderCell>
                <CTableHeaderCell>Fecha</CTableHeaderCell>
              </CTableRow>
            </CTableHead>

            <CTableBody>
              {movimientos.map((m, i) => (
                <CTableRow
                  key={m.id}
                  className={
                    m.tipo === "entrada"
                      ? "bg-success bg-opacity-25"
                      : "bg-danger bg-opacity-25"
                  }
                >
                  <CTableHeaderCell>{i + 1}</CTableHeaderCell>
                  <CTableDataCell>
                    <strong>
                      {m.tipo === "entrada" ? "Entrada" : "Salida"}
                    </strong>
                  </CTableDataCell>
                  <CTableDataCell>{m.cantidad}</CTableDataCell>
                  <CTableDataCell>{m.origen}</CTableDataCell>
                  <CTableDataCell>{m.fecha_movimiento}</CTableDataCell>
                </CTableRow>
              ))}
            </CTableBody>
          </CTable>
        )}
      </CModalBody>
    </CModal>
  )
}

export default ShowMovimientos
