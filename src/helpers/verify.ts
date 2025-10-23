import { RecaptchaVerifier, signInWithPhoneNumber } from 'firebase/auth';
export const onSignup = (auth, formatPhoneNumber, containerRef, action) => {
  onCaptchVerify(auth, onSignup, containerRef);
  const appVerifier = window.recaptchaVerifier;
  signInWithPhoneNumber(auth, formatPhoneNumber, appVerifier)
    .then(confirmationResult => {
      action();
      window.confirmationResult = confirmationResult;
    })
    .catch(error => {});
};

const onCaptchVerify = (auth, onSignup, containerRef) => {
  if (!window.recaptchaVerifier) {
    window.recaptchaVerifier = new RecaptchaVerifier(auth, containerRef, {
      size: 'invisible',
      callback: response => {
        onSignup();
      },
      'expired-callback': () => {}
    });
  }
};
