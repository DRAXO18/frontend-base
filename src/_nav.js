import React from 'react'
import CIcon from '@coreui/icons-react'
import { usePermissions } from './contexts/PermissionContext'
import {
  cilBell,
  cilCalculator,
  cilChartPie,
  cilCursor,
  cilDescription,
  cilDrop,
  cilExternalLink,
  cilNotes,
  cilGrid,
  cilPencil,
  cilPuzzle,
  cilSpeedometer,
  cilStar,
  cilUser,
  cilLightbulb,
  cilCalendar,
  cilMedicalCross,
} from '@coreui/icons'
import { CNavGroup, CNavItem, CNavTitle } from '@coreui/react'

const filterNavItems = (items, permissions) => {
  return items
    .map((item) => {
      if (item.items) {
        const filteredChildren = filterNavItems(item.items, permissions)
        if (filteredChildren.length > 0) {
          return { ...item, items: filteredChildren }
        }
        return null
      }

      // Si el ítem tiene un permiso, validamos
      if (item.permission) {
        return permissions.includes(item.permission) ? item : null
      }

      // Si no tiene permiso asociado, se muestra por defecto
      return item
    })
    .filter(Boolean)
}

const _nav = [
  {
    component: CNavItem,
    name: 'Inicio',
    to: '/dashboard',
    icon: <CIcon icon={cilChartPie} customClassName="nav-icon" />,
    badge: {
      color: 'danger',
      text: '!',
    },
    permission: 'vista_dashboard',
  },
  {
    component: CNavTitle,
    name: 'Menu',
  },
  {
    component: CNavGroup,
    name: 'Usuarios y Accesos',
    icon: <CIcon icon={cilUser} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Usuarios',
        to: '/usuarios',
        permission: 'vista usuarios', // este es el permiso exacto que viene del backend
      },
      // {
      //   component: CNavItem,
      //   name: 'Roles y Accesos',
      //   to: '/roles-accesos',
      //   permission: 'vista roles/accesos',
      // },
      {
        component: CNavItem,
        name: 'Clientes',
        to: '/clientes',
        permission: 'vista clientes', // este es el permiso exacto que viene del backend
      },
      {
        component: CNavItem,
        name: 'Proveedores',
        to: '/proveedores',
        permission: 'vista proveedores',
      },
    ],
  },
  {
    component: CNavGroup,
    name: 'Productos',
    icon: <CIcon icon={cilPencil} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Productos',
        to: '/productos',
        permission: 'vista productos', // este es el permiso exacto que viene del backend
      },
      {
        component: CNavItem,
        name: 'Catalogo',
        to: '/catalogo',
        permission: 'vista catalogo',
      },
    ],
  },
  {
    component: CNavGroup,
    name: 'Movimientos',
    icon: <CIcon icon={cilChartPie} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Stock',
        to: '/stock',
        permission: 'vista stock', // este es el permiso exacto que viene del backend
      },
      {
        component: CNavItem,
        name: 'Compras',
        to: '/compras',
        permission: 'vista compras',
      },
      {
        component: CNavItem,
        name: 'Ventas',
        to: '/ventas',
        permission: 'vista ventas',
      },
    ],
  },
  {
    component: CNavGroup,
    name: 'Asistente IA',
    icon: <CIcon icon={cilLightbulb} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Flow',
        to: '/flow',
        permission: 'vista flow', // este es el permiso exacto que viene del backend
      },
    ],
  },
  // {
  //   component: CNavItem,
  //   name: 'Docs',
  //   href: 'https://coreui.io/react/docs/templates/installation/',
  //   icon: <CIcon icon={cilDescription} customClassName="nav-icon" />,
  // },
]

export default _nav
