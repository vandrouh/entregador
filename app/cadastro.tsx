/**
 * ============================================================
 *  TELA DE CADASTRO — integrada com AuthContext + API
 *  POST /api/entregadores
 * ============================================================
 */

import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';

import { useAuth } from '@/context/auth.context';

export default function Cadastro() {
  const { signUp } = useAuth();

  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmaSenha, setConfirmaSenha] = useState('');
  const [numeroCnh, setNumeroCnh] = useState('');
  const [categoriaCnh, setCategoriaCnh] = useState('');
  const [validadeCnh, setValidadeCnh] = useState('');
  const [tipoVeiculo, setTipoVeiculo] = useState('');
  const [modeloVeiculo, setModeloVeiculo] = useState('');
  const [placaVeiculo, setPlacaVeiculo] = useState('');
  const [loading, setLoading] = useState(false);

  // ── Máscaras ───────────────────────────────────────────────

  function formatarCpf(valor: string) {
    const n = valor.replace(/\D/g, '').slice(0, 11);
    return n
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
  }

  function formatarTelefone(valor: string) {
    const n = valor.replace(/\D/g, '').slice(0, 11);
    return n
      .replace(/(\d{2})(\d)/, '($1) $2')
      .replace(/(\d{5})(\d{1,4})$/, '$1-$2');
  }

  function formatarData(valor: string) {
    const n = valor.replace(/\D/g, '').slice(0, 8);
    return n
      .replace(/(\d{2})(\d)/, '$1/$2')
      .replace(/(\d{2})(\d)/, '$1/$2');
  }

  // ── Envio ──────────────────────────────────────────────────

  async function handleCadastro() {
    const cpfLimpo = cpf.replace(/\D/g, '');

    if (!nome.trim()) { Alert.alert('Atenção', 'Digite seu nome completo.'); return; }
    if (cpfLimpo.length !== 11) { Alert.alert('Atenção', 'CPF inválido.'); return; }
    if (!email.includes('@')) { Alert.alert('Atenção', 'E-mail inválido.'); return; }
    if (senha.length < 6) { Alert.alert('Atenção', 'A senha deve ter pelo menos 6 caracteres.'); return; }
    if (senha !== confirmaSenha) { Alert.alert('Atenção', 'As senhas não conferem.'); return; }
    if (!numeroCnh.trim()) { Alert.alert('Atenção', 'Informe o número da CNH.'); return; }

    setLoading(true);
    try {
      await signUp({
        nome,
        cpf: cpfLimpo,
        telefone: telefone.replace(/\D/g, ''),
        email,
        senha,
        numeroCnh,
        categoriaCnh,
        validadeCnh,
        tipoVeiculo,
        modeloVeiculo,
        placaVeiculo: placaVeiculo.toUpperCase(),
      });
      // Redirecionamento feito automaticamente pelo _layout.tsx
    } catch (err: unknown) {
      const axiosErr = err as { response?: { status?: number; data?: { message?: string } }; message?: string };
      const mensagem =
        axiosErr.response?.status === 409
          ? 'CPF ou e-mail já cadastrado.'
          : axiosErr.response?.data?.message ??
            'Não foi possível realizar o cadastro. Verifique a conexão com a API.';
      Alert.alert('Erro no Cadastro', mensagem);
    } finally {
      setLoading(false);
    }
  }

  return (
    <LinearGradient colors={['#ff69b4', '#a855f7']} style={styles.gradient}>
      <ScrollView contentContainerStyle={styles.content}>
        <TouchableOpacity style={styles.back} onPress={() => router.back()}>
          <Text style={styles.backText}>← Voltar</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Criar Conta</Text>

        {/* ── Dados Pessoais ── */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Dados Pessoais</Text>

          <Text style={styles.label}>Nome Completo *</Text>
          <TextInput
            placeholder="João da Silva"
            placeholderTextColor="#999"
            value={nome}
            onChangeText={setNome}
            style={styles.input}
          />

          <Text style={styles.label}>CPF *</Text>
          <TextInput
            placeholder="000.000.000-00"
            placeholderTextColor="#999"
            value={cpf}
            onChangeText={(t) => setCpf(formatarCpf(t))}
            style={styles.input}
            keyboardType="numeric"
          />

          <Text style={styles.label}>Telefone</Text>
          <TextInput
            placeholder="(11) 99999-9999"
            placeholderTextColor="#999"
            value={telefone}
            onChangeText={(t) => setTelefone(formatarTelefone(t))}
            style={styles.input}
            keyboardType="phone-pad"
          />

          <Text style={styles.label}>E-mail *</Text>
          <TextInput
            placeholder="seu@email.com"
            placeholderTextColor="#999"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.label}>Senha *</Text>
          <TextInput
            placeholder="Mínimo 6 caracteres"
            placeholderTextColor="#999"
            value={senha}
            onChangeText={setSenha}
            style={styles.input}
            secureTextEntry
          />

          <Text style={styles.label}>Confirmar Senha *</Text>
          <TextInput
            placeholder="Repita sua senha"
            placeholderTextColor="#999"
            value={confirmaSenha}
            onChangeText={setConfirmaSenha}
            style={[
              styles.input,
              confirmaSenha.length > 0 && senha !== confirmaSenha && styles.inputError,
            ]}
            secureTextEntry
          />
        </View>

        {/* ── Dados da CNH ── */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Dados da CNH</Text>

          <Text style={styles.label}>Número da CNH *</Text>
          <TextInput
            placeholder="00000000000"
            placeholderTextColor="#999"
            value={numeroCnh}
            onChangeText={setNumeroCnh}
            style={styles.input}
            keyboardType="numeric"
          />

          <Text style={styles.label}>Categoria</Text>
          <TextInput
            placeholder="Ex: A, B, A/B"
            placeholderTextColor="#999"
            value={categoriaCnh}
            onChangeText={setCategoriaCnh}
            style={styles.input}
            autoCapitalize="characters"
          />

          <Text style={styles.label}>Validade</Text>
          <TextInput
            placeholder="DD/MM/AAAA"
            placeholderTextColor="#999"
            value={validadeCnh}
            onChangeText={(t) => setValidadeCnh(formatarData(t))}
            style={styles.input}
            keyboardType="numeric"
          />
        </View>

        {/* ── Veículo ── */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Veículo</Text>

          <Text style={styles.label}>Tipo</Text>
          <TextInput
            placeholder="Ex: Moto, Carro, Bicicleta"
            placeholderTextColor="#999"
            value={tipoVeiculo}
            onChangeText={setTipoVeiculo}
            style={styles.input}
          />

          <Text style={styles.label}>Modelo</Text>
          <TextInput
            placeholder="Ex: Honda CG 160"
            placeholderTextColor="#999"
            value={modeloVeiculo}
            onChangeText={setModeloVeiculo}
            style={styles.input}
          />

          <Text style={styles.label}>Placa</Text>
          <TextInput
            placeholder="ABC-1234"
            placeholderTextColor="#999"
            value={placaVeiculo}
            onChangeText={(t) => setPlacaVeiculo(t.toUpperCase())}
            style={styles.input}
            autoCapitalize="characters"
          />
        </View>

        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleCadastro}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Criar Conta</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },

  content: {
    padding: 20,
    paddingBottom: 50,
  },

  back: { marginBottom: 10, marginTop: 50 },

  backText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 25,
  },

  card: {
    backgroundColor: '#f8f8f8',
    borderRadius: 24,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#ffb3e6',
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#a855f7',
    marginBottom: 10,
  },

  label: {
    fontSize: 14,
    color: '#666',
    marginBottom: 6,
    marginTop: 10,
  },

  input: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#ddd',
    fontSize: 15,
    marginBottom: 5,
  },

  inputError: {
    borderColor: '#ef4444',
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
});
