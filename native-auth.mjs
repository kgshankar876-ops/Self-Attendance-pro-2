import { FirebaseAuthentication } from '@capacitor-firebase/authentication';

export function signInWithGoogle() {
  return FirebaseAuthentication.signInWithGoogle({ skipNativeAuth: true });
}

export function signOut() {
  return FirebaseAuthentication.signOut();
}
