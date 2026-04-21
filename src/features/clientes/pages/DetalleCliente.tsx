// DetalleCliente.tsx
import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  CircularProgress,
  Grid,
  Avatar,
  Alert
} from '@mui/material'
import clientService from '../api/clienteService'
import { Cliente } from '../types/cliente.types'

interface DetalleClienteProps {
  open: boolean
  onClose: () => void
  clienteId: string | undefined // Cambiar de 'cliente' a 'clienteId'
}

const DetalleCliente: React.FC<DetalleClienteProps> = ({
  open,
  onClose,
  clienteId
}) => {
  const [cliente, setCliente] = useState<Cliente | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (open && clienteId) {
      const cargarCliente = async () => {
        setLoading(true)
        setError(null)
        try {
          const data = await clientService.getById(clienteId)
          setCliente(data)
        } catch (err) {
          setError('Error al cargar los detalles del cliente')
          console.error(err)
        } finally {
          setLoading(false)
        }
      }
      cargarCliente()
    }
  }, [open, clienteId])

  // Limpiar cuando se cierra el modal
  useEffect(() => {
    if (!open) {
      setCliente(null)
      setError(null)
    }
  }, [open])

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>Detalle del Cliente</DialogTitle>
      <DialogContent dividers>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
            <CircularProgress />
          </Box>
        ) : error ? (
          <Alert severity="error">{error}</Alert>
        ) : cliente ? (
          <Box>
            {/* Imagen */}
            {cliente.imagen && (
              <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
                <Avatar src={cliente.imagen} sx={{ width: 120, height: 120 }} />
              </Box>
            )}

            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2" color="textSecondary">
                  Nombre
                </Typography>
                <Typography variant="body1">{cliente.nombre}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2" color="textSecondary">
                  Apellidos
                </Typography>
                <Typography variant="body1">{cliente.apellidos}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2" color="textSecondary">
                  Identificación
                </Typography>
                <Typography variant="body1">
                  {cliente.identificacion}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2" color="textSecondary">
                  Sexo
                </Typography>
                <Typography variant="body1">
                  {cliente.sexo === 'M' ? 'Masculino' : 'Femenino'}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2" color="textSecondary">
                  Teléfono Celular
                </Typography>
                <Typography variant="body1">
                  {cliente.telefonoCelular}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2" color="textSecondary">
                  Otro Teléfono
                </Typography>
                <Typography variant="body1">
                  {cliente.otroTelefono || 'N/A'}
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="subtitle2" color="textSecondary">
                  Dirección
                </Typography>
                <Typography variant="body1">{cliente.direccion}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2" color="textSecondary">
                  Fecha de Nacimiento
                </Typography>
                <Typography variant="body1">
                  {new Date(cliente.fNacimiento).toLocaleDateString()}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2" color="textSecondary">
                  Fecha de Afiliación
                </Typography>
                <Typography variant="body1">
                  {new Date(cliente.fAfiliacion).toLocaleDateString()}
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="subtitle2" color="textSecondary">
                  Reseña Personal
                </Typography>
                <Typography variant="body1">
                  {cliente.resenaPersonal || 'N/A'}
                </Typography>
              </Grid>
            </Grid>
          </Box>
        ) : (
          <Typography color="textSecondary" align="center">
            No se encontró información del cliente
          </Typography>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cerrar</Button>
      </DialogActions>
    </Dialog>
  )
}

export default DetalleCliente
