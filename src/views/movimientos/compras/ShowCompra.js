/* eslint-disable prettier/prettier */
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import {
  CModal, CModalBody, CModalHeader, CModalTitle,
  CTable, CTableHead, CTableRow, CTableHeaderCell,
  CTableBody, CTableDataCell
} from '@coreui/react'

const ShowCompra = ({ visible, onClose, compraId }) => {
  const [detalles, setDetalles] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!visible || !compraId) return

    const fetchDetalles = async () => {
      try {
        setLoading(true)

        const response = await axios.get(
          `http://localhost:8000/api/detalle-compra/compra/${compraId}`,
          { withCredentials: true }
        )

        setDetalles(response.data.data || [])
      } catch (error) {
        console.error("Error al obtener detalles:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchDetalles()
  }, [visible, compraId])

  return (
    <CModal visible={visible} onClose={onClose} size="lg">
      <CModalHeader>
        <CModalTitle>Detalles de la Compra #{compraId}</CModalTitle>
      </CModalHeader>

      <CModalBody>
        {loading ? (
          <p>Cargando información...</p>
        ) : (
          <CTable striped>
            <CTableHead>
              <CTableRow>
                <CTableHeaderCell>Producto</CTableHeaderCell>
                <CTableHeaderCell>Marca</CTableHeaderCell>
                <CTableHeaderCell>Categoría</CTableHeaderCell>
                <CTableHeaderCell>Código</CTableHeaderCell>
                <CTableHeaderCell>Cantidad</CTableHeaderCell>
                <CTableHeaderCell>Precio Unit.</CTableHeaderCell>
                <CTableHeaderCell>Subtotal</CTableHeaderCell>
              </CTableRow>
            </CTableHead>

            <CTableBody>
              {detalles.map((item, index) => (
                <CTableRow key={index}>
                  <CTableDataCell>{item.producto?.nombre}</CTableDataCell>
                  <CTableDataCell>{item.producto?.marca?.nombre}</CTableDataCell>
                  <CTableDataCell>{item.producto?.categoria?.nombre}</CTableDataCell>
                  <CTableDataCell>{item.producto?.codigo}</CTableDataCell>
                  <CTableDataCell>{item.cantidad}</CTableDataCell>
                  <CTableDataCell>S/ {item.precio_unitario}</CTableDataCell>
                  <CTableDataCell>S/ {item.subtotal}</CTableDataCell>
                </CTableRow>
              ))}
            </CTableBody>
          </CTable>
        )}
      </CModalBody>
    </CModal>
  )
}

export default ShowCompra
