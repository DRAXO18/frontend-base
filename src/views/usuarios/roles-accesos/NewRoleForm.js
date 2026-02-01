/* eslint-disable prettier/prettier */

import React, { useState } from 'react';
import {
  CForm,
  CFormInput,
  CFormLabel,
  CRow,
  CCol,
  CButton,
  CAlert
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilPlus } from '@coreui/icons';

export const NewRoleForm = ({ onSubmit, existingRoles, onCancel, isLoading = false }) => {
  const [formData, setFormData] = useState({
    name: ''
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    // Validar nombre requerido
    if (!formData.name.trim()) {
      newErrors.name = 'El nombre del rol es requerido';
    }

    // Validar nombre único
    if (formData.name.trim() && existingRoles.some(role => 
      role.name.toLowerCase() === formData.name.toLowerCase()
    )) {
      newErrors.name = 'Ya existe un rol con este nombre';
    }

    // Validar longitud
    if (formData.name.trim() && formData.name.trim().length < 3) {
      newErrors.name = 'El nombre debe tener al menos 3 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    onSubmit({
      id: Date.now(),
      name: formData.name.trim()
    });
    
    // Reset form
    setFormData({ name: '' });
    setErrors({});
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Limpiar error del campo al escribir
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  return (
    <div>
      {Object.keys(errors).length > 0 && (
        <CAlert color="danger" className="mb-3">
          <strong>Error:</strong>
          <ul className="mb-0 mt-1">
            {Object.values(errors).map((error, index) => (
              <li key={index}>{error}</li>
            ))}
          </ul>
        </CAlert>
      )}

      <CForm onSubmit={handleSubmit}>
        <CRow className="mb-4">
          <CCol>
            <CFormLabel htmlFor="roleName" className="fw-semibold">
              Nombre del Rol *
            </CFormLabel>
            <CFormInput
              type="text"
              id="roleName"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="Ej: Supervisor, Moderador, etc."
              invalid={!!errors.name}
              disabled={isLoading}
            />
            {errors.name && (
              <div className="invalid-feedback d-block">
                {errors.name}
              </div>
            )}
          </CCol>
        </CRow>

        <CRow>
          <CCol className="d-flex justify-content-end gap-2">
            <CButton 
              color="secondary" 
              variant="outline"
              onClick={onCancel}
              disabled={isLoading}
            >
              Cancelar
            </CButton>
            <CButton 
              color="primary" 
              type="submit"
              disabled={isLoading}
            >
              <CIcon icon={cilPlus} className="me-1" />
              {isLoading ? 'Creando...' : 'Crear Rol'}
            </CButton>
          </CCol>
        </CRow>
      </CForm>
    </div>
  );
};