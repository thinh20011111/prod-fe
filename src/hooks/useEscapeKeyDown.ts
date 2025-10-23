import { useEffect } from 'react';

const useEscapeKeyDown = handler => {
  useEffect(() => {
    const onKeyDownEsc = event => {
      if (event.keyCode === 27) {
        handler();
      }
    };

    document.addEventListener('keydown', onKeyDownEsc);

    return () => {
      document.removeEventListener('keydown', onKeyDownEsc);
    };
  }, [handler]);
};

export default useEscapeKeyDown;
