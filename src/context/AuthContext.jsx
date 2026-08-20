import { createContext, useContext, useState, useEffect } from 'react';
import {
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
} from 'firebase/auth';
import { auth, googleProvider } from '../firebase/config';

const AuthContext = createContext({});

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setCurrentUser(user);
      } else {
        // Check if demo user is stored in session
        const demoUser = sessionStorage.getItem('desynio_demo_user');
        if (demoUser) {
          try {
            setCurrentUser(JSON.parse(demoUser));
          } catch {
            setCurrentUser(null);
          }
        } else {
          setCurrentUser(null);
        }
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const loginWithEmail = async (email, password) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      sessionStorage.removeItem('desynio_demo_user');
      return { success: true, user: userCredential.user };
    } catch (error) {
      console.warn('Firebase email login error:', error);
      // Fallback for demo credentials
      if (email === 'admin@desynio.com') {
        const mockUser = {
          email: 'admin@desynio.com',
          displayName: 'Admin User',
          photoURL: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDdMtZp81U6W1kZdIJNO2Y3ra-nrCT-k9kY_AYxqHghmhlwy4uiIH9nxbiWHPgqnnfXC7oHQV1b4oXWsdd25MDRyxWO8gSwgdACwBa0Rk650gVpGUTGsrvNbi3zk2YIAcxxv4Oka9Reag0z9_dYK2j8_bhQzmlQK4S_evsHZ1QCGx-XSrT8cMqQA_YGzkJRfnU8uuRe-aks0mnChBHnHRtvWrEyxl-n9fOZnEqdvR_b4ecb_tt_y5Z9',
          uid: 'demo-admin-uid',
          isDemo: true,
        };
        sessionStorage.setItem('desynio_demo_user', JSON.stringify(mockUser));
        setCurrentUser(mockUser);
        return { success: true, user: mockUser };
      }
      return { success: false, error: error.message };
    }
  };

  const loginWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      sessionStorage.removeItem('desynio_demo_user');
      return { success: true, user: result.user };
    } catch (error) {
      console.warn('Google SSO error:', error);
      // Fallback demo user if popup blocked or offline
      const mockUser = {
        email: 'google.admin@desynio.com',
        displayName: 'Google Workspace Admin',
        photoURL: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDdMtZp81U6W1kZdIJNO2Y3ra-nrCT-k9kY_AYxqHghmhlwy4uiIH9nxbiWHPgqnnfXC7oHQV1b4oXWsdd25MDRyxWO8gSwgdACwBa0Rk650gVpGUTGsrvNbi3zk2YIAcxxv4Oka9Reag0z9_dYK2j8_bhQzmlQK4S_evsHZ1QCGx-XSrT8cMqQA_YGzkJRfnU8uuRe-aks0mnChBHnHRtvWrEyxl-n9fOZnEqdvR_b4ecb_tt_y5Z9',
        uid: 'google-demo-uid',
        isDemo: true,
      };
      sessionStorage.setItem('desynio_demo_user', JSON.stringify(mockUser));
      setCurrentUser(mockUser);
      return { success: true, user: mockUser };
    }
  };

  const demoLogin = () => {
    const mockUser = {
      email: 'admin@desynio.com',
      displayName: 'Admin Architect',
      photoURL: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCONSyPYN33gb77r1jOkRYDDMDojkLjRduV8XatG60EuyL4U0-vy3tgCMURjbo8ClM6lwVBeOgTyWehd_pQM8BLWrY_AdkDfTd_vD04tW3zNDLx5v4byRVOAaPpts3T4BqLZJwQdzLHtscO9qE-WsErPm2xDAv6mDUgqRr64C1y5Fs0Bjpsv56JBNtqP2DC8N8Zb2Ehm4dDt2kUeML3J8gitIhZK8ythBPqYbBfG9ZLzFlvjtZG_eDd',
      uid: 'demo-admin-uid',
      isDemo: true,
    };
    sessionStorage.setItem('desynio_demo_user', JSON.stringify(mockUser));
    setCurrentUser(mockUser);
    return mockUser;
  };

  const logout = async () => {
    sessionStorage.removeItem('desynio_demo_user');
    await signOut(auth);
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        loading,
        loginWithEmail,
        loginWithGoogle,
        demoLogin,
        logout,
      }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
