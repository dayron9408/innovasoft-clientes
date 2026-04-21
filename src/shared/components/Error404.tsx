// Error404.tsx - Solo el contenido, sin layout
import { Box, Typography, Button, Container } from '@mui/material'
import { Link } from 'react-router-dom'
import AppLayout from './AppLayout'

function Error404() {
  return (
    <AppLayout>
      <Container maxWidth="sm">
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '60vh',
            textAlign: 'center'
          }}
        >
          <Typography
            variant="h1"
            component="h1"
            gutterBottom
            sx={{ fontSize: '6rem', fontWeight: 700 }}
          >
            404
          </Typography>
          <Typography variant="h5" gutterBottom>
            Página no encontrada
          </Typography>
          <Typography variant="body1" color="text.secondary" gutterBottom>
            La página que buscas no existe o ha sido movida.
          </Typography>
          <Button
            component={Link}
            to="/"
            variant="contained"
            size="large"
            sx={{ mt: 3 }}
          >
            Volver al inicio
          </Button>
        </Box>
      </Container>
    </AppLayout>
  )
}

export default Error404
