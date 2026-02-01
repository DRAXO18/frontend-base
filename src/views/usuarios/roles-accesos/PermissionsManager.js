/* eslint-disable prettier/prettier */

import React, { useState } from 'react';
import {
  CFormInput,
  CRow,
  CCol,
  CButton,
  CFormSwitch,
  CAlert,
  CBadge
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilCheck, cilX } from '@coreui/icons';

export const PermissionsManager = ({ 
  role, 
  permissions, 
  rolePermissions, 
  onPermissionChange,
  isLoading = false 
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPermissions = permissions.filter(permission =>
    permission.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getPermissionsByCategory = () => {
    const categories = {};
    filteredPermissions.forEach(permission => {
      const category = permission.category || 'General';
      if (!categories[category]) {
        categories[category] = [];
      }
      categories[category].push(permission);
    });
    return categories;
  };

  const handleToggleAll = (isChecked) => {
    filteredPermissions.forEach(permission => {
      const currentlyHas = rolePermissions.includes(permission.id);
      if (currentlyHas !== isChecked) {
        onPermissionChange(permission.id, isChecked);
      }
    });
  };

  const allSelected = filteredPermissions.length > 0 && 
    filteredPermissions.every(p => rolePermissions.includes(p.id));

  return (
    <div>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h5 className="mb-1">Permisos para: <CBadge color="primary">{role.name}</CBadge></h5>
          <small className="text-muted">
            {rolePermissions.length} de {permissions.length} permisos asignados
          </small>
        </div>
      </div>

      {/* Búsqueda y controles */}
      <CRow className="mb-3">
        <CCol md={8}>
          <CFormInput
            type="text"
            placeholder="Buscar permisos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            disabled={isLoading}
          />
        </CCol>
        <CCol md={4} className="d-flex align-items-end">
          <CButton
            color={allSelected ? "danger" : "success"}
            variant="outline"
            size="sm"
            onClick={() => handleToggleAll(!allSelected)}
            disabled={isLoading || filteredPermissions.length === 0}
            className="w-100"
          >
            <CIcon icon={allSelected ? cilX : cilCheck} className="me-1" />
            {allSelected ? 'Quitar Todos' : 'Seleccionar Todos'}
          </CButton>
        </CCol>
      </CRow>

      {/* Lista de permisos */}
      <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
        {Object.keys(getPermissionsByCategory()).length === 0 ? (
          <CAlert color="info" className="mb-0">
            No se encontraron permisos con el término "{searchTerm}"
          </CAlert>
        ) : (
          Object.entries(getPermissionsByCategory()).map(([category, categoryPermissions]) => (
            <div key={category} className="mb-4">
              <h6 className="text-muted border-bottom pb-2 mb-3">{category}</h6>
              <CRow>
                {categoryPermissions.map((permission) => (
                  <CCol md={6} key={permission.id} className="mb-3">
                    <div className="border rounded p-3 h-100">
                      <CFormSwitch
                        id={`permission-${permission.id}`}
                        label={permission.name}
                        checked={rolePermissions.includes(permission.id)}
                        onChange={(e) => onPermissionChange(permission.id, e.target.checked)}
                        disabled={isLoading}
                        size="lg"
                      />
                      {permission.description && (
                        <small className="text-muted d-block mt-1">
                          {permission.description}
                        </small>
                      )}
                    </div>
                  </CCol>
                ))}
              </CRow>
            </div>
          ))
        )}
      </div>
    </div>
  );
};