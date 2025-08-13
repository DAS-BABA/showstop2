import { 
  auth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signOut,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged
} from './firebase.js';

export async function handleGoogleLogin() {
  const provider = new GoogleAuthProvider();
  try {
    const result = await signInWithPopup(auth, provider);
    return {
      uid: result.user.uid,
      name: result.user.displayName,
      email: result.user.email,
      photoURL: result.user.photoURL
    };
  } catch (error) {
    console.error("Login error:", error);
    throw error;
  }
}

export async function handleEmailSignUp(email, password) {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    return {
      uid: user.uid,
      name: user.displayName || email.split('@')[0],
      email: user.email,
      photoURL: user.photoURL || ''
    };
  } catch (error) {
    console.error("Sign up error:", error);
    throw error;
  }
}

export async function handleEmailLogin(email, password) {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    return {
      uid: user.uid,
      name: user.displayName || email.split('@')[0],
      email: user.email,
      photoURL: user.photoURL || ''
    };
  } catch (error) {
    console.error("Login error:", error);
    throw error;
  }
}

export async function handleLogout() {
  try {
    await signOut(auth);
    // Clear localStorage
    localStorage.removeItem('showstop-user');
  } catch (error) {
    console.error("Logout error:", error);
    throw error;
  }
}

export function checkAuthState(callback) {
  return onAuthStateChanged(auth, user => {
    if (user) {
      const userData = {
        uid: user.uid,
        name: user.displayName || user.email.split('@')[0],
        email: user.email,
        photoURL: user.photoURL || ''
      };
      
      // Save to localStorage for consistency
      localStorage.setItem('showstop-user', JSON.stringify(userData));
      callback(userData);
    } else {
      // Clear localStorage when user is not authenticated
      localStorage.removeItem('showstop-user');
      callback(null);
    }
  });
}

export function getCurrentUser() {
  const userData = localStorage.getItem('showstop-user');
  return userData ? JSON.parse(userData) : null;
}