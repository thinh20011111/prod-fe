export function clearExpiredKeys(keyId) {
  const currentTime = new Date().getTime();

  for (let i = 0; i < localStorage.length; i++) {
    const key: any = localStorage.key(i);
    const storedData = localStorage.getItem(key);

    if (storedData && key?.includes(keyId)) {
      const dataObject = JSON.parse(storedData);
      const expirationTime = dataObject?.expirationDate;

      if (expirationTime && currentTime > expirationTime) {
        localStorage.removeItem(key);
      }
    }
  }
}
