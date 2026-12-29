import { Component } from 'react';
import { FiAlertTriangle, FiRefreshCw } from 'react-icons/fi';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('UI ErrorBoundary caught:', error, info);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24,
            textAlign: 'center',
            background: 'var(--bg)',
            color: 'var(--text)',
          }}
        >
          <div style={{ fontSize: 42, color: '#f87171', marginBottom: 16 }}>
            <FiAlertTriangle />
          </div>
          <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 28, marginBottom: 10 }}>
            Something went wrong
          </h1>
          <p style={{ color: 'var(--muted)', maxWidth: 400, marginBottom: 24, lineHeight: 1.6 }}>
            An unexpected error occurred while rendering this page. Please refresh to try again.
          </p>
          <button
            type="button"
            onClick={this.handleReload}
            className="btn-primary"
          >
            <FiRefreshCw /> Reload Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
