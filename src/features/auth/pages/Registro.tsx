// Página de Registro

import { useState } from 'react'
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Paper,
  Alert,
  Chip,
  Stack
} from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../../context/AuthContext'

interface PasswordRequirements {
  hasNumber: boolean
  hasUpperCase: boolean
  hasLowerCase: boolean
  lengthOk: boolean
}

function Registro() {
  const navigate = useNavigate()
  const { register } = useAuth()

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  // Validaciones de contraseña
  const validatePassword = (password?: string): PasswordRequirements => {
    const reqs: PasswordRequirements = {
      hasNumber: /\d/.test(password || ''),
      hasUpperCase: /[A-Z]/.test(password || ''),
      hasLowerCase: /[a-z]/.test(password || ''),
      lengthOk: (password || '').length >= 8 && (password || '').length <= 20
    }
    return reqs
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (error) setError(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)
    setSuccessMessage(null)

    try {
      // Validaciones
      if (!formData.username.trim() || !formData.email || !formData.password) {
        setError('Por favor complete todos los campos')
        setIsLoading(false)
        return
      }

      // Validar email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(formData.email)) {
        setError('Por favor ingrese un correo válido')
        setIsLoading(false)
        return
      }

      // Validar contraseña
      const reqs = validatePassword(formData.password)
      const missingReqs: string[] = []

      if (!reqs.hasNumber) missingReqs.push('un número')
      if (!reqs.hasUpperCase) missingReqs.push('una mayúscula')
      if (!reqs.hasLowerCase) missingReqs.push('una minúscula')
      if (!reqs.lengthOk) {
        missingReqs.push('entre 8 y 20 caracteres')
      }

      if (missingReqs.length > 0) {
        setError(`La contraseña debe tener: ${missingReqs.join(', ')}`)
        setIsLoading(false)
        return
      }

      // Llamar al endpoint de registro
      const response = await register(
        formData.username,
        formData.email,
        formData.password
      )

      if (response && response.status === 'Success') {
        setSuccessMessage(
          '¡Registro exitoso! Redirigiendo al inicio de sesión...'
        )
        // Redirigir después de 2 segundos para que el usuario vea el mensaje
        setTimeout(() => {
          navigate('/login')
        }, 2000)
      } else if (response?.message) {
        setError(response.message)
      } else {
        setError(
          'Error al registrar usuario: ' +
            (response?.message || 'Por favor intente nuevamente')
        )
      }
    } catch (err: any) {
      setError(err?.message + '. El usuario ya existe')
    } finally {
      setIsLoading(false)
    }
  }

  // Calcular requisitos de contraseña actuales para los chips de estado
  const currentReqs = validatePassword(formData.password)

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default'
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={3}
          sx={{
            p: 4,
            borderRadius: 2,
            bgcolor: 'background.paper'
          }}
        >
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography variant="h4" gutterBottom>
              Registro de Usuario
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Cree su cuenta para acceder al sistema
            </Typography>
          </Box>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}
          {successMessage && (
            <Alert
              severity="success"
              sx={{ mb: 2 }}
              onClose={() => setSuccessMessage(null)}
            >
              {successMessage}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Usuario"
              name="username"
              value={formData.username}
              onChange={handleChange}
              margin="normal"
              variant="outlined"
              required
              autoComplete="username"
              sx={{ mb: 2 }}
            />

            <TextField
              fullWidth
              label="Correo Electrónico"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              margin="normal"
              variant="outlined"
              required
              autoComplete="email"
              sx={{ mb: 2 }}
            />

            <TextField
              fullWidth
              label="Contraseña"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              margin="normal"
              variant="outlined"
              required
              autoComplete="new-password"
              sx={{ mb: 2 }}
            />

            {/* Requisitos de contraseña */}
            <Stack
              direction="row"
              spacing={1}
              sx={{ mb: 3, fontSize: '0.75rem' }}
            >
              <Chip
                label="8-20 caracteres"
                size="small"
                color={currentReqs.lengthOk ? 'success' : 'default'}
              />
              <Chip
                label="Números"
                size="small"
                color={currentReqs.hasNumber ? 'success' : 'default'}
              />
              <Chip
                label="Mayúscula"
                size="small"
                color={currentReqs.hasUpperCase ? 'success' : 'default'}
              />
              <Chip
                label="Minúscula"
                size="small"
                color={currentReqs.hasLowerCase ? 'success' : 'default'}
              />
            </Stack>

            <Button
              type="submit"
              variant="contained"
              size="large"
              fullWidth
              disabled={isLoading}
              sx={{ mb: 3 }}
            >
              {isLoading ? 'Registrando...' : 'REGISTRARSE'}
            </Button>

            <Box sx={{ textAlign: 'center' }}>
              <a href="/login">¿Ya tiene una cuenta? Inicie sesión aquí</a>
            </Box>
          </form>
        </Paper>
      </Container>
    </Box>
  )
}

export default Registro
