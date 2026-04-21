import { createTheme } from '@mui/material/styles'
import { blue, grey, amber } from '@mui/material/colors'

// Executive color palette
const executivePalette = {
  primary: {
    main: blue[800] // Dark blue for primary actions
  },
  secondary: {
    main: amber[700] // Warm amber for secondary actions
  },
  background: {
    default: grey[100],
    paper: '#ffffff'
  },
  text: {
    primary: grey[900],
    secondary: grey[700]
  }
}

const theme = createTheme({
  palette: executivePalette,
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 600
    },
    button: {
      textTransform: 'none'
    }
  },
  components: {
    // Example: customize the AppBar
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: executivePalette.primary.main,
          color: '#fff'
        }
      }
    },
    // Example: customize the Button
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8
        }
      }
    }
  }
})

export default theme
