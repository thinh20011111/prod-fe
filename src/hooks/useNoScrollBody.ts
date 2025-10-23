import { useEffect } from 'react';

const useNoScrollBody = openDialog => {
  useEffect(() => {
    const handleBodyScroll = () => {
      if (openDialog) {
        document.body.classList.add('no-scroll');
      } else {
        document.body.classList.remove('no-scroll');
      }
    };

    handleBodyScroll();

    return () => {
      document.body.classList.remove('no-scroll');
    };
  }, [openDialog]);
};

export default useNoScrollBody;
