// ─── ErrorBoundary ────────────────────────────────────────────────────────────
// Boundary generico con fallback a render-prop: il fallback riceve l'errore e
// una funzione `reset` per ritentare (es. ricaricare la scena 3D).
// `name`: in sviluppo il ripiego compare come avviso a schermo (devFallbacks).

import { Component, type ErrorInfo, type ReactNode } from 'react';
import { reportFallback } from './devFallbacks';

interface ErrorBoundaryProps {
  readonly children: ReactNode;
  readonly fallback: (error: Error, reset: () => void) => ReactNode;
  readonly onError?: (error: Error, info: ErrorInfo) => void;
  /** Nome del ripiego, mostrato in sviluppo quando scatta. */
  readonly name?: string;
}

interface ErrorBoundaryState {
  readonly error: Error | null;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    this.props.onError?.(error, info);
    console.error(`[ErrorBoundary${this.props.name ? ` ${this.props.name}` : ''}]`, error, info.componentStack);
    reportFallback(this.props.name ?? 'senza nome', error);
  }

  private readonly reset = (): void => {
    this.setState({ error: null });
  };

  render(): ReactNode {
    const { error } = this.state;
    return error ? this.props.fallback(error, this.reset) : this.props.children;
  }
}
