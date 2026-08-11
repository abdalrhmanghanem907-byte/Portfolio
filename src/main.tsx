import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Unable to mount the portfolio: no element with id "root" was found in index.html.')
}

window.addEventListener('unhandledrejection', (event) => {
  console.error('Unhandled promise rejection:', event.reason)
})

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
