
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { usePageTracking } from 'src/util/analytics';

const GoogleAnalyticsTracker = () => {
  const location = useLocation();
  const { trackPageView } = usePageTracking();

  useEffect(() => {
    // Track page view mỗi khi location thay đổi
    trackPageView(location);
  }, [location, trackPageView]);

  return null;
};

export default GoogleAnalyticsTracker;
