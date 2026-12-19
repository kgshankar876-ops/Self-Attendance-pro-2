import test from 'node:test';
import assert from 'node:assert/strict';
import { authenticateWithGoogle, createFirebaseAuth } from './auth-flow.mjs';

test('uses persistent Firebase JS auth on Android', () => {
  const app = { name: 'app' };
  const persistence = { name: 'indexeddb' };
  let initializeArguments;

  const auth = createFirebaseAuth({
    app,
    isNativeAndroid: true,
    getAuth: () => assert.fail('Android auth must use persistent initialization'),
    initializeAuth: (...args) => {
      initializeArguments = args;
      return { name: 'auth' };
    },
    indexedDBLocalPersistence: persistence
  });

  assert.deepEqual(initializeArguments, [app, { persistence }]);
  assert.deepEqual(auth, { name: 'auth' });
});

test('uses standard Firebase auth initialization in browsers', () => {
  const app = { name: 'app' };
  const auth = { name: 'auth' };
  let receivedApp;

  assert.equal(createFirebaseAuth({
    app,
    isNativeAndroid: false,
    getAuth: (providedApp) => {
      receivedApp = providedApp;
      return auth;
    },
    initializeAuth: () => assert.fail('Browsers must use getAuth'),
    indexedDBLocalPersistence: {}
  }), auth);
  assert.equal(receivedApp, app);
});

test('uses native Google login and signs in to the Firebase web SDK on Android', async () => {
  const calls = [];
  class GoogleAuthProvider {
    static credential(idToken) {
      return { idToken };
    }
  }
  const auth = { name: 'auth' };

  await authenticateWithGoogle({
    auth,
    GoogleAuthProvider,
    isNativeAndroid: true,
    nativeSignIn: async () => ({ credential: { idToken: 'google-id-token' } }),
    signInWithCredential: async (...args) => calls.push(['credential', ...args]),
    signInWithPopup: async () => assert.fail('Android must not use a WebView popup')
  });

  assert.deepEqual(calls, [
    ['credential', auth, { idToken: 'google-id-token' }]
  ]);
});

test('keeps browser Google login on the Firebase popup flow', async () => {
  const auth = { name: 'auth' };
  class GoogleAuthProvider {}
  let popupArguments;

  await authenticateWithGoogle({
    auth,
    GoogleAuthProvider,
    isNativeAndroid: false,
    signInWithCredential: async () => assert.fail('Browser login must use popup'),
    signInWithPopup: async (...args) => {
      popupArguments = args;
    }
  });

  assert.equal(popupArguments[0], auth);
  assert.ok(popupArguments[1] instanceof GoogleAuthProvider);
});

test('reports when native login does not return a Google ID token', async () => {
  class GoogleAuthProvider {}

  await assert.rejects(
    authenticateWithGoogle({
      auth: {},
      GoogleAuthProvider,
      isNativeAndroid: true,
      nativeSignIn: async () => ({ credential: {} }),
      signInWithCredential: async () => {},
      signInWithPopup: async () => {}
    }),
    /Google से ID token नहीं मिला/
  );
});
