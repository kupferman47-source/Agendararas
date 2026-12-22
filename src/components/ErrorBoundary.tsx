import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application ErrorBoundary:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0A0B0A] text-[#F4F3F0] flex items-center justify-center px-6">
          <div className="max-w-sm w-full rounded-2xl border border-[#2C332F] bg-[#141715] p-6 text-center space-y-4">
            <h1 className="font-display text-2xl font-semibold text-[#F7F5F0]">
              Algo saiu do esperado
            </h1>
            <p className="text-sm text-[#A8B0AB]">
              Tente recarregar a página para continuar seu atendimento na Raras
              Clinic.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2.5 rounded-xl bg-[#21614A] hover:bg-[#29755A] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Recarregar página
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
