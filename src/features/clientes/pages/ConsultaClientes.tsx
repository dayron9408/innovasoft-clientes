import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  TextField,
  IconButton,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Snackbar,
  TablePagination,
  CircularProgress,
  InputAdornment,
  Card,
  CardContent,
  alpha,
  useTheme,
  useMediaQuery
} from '@mui/material'
import {
  Search as SearchIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Add as AddIcon,
  ArrowBack as ArrowBackIcon,
  Visibility as VisibilityIcon,
  Clear as ClearIcon
} from '@mui/icons-material'
import { useAuth } from '../../../context/AuthContext'
import DetalleCliente from './DetalleCliente'
import { useClientes, useEliminarCliente } from '../hooks/useClientes'

const ConsultaClientes: React.FC = () => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))
  const [filterNombre, setFilterNombre] = useState('')
  const [filterIdentificacion, setFilterIdentificacion] = useState('')
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(5)
  const [detalleOpen, setDetalleOpen] = useState(false)
  const [clienteSeleccionado, setClienteSeleccionado] = useState<string | null>(
    null
  )
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [clienteToDelete, setClienteToDelete] = useState<{
    id: string
    nombre: string
    apellidos: string
  } | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  const navigate = useNavigate()
  const { user } = useAuth()
  const { data: clientes, isLoading, error } = useClientes(user?.userid || '')
  const clientesData = clientes || []
  const eliminarCliente = useEliminarCliente()

  const filteredClientes = clientesData.filter(cliente => {
    const matchNombre =
      filterNombre === '' ||
      cliente.nombre.toLowerCase().includes(filterNombre.toLowerCase())
    const matchIdentificacion =
      filterIdentificacion === '' ||
      cliente.identificacion
        .toLowerCase()
        .includes(filterIdentificacion.toLowerCase())
    return matchNombre && matchIdentificacion
  })

  const paginatedClientes = filteredClientes.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  )

  const handleBuscar = () => setPage(0)
  const handleLimpiarFiltros = () => {
    setFilterNombre('')
    setFilterIdentificacion('')
    setPage(0)
  }
  const handleEdit = (id: string) => navigate(`/clientes/editar/${id}`)
  const handleVerDetalle = (id: string) => {
    setClienteSeleccionado(id)
    setDetalleOpen(true)
  }
  const handleDeleteClick = (cliente: {
    id: string
    nombre: string
    apellidos: string
  }) => {
    setClienteToDelete(cliente)
    setDeleteDialogOpen(true)
  }
  const handleConfirmDelete = async () => {
    if (!clienteToDelete) return
    try {
      await eliminarCliente.mutateAsync(clienteToDelete.id)
      setSuccessMessage('Cliente eliminado correctamente')
      setDeleteDialogOpen(false)
      setClienteToDelete(null)
    } catch {
      // Error manejado por el hook
    }
  }
  const handleAdd = () => navigate('/clientes/nuevo')
  const handleBack = () => navigate('/')
  const handleChangePage = (_event: unknown, newPage: number) =>
    setPage(newPage)
  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10))
    setPage(0)
  }

  const errorMessage = 'Error al cargar la lista de clientes.'

  return (
    <Box
      sx={{
        p: { xs: 1, sm: 2, md: 3 },
        maxWidth: '100%',
        overflow: 'hidden'
      }}
    >
      {/* Header con botón regresar integrado - Responsive */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: { xs: 'stretch', sm: 'center' },
          mb: { xs: 2, sm: 3, md: 4 },
          gap: { xs: 2, sm: 2 }
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            flex: 1
          }}
        >
          <IconButton
            onClick={handleBack}
            sx={{
              bgcolor: alpha(theme.palette.primary.main, 0.08),
              '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.12) }
            }}
          >
            <ArrowBackIcon />
          </IconButton>
          <Typography
            variant={isMobile ? 'h5' : 'h4'}
            component="h1"
            sx={{ fontWeight: 600 }}
          >
            Consulta de Clientes
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleAdd}
          sx={{
            borderRadius: 2,
            textTransform: 'none',
            px: { xs: 2, sm: 3 },
            width: { xs: '100%', sm: 'auto' }
          }}
        >
          Nuevo Cliente
        </Button>
      </Box>

      {/* Tarjeta de filtros - Responsive */}
      <Card
        sx={{
          mb: { xs: 2, sm: 3, md: 4 },
          borderRadius: { xs: 2, sm: 3 },
          boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
          overflow: 'visible'
        }}
      >
        <CardContent sx={{ p: { xs: 1.5, sm: 2, md: 3 } }}>
          <Typography
            variant="subtitle2"
            sx={{
              mb: 2,
              fontWeight: 600,
              color: 'text.secondary',
              fontSize: { xs: '0.75rem', sm: '0.875rem' }
            }}
          >
            Filtros de búsqueda
          </Typography>
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              gap: 2,
              width: '100%'
            }}
          >
            <TextField
              label="Identificación"
              size="small"
              value={filterIdentificacion}
              onChange={e => setFilterIdentificacion(e.target.value)}
              placeholder="Buscar por identificación"
              sx={{ flex: 1 }}
              fullWidth
              InputProps={{
                endAdornment: filterIdentificacion && (
                  <InputAdornment position="end">
                    <IconButton
                      size="small"
                      onClick={() => setFilterIdentificacion('')}
                    >
                      <ClearIcon fontSize="small" />
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />
            <TextField
              label="Nombre"
              size="small"
              value={filterNombre}
              onChange={e => setFilterNombre(e.target.value)}
              placeholder="Buscar por nombre"
              sx={{ flex: 1 }}
              fullWidth
              InputProps={{
                endAdornment: filterNombre && (
                  <InputAdornment position="end">
                    <IconButton
                      size="small"
                      onClick={() => setFilterNombre('')}
                    >
                      <ClearIcon fontSize="small" />
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />
            <Box
              sx={{
                display: 'flex',
                gap: 2,
                flexDirection: { xs: 'column', sm: 'row' },
                width: { xs: '100%', sm: 'auto' }
              }}
            >
              <Button
                variant="contained"
                startIcon={<SearchIcon />}
                onClick={handleBuscar}
                disabled={isLoading}
                sx={{
                  borderRadius: 2,
                  textTransform: 'none',
                  px: { xs: 2, sm: 3 },
                  whiteSpace: 'nowrap'
                }}
                fullWidth={isMobile}
              >
                Buscar
              </Button>
              <Button
                variant="outlined"
                onClick={handleLimpiarFiltros}
                disabled={isLoading}
                sx={{
                  borderRadius: 2,
                  textTransform: 'none',
                  px: { xs: 2, sm: 3 },
                  whiteSpace: 'nowrap'
                }}
                fullWidth={isMobile}
              >
                Limpiar
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {error && (
        <Alert
          severity="error"
          sx={{ mb: { xs: 2, sm: 3 }, borderRadius: 2 }}
          onClose={() => {}}
        >
          {errorMessage}
        </Alert>
      )}

      {/* Tabla - Responsive con scroll horizontal */}
      <Paper
        sx={{
          borderRadius: { xs: 2, sm: 3 },
          overflowX: 'auto',
          boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
          width: '100%'
        }}
      >
        {isLoading ? (
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            minHeight="300px"
          >
            <CircularProgress />
          </Box>
        ) : (
          <>
            <TableContainer sx={{ minWidth: 0, width: '100%' }}>
              <Table
                size={isMobile ? 'small' : 'medium'}
                sx={{
                  minWidth: isMobile ? 400 : 650,
                  width: '100%',
                  tableLayout: isMobile ? 'auto' : 'fixed'
                }}
              >
                <TableHead>
                  <TableRow
                    sx={{ bgcolor: alpha(theme.palette.primary.main, 0.04) }}
                  >
                    <TableCell
                      sx={{
                        fontWeight: 600,
                        fontSize: { xs: '0.75rem', sm: '0.875rem' },
                        py: { xs: 1, sm: 1.5 }
                      }}
                    >
                      Identificación
                    </TableCell>
                    <TableCell
                      sx={{
                        fontWeight: 600,
                        fontSize: { xs: '0.75rem', sm: '0.875rem' },
                        py: { xs: 1, sm: 1.5 }
                      }}
                    >
                      Nombre
                    </TableCell>
                    {!isMobile && (
                      <TableCell
                        sx={{
                          fontWeight: 600,
                          fontSize: { xs: '0.75rem', sm: '0.875rem' },
                          py: { xs: 1, sm: 1.5 }
                        }}
                      >
                        Apellidos
                      </TableCell>
                    )}
                    <TableCell
                      sx={{
                        fontWeight: 600,
                        fontSize: { xs: '0.75rem', sm: '0.875rem' },
                        py: { xs: 1, sm: 1.5 }
                      }}
                      align="center"
                    >
                      Acciones
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {paginatedClientes.length > 0 ? (
                    paginatedClientes.map(cliente => (
                      <TableRow
                        key={cliente.id}
                        hover
                        sx={{
                          '&:last-child td, &:last-child th': { border: 0 }
                        }}
                      >
                        <TableCell
                          sx={{
                            fontSize: { xs: '0.75rem', sm: '0.875rem' },
                            py: { xs: 1, sm: 1.5 },
                            wordBreak: 'break-word'
                          }}
                        >
                          {cliente.identificacion}
                        </TableCell>
                        <TableCell
                          sx={{
                            fontSize: { xs: '0.75rem', sm: '0.875rem' },
                            py: { xs: 1, sm: 1.5 },
                            wordBreak: 'break-word'
                          }}
                        >
                          {cliente.nombre}
                        </TableCell>
                        {!isMobile && (
                          <TableCell
                            sx={{
                              fontSize: { xs: '0.75rem', sm: '0.875rem' },
                              py: { xs: 1, sm: 1.5 },
                              wordBreak: 'break-word'
                            }}
                          >
                            {cliente.apellidos}
                          </TableCell>
                        )}
                        <TableCell
                          align="center"
                          sx={{ py: { xs: 1, sm: 1.5 }, whiteSpace: 'nowrap' }}
                        >
                          <IconButton
                            onClick={() => handleVerDetalle(cliente.id)}
                            size="small"
                            title="Ver Detalle"
                            sx={{
                              color: theme.palette.info.main,
                              p: { xs: 0.5, sm: 1 }
                            }}
                          >
                            <VisibilityIcon
                              fontSize={isMobile ? 'small' : 'small'}
                            />
                          </IconButton>
                          <IconButton
                            onClick={() => handleEdit(cliente.id)}
                            size="small"
                            title="Editar"
                            sx={{
                              color: theme.palette.primary.main,
                              p: { xs: 0.5, sm: 1 }
                            }}
                          >
                            <EditIcon fontSize={isMobile ? 'small' : 'small'} />
                          </IconButton>
                          <IconButton
                            onClick={() =>
                              handleDeleteClick({
                                id: cliente.id,
                                nombre: cliente.nombre,
                                apellidos: cliente.apellidos
                              })
                            }
                            size="small"
                            title="Eliminar"
                            sx={{
                              color: theme.palette.error.main,
                              p: { xs: 0.5, sm: 1 }
                            }}
                          >
                            <DeleteIcon
                              fontSize={isMobile ? 'small' : 'small'}
                            />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell
                        colSpan={isMobile ? 3 : 4}
                        align="center"
                        sx={{ py: 4 }}
                      >
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ fontSize: { xs: '0.875rem', sm: '1rem' } }}
                        >
                          {filterNombre || filterIdentificacion
                            ? 'No se encontraron clientes que coincidan con su búsqueda.'
                            : 'No hay clientes registrados.'}
                        </Typography>
                        {!filterNombre && !filterIdentificacion && (
                          <Button
                            variant="outlined"
                            startIcon={<AddIcon />}
                            onClick={handleAdd}
                            size="small"
                            sx={{
                              mt: 2,
                              borderRadius: 2,
                              textTransform: 'none'
                            }}
                          >
                            Agregar primer cliente
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
            <TablePagination
              rowsPerPageOptions={isMobile ? [5, 10] : [5, 10, 25, 50]}
              component="div"
              count={filteredClientes.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              labelRowsPerPage={isMobile ? '' : 'Filas por página:'}
              labelDisplayedRows={({ from, to, count }) =>
                isMobile ? `${from}-${to}` : `${from}-${to} de ${count}`
              }
              sx={{
                borderTop: `1px solid ${theme.palette.divider}`,
                '& .MuiTablePagination-toolbar': {
                  flexWrap: 'wrap',
                  gap: 1,
                  minHeight: { xs: '48px', sm: '52px' },
                  px: { xs: 1, sm: 2 }
                },
                '& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows':
                  {
                    fontSize: { xs: '0.75rem', sm: '0.875rem' }
                  }
              }}
            />
          </>
        )}
      </Paper>

      <DetalleCliente
        open={detalleOpen}
        onClose={() => {
          setDetalleOpen(false)
          setClienteSeleccionado(null)
        }}
        clienteId={clienteSeleccionado || undefined}
      />

      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        fullWidth
        maxWidth="xs"
        PaperProps={{
          sx: {
            m: { xs: 2, sm: 3 },
            width: 'calc(100% - 32px)'
          }
        }}
      >
        <DialogTitle
          sx={{
            fontSize: { xs: '1.1rem', sm: '1.25rem' },
            p: { xs: 2, sm: 3 }
          }}
        >
          Confirmar eliminación
        </DialogTitle>
        <DialogContent sx={{ p: { xs: 2, sm: 3 } }}>
          <DialogContentText sx={{ fontSize: { xs: '0.875rem', sm: '1rem' } }}>
            ¿Está seguro de que desea eliminar al cliente{' '}
            <strong>
              {clienteToDelete?.nombre} {clienteToDelete?.apellidos}
            </strong>
            ?
            <br />
            Esta acción no se puede deshacer.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ p: { xs: 2, sm: 3 }, pt: 0, gap: 1 }}>
          <Button onClick={() => setDeleteDialogOpen(false)} size="small">
            Cancelar
          </Button>
          <Button
            onClick={handleConfirmDelete}
            color="error"
            variant="contained"
            size="small"
          >
            {eliminarCliente.isPending ? 'Eliminando...' : 'Eliminar'}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={Boolean(successMessage)}
        autoHideDuration={6000}
        onClose={() => setSuccessMessage(null)}
        message={successMessage}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        sx={{ bottom: { xs: 16, sm: 24 } }}
      />
    </Box>
  )
}

export default ConsultaClientes
