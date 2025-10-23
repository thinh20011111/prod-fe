
import React, { Component, ErrorInfo, ReactNode } from 'react';
import { logError } from 'src/util/analytics';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundaryWithAnalytics extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Track error với GA
    logError(error, `React Error Boundary: ${errorInfo.componentStack}`);
    
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
  if (this.state.hasError) {
    return null;
  } 
    return this.props.children;
  }
}

export default ErrorBoundaryWithAnalytics;
