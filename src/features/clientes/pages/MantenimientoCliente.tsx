import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  SelectChangeEvent,
  Alert,
  Grid,
  Container,
  CircularProgress,
  Snackbar,
  Avatar,
  IconButton,
  FormHelperText
} from '@mui/material'
import { Person as PersonIcon } from '@mui/icons-material'
import { Cliente, ClienteFormData } from '../types/cliente.types'
import { useAuth } from '../../../context/AuthContext'
import {
  useCliente,
  useCrearCliente,
  useActualizarCliente
} from '../hooks/useClientes'
import { useIntereses } from '../../intereses/hooks/useIntereses'

const MantenimientoCliente: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { user } = useAuth()
  const isEditing = !!id

  const { data: cliente, isLoading: isLoadingCliente } = useCliente(id)
  const { data: intereses, isLoading: isLoadingIntereses } = useIntereses()
  const crearCliente = useCrearCliente()
  const actualizarCliente = useActualizarCliente()

  const [clienteData, setClienteData] = useState<ClienteFormData>({
    nombre: '',
    apellidos: '',
    identificacion: '',
    telefonoCelular: '',
    otroTelefono: '',
    direccion: '',
    fNacimiento: '',
    fAfiliacion: '',
    sexo: 'M',
    resenaPersonal: '',
    imagen: '',
    interesesId: '',
    usuarioId: user?.userid ?? ''
  })

  // Estado para errores de campos específicos
  const [fieldErrors, setFieldErrors] = useState<{
    nombre?: string
    apellidos?: string
    identificacion?: string
    telefonoCelular?: string
    otroTelefono?: string
    direccion?: string
    fNacimiento?: string
    fAfiliacion?: string
    interesesId?: string
    sexo?: string
    resenaPersonal?: string
  }>({})

  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  const loading = crearCliente.isPending || actualizarCliente.isPending
  const initialLoading = (isEditing && isLoadingCliente) || isLoadingIntereses

  // Función para obtener la fecha actual en formato YYYY-MM-DD
  const getTodayDate = () => {
    const today = new Date()
    const year = today.getFullYear()
    const month = String(today.getMonth() + 1).padStart(2, '0')
    const day = String(today.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  }

  // Función para limpiar errores de un campo específico
  const clearFieldError = (fieldName: string) => {
    setFieldErrors(prev => ({ ...prev, [fieldName]: undefined }))
  }

  // Cargar datos del cliente si es edición
  React.useEffect(() => {
    if (isEditing && cliente) {
      setClienteData({
        id: cliente.id,
        nombre: cliente.nombre,
        apellidos: cliente.apellidos,
        identificacion: cliente.identificacion,
        telefonoCelular: cliente.telefonoCelular,
        otroTelefono: cliente.otroTelefono || '',
        direccion: cliente.direccion,
        fNacimiento: cliente.fNacimiento?.split('T')[0] || '',
        fAfiliacion: cliente.fAfiliacion?.split('T')[0] || '',
        sexo: cliente.sexo,
        resenaPersonal: cliente.resenaPersonal || '',
        imagen: cliente.imagen || '',
        interesesId: cliente.interesesId,
        usuarioId: user?.userid ?? ''
      })
    }
  }, [cliente, isEditing, user?.userid])

  // Función auxiliar para validar solo números
  const validatePhoneNumber = (value: string): string => {
    return value.replace(/\D/g, '')
  }

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target

    // Limpiar error del campo cuando el usuario empieza a escribir
    clearFieldError(name)
    setError(null)

    // Validación específica para campos de teléfono
    if (name === 'telefonoCelular' || name === 'otroTelefono') {
      const numericValue = validatePhoneNumber(value)
      setClienteData(prev => ({ ...prev, [name]: numericValue }))
    } else {
      setClienteData(prev => ({ ...prev, [name]: value }))
    }
  }

  const handleSelectChange = (event: SelectChangeEvent<string>) => {
    const { name, value } = event.target
    clearFieldError(name)
    setError(null)
    setClienteData(prev => ({ ...prev, interesesId: value }))
  }

  const handleSexoChange = (event: SelectChangeEvent<string>) => {
    clearFieldError('sexo')
    setError(null)
    setClienteData(prev => ({ ...prev, sexo: event.target.value as 'M' | 'F' }))
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (!file.type.startsWith('image/')) {
        setError('Por favor seleccione un archivo de imagen válido')
        return
      }

      if (file.size > 2 * 1024 * 1024) {
        setError('La imagen no debe superar los 2MB')
        return
      }

      const reader = new FileReader()
      reader.onloadend = () => {
        setClienteData(prev => ({ ...prev, imagen: reader.result as string }))
      }
      reader.onerror = () => {
        setError('Error al leer la imagen')
      }
      reader.readAsDataURL(file)
    }
  }

  // Función para validar todos los campos antes de enviar
  const validateForm = (): boolean => {
    const errors: typeof fieldErrors = {}
    let isValid = true

    // Validar campos de texto (no vacíos y con trim)
    if (!clienteData.nombre.trim()) {
      errors.nombre = 'El nombre es obligatorio'
      isValid = false
    }

    if (!clienteData.apellidos.trim()) {
      errors.apellidos = 'Los apellidos son obligatorios'
      isValid = false
    }

    if (!clienteData.identificacion.trim()) {
      errors.identificacion = 'La identificación es obligatoria'
      isValid = false
    } else if (clienteData.identificacion.trim().length < 5) {
      errors.identificacion =
        'La identificación debe tener al menos 5 caracteres'
      isValid = false
    }

    if (!clienteData.telefonoCelular.trim()) {
      errors.telefonoCelular = 'El teléfono celular es obligatorio'
      isValid = false
    } else if (clienteData.telefonoCelular.trim().length < 7) {
      errors.telefonoCelular =
        'El teléfono celular debe tener al menos 7 dígitos'
      isValid = false
    }

    // Validar otro teléfono (opcional pero si tiene valor debe ser válido)
    if (
      clienteData.otroTelefono &&
      clienteData.otroTelefono.trim().length > 0 &&
      clienteData.otroTelefono.trim().length < 7
    ) {
      errors.otroTelefono = 'El teléfono debe tener al menos 7 dígitos'
      isValid = false
    }

    if (!clienteData.direccion.trim()) {
      errors.direccion = 'La dirección es obligatoria'
      isValid = false
    }

    if (!clienteData.fNacimiento) {
      errors.fNacimiento = 'La fecha de nacimiento es obligatoria'
      isValid = false
    }

    if (!clienteData.fAfiliacion) {
      errors.fAfiliacion = 'La fecha de afiliación es obligatoria'
      isValid = false
    }

    if (!clienteData.interesesId) {
      errors.interesesId = 'Debe seleccionar un interés'
      isValid = false
    }

    if (!clienteData.sexo) {
      errors.sexo = 'Debe seleccionar un género'
      isValid = false
    }

    if (!clienteData.resenaPersonal.trim()) {
      errors.resenaPersonal = 'La reseña es obligatoria'
      isValid = false
    }

    setFieldErrors(errors)
    return isValid
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    // Validar todos los campos
    if (!validateForm()) {
      setError('Por favor, corrija los errores en el formulario')
      return
    }

    // Validación de fechas no futuras
    const today = getTodayDate()
    if (clienteData.fNacimiento > today) {
      setFieldErrors(prev => ({
        ...prev,
        fNacimiento: 'La fecha de nacimiento no puede ser futura'
      }))
      setError('La fecha de nacimiento no puede ser futura')
      return
    }
    if (clienteData.fAfiliacion > today) {
      setFieldErrors(prev => ({
        ...prev,
        fAfiliacion: 'La fecha de afiliación no puede ser futura'
      }))
      setError('La fecha de afiliación no puede ser futura')
      return
    }

    // Limpiar espacios en blanco antes de enviar
    const cleanedData = {
      ...clienteData,
      nombre: clienteData.nombre.trim(),
      apellidos: clienteData.apellidos.trim(),
      identificacion: clienteData.identificacion.trim(),
      telefonoCelular: clienteData.telefonoCelular.trim(),
      otroTelefono: clienteData.otroTelefono?.trim() || '',
      direccion: clienteData.direccion.trim(),
      resenaPersonal: clienteData.resenaPersonal.trim()
    }

    try {
      if (isEditing && cleanedData.id) {
        await actualizarCliente.mutateAsync(cleanedData as Cliente)
        setSuccessMessage('Cliente actualizado correctamente')
      } else {
        await crearCliente.mutateAsync({
          ...cleanedData,
          interesFK: cleanedData.interesesId,
          usuarioId: cleanedData.usuarioId
        })
        setSuccessMessage('Cliente creado correctamente')
      }

      setTimeout(() => {
        navigate('/clientes')
      }, 2000)
    } catch (err: any) {
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        (isEditing
          ? 'Error al actualizar el cliente.'
          : 'Error al crear el cliente.')
      setError(errorMessage)
    }
  }

  const handleBack = () => {
    navigate('/clientes')
  }

  if (initialLoading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '400px'
        }}
      >
        <CircularProgress />
      </Box>
    )
  }

  return (
    <Container maxWidth="md">
      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      <Paper elevation={2} sx={{ p: { xs: 2, sm: 3 } }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'center',
            mb: 3,
            pb: 2,
            borderBottom: '1px solid #e0e0e0',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: { xs: 2, sm: 3 }
          }}
        >
          {/* Avatar clickeable  */}
          <Box sx={{ textAlign: 'center', minWidth: '150px' }}>
            <input
              accept="image/*"
              style={{ display: 'none' }}
              id="icon-button-file"
              type="file"
              onChange={handleImageChange}
              disabled={loading}
            />
            <label htmlFor="icon-button-file">
              <IconButton
                component="span"
                disabled={loading}
                sx={{
                  '&:hover': {
                    backgroundColor: 'rgba(0, 0, 0, 0.04)'
                  }
                }}
              >
                <Avatar
                  src={clienteData.imagen || ''}
                  sx={{
                    width: 100,
                    height: 100,
                    cursor: 'pointer',
                    backgroundColor: '#1976d2',
                    '&:hover': {
                      opacity: 0.8
                    }
                  }}
                >
                  {!clienteData.imagen && <PersonIcon sx={{ fontSize: 60 }} />}
                </Avatar>
              </IconButton>
            </label>
          </Box>

          {/* Título*/}
          <Box>
            <Typography variant="h5" component="h2" sx={{ fontWeight: 600 }}>
              {isEditing ? 'Editar Cliente' : 'Registrar Nuevo Cliente'}
            </Typography>
          </Box>
        </Box>

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <Grid container spacing={3}>
            {/* Columna 1 */}
            <Grid item xs={12} md={4}>
              <TextField
                margin="normal"
                required
                fullWidth
                label="Identificación"
                name="identificacion"
                placeholder="Ej: 12345678"
                value={clienteData.identificacion}
                onChange={handleChange}
                disabled={loading}
                size="small"
                error={!!fieldErrors.identificacion}
                helperText={fieldErrors.identificacion}
                inputProps={{ maxLength: 20 }}
              />

              <FormControl
                fullWidth
                margin="normal"
                required
                size="small"
                error={!!fieldErrors.sexo}
              >
                <InputLabel id="sexo-label">Género</InputLabel>
                <Select
                  labelId="sexo-label"
                  id="sexo"
                  name="sexo"
                  value={clienteData.sexo}
                  label="Género"
                  onChange={handleSexoChange}
                  disabled={loading}
                >
                  <MenuItem value="M">Masculino</MenuItem>
                  <MenuItem value="F">Femenino</MenuItem>
                </Select>
                {fieldErrors.sexo && (
                  <FormHelperText>{fieldErrors.sexo}</FormHelperText>
                )}
              </FormControl>

              <TextField
                margin="normal"
                required
                fullWidth
                label="Teléfono Celular"
                name="telefonoCelular"
                placeholder="Ej: 600123456"
                value={clienteData.telefonoCelular}
                onChange={handleChange}
                disabled={loading}
                size="small"
                error={!!fieldErrors.telefonoCelular}
                helperText={fieldErrors.telefonoCelular}
                inputProps={{ maxLength: 15 }}
              />
            </Grid>

            {/* Columna 2 */}
            <Grid item xs={12} md={4}>
              <TextField
                margin="normal"
                required
                fullWidth
                label="Nombre"
                name="nombre"
                placeholder="Ej: Juan"
                value={clienteData.nombre}
                onChange={handleChange}
                disabled={loading}
                size="small"
                error={!!fieldErrors.nombre}
                helperText={fieldErrors.nombre}
                inputProps={{ maxLength: 50 }}
              />

              <TextField
                margin="normal"
                required
                fullWidth
                label="Fecha de nacimiento"
                name="fNacimiento"
                type="date"
                value={clienteData.fNacimiento}
                onChange={handleChange}
                InputLabelProps={{ shrink: true }}
                disabled={loading}
                size="small"
                error={!!fieldErrors.fNacimiento}
                helperText={fieldErrors.fNacimiento}
                inputProps={{ max: getTodayDate() }}
              />

              <TextField
                margin="normal"
                fullWidth
                label="Teléfono Otro"
                name="otroTelefono"
                placeholder="Ej: 600654321"
                value={clienteData.otroTelefono}
                onChange={handleChange}
                disabled={loading}
                size="small"
                error={!!fieldErrors.otroTelefono}
                helperText={fieldErrors.otroTelefono}
                inputProps={{ maxLength: 15 }}
              />
            </Grid>

            {/* Columna 3 */}
            <Grid item xs={12} md={4}>
              <TextField
                margin="normal"
                required
                fullWidth
                label="Apellidos"
                name="apellidos"
                placeholder="Ej: García López"
                value={clienteData.apellidos}
                onChange={handleChange}
                disabled={loading}
                size="small"
                error={!!fieldErrors.apellidos}
                helperText={fieldErrors.apellidos}
                inputProps={{ maxLength: 100 }}
              />

              <TextField
                margin="normal"
                required
                fullWidth
                label="Fecha de afiliación"
                name="fAfiliacion"
                type="date"
                value={clienteData.fAfiliacion}
                onChange={handleChange}
                InputLabelProps={{ shrink: true }}
                disabled={loading}
                size="small"
                error={!!fieldErrors.fAfiliacion}
                helperText={fieldErrors.fAfiliacion}
                inputProps={{ max: getTodayDate() }}
              />

              <FormControl
                fullWidth
                margin="normal"
                required
                size="small"
                error={!!fieldErrors.interesesId}
              >
                <InputLabel id="intereses-label">Intereses</InputLabel>
                <Select
                  labelId="intereses-label"
                  id="interesesId"
                  name="interesesId"
                  value={clienteData.interesesId}
                  label="Intereses"
                  onChange={handleSelectChange}
                  disabled={loading || !intereses || intereses.length === 0}
                >
                  {(!intereses || intereses.length === 0) && !loading && (
                    <MenuItem disabled>Cargando intereses...</MenuItem>
                  )}
                  {intereses?.map(interes => (
                    <MenuItem key={interes.id} value={interes.id}>
                      {interes.descripcion}
                    </MenuItem>
                  ))}
                </Select>
                {fieldErrors.interesesId && (
                  <FormHelperText>{fieldErrors.interesesId}</FormHelperText>
                )}
              </FormControl>
            </Grid>

            {/* Fila completa - Dirección */}
            <Grid item xs={12}>
              <TextField
                margin="normal"
                required
                fullWidth
                label="Dirección"
                name="direccion"
                placeholder="Ej: Calle Principal 123"
                value={clienteData.direccion}
                onChange={handleChange}
                disabled={loading}
                size="small"
                error={!!fieldErrors.direccion}
                helperText={fieldErrors.direccion}
                inputProps={{ maxLength: 200 }}
              />
            </Grid>

            {/* Fila completa - Reseña */}
            <Grid item xs={12}>
              <TextField
                margin="normal"
                required
                fullWidth
                label="Reseña"
                name="resenaPersonal"
                placeholder="Escriba una breve reseña del cliente..."
                multiline
                rows={4}
                value={clienteData.resenaPersonal}
                onChange={handleChange}
                disabled={loading}
                size="small"
                error={!!fieldErrors.resenaPersonal}
                helperText={fieldErrors.resenaPersonal}
                inputProps={{ maxLength: 200 }}
              />
            </Grid>
          </Grid>

          {/* Action Buttons */}
          <Box
            sx={{ mt: 4, display: 'flex', justifyContent: 'flex-end', gap: 2 }}
          >
            <Button
              variant="outlined"
              onClick={handleBack}
              disabled={loading}
              size="large"
            >
              Regresar
            </Button>
            <Button
              variant="contained"
              type="submit"
              disabled={loading}
              size="large"
              sx={{ minWidth: 150 }}
            >
              {loading
                ? 'Guardando...'
                : isEditing
                  ? 'Actualizar Cliente'
                  : 'Guardar Cliente'}
            </Button>
          </Box>
        </Box>
      </Paper>

      {/* Success Snackbar */}
      <Snackbar
        open={Boolean(successMessage)}
        autoHideDuration={6000}
        onClose={() => setSuccessMessage(null)}
        message={successMessage}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
    </Container>
  )
}

export default MantenimientoCliente
