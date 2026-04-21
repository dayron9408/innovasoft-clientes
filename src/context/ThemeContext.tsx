import React, { createContext, useContext, ReactNode } from 'react'
import {
  createTheme,
  ThemeProvider as MuiThemeProvider
} from '@mui/material/styles'
import type { Theme } from '@mui/material/styles'

// Definición del tema ejecutivo (Material Design)
const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2', // Azul corporativo
      light: '#42a5f5',
      dark: '#1565c0'
    },
    secondary: {
      main: '#dc004e', // Rojo acento
      light: '#ff80ab',
      dark: '#b71c1c'
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff'
    },
    error: {
      main: '#d32f2f'
    },
    success: {
      main: '#388e3c'
    },
    warning: {
      main: '#fbc02d'
    }
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 400,
      letterSpacing: '-0.5px'
    },
    h2: {
      fontWeight: 400,
      letterSpacing: '0px'
    },
    h3: {
      fontWeight: 400,
      letterSpacing: '0.15px'
    },
    h4: {
      fontWeight: 500,
      letterSpacing: '0.05px'
    },
    h5: {
      fontWeight: 400
    },
    h6: {
      fontWeight: 500
    },
    button: {
      textTransform: 'none'
    }
  },
  shape: {
    borderRadius: 8
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 500
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }
      }
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8
          }
        }
      }
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#1976d2'
        }
      }
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: '#ffffff'
        }
      }
    },
    MuiTypography: {
      styleOverrides: {
        root: {
          fontWeight: 400
        }
      }
    }
  }
})

// Crear el contexto
const ThemeContext = createContext<Theme | null>(null)

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({
  children
}) => {
  return (
    <ThemeContext.Provider value={theme}>
      <MuiThemeProvider theme={theme}>{children}</MuiThemeProvider>
    </ThemeContext.Provider>
  )
}

export const useTheme = (): typeof theme => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme debe ser usado dentro de un ThemeProvider')
  }
  return context!
}

export { theme }
export default theme
