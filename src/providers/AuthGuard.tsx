import React from 'react';
import { createContext, PropsWithChildren, useContext, useEffect, useState } from 'react';
import { Redirect } from 'react-router';

import { v4 as uuidv4 } from 'uuid';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { firebaseApp } from '../config/env';

import { SharedContext } from './Shared';

interface Credentials {
  email: string;
  password: string;
}

export const AuthContext = createContext<{
  isAuth: boolean;
  authLogin: (credentials?: Credentials) => Promise<string | undefined>;
  authLogout: () => Promise<boolean>;
  user: any;
  deviceId: string;
}>({
  isAuth: false,
  authLogin: async () => undefined,
  authLogout: async () => undefined,
  user: null,
  deviceId: null
});

export const AuthProvider: React.FC<PropsWithChildren> = ({ children }) => {
  // Store auth state and user
  const [isAuth, setIsAuth] = useState<boolean>(false);
  const [user, setUser] = useState<any>(null);

  // Store global toast
  const { toast } = useContext(SharedContext);

  // Store device id for push
  const getDeviceId = () => {
    let id = localStorage.getItem('device_id');
    
    if(!id) {
      id = uuidv4();
      localStorage.setItem('device_id', id)
    }

    return id;
  }
  const deviceId = getDeviceId();

  // To-do add on state auth
  const authLogin = async (credentials: Credentials = null): Promise<any | undefined> => {
    // Get user auth
    const auth = getAuth(firebaseApp);
    await auth.authStateReady();

    // Login?
    if(credentials) {
      try {
        const userCredential = await signInWithEmailAndPassword(auth, credentials.email, credentials.password);
        if(userCredential) {
          // Signed in
          setIsAuth(true); setUser(auth.currentUser);
          return userCredential.user;
        }
      } catch (error) {
        toast('Invalid credentials!');
        return null;
      }
    }

    // Set auth state
    if(auth.currentUser) {
      setIsAuth(true); setUser(auth.currentUser);
    }

    return auth?.currentUser;
  }

  const authLogout = async (): Promise<any | undefined> => {
    try {
      const auth = getAuth(firebaseApp);
      await signOut(auth);
      setIsAuth(false); setUser(null);
      return true;
    } catch(error) {
      toast('Oops! An error occurred');
      return false;
    }
  }

  return <AuthContext.Provider value={{ isAuth, authLogin, authLogout, user, deviceId }}>{children}</AuthContext.Provider>;
};

export const PrivateRoute = ({ children }: any) => {
  const { isAuth, authLogin } = useContext(AuthContext);

  useEffect(() => {
    authLogin();
  }, [authLogin]);

  if (!isAuth) return <Redirect to="/login" />;
  return children;
}