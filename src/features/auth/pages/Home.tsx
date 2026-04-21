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
  Divider,
  Grow,
  alpha,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  useTheme,
  useMediaQuery,
  Container
} from '@mui/material'
import {
  People as PeopleIcon,
  Add as AddIcon,
  Search as SearchIcon
} from '@mui/icons-material'
import { useAuth } from '../../../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { useClientes } from '../../clientes/hooks/useClientes'

function Home() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))

  const { data: clientes, isLoading, error } = useClientes(user?.userid || '')

  const clientesRecientes = clientes?.slice(0, isMobile ? 3 : 5) || []
  const totalClientes = clientes?.length || 0

  if (isLoading) {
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

  if (error) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography color="error">Error al cargar los clientes</Typography>
      </Box>
    )
  }

  return (
    <Container
      maxWidth={false}
      disableGutters
      sx={{
        px: { xs: 1, sm: 2, md: 3 },
        py: { xs: 1.5, sm: 2, md: 3 },
        width: '100%',
        overflowX: 'hidden'
      }}
    >
      {/* Banner de bienvenida */}
      <Grow in timeout={500}>
        <Paper
          elevation={0}
          sx={{
            p: { xs: 1.5, sm: 3, md: 4 },
            mb: { xs: 2, sm: 3, md: 4 },
            bgcolor: '#ffffff',
            borderRadius: { xs: 2, sm: 3, md: 4 },
            border: '1px solid',
            borderColor: 'divider'
          }}
        >
          <Typography
            variant={isMobile ? 'h6' : 'h4'}
            sx={{ fontWeight: 700, mb: 1 }}
          >
            ¡Bienvenido, {user?.username}!
          </Typography>
          <Typography
            variant="body2"
            sx={{ fontSize: { xs: '0.75rem', sm: '1rem' } }}
          >
            Sistema de Gestión de Clientes
          </Typography>
        </Paper>
      </Grow>

      {/* Tarjetas de estadísticas */}
      <Grid
        container
        spacing={{ xs: 1, sm: 2, md: 3 }}
        sx={{ mb: { xs: 2, sm: 3, md: 4 } }}
      >
        <Grid item xs={12} sm={6}>
          <Card
            sx={{
              borderRadius: { xs: 2, sm: 3 },
              border: '1px solid',
              borderColor: 'divider',
              height: '100%'
            }}
          >
            <CardContent sx={{ p: { xs: 1.5, sm: 2, md: 3 } }}>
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
                    sx={{
                      fontWeight: 500,
                      fontSize: { xs: '0.6rem', sm: '0.75rem' }
                    }}
                  >
                    TOTAL CLIENTES
                  </Typography>
                  <Typography
                    variant={isMobile ? 'h5' : 'h3'}
                    sx={{ fontWeight: 700, color: '#1a2a3a', mt: 0.5 }}
                  >
                    {totalClientes}
                  </Typography>
                </Box>
                <Avatar
                  sx={{
                    bgcolor: alpha('#1976d2', 0.08),
                    color: '#1976d2',
                    width: { xs: 32, sm: 48 },
                    height: { xs: 32, sm: 48 }
                  }}
                >
                  <PeopleIcon sx={{ fontSize: { xs: 20, sm: 32 } }} />
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6}>
          <Card sx={{ borderRadius: { xs: 2, sm: 3 }, height: '100%' }}>
            <CardContent sx={{ p: { xs: 1.5, sm: 2, md: 3 } }}>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ fontSize: { xs: '0.6rem', sm: '0.75rem' } }}
              >
                ACCIONES RÁPIDAS
              </Typography>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: { xs: 'column', sm: 'row' },
                  gap: { xs: 1, sm: 2 },
                  mt: 1.5
                }}
              >
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={() => navigate('/clientes/nuevo')}
                  fullWidth={isMobile}
                  size={isMobile ? 'small' : 'medium'}
                  sx={{
                    borderRadius: 2,
                    textTransform: 'none',
                    fontSize: { xs: '0.7rem', sm: '0.875rem' }
                  }}
                >
                  Nuevo Cliente
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<SearchIcon />}
                  onClick={() => navigate('/clientes')}
                  fullWidth={isMobile}
                  size={isMobile ? 'small' : 'medium'}
                  sx={{
                    borderRadius: 2,
                    textTransform: 'none',
                    fontSize: { xs: '0.7rem', sm: '0.875rem' }
                  }}
                >
                  Consultar Clientes
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Tabla de clientes recientes */}
      <Card sx={{ borderRadius: { xs: 2, sm: 3 }, overflow: 'hidden' }}>
        <CardContent sx={{ p: { xs: 1.5, sm: 2, md: 3 } }}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              justifyContent: 'space-between',
              alignItems: { xs: 'flex-start', sm: 'center' },
              mb: 1.5,
              gap: { xs: 1, sm: 0 }
            }}
          >
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 600,
                fontSize: { xs: '0.9rem', sm: '1.1rem', md: '1.25rem' }
              }}
            >
              Últimos Clientes Registrados
            </Typography>
            <Button
              size="small"
              endIcon={<SearchIcon />}
              onClick={() => navigate('/clientes')}
              sx={{
                textTransform: 'none',
                fontSize: { xs: '0.7rem', sm: '0.875rem' }
              }}
            >
              Ver todos
            </Button>
          </Box>
          <Divider sx={{ mb: 1.5 }} />

          {clientesRecientes.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 3 }}>
              <Typography
                color="text.secondary"
                sx={{ fontSize: { xs: '0.8rem', sm: '1rem' } }}
              >
                No hay clientes registrados
              </Typography>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => navigate('/clientes/nuevo')}
                size="small"
                sx={{ mt: 2, borderRadius: 2, textTransform: 'none' }}
              >
                Registrar primer cliente
              </Button>
            </Box>
          ) : (
            <TableContainer sx={{ overflowX: 'auto' }}>
              <Table size="small" sx={{ minWidth: isMobile ? 360 : 500 }}>
                <TableHead>
                  <TableRow sx={{ bgcolor: alpha('#2196f3', 0.04) }}>
                    <TableCell
                      sx={{
                        fontWeight: 600,
                        fontSize: { xs: '0.65rem', sm: '0.8rem' },
                        py: { xs: 0.75, sm: 1.5 }
                      }}
                    >
                      Identificación
                    </TableCell>
                    <TableCell
                      sx={{
                        fontWeight: 600,
                        fontSize: { xs: '0.65rem', sm: '0.8rem' },
                        py: { xs: 0.75, sm: 1.5 }
                      }}
                    >
                      Nombre
                    </TableCell>
                    {!isMobile && (
                      <TableCell
                        sx={{
                          fontWeight: 600,
                          fontSize: { xs: '0.65rem', sm: '0.8rem' },
                          py: { xs: 0.75, sm: 1.5 }
                        }}
                      >
                        Apellidos
                      </TableCell>
                    )}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {clientesRecientes.map(cliente => (
                    <TableRow key={cliente.id} hover>
                      <TableCell
                        sx={{
                          fontSize: { xs: '0.65rem', sm: '0.8rem' },
                          py: { xs: 0.75, sm: 1.5 }
                        }}
                      >
                        <Chip
                          label={cliente.identificacion}
                          size="small"
                          variant="outlined"
                          sx={{
                            fontSize: { xs: '0.6rem', sm: '0.7rem' },
                            height: { xs: 22, sm: 28 }
                          }}
                        />
                      </TableCell>
                      <TableCell
                        sx={{
                          fontSize: { xs: '0.65rem', sm: '0.8rem' },
                          py: { xs: 0.75, sm: 1.5 }
                        }}
                      >
                        {cliente.nombre}
                      </TableCell>
                      {!isMobile && (
                        <TableCell
                          sx={{
                            fontSize: { xs: '0.65rem', sm: '0.8rem' },
                            py: { xs: 0.75, sm: 1.5 }
                          }}
                        >
                          {cliente.apellidos}
                        </TableCell>
                      )}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </CardContent>
      </Card>
    </Container>
  )
}

export default Home
