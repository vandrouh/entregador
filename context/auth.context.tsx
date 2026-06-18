/**
 * ============================================================
 *  CONTEXTO DE AUTENTICAÇÃO
 *
 *  Responsável por:
 *  - Armazenar os dados do entregador logado
 *  - Persistir / recuperar o token com AsyncStorage
 *  - Expor funções de login, cadastro e logout para toda a app
 * ============================================================
 *
 *  DEPENDÊNCIA EXTRA — instale se ainda não tiver:
 *    npx expo install @react-native-async-storage/async-storage
 * ============================================================
 */

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  login as apiLogin,
  cadastrar as apiCadastrar,
  LoginPayload,
  CadastroPayload,
  EntregadorResponse,
} from '@/services/auth.service';

// ── Tipos do contexto ─────────────────────────────────────────

interface AuthContextData {
  /** Entregador autenticado, null quando deslogado */
  entregador: EntregadorResponse | null;
  /** true enquanto verifica o token salvo no storage */
  loading: boolean;
  /** true quando há um entregador autenticado */
  isAuthenticated: boolean;
  /** Realiza o login via API e persiste o token */
  signIn: (payload: LoginPayload) => Promise<void>;
  /** Cadastra um novo entregador e já faz login */
  signUp: (payload: CadastroPayload) => Promise<void>;
  /** Remove o token e limpa a sessão */
  signOut: () => Promise<void>;
}

// ── Criação do contexto ───────────────────────────────────────

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

const STORAGE_KEY_TOKEN = '@docelivery:token';
const STORAGE_KEY_USER = '@docelivery:entregador';

// ── Provider ──────────────────────────────────────────────────

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [entregador, setEntregador] = useState<EntregadorResponse | null>(null);
  const [loading, setLoading] = useState(true);

  // Recupera sessão salva ao iniciar o app
  useEffect(() => {
    async function loadStoredSession() {
      try {
        const [storedUser, storedToken] = await AsyncStorage.multiGet([
          STORAGE_KEY_USER,
          STORAGE_KEY_TOKEN,
        ]);

        const userJson = storedUser[1];
        const token = storedToken[1];

        if (userJson && token) {
          const user = JSON.parse(userJson) as EntregadorResponse;
          setEntregador({ ...user, token });
        }
      } catch {
        // Storage corrompido — ignora e exige novo login
      } finally {
        setLoading(false);
      }
    }

    loadStoredSession();
  }, []);

  // ── signIn ─────────────────────────────────────────────────
  const signIn = useCallback(async (payload: LoginPayload) => {
    const user = await apiLogin(payload);

    if (user.token) {
      await AsyncStorage.multiSet([
        [STORAGE_KEY_TOKEN, user.token],
        [STORAGE_KEY_USER, JSON.stringify(user)],
      ]);
    }

    setEntregador(user);
  }, []);

  // ── signUp ─────────────────────────────────────────────────
  const signUp = useCallback(async (payload: CadastroPayload) => {
    const user = await apiCadastrar(payload);

    if (user.token) {
      await AsyncStorage.multiSet([
        [STORAGE_KEY_TOKEN, user.token],
        [STORAGE_KEY_USER, JSON.stringify(user)],
      ]);
    }

    setEntregador(user);
  }, []);

  // ── signOut ────────────────────────────────────────────────
  const signOut = useCallback(async () => {
    await AsyncStorage.multiRemove([STORAGE_KEY_TOKEN, STORAGE_KEY_USER]);
    setEntregador(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        entregador,
        loading,
        isAuthenticated: !!entregador,
        signIn,
        signUp,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// ── Hook de consumo ───────────────────────────────────────────

export function useAuth(): AuthContextData {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de <AuthProvider>');
  }
  return context;
}
