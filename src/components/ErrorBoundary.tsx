import { Component, type ErrorInfo, type ReactNode } from 'react'

interface ErrorBoundaryProps {
  children: ReactNode
  label: string
}

interface ErrorBoundaryState {
  error: Error | null
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error(`[${this.props.label}] render failed:`, error, errorInfo.componentStack)
  }

  render() {
    const { error } = this.state

    if (!error) {
      return this.props.children
    }

    return (
      <section
        role="alert"
        className="portfolio-container my-10 rounded-2xl border border-rose-400/30 bg-rose-500/[0.06] p-6 text-sm"
      >
        <p className="font-semibold text-portfolio-text">The {this.props.label} section could not be displayed.</p>
        <p className="mt-2 text-portfolio-text-muted">
          {error.message || 'An unexpected error occurred.'} The rest of the page is still available.
        </p>
      </section>
    )
  }
}

export default ErrorBoundary
