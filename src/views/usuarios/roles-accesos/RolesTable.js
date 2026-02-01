/* eslint-disable prettier/prettier */

import React from 'react';
import {
  CTable,
  CTableHead,
  CTableRow,
  CTableHeaderCell,
  CTableBody,
  CTableDataCell,
  CButton,
  CAlert,
  CBadge
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilSettings } from '@coreui/icons';

export const RolesTable = ({ 
  roles, 
  permissions, 
  rolePermissions, 
  onOpenPermissions, 
  onDeleteRole,
  isLoading = false 
}) => {
  const getPermissionCount = (roleId) => {
    return rolePermissions[roleId]?.length || 0;
  };

  const getProgressPercentage = (roleId) => {
    const count = getPermissionCount(roleId);
    return permissions.length > 0 ? Math.round((count / permissions.length) * 100) : 0;
  };

  if (roles.length === 0) {
    return (
      <CAlert color="info" className="text-center">
        <h5>No hay roles registrados</h5>
        <p className="mb-0">Comienza creando tu primer rol usando el botón "Nuevo Rol"</p>
      </CAlert>
    );
  }

  return (
    <div className="table-responsive">
      <CTable hover striped>
        <CTableHead color="light">
          <CTableRow>
            <CTableHeaderCell scope="col" style={{ width: '80px' }}>
              #ID
            </CTableHeaderCell>
            <CTableHeaderCell scope="col">
              Nombre del Rol
            </CTableHeaderCell>
            <CTableHeaderCell scope="col" style={{ width: '200px' }}>
              Permisos Asignados
            </CTableHeaderCell>
            <CTableHeaderCell scope="col" style={{ width: '120px' }}>
              Progreso
            </CTableHeaderCell>
            <CTableHeaderCell scope="col" style={{ width: '120px' }} className="text-center">
              Acciones
            </CTableHeaderCell>
          </CTableRow>
        </CTableHead>
        <CTableBody>
          {roles.map((role) => {
            const permissionCount = getPermissionCount(role.id);
            const percentage = getProgressPercentage(role.id);
            
            return (
              <CTableRow key={role.id}>
                <CTableDataCell>
                  <CBadge color="secondary">{role.id}</CBadge>
                </CTableDataCell>
                <CTableDataCell>
                  <div className="fw-semibold">{role.name}</div>
                </CTableDataCell>
                <CTableDataCell>
                  <div className="d-flex align-items-center">
                    <span className="me-2">
                      {permissionCount} de {permissions.length}
                    </span>
                    <CBadge 
                      color={percentage === 100 ? 'success' : percentage > 50 ? 'warning' : 'danger'}
                      shape="rounded-pill"
                    >
                      {percentage}%
                    </CBadge>
                  </div>
                </CTableDataCell>
                <CTableDataCell>
                  <div className="progress" style={{ height: '8px' }}>
                    <div 
                      className={`progress-bar ${
                        percentage === 100 ? 'bg-success' : 
                        percentage > 50 ? 'bg-warning' : 'bg-danger'
                      }`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </CTableDataCell>
                <CTableDataCell className="text-center">
                  <div className="d-flex gap-1 justify-content-center">
                    <CButton
                      color="primary"
                      variant="outline"
                      size="sm"
                      onClick={() => onOpenPermissions(role)}
                      disabled={isLoading}
                      title="Configurar permisos"
                    >
                      <CIcon icon={cilSettings} />
                    </CButton>
                  </div>
                </CTableDataCell>
              </CTableRow>
            );
          })}
        </CTableBody>
      </CTable>
    </div>
  );
};