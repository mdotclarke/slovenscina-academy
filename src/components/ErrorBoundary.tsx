import React from 'react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  /** Short name of the area being protected, shown in the fallback. */
  area?: string;
  /** Called when the learner presses "Back to home". */
  onRecover?: () => void;
}

interface ErrorBoundaryState {
  error: Error | null;
}

/**
 * Catches render errors in one part of the app so a single bug shows a
 * recoverable panel instead of blanking the whole screen. Saved progress in
 * localStorage is never touched.
 */
export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error(`[Slovenščina Academy] crash in ${this.props.area ?? 'app'}:`, error, info.componentStack);
  }

  private reset = () => {
    this.setState({ error: null });
    this.props.onRecover?.();
  };

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    return (
      <div
        role="alert"
        className="m-4 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6 text-center"
      >
        <div className="text-3xl">🐉</div>
        <h2 className="mt-2 text-lg font-bold text-[var(--gold)]">Ojoj! Something went wrong</h2>
        <p className="mt-2 text-sm text-[var(--mut)]">
          {this.props.area ? `The ${this.props.area} section hit an error. ` : ''}
          Your progress is safe.
        </p>
        <pre className="mt-3 max-h-24 overflow-auto whitespace-pre-wrap rounded-lg bg-black/30 p-2 text-left text-[11px] text-[var(--mut)]">
          {error.message}
        </pre>
        <div className="mt-4 flex justify-center gap-2">
          <button
            onClick={this.reset}
            className="rounded-xl border border-[var(--gold)]/60 px-4 py-2 text-sm font-bold text-[var(--gold)]"
          >
            {this.props.onRecover ? 'Back to home' : 'Try again'}
          </button>
          <button
            onClick={() => window.location.reload()}
            className="rounded-xl border border-[var(--line)] px-4 py-2 text-sm text-[var(--mut)]"
          >
            Reload
          </button>
        </div>
      </div>
    );
  }
}
