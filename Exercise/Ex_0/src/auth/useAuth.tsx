import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { AuthClient, AuthUser } from './authClient';
import { createFirebaseAuthClient } from './firebaseAuth';

interface AuthState {
  user: AuthUser | null;
  loading: boolean;
  configured: boolean;
  authClient: AuthClient | null;
}

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const authClient = useMemo(() => createFirebaseAuthClient(), []);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(Boolean(authClient));

  useEffect(() => {
    if (!authClient) return;

    const unsubscribe = authClient.subscribe((nextUser) => {
      setUser(nextUser);
      setLoading(false);
    });

    return unsubscribe;
  }, [authClient]);

  const value = useMemo(
    () => ({ user, loading, configured: Boolean(authClient), authClient }),
    [user, loading, authClient],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthState {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used inside AuthProvider.');
  return value;
}
