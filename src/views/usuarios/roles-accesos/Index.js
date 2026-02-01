/* eslint-disable prettier/prettier */
import React, { useState } from 'react';
import {
  CCard,
  CCardBody,
  CCardHeader,
  CRow,
  CCol,
  CButton,
  CBadge
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilPlus, cilCheck } from '@coreui/icons';

// Importar componentes
import { GenericModal } from './GenericModal';
import { NewRoleForm } from './NewRoleForm';
import { PermissionsManager } from './PermissionsManager';
import { RolesTable } from './RolesTable';

const RolesIndex = () => {
  // Estados principales
  const [roles, setRoles] = useState([
    { id: 1, name: 'Administrador' },
    { id: 2, name: 'Editor' }
  ]);

  const [permissions] = useState([
    { id: 1, name: 'Crear usuarios', category: 'Usuarios', description: 'Permite crear nuevos usuarios en el sistema' },
    { id: 2, name: 'Editar usuarios', category: 'Usuarios', description: 'Permite modificar información de usuarios existentes' },
    { id: 3, name: 'Eliminar usuarios', category: 'Usuarios', description: 'Permite eliminar usuarios del sistema' },
    { id: 4, name: 'Ver reportes', category: 'Reportes', description: 'Acceso a visualizar reportes del sistema' },
    { id: 5, name: 'Crear reportes', category: 'Reportes', description: 'Permite generar nuevos reportes' },
    { id: 6, name: 'Gestionar configuración', category: 'Sistema', description: 'Acceso a configuraciones del sistema' }
  ]);

  // Simulación de permisos por rol (equivalente a Spatie)
  const [rolePermissions, setRolePermissions] = useState({
    1: [1, 2, 3, 4, 5, 6], // Administrador - todos los permisos
    2: [2, 4] // Editor - permisos limitados
  });

  // Estados de modales
  const [modals, setModals] = useState({
    newRole: false,
    permissions: false
  });

  const [selectedRole, setSelectedRole] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Funciones para modales
  const openModal = (modalName, data = null) => {
    setModals(prev => ({ ...prev, [modalName]: true }));
    if (data) setSelectedRole(data);
  };

  const closeModal = (modalName) => {
    setModals(prev => ({ ...prev, [modalName]: false }));
    if (modalName === 'permissions') setSelectedRole(null);
  };

  // Función para crear nuevo rol
  const handleCreateRole = async (newRole) => {
    setIsLoading(true);
    
    // Simular llamada API
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setRoles(prev => [...prev, newRole]);
    setRolePermissions(prev => ({ ...prev, [newRole.id]: [] }));
    
    setIsLoading(false);
    closeModal('newRole');
  };

  // Función para manejar cambios de permisos
  const handlePermissionChange = (permissionId, isChecked) => {
    if (!selectedRole) return;
    
    const roleId = selectedRole.id;
    const currentPermissions = rolePermissions[roleId] || [];
    
    let updatedPermissions;
    if (isChecked) {
      updatedPermissions = [...currentPermissions, permissionId];
    } else {
      updatedPermissions = currentPermissions.filter(id => id !== permissionId);
    }

    setRolePermissions(prev => ({
      ...prev,
      [roleId]: updatedPermissions
    }));
  };

  // Función para guardar permisos (simula llamada API)
  const handleSavePermissions = async () => {
    setIsLoading(true);
    
    // Simular guardado
    await new Promise(resolve => setTimeout(resolve, 500));
    
    setIsLoading(false);
    closeModal('permissions');
  };

  return (
    <div className="container-fluid px-4">
      {/* Header */}
      <CRow className="mb-4">
        <CCol>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h2 className="mb-1">Gestión de Roles</h2>
              <p className="text-muted mb-0">
                Administra roles y permisos del sistema
              </p>
            </div>
            <CButton 
              color="primary"
              size="lg"
              onClick={() => openModal('newRole')}
              disabled={isLoading}
            >
              <CIcon icon={cilPlus} className="me-2" />
              Nuevo Rol
            </CButton>
          </div>
        </CCol>
      </CRow>

      {/* Estadísticas rápidas */}
      <CRow className="mb-4">
        <CCol sm={6} lg={3}>
          <CCard className="text-center">
            <CCardBody>
              <h4 className="text-primary">{roles.length}</h4>
              <p className="text-muted mb-0">Total Roles</p>
            </CCardBody>
          </CCard>
        </CCol>
        <CCol sm={6} lg={3}>
          <CCard className="text-center">
            <CCardBody>
              <h4 className="text-success">{permissions.length}</h4>
              <p className="text-muted mb-0">Permisos Disponibles</p>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      {/* Tabla Principal */}
      <CRow>
        <CCol>
          <CCard>
            <CCardHeader>
              <h5 className="mb-0">Lista de Roles</h5>
            </CCardHeader>
            <CCardBody className="p-0">
              <RolesTable
                roles={roles}
                permissions={permissions}
                rolePermissions={rolePermissions}
                onOpenPermissions={(role) => openModal('permissions', role)}
                isLoading={isLoading}
              />
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      {/* Modal: Nuevo Rol */}
      <GenericModal
        visible={modals.newRole}
        onClose={() => closeModal('newRole')}
        title="Crear Nuevo Rol"
        size="md"
      >
        <NewRoleForm
          onSubmit={handleCreateRole}
          existingRoles={roles}
          onCancel={() => closeModal('newRole')}
          isLoading={isLoading}
        />
      </GenericModal>

      {/* Modal: Gestión de Permisos */}
      <GenericModal
        visible={modals.permissions}
        onClose={() => closeModal('permissions')}
        title="Configurar Permisos"
        size="xl"
        footer={
          <div className="d-flex gap-2">
            <CButton 
              color="secondary"
              variant="outline"
              onClick={() => closeModal('permissions')}
              disabled={isLoading}
            >
              Cancelar
            </CButton>
            <CButton 
              color="primary"
              onClick={handleSavePermissions}
              disabled={isLoading}
            >
              <CIcon icon={cilCheck} className="me-1" />
              {isLoading ? 'Guardando...' : 'Guardar Cambios'}
            </CButton>
          </div>
        }
      >
        {selectedRole && (
          <PermissionsManager
            role={selectedRole}
            permissions={permissions}
            rolePermissions={rolePermissions[selectedRole.id] || []}
            onPermissionChange={handlePermissionChange}
            isLoading={isLoading}
          />
        )}
      </GenericModal>
    </div>
  );
};

export default RolesIndex;