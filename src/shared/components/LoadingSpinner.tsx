import React from 'react'
import { Box, CircularProgress, CircularProgressProps } from '@mui/material'

interface LoadingSpinnerProps extends CircularProgressProps {
  label?: string
  fullHeight?: boolean
}

/**
 * Accessible loading spinner component with ARIA labels and semantic HTML
 * @param label - Accessibility label for the spinner (default: "Cargando...")
 * @param fullHeight - If true, takes full viewport height
 */
export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  label = 'Cargando...',
  fullHeight = false,
  ...progressProps
}) => {
  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight={fullHeight ? '100vh' : '200px'}
      role="status"
      aria-live="polite"
      aria-label={`Estado: ${label}`}
    >
      <CircularProgress aria-label={label} {...progressProps} />
    </Box>
  )
}
