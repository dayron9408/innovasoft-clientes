import React, { useState, useEffect, useCallback } from 'react'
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
  CircularProgress
} from '@mui/material'
import {
  Search as SearchIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Add as AddIcon,
  ArrowBack as ArrowBackIcon,
  Visibility as VisibilityIcon
} from '@mui/icons-material'
import clientService from '../api/clienteService'
import { Cliente } from '../types/cliente.types'
import { useAuth } from '../../../context/AuthContext'
import DetalleCliente from './DetalleCliente'

const ConsultaClientes: React.FC = () => {
  const [clientes, setClientes] = useState<Cliente[]>([])
  const [filteredClientes, setFilteredClientes] = useState<Cliente[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [clienteToDelete, setClienteToDelete] = useState<Cliente | null>(null)

  // Estado para el modal de detalles
  const [detalleOpen, setDetalleOpen] = useState(false)
  const [clienteSeleccionado, setClienteSeleccionado] =
    useState<Cliente | null>(null)

  // Filtros
  const [filterNombre, setFilterNombre] = useState('')
  const [filterIdentificacion, setFilterIdentificacion] = useState('')

  // Paginación
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  const navigate = useNavigate()
  const { user } = useAuth()

  // Cargar clientes desde API
  const cargarClientes = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await clientService.list('', '', user?.userid || '')
      setClientes(data)
      setFilteredClientes(data)
    } catch (err: any) {
      setError(err.message || 'Error al cargar la lista de clientes.')
      setClientes([])
      setFilteredClientes([])
    } finally {
      setLoading(false)
    }
  }, [user?.userid])

  useEffect(() => {
    cargarClientes()
  }, [cargarClientes])

  // Aplicar filtros
  const handleBuscar = () => {
    let filtered = [...clientes]

    if (filterNombre.trim()) {
      filtered = filtered.filter(cliente =>
        cliente.nombre.toLowerCase().includes(filterNombre.toLowerCase())
      )
    }

    if (filterIdentificacion.trim()) {
      filtered = filtered.filter(cliente =>
        cliente.identificacion
          .toLowerCase()
          .includes(filterIdentificacion.toLowerCase())
      )
    }

    setFilteredClientes(filtered)
    setPage(0)
  }

  const handleLimpiarFiltros = () => {
    setFilterNombre('')
    setFilterIdentificacion('')
    setFilteredClientes(clientes)
    setPage(0)
  }

  const handleEdit = (id: string) => {
    navigate(`/clientes/editar/${id}`)
  }

  const handleVerDetalle = (cliente: Cliente) => {
    setClienteSeleccionado(cliente)
    setDetalleOpen(true)
  }

  const handleDeleteClick = (cliente: Cliente) => {
    setClienteToDelete(cliente)
    setDeleteDialogOpen(true)
  }

  const handleConfirmDelete = async () => {
    if (!clienteToDelete) return

    try {
      await clientService.deleteCliente(clienteToDelete.id)
      setSuccessMessage('Cliente eliminado correctamente')
      setDeleteDialogOpen(false)
      setClienteToDelete(null)
      cargarClientes()
    } catch (err: any) {
      setError(err.message || 'Error al eliminar el cliente')
    }
  }

  const handleAdd = () => {
    navigate('/clientes/nuevo')
  }

  const handleBack = () => {
    navigate('/')
  }

  const handleChangePage = (_event: unknown, newPage: number) => {
    setPage(newPage)
  }

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10))
    setPage(0)
  }

  const paginatedClientes = filteredClientes.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  )

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 3
        }}
      >
        <Typography variant="h4" component="h1">
          Consulta de Clientes
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleAdd}
          >
            Agregar
          </Button>
          <Button
            variant="outlined"
            startIcon={<ArrowBackIcon />}
            onClick={handleBack}
          >
            Regresar
          </Button>
        </Box>
      </Box>

      {/* Filtros */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Box
          sx={{
            display: 'flex',
            gap: 2,
            alignItems: 'flex-end',
            flexWrap: 'wrap'
          }}
        >
          <TextField
            label="Identificación"
            size="small"
            value={filterIdentificacion}
            onChange={e => setFilterIdentificacion(e.target.value)}
            placeholder="Buscar por identificación"
            sx={{ minWidth: 200, flex: 1 }}
          />
          <TextField
            label="Nombre"
            size="small"
            value={filterNombre}
            onChange={e => setFilterNombre(e.target.value)}
            placeholder="Buscar por nombre"
            sx={{ minWidth: 200, flex: 1 }}
          />
          <Button
            variant="contained"
            startIcon={<SearchIcon />}
            onClick={handleBuscar}
            disabled={loading}
          >
            Buscar
          </Button>
          <Button
            variant="outlined"
            onClick={handleLimpiarFiltros}
            disabled={loading}
          >
            Limpiar
          </Button>
        </Box>
      </Paper>

      {/* Mensajes */}
      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {/* Tabla */}
      <Paper elevation={3}>
        {loading ? (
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
            <TableContainer>
              <Table sx={{ minWidth: 650 }}>
                <TableHead>
                  <TableRow sx={{ backgroundColor: '#1976d2' }}>
                    <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                      Identificación
                    </TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                      Nombre
                    </TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                      Apellidos
                    </TableCell>
                    <TableCell
                      sx={{ color: 'white', fontWeight: 'bold' }}
                      align="center"
                    >
                      Acciones
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {paginatedClientes.length > 0 ? (
                    paginatedClientes.map(cliente => (
                      <TableRow key={cliente.id} hover>
                        <TableCell>{cliente.identificacion}</TableCell>
                        <TableCell>{cliente.nombre}</TableCell>
                        <TableCell>{cliente.apellidos}</TableCell>
                        <TableCell align="center">
                          <IconButton
                            onClick={() => handleVerDetalle(cliente)}
                            color="info"
                            size="small"
                            title="Ver Detalle"
                          >
                            <VisibilityIcon />
                          </IconButton>
                          <IconButton
                            onClick={() => handleEdit(cliente.id)}
                            color="primary"
                            size="small"
                            title="Editar"
                          >
                            <EditIcon />
                          </IconButton>
                          <IconButton
                            onClick={() => handleDeleteClick(cliente)}
                            color="error"
                            size="small"
                            title="Eliminar"
                          >
                            <DeleteIcon />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={4} align="center" sx={{ py: 4 }}>
                        <Typography variant="body1" color="textSecondary">
                          {filterNombre || filterIdentificacion
                            ? 'No se encontraron clientes que coincidan con su búsqueda.'
                            : 'No hay clientes registrados.'}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>

            <TablePagination
              rowsPerPageOptions={[5, 10, 25, 50]}
              component="div"
              count={filteredClientes.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              labelRowsPerPage="Filas por página:"
              labelDisplayedRows={({ from, to, count }) =>
                `${from}-${to} de ${count}`
              }
            />
          </>
        )}
      </Paper>

      {/* Modal de Detalle */}
      <DetalleCliente
        open={detalleOpen}
        onClose={() => {
          setDetalleOpen(false)
          setClienteSeleccionado(null)
        }}
        clienteId={clienteSeleccionado?.id}
      />

      {/* Diálogo de confirmación para eliminar */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
      >
        <DialogTitle>Confirmar eliminación</DialogTitle>
        <DialogContent>
          <DialogContentText>
            ¿Está seguro de que desea eliminar al cliente{' '}
            <strong>
              {clienteToDelete?.nombre} {clienteToDelete?.apellidos}
            </strong>
            ?
            <br />
            Esta acción no se puede deshacer.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancelar</Button>
          <Button
            onClick={handleConfirmDelete}
            color="error"
            variant="contained"
          >
            Eliminar
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={Boolean(successMessage)}
        autoHideDuration={6000}
        onClose={() => setSuccessMessage(null)}
        message={successMessage}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
    </Box>
  )
}

export default ConsultaClientes
