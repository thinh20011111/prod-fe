import { ga_measurement_id } from './config';

let ReactGA = null;
let isInitialized = false;

const GA_MEASUREMENT_ID = ga_measurement_id;

// Lazy load ReactGA để không block render ban đầu
const loadReactGA = async () => {
  if (!ReactGA) {
    try {
      const module = await import('react-ga4');
      ReactGA = module.default;
    } catch (error) {
      console.warn('Failed to load Google Analytics:', error);
    }
  }
  return ReactGA;
};

export const initGA = async () => {
  if (!GA_MEASUREMENT_ID || isInitialized) return;
  
  try {
    const GA = await loadReactGA();
    if (GA) {
      GA.initialize(GA_MEASUREMENT_ID, {
        gtagOptions: {
          send_page_view: false, // Tắt auto page view để control thủ công
          cookie_flags: 'SameSite=None;Secure'
        }
      });
      isInitialized = true;
    }
  } catch (error) {
    console.warn('GA initialization failed:', error);
  }
};

export const logPageView = async (path) => {
  if (!isInitialized) await initGA();
  
  try {
    const GA = await loadReactGA();
    if (GA && isInitialized) {
      GA.send({ hitType: 'pageview', page: path });
    }
  } catch (error) {
    console.warn('GA pageview failed:', error);
  }
};

export const logEvent = async (category, action, label = '') => {
  if (!isInitialized) await initGA();
  
  try {
    const GA = await loadReactGA();
    if (GA && isInitialized) {
      GA.event({
        category,
        action,
        label
      });
    }
  } catch (error) {
    console.warn('GA event failed:', error);
  }
};

// Performance monitoring
export const logPerformance = async () => {
  if (!isInitialized) await initGA();
  
  try {
    const GA = await loadReactGA();
    if (GA && isInitialized && window.performance) {
      const perfData = window.performance.getEntriesByType('navigation')[0];
      
      if (perfData) {
        // Track Core Web Vitals
        GA.event({
          category: 'Performance',
          action: 'Page Load Time',
          value: Math.round(perfData.loadEventEnd - perfData.loadEventStart)
        });
        
        GA.event({
          category: 'Performance', 
          action: 'DOM Content Loaded',
          value: Math.round(perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart)
        });
      }
    }
  } catch (error) {
    console.warn('GA performance tracking failed:', error);
  }
};

// Track user engagement
export const logUserEngagement = async (action, category = 'User Engagement', label = '') => {
  if (!isInitialized) await initGA();
  
  try {
    const GA = await loadReactGA();
    if (GA && isInitialized) {
      GA.event({
        category,
        action,
        label,
        engagement_time_msec: Date.now()
      });
    }
  } catch (error) {
    console.warn('GA engagement tracking failed:', error);
  }
};

// Track errors
export const logError = async (error, context = '') => {
  if (!isInitialized) await initGA();
  
  try {
    const GA = await loadReactGA();
    if (GA && isInitialized) {
      GA.event({
        category: 'Error',
        action: error.name || 'JavaScript Error',
        label: `${context}: ${error.message}`,
        fatal: false
      });
    }
  } catch (err) {
    console.warn('GA error tracking failed:', err);
  }
};

// Hook để track page views tự động
export const usePageTracking = () => {
  const trackPageView = async (location) => {
    // Delay một chút để không block navigation
    setTimeout(async () => {
      await logPageView(location.pathname + location.search);
      
      // Track performance metrics cho page mới
      setTimeout(() => {
        logPerformance();
      }, 2000);
    }, 100);
  };
  
  return { trackPageView };
};
