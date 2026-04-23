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
  IconButton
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
    // Elimina cualquier caracter que no sea número
    return value.replace(/\D/g, '')
  }

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target

    // Validación específica para campos de teléfono
    if (name === 'telefonoCelular' || name === 'otroTelefono') {
      const numericValue = validatePhoneNumber(value)
      setClienteData(prev => ({ ...prev, [name]: numericValue }))
    } else {
      setClienteData(prev => ({ ...prev, [name]: value }))
    }
  }

  const handleSelectChange = (event: SelectChangeEvent<string>) => {
    setClienteData(prev => ({ ...prev, interesesId: event.target.value }))
  }

  const handleSexoChange = (event: SelectChangeEvent<string>) => {
    setClienteData(prev => ({ ...prev, sexo: event.target.value as 'M' | 'F' }))
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Validar que sea una imagen
      if (!file.type.startsWith('image/')) {
        setError('Por favor seleccione un archivo de imagen válido')
        return
      }

      // Validar tamaño máximo (2MB)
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    // Validación de campos obligatorios
    if (
      !clienteData.nombre.trim() ||
      !clienteData.apellidos.trim() ||
      !clienteData.identificacion.trim() ||
      !clienteData.telefonoCelular.trim() ||
      !clienteData.otroTelefono?.trim() ||
      !clienteData.direccion.trim() ||
      !clienteData.fNacimiento ||
      !clienteData.fAfiliacion ||
      !clienteData.interesesId ||
      !clienteData.sexo ||
      !clienteData.resenaPersonal.trim()
    ) {
      setError('Por favor, complete todos los campos obligatorios.')
      return
    }

    // Validación de fechas no futuras
    const today = getTodayDate()
    if (clienteData.fNacimiento > today) {
      setError('La fecha de nacimiento no puede ser futura')
      return
    }
    if (clienteData.fAfiliacion > today) {
      setError('La fecha de afiliación no puede ser futura')
      return
    }

    try {
      if (isEditing && clienteData.id) {
        await actualizarCliente.mutateAsync(clienteData as Cliente)
        setSuccessMessage('Cliente actualizado correctamente')
      } else {
        await crearCliente.mutateAsync({
          ...clienteData,
          interesFK: clienteData.interesesId,
          usuarioId: clienteData.usuarioId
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
                inputProps={{ maxLength: 20 }}
              />

              <FormControl fullWidth margin="normal" required size="small">
                <InputLabel id="sexo-label">
                  Género <span style={{ color: '#d32f2f' }}>*</span>
                </InputLabel>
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
              </FormControl>

              <TextField
                margin="normal"
                required
                fullWidth
                label="Teléfono Celular"
                name="telefonoCelular"
                placeholder="Ej: +34 600 123 456"
                value={clienteData.telefonoCelular}
                onChange={handleChange}
                disabled={loading}
                size="small"
                inputProps={{ maxLength: 20 }}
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
                inputProps={{ max: getTodayDate() }}
              />

              <TextField
                margin="normal"
                required
                fullWidth
                label="Teléfono Otro"
                name="otroTelefono"
                placeholder="Ej: +34 600 654 321"
                value={clienteData.otroTelefono}
                onChange={handleChange}
                disabled={loading}
                size="small"
                inputProps={{ maxLength: 20 }}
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
                inputProps={{ max: getTodayDate() }}
              />

              <FormControl fullWidth margin="normal" required size="small">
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
