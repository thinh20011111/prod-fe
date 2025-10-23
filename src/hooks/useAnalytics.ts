
import { useCallback } from 'react';
import { logEvent, logUserEngagement, logError } from 'src/util/analytics';

export const useAnalytics = () => {
  const trackClick = useCallback((elementName: string, category = 'User Interaction') => {
    logEvent(category, 'Click', elementName);
  }, []);

  const trackFormSubmit = useCallback((formName: string) => {
    logEvent('Form', 'Submit', formName);
  }, []);

  const trackSearch = useCallback((searchTerm: string, resultsCount?: number) => {
    logEvent('Search', 'Query', searchTerm);
    if (resultsCount !== undefined) {
      logEvent('Search', 'Results', `${searchTerm} - ${resultsCount} results`);
    }
  }, []);

  const trackSocialShare = useCallback((platform: string, contentType: string) => {
    logEvent('Social', 'Share', `${platform} - ${contentType}`);
  }, []);

  const trackVideoPlay = useCallback((videoTitle: string, duration?: number) => {
    logUserEngagement('Video Play', 'Media', videoTitle);
    if (duration) {
      logEvent('Media', 'Video Duration', videoTitle, duration);
    }
  }, []);

  const trackDownload = useCallback((fileName: string, fileType: string) => {
    logEvent('Download', fileType, fileName);
  }, []);

  const trackError = useCallback((error: Error, context: string) => {
    logError(error, context);
  }, []);

  const trackPageTime = useCallback((pageName: string, timeSpent: number) => {
    logUserEngagement('Time on Page', 'Engagement', `${pageName} - ${timeSpent}s`);
  }, []);

  return {
    trackClick,
    trackFormSubmit,
    trackSearch,
    trackSocialShare,
    trackVideoPlay,
    trackDownload,
    trackError,
    trackPageTime
  };
};
