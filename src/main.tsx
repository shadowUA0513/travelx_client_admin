import '@mantine/core/styles.css'
import { MantineProvider, createTheme } from '@mantine/core'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './App.css'
import './index.css'
import './i18n'
import App from './App'

const theme = createTheme({
  primaryColor: 'violet',
  fontFamily: "'Segoe UI Variable Text', 'Segoe UI', 'Trebuchet MS', sans-serif",
  headings: {
    fontFamily: "'Segoe UI Variable Display', 'Segoe UI', 'Trebuchet MS', sans-serif",
  },
})

const root = createRoot(document.getElementById('root') as HTMLElement)

root.render(
  <StrictMode>
    <MantineProvider theme={theme} defaultColorScheme="dark">
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </MantineProvider>
  </StrictMode>,
)
