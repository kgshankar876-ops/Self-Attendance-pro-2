export function createFirebaseAuth({
  app,
  isNativeAndroid,
  getAuth,
  initializeAuth,
  indexedDBLocalPersistence
}) {
  if (!isNativeAndroid) return getAuth(app);
  return initializeAuth(app, { persistence: indexedDBLocalPersistence });
}

export async function authenticateWithGoogle({
  auth,
  GoogleAuthProvider,
  isNativeAndroid,
  nativeSignIn,
  signInWithCredential,
  signInWithPopup
}) {
  if (!isNativeAndroid) {
    return signInWithPopup(auth, new GoogleAuthProvider());
  }

  if (typeof nativeSignIn !== 'function') {
    throw new Error('इस APK में Google का native login उपलब्ध नहीं है। नया APK build करें।');
  }

  const result = await nativeSignIn();
  const idToken = result?.credential?.idToken;
  if (typeof idToken !== 'string' || !idToken) {
    throw new Error('Google से ID token नहीं मिला। Firebase Android setup जाँचें।');
  }
  return signInWithCredential(auth, GoogleAuthProvider.credential(idToken));
}
