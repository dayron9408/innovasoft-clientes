// AppLayout.tsx - Navbar blanco con sombra + Sidebar azul
import React, { useState, useCallback, useMemo, ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Box,
  AppBar,
  Toolbar,
  Drawer,
  Typography,
  IconButton,
  Avatar,
  Menu,
  MenuItem,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  alpha
} from '@mui/material'
import {
  Menu as MenuIcon,
  Logout as LogoutIcon,
  People as PeopleIcon,
  Dashboard as DashboardIcon
} from '@mui/icons-material'
import { useAuth } from '../../context/AuthContext'

const DRAWER_WIDTH = 220

interface AppLayoutProps {
  children: React.ReactNode
}

interface MenuItem {
  label: string
  icon: ReactNode
  path: string
}

const DrawerContentMemo = React.memo<{
  user: { userid: string; username: string } | null
  menuItems: MenuItem[]
  onNavigate: (path: string) => void
}>(({ user, menuItems, onNavigate }) => (
  <Box sx={{ p: 2, textAlign: 'center' }}>
    <Avatar
      sx={{
        width: 60,
        height: 60,
        mx: 'auto',
        mb: 1,
        bgcolor: 'rgba(255, 255, 255, 0.2)',
        color: 'white'
      }}
    >
      {user?.username?.charAt(0).toUpperCase() || 'U'}
    </Avatar>
    <Typography variant="subtitle1" sx={{ fontWeight: 600, color: 'white' }}>
      {user?.username}
    </Typography>
    <Divider sx={{ my: 2, bgcolor: 'rgba(255, 255, 255, 0.2)' }} />
    <List>
      {menuItems.map(item => (
        <ListItem
          button
          key={item.path}
          onClick={() => onNavigate(item.path)}
          sx={{
            borderRadius: 2,
            mb: 0.5,
            color: 'white',
            '&:hover': {
              bgcolor: 'rgba(255, 255, 255, 0.1)'
            }
          }}
        >
          <ListItemIcon sx={{ color: 'white', minWidth: 40 }}>
            {item.icon}
          </ListItemIcon>
          <ListItemText primary={item.label} />
        </ListItem>
      ))}
    </List>
  </Box>
))

DrawerContentMemo.displayName = 'DrawerContentMemo'

export const AppLayout: React.FC<AppLayoutProps> = React.memo(
  ({ children }) => {
    const navigate = useNavigate()
    const { user, logout } = useAuth()
    const [mobileOpen, setMobileOpen] = useState(false)
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
    const menuOpen = Boolean(anchorEl)

    const handleDrawerToggle = useCallback(() => {
      setMobileOpen(prev => !prev)
    }, [])

    const handleMenuClick = useCallback(
      (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget)
      },
      []
    )

    const handleMenuClose = useCallback(() => {
      setAnchorEl(null)
    }, [])

    const handleLogout = useCallback(async () => {
      handleMenuClose()
      await logout()
      navigate('/login')
    }, [logout, navigate, handleMenuClose])

    const handleNavigation = useCallback(
      (path: string) => {
        navigate(path)
        setMobileOpen(false)
      },
      [navigate]
    )

    const menuItems: MenuItem[] = useMemo(
      () => [
        { label: 'Inicio', icon: <DashboardIcon />, path: '/' },
        { label: 'Clientes', icon: <PeopleIcon />, path: '/clientes' }
      ],
      []
    )

    return (
      <Box sx={{ display: 'flex' }}>
        {/* AppBar blanco con sombra */}
        <AppBar
          position="fixed"
          elevation={0}
          sx={{
            zIndex: 1300,
            bgcolor: '#ffffff',
            borderBottom: 'none',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)'
          }}
        >
          <Toolbar sx={{ justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <IconButton
                color="inherit"
                onClick={handleDrawerToggle}
                sx={{
                  mr: 2,
                  display: { xs: 'flex', sm: 'none' },
                  color: '#1a2a3a'
                }}
                aria-label="Abrir menú de navegación"
              >
                <MenuIcon />
              </IconButton>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 600,
                  color: '#1a2a3a',
                  letterSpacing: '-0.5px'
                }}
              >
                Innovasoft
              </Typography>
            </Box>

            <IconButton onClick={handleMenuClick} aria-label="Menú de usuario">
              <Avatar
                sx={{
                  width: 36,
                  height: 36,
                  bgcolor: alpha('#1976d2', 0.1),
                  color: '#1976d2',
                  fontWeight: 600
                }}
              >
                {user?.username?.charAt(0).toUpperCase() || 'U'}
              </Avatar>
            </IconButton>

            <Menu
              anchorEl={anchorEl}
              open={menuOpen}
              onClose={handleMenuClose}
              transformOrigin={{ horizontal: 'right', vertical: 'top' }}
              anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
              PaperProps={{
                sx: {
                  mt: 1,
                  minWidth: 180,
                  borderRadius: 2,
                  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                  border: '1px solid',
                  borderColor: 'divider'
                }
              }}
            >
              <MenuItem onClick={handleLogout}>
                <LogoutIcon sx={{ mr: 1, fontSize: 20, color: '#d32f2f' }} />
                <Typography variant="body2">Cerrar Sesión</Typography>
              </MenuItem>
            </Menu>
          </Toolbar>
        </AppBar>

        {/* Sidebar Desktop - Azul */}
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            width: DRAWER_WIDTH,
            '& .MuiDrawer-paper': {
              width: DRAWER_WIDTH,
              top: '64px',
              height: 'calc(100% - 64px)',
              bgcolor: '#1976d2',
              borderRight: 'none',
              color: 'white'
            }
          }}
        >
          <DrawerContentMemo
            user={user}
            menuItems={menuItems}
            onNavigate={handleNavigation}
          />
        </Drawer>

        {/* Sidebar Mobile - Azul */}
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': {
              width: DRAWER_WIDTH,
              top: '64px',
              height: 'calc(100% - 64px)',
              bgcolor: '#1976d2',
              color: 'white'
            }
          }}
        >
          <DrawerContentMemo
            user={user}
            menuItems={menuItems}
            onNavigate={handleNavigation}
          />
        </Drawer>

        {/* Contenido principal */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            mt: '64px',
            p: 3,
            bgcolor: '#f5f7fa',
            minHeight: 'calc(100vh - 64px)'
          }}
          role="main"
        >
          {children}
        </Box>
      </Box>
    )
  }
)

AppLayout.displayName = 'AppLayout'

export default AppLayout
