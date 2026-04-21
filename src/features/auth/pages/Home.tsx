// Home.tsx - Con componentes Table de MUI
import { useState, useEffect } from 'react'
import {
  Box,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  CircularProgress,
  Avatar,
  Button,
  Container,
  Divider,
  Grow,
  alpha,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip
} from '@mui/material'
import {
  People as PeopleIcon,
  Add as AddIcon,
  Search as SearchIcon,
  Assignment as AssignmentIcon
} from '@mui/icons-material'
import { useAuth } from '../../../context/AuthContext'
import clientService from '../../clientes/api/clienteService'
import { useNavigate } from 'react-router-dom'

function Home() {
  const { user } = useAuth()
  const [totalClientes, setTotalClientes] = useState(0)
  const [loading, setLoading] = useState(true)
  const [clientesRecientes, setClientesRecientes] = useState<any[]>([])
  const navigate = useNavigate()

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const data = await clientService.list('', '', user?.userid || '')
        setTotalClientes(data.length)
        // Últimos 5 clientes registrados (por fecha de afiliación si existe)
        const recientes = [...data]
          .sort((a, b) => {
            if (a.fAfiliacion && b.fAfiliacion) {
              return (
                new Date(b.fAfiliacion).getTime() -
                new Date(a.fAfiliacion).getTime()
              )
            }
            return 0
          })
          .slice(0, 5)
        setClientesRecientes(recientes)
      } catch (error) {
        console.error('Error cargando datos:', error)
      } finally {
        setLoading(false)
      }
    }
    cargarDatos()
  }, [user?.userid])

  if (loading) {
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
    <Box sx={{ bgcolor: '#f5f7fa', minHeight: '100vh', py: 3 }}>
      <Container maxWidth="xl">
        {/* Banner de bienvenida */}
        <Grow in timeout={500}>
          <Paper
            elevation={0}
            sx={{
              p: 4,
              mb: 4,
              bgcolor: '#ffffff',
              color: '#1a2a3a',
              borderRadius: 4,
              border: '1px solid',
              borderColor: 'divider',
              boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
            }}
          >
            <Box sx={{ position: 'relative', zIndex: 2 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                ¡Bienvenido, {user?.username}!
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.9 }}>
                Sistema de Gestión de Clientes
              </Typography>
            </Box>
            <Box
              sx={{
                position: 'absolute',
                top: -20,
                right: -20,
                width: 150,
                height: 150,
                borderRadius: '50%',
                bgcolor: alpha('#fff', 0.1),
                zIndex: 1
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                bottom: -40,
                left: -40,
                width: 200,
                height: 200,
                borderRadius: '50%',
                bgcolor: alpha('#fff', 0.05),
                zIndex: 1
              }}
            />
          </Paper>
        </Grow>

        {/* Tarjetas de estadísticas */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} md={6}>
            <Card
              sx={{
                borderRadius: 3,
                boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                border: '1px solid',
                borderColor: 'divider',
                transition: 'box-shadow 0.2s',
                '&:hover': {
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
                }
              }}
            >
              <CardContent>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <Box>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ letterSpacing: 1, fontWeight: 500 }}
                    >
                      TOTAL CLIENTES
                    </Typography>
                    <Typography
                      variant="h3"
                      sx={{ fontWeight: 700, color: '#1a2a3a', mt: 1 }}
                    >
                      {totalClientes}
                    </Typography>
                  </Box>
                  <Avatar
                    sx={{
                      bgcolor: alpha('#1976d2', 0.08),
                      color: '#1976d2',
                      width: 48,
                      height: 48
                    }}
                  >
                    <PeopleIcon />
                  </Avatar>
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card sx={{ borderRadius: 3, height: '100%' }}>
              <CardContent>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <Box>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ letterSpacing: 1 }}
                    >
                      ACCIONES RÁPIDAS
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
                      <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={() => navigate('/clientes/nuevo')}
                        sx={{ borderRadius: 2, textTransform: 'none' }}
                      >
                        Nuevo Cliente
                      </Button>
                      <Button
                        variant="outlined"
                        startIcon={<SearchIcon />}
                        onClick={() => navigate('/clientes')}
                        sx={{ borderRadius: 2, textTransform: 'none' }}
                      >
                        Consultar Clientes
                      </Button>
                    </Box>
                  </Box>
                  <Avatar
                    sx={{
                      bgcolor: alpha('#2196f3', 0.1),
                      color: '#2196f3',
                      width: 48,
                      height: 48
                    }}
                  >
                    <AssignmentIcon />
                  </Avatar>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Tabla de clientes recientes - usando Table de MUI */}
        <Card sx={{ borderRadius: 3 }}>
          <CardContent>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mb: 2
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Últimos Clientes Registrados
              </Typography>
              <Button
                size="small"
                endIcon={<SearchIcon />}
                onClick={() => navigate('/clientes')}
                sx={{ textTransform: 'none' }}
              >
                Ver todos
              </Button>
            </Box>
            <Divider sx={{ mb: 2 }} />

            {clientesRecientes.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 4 }}>
                <Typography color="text.secondary">
                  No hay clientes registrados
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={() => navigate('/clientes/nuevo')}
                  sx={{ mt: 2, borderRadius: 2, textTransform: 'none' }}
                >
                  Registrar primer cliente
                </Button>
              </Box>
            ) : (
              <TableContainer component={Paper} elevation={0}>
                <Table
                  sx={{ minWidth: 650 }}
                  aria-label="tabla de clientes recientes"
                >
                  <TableHead>
                    <TableRow sx={{ bgcolor: alpha('#2196f3', 0.04) }}>
                      <TableCell sx={{ fontWeight: 600 }}>
                        Identificación
                      </TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Nombre</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Apellidos</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {clientesRecientes.map(cliente => (
                      <TableRow
                        key={cliente.id}
                        sx={{
                          '&:hover': {
                            bgcolor: alpha('#2196f3', 0.02)
                          }
                        }}
                      >
                        <TableCell>
                          <Chip
                            label={cliente.identificacion}
                            size="small"
                            variant="outlined"
                          />
                        </TableCell>
                        <TableCell>{cliente.nombre}</TableCell>
                        <TableCell>{cliente.apellidos}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </CardContent>
        </Card>
      </Container>
    </Box>
  )
}

export default Home
