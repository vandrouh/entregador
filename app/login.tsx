/**
 * ============================================================
 *  TELA DE LOGIN — integrada com AuthContext + API
 *  POST /api/entregadores/login
 * ============================================================
 */

import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';

import { useAuth } from '@/context/auth.context';

export default function Login() {
  const { signIn } = useAuth();

  const [cpf, setCpf] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);

  // Formata CPF enquanto o usuário digita: 000.000.000-00
  function formatarCpf(valor: string) {
    const numeros = valor.replace(/\D/g, '').slice(0, 11);
    return numeros
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
  }

  async function handleLogin() {
    const cpfLimpo = cpf.replace(/\D/g, '');

    if (cpfLimpo.length !== 11) {
      Alert.alert('Atenção', 'CPF inválido. Digite os 11 dígitos.');
      return;
    }
    if (senha.length < 6) {
      Alert.alert('Atenção', 'A senha deve ter pelo menos 6 caracteres.');
      return;
    }

    setLoading(true);
    try {
      await signIn({ cpf: cpfLimpo, senha });
      // O redirecionamento é feito automaticamente pelo _layout.tsx
    } catch (err: unknown) {
      const axiosErr = err as { response?: { status?: number; data?: { message?: string } }; message?: string };
      const mensagem =
        axiosErr.response?.status === 401
          ? 'CPF ou senha incorretos.'
          : axiosErr.response?.data?.message ??
            'Não foi possível conectar à API.\nVerifique se a API está rodando e o IP está correto em services/api.ts.';
      Alert.alert('Erro no Login', mensagem);
    } finally {
      setLoading(false);
    }
  }

  return (
    <LinearGradient colors={['#ff69b4', '#a855f7']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Image
          source={require('../assets/images/logo.png')}
          style={styles.logo}
        />

        <View style={styles.card}>
          <Text style={styles.label}>CPF</Text>
          <TextInput
            placeholder="000.000.000-00"
            placeholderTextColor="#999"
            value={cpf}
            onChangeText={(t) => setCpf(formatarCpf(t))}
            style={styles.input}
            keyboardType="numeric"
          />

          <Text style={styles.label}>Senha</Text>
          <TextInput
            placeholder="Digite sua senha"
            placeholderTextColor="#999"
            value={senha}
            onChangeText={setSenha}
            secureTextEntry
            style={styles.input}
          />

          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Entrar</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.createButton}
            onPress={() => router.push('/cadastro')}
            disabled={loading}
          >
            <Text style={styles.createButtonText}>Cadastre-se</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  content: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 25,
  },

  logo: {
    width: 140,
    height: 140,
    borderRadius: 70,
    alignSelf: 'center',
    marginBottom: 30,
  },

  card: {
    backgroundColor: '#f8f8f8',
    borderRadius: 30,
    padding: 25,
    borderWidth: 1,
    borderColor: '#ffb3e6',
  },

  label: {
    fontSize: 15,
    color: '#666',
    marginBottom: 8,
    marginTop: 10,
  },

  input: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 16,
    borderWidth: 1,
    borderColor: '#ddd',
    fontSize: 16,
    marginBottom: 15,
  },

  button: {
    backgroundColor: '#a855f7',
    padding: 18,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 10,
  },

  buttonDisabled: { opacity: 0.6 },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 17,
  },

  createButton: {
    borderWidth: 2,
    borderColor: '#a855f7',
    padding: 18,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 15,
  },

  createButtonText: {
    color: '#a855f7',
    fontWeight: 'bold',
    fontSize: 17,
  },
});
