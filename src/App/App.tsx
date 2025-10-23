import React, { useEffect, useState } from 'react';
import Routes from 'src/routes/routes';
import { CssBaseline } from '@mui/material';
import { withTheme } from '@mui/styles';
import './App.css';
import '../assets/scss/myScss/app.scss';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { clientId } from 'src/constants/common';
import { SnackbarProvider } from 'notistack';
import { initGA } from 'src/util/analytics';
import GoogleAnalyticsTracker from 'src/components/GoogleAnalyticsTracker';
import ErrorBoundaryWithAnalytics from 'src/components/ErrorBoundaryWithAnalytics';

function App() {
  const token = localStorage.getItem('token');
  const [lastHiddenTime, setLastHiddenTime] = useState<number | null>(null);

  // Khởi tạo GA sau khi component mount (không block render)
  useEffect(() => {
    const initAnalytics = async () => {
      // Delay để không ảnh hưởng đến First Contentful Paint
      setTimeout(() => {
        initGA();
      }, 1000);
    };
    
    initAnalytics();
  }, []);

  // Đặt lại scrollRestoration thành "manual" để tránh lỗi scroll khi điều hướng
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  // Đặt mặc định darkThemeUser nếu không có token
  useEffect(() => {
    if (!token) {
      localStorage.setItem('darkThemeUser', 'light');
    }
  }, [token]);

  // Reload sau 10 phút không hoạt động và quản lý WebSocket
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setLastHiddenTime(Date.now());
        // Disconnect WebSocket khi tab bị ẩn để tiết kiệm tài nguyên
        const event = new CustomEvent('websocket-disconnect');
        window.dispatchEvent(event);
      } else if (lastHiddenTime) {
        const hiddenDuration = Date.now() - lastHiddenTime;
        if (hiddenDuration >= 10 * 60 * 1000) {
          window.location.reload();
        } else {
          // Reconnect WebSocket khi tab được focus lại
          const event = new CustomEvent('websocket-reconnect');
          window.dispatchEvent(event);
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [lastHiddenTime]);

  return (
    <ErrorBoundaryWithAnalytics>
      <GoogleOAuthProvider clientId={clientId}>
        <SnackbarProvider maxSnack={3}>
          <CssBaseline />
          <GoogleAnalyticsTracker />
          <Routes />
        </SnackbarProvider>
      </GoogleOAuthProvider>
    </ErrorBoundaryWithAnalytics>
  );
}

export default withTheme(App);
