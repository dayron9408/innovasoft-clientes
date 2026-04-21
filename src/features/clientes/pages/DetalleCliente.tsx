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
  Alert,
  useTheme
} from '@mui/material'
import { useCliente } from '../hooks/useClientes'

interface DetalleClienteProps {
  open: boolean
  onClose: () => void
  clienteId: string | undefined
}

const DetalleCliente: React.FC<DetalleClienteProps> = ({
  open,
  onClose,
  clienteId
}) => {
  const theme = useTheme()
  const {
    data: cliente,
    isLoading,
    error
  } = useCliente(open && clienteId ? clienteId : undefined)

  const errorMessage =
    error instanceof Error
      ? error.message
      : 'Error al cargar los detalles del cliente'

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
        }
      }}
    >
      <DialogTitle
        sx={{
          borderBottom: '1px solid',
          borderColor: 'divider',
          pb: 2,
          fontWeight: 600
        }}
      >
        Detalle del Cliente
      </DialogTitle>
      <DialogContent sx={{ py: 3 }}>
        {isLoading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
            <CircularProgress />
          </Box>
        ) : error ? (
          <Alert severity="error">{errorMessage}</Alert>
        ) : cliente ? (
          <Box>
            {/* Imagen */}
            {cliente.imagen && (
              <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
                <Avatar
                  src={cliente.imagen}
                  sx={{
                    width: 96,
                    height: 96,
                    boxShadow: 2
                  }}
                />
              </Box>
            )}

            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <Typography
                  variant="overline"
                  sx={{ color: theme.palette.text.secondary, fontWeight: 500 }}
                >
                  Nombre
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                  {cliente.nombre}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography
                  variant="overline"
                  sx={{ color: theme.palette.text.secondary, fontWeight: 500 }}
                >
                  Apellidos
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                  {cliente.apellidos}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography
                  variant="overline"
                  sx={{ color: theme.palette.text.secondary, fontWeight: 500 }}
                >
                  Identificación
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                  {cliente.identificacion}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography
                  variant="overline"
                  sx={{ color: theme.palette.text.secondary, fontWeight: 500 }}
                >
                  Sexo
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                  {cliente.sexo === 'M' ? 'Masculino' : 'Femenino'}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography
                  variant="overline"
                  sx={{ color: theme.palette.text.secondary, fontWeight: 500 }}
                >
                  Teléfono Celular
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                  {cliente.telefonoCelular}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography
                  variant="overline"
                  sx={{ color: theme.palette.text.secondary, fontWeight: 500 }}
                >
                  Otro Teléfono
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                  {cliente.otroTelefono || 'N/A'}
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography
                  variant="overline"
                  sx={{ color: theme.palette.text.secondary, fontWeight: 500 }}
                >
                  Dirección
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                  {cliente.direccion}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography
                  variant="overline"
                  sx={{ color: theme.palette.text.secondary, fontWeight: 500 }}
                >
                  Fecha de Nacimiento
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                  {new Date(cliente.fNacimiento).toLocaleDateString()}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography
                  variant="overline"
                  sx={{ color: theme.palette.text.secondary, fontWeight: 500 }}
                >
                  Fecha de Afiliación
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                  {new Date(cliente.fAfiliacion).toLocaleDateString()}
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography
                  variant="overline"
                  sx={{ color: theme.palette.text.secondary, fontWeight: 500 }}
                >
                  Reseña Personal
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                  {cliente.resenaPersonal || 'N/A'}
                </Typography>
              </Grid>
            </Grid>
          </Box>
        ) : (
          <Typography color="text.secondary" align="center">
            No se encontró información del cliente
          </Typography>
        )}
      </DialogContent>
      <DialogActions
        sx={{
          borderTop: '1px solid',
          borderColor: 'divider',
          p: 2
        }}
      >
        <Button
          onClick={onClose}
          variant="contained"
          sx={{
            borderRadius: 2,
            textTransform: 'none',
            px: 3
          }}
        >
          Cerrar
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default DetalleCliente
