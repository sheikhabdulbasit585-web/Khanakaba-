import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw, Home, Trash2 } from 'lucide-react';

interface Props {
  children: ReactNode;
  fallbackMessage?: string;
  onReset?: () => void;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
    errorInfo: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error, errorInfo: null };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('[PROJECT TAGDEED ErrorBoundary caught error]:', error, errorInfo);
    this.setState({ error, errorInfo });
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    if (this.props.onReset) {
      this.props.onReset();
    } else if (typeof window !== 'undefined') {
      window.location.hash = '#home';
      window.scrollTo(0, 0);
    }
  };

  private handleReload = () => {
    if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  private handleClearCacheAndReload = async () => {
    if (typeof window !== 'undefined') {
      try {
        if ('caches' in window) {
          const keys = await caches.keys();
          await Promise.all(keys.map(key => caches.delete(key)));
        }
        if ('serviceWorker' in navigator) {
          const registrations = await navigator.serviceWorker.getRegistrations();
          await Promise.all(registrations.map(r => r.unregister()));
        }
      } catch (e) {
        console.warn('Error clearing caches:', e);
      }
      window.location.href = window.location.origin + '/#home';
      window.location.reload();
    }
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[50vh] flex items-center justify-center p-6 bg-black text-white">
          <div className="max-w-xl w-full p-8 rounded-3xl bg-neutral-900/90 border border-amber-500/30 shadow-2xl backdrop-blur-xl text-center space-y-6">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <AlertTriangle className="w-8 h-8 animate-pulse" />
            </div>

            <div className="space-y-2">
              <h2 className="text-xl sm:text-2xl font-black text-amber-300 tracking-wide">
                PROJECT TAGDEED – Display Recovery
              </h2>
              <p className="text-sm text-neutral-300 leading-relaxed">
                {this.props.fallbackMessage || 'A component encountered a temporary display issue. All your settings and content remain preserved.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={this.handleReset}
                className="px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-black font-extrabold text-xs uppercase tracking-wider shadow-lg hover:from-amber-400 cursor-pointer flex items-center gap-2"
              >
                <Home className="w-4 h-4" />
                <span>Return to Home</span>
              </button>

              <button
                onClick={this.handleReload}
                className="px-5 py-3 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white font-bold text-xs uppercase tracking-wider border border-neutral-700 cursor-pointer flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Reload Page</span>
              </button>

              <button
                onClick={this.handleClearCacheAndReload}
                className="px-4 py-3 rounded-xl bg-neutral-800/60 hover:bg-neutral-700/60 text-amber-300 font-bold text-xs uppercase tracking-wider border border-amber-500/20 cursor-pointer flex items-center gap-2"
                title="Fixes any outdated service worker or cache issues"
              >
                <Trash2 className="w-4 h-4 text-amber-400" />
                <span>Clear Cache &amp; Refresh</span>
              </button>
            </div>

            {this.state.error && (
              <details className="text-left text-xs text-neutral-500 bg-neutral-950/80 p-3 rounded-xl border border-neutral-800 overflow-auto max-h-36">
                <summary className="cursor-pointer text-neutral-400 hover:text-amber-300 font-mono">
                  Technical Details
                </summary>
                <p className="mt-2 font-mono text-red-400 break-words whitespace-pre-wrap">
                  {this.state.error.toString()}
                </p>
              </details>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
