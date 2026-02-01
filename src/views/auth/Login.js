import { Link } from 'react-router-dom'
import { usePermissions } from '../../contexts/PermissionContext'
import Swal from 'sweetalert2'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ForgotPasswordModal from './ForgotPasswordModal'
import axios from 'axios'

import fondoLogin from 'src/assets/images/fondoLogin2.jpg'
import logoDevilopers from 'src/assets/images/deviloperslogo.webp'

import {
  CButton,
  CCard,
  CCardBody,
  CCardGroup,
  CCol,
  CContainer,
  CForm,
  CAlert,
  CCardTitle,
  CCardText,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CRow,
  CFormFeedback,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilLockLocked, cilUser } from '@coreui/icons'

const Login = () => {
  const navigate = useNavigate()
  const [showForgotPasswordModal, setShowForgotPasswordModal] = useState(false)
  const [email, setEmail] = useState('')
  const { fetchPermissions } = usePermissions()
  const [password, setPassword] = useState('')
  const [validated, setValidated] = useState(false)
  const [loginError, setLoginError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoginError('')

    const form = e.currentTarget
    if (form.checkValidity() === false) {
      e.stopPropagation()
      setValidated(true)
      return
    }

    setValidated(true)

    try {
      setLoading(true)

      const { data } = await axios.post(
        'http://localhost:8000/api/login',
        { email, password },
        {
          withCredentials: true,
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
        },
      )

      await fetchPermissions()
      Swal.fire('Bienvenido', 'Has iniciado sesión correctamente', 'success')
      navigate('/dashboard')
    } catch (error) {
      const response = error.response

      if (response) {
        const data = response.data
        if (data.blocked) {
          Swal.fire({
            icon: 'error',
            title: 'Cuenta bloqueada',
            text: data.message,
          })
        } else {
          setLoginError(data.message || 'Error al iniciar sesión')
          if (data.attempts_left === 1) {
            Swal.fire({
              icon: 'warning',
              title: 'Atención',
              text: data.message,
              confirmButtonText: 'Entendido',
            })
          }
        }
      } else {
        setLoginError('Error de conexión. Intente nuevamente.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      style={{
        backgroundImage: `url(${fondoLogin})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
      className="min-vh-100 d-flex flex-row align-items-center"
    >
      <CContainer>
        <CRow className="justify-content-center">
          <CCol md={6}>
            <CCardGroup>
              <CCard className="p-4" style={{ backgroundColor: '#4d1616e6' }}>
                <CCardBody>
                  <CForm
                    className="needs-validation"
                    noValidate
                    validated={validated}
                    onSubmit={handleSubmit}
                  >
                    <h1 style={{ color: 'white' }}>Iniciar Sesión</h1>
                    <p className="text-body-light" style={{ color: 'white' }}>Ingrese sus credenciales</p>

                    {loginError && (
                      <div className="alert alert-danger" role="alert">
                        {loginError}
                      </div>
                    )}

                    <CInputGroup className="mb-3 mt-4">
                      <CInputGroupText>
                        <CIcon icon={cilUser} />
                      </CInputGroupText>
                      <CFormInput
                        placeholder="Email"
                        autoComplete="username"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        type="email"
                      />
                      <CFormFeedback invalid>
                        Por favor ingrese un correo electrónico válido
                      </CFormFeedback>
                    </CInputGroup>

                    <CInputGroup className="mb-4">
                      <CInputGroupText>
                        <CIcon icon={cilLockLocked} />
                      </CInputGroupText>
                      <CFormInput
                        type="password"
                        placeholder="Contraseña"
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                      <CFormFeedback invalid>Por favor ingrese su contraseña</CFormFeedback>
                    </CInputGroup>

                    <CRow>
                      <CCol xs={6}>
                        <CButton color="info" type="submit" className="px-4 mt-4" disabled={loading}>
                          {loading ? 'Cargando...' : 'Ingresar'}
                        </CButton>
                      </CCol>
                      <CCol xs={6} className="text-end">
                        <CButton className="px-0 mt-4" style={{ color: 'white' }} onClick={() => setShowForgotPasswordModal(true)}>
                          ¿Olvidó su contraseña?
                        </CButton>
                      </CCol>
                    </CRow>
                  </CForm>
                </CCardBody>
              </CCard>
            </CCardGroup>
          </CCol>
        </CRow>
      </CContainer>
      <ForgotPasswordModal
        visible={showForgotPasswordModal}
        onClose={() => setShowForgotPasswordModal(false)}
      />
    </div>
  )
}

export default Login
