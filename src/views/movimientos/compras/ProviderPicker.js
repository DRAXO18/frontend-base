/* eslint-disable prettier/prettier */
import React, { useState, useEffect } from 'react'
import axios from 'axios'
import {
  CModal,
  CModalHeader,
  CModalBody,
  CModalFooter,
  CModalTitle,
  CFormInput,
  CListGroup,
  CListGroupItem,
  CButton,
} from '@coreui/react'

const ProviderPicker = ({ visible, onClose, onSelect }) => {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!visible) {
      setQuery('')
      setResults([])
    }
  }, [visible])

  useEffect(() => {
    const run = async () => {
      if (query.length < 3) {
        setResults([])
        return
      }
      setLoading(true)
      try {
        const res = await axios.get(
          `http://localhost:8000/api/usuarios/proveedores?search=${encodeURIComponent(query)}`,
          {
             params: { search: query },
            withCredentials: true, // ✅ Envía la cookie HttpOnly
          }
        )
        setResults(res.data.data || [])
      } catch (err) {
        console.error('Error buscando proveedores:', err)
      } finally {
        setLoading(false)
      }
    }

    const t = setTimeout(run, 300)
    return () => clearTimeout(t)
  }, [query])

  return (
    <CModal visible={visible} onClose={onClose} alignment="center">
      <CModalHeader>
        <CModalTitle>Buscar Proveedor</CModalTitle>
      </CModalHeader>
      <CModalBody>
        <CFormInput
          placeholder="Escribe nombre o N° identificación (mín 3 letras)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <div className="mt-2">
          {loading && <div>Cargando...</div>}

          <CListGroup>
            {results.map((p) => (
              <CListGroupItem
  key={p.id}
  component="button" // hace que se comporte como botón clickeable
  onClick={() => {
    onSelect(p)
    onClose()
  }}
>

                <div className="d-flex justify-content-between">
                  <div>
                    <strong>{p.nombre}</strong>
                    <div style={{ fontSize: 12, color: '#666' }}>{p.numero_identificacion}</div>
                  </div>
                  <div style={{ fontSize: 12, color: '#999' }}>ID: {p.id}</div>
                </div>
              </CListGroupItem>
            ))}
          </CListGroup>
        </div>
      </CModalBody>
      <CModalFooter>
        <CButton color="secondary" onClick={onClose}>
          Cerrar
        </CButton>
      </CModalFooter>
    </CModal>
  )
}

export default ProviderPicker
