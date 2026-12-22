import { Component, type ReactNode } from 'react'

interface State { hasError: boolean }

export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { hasError: false }
  static getDerivedStateFromError(): State { return { hasError: true } }
  render() {
    if (!this.state.hasError) return this.props.children
    return (
      <div className="container-x py-24 text-center" role="alert">
        <h1 className="text-3xl font-bold">Something went wrong</h1>
        <p className="mx-auto mt-3 max-w-md text-brand-charcoal">
          This page could not be displayed. Please refresh, or contact KG TEK LTD directly on 0710202563.
        </p>
        <button className="btn-red mt-8" onClick={() => window.location.reload()}>Reload page</button>
      </div>
    )
  }
}
