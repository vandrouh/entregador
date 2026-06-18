/**
 * ============================================================
 *  TELA DE ENTREGAS — GET + PATCH via API
 *
 *  GET   /api/entregas/disponiveis  → lista entregas pendentes
 *  PATCH /api/entregas/:id/aceitar  → aceita uma entrega
 *  PATCH /api/entregas/:id/recusar  → recusa uma entrega
 * ============================================================
 */

import { useCallback, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
  RefreshControl,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect } from 'expo-router';

import {
  Entrega,
  listarEntregasDisponiveis,
  aceitarEntrega,
  recusarEntrega,
} from '@/services/entregas.service';

export default function Entregas() {
  const [entregas, setEntregas] = useState<Entrega[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [acaoId, setAcaoId] = useState<number | null>(null);

  // ── Busca entregas da API ──────────────────────────────────
  async function buscarEntregas() {
    try {
      const dados = await listarEntregasDisponiveis();
      setEntregas(dados);
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } } };
      Alert.alert(
        'Erro ao carregar',
        axiosErr.response?.data?.message ??
          'Não foi possível buscar as entregas.\nVerifique a conexão com a API.',
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  // Recarrega sempre que a aba recebe foco
  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      buscarEntregas();
    }, []),
  );

  function onRefresh() {
    setRefreshing(true);
    buscarEntregas();
  }

  // ── Aceitar entrega ────────────────────────────────────────
  async function handleAceitar(id: number) {
    setAcaoId(id);
    try {
      await aceitarEntrega(id);
      setEntregas((prev) => prev.filter((e) => e.id !== id));
      Alert.alert('✅ Entrega aceita!', 'A entrega foi aceita com sucesso.');
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } } };
      Alert.alert('Erro', axiosErr.response?.data?.message ?? 'Não foi possível aceitar a entrega.');
    } finally {
      setAcaoId(null);
    }
  }

  // ── Recusar entrega ────────────────────────────────────────
  async function handleRecusar(id: number) {
    setAcaoId(id);
    try {
      await recusarEntrega(id);
      setEntregas((prev) => prev.filter((e) => e.id !== id));
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } } };
      Alert.alert('Erro', axiosErr.response?.data?.message ?? 'Não foi possível recusar a entrega.');
    } finally {
      setAcaoId(null);
    }
  }

  function formatarValor(valor: number) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#ff69b4', '#a855f7']} style={styles.header}>
        <Text style={styles.title}>Entregas Disponíveis</Text>
        <Text style={styles.subtitle}>
          {entregas.length}{' '}
          {entregas.length === 1 ? 'entrega disponível' : 'entregas disponíveis'}
        </Text>
      </LinearGradient>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#a855f7" />
          <Text style={styles.loadingText}>Buscando entregas...</Text>
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={styles.content}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={['#a855f7']}
              tintColor="#a855f7"
            />
          }
        >
          {entregas.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyIcon}>📦</Text>
              <Text style={styles.emptyText}>Nenhuma entrega disponível no momento.</Text>
              <Text style={styles.emptyHint}>Puxe para baixo para atualizar.</Text>
            </View>
          ) : (
            entregas.map((item) => (
              <View key={item.id} style={styles.card}>
                <Text style={styles.label}>Retirada</Text>
                <Text style={styles.info}>{item.retirada}</Text>

                <Text style={styles.label}>Entrega</Text>
                <Text style={styles.info}>{item.entrega}</Text>

                <View style={styles.row}>
                  <View>
                    <Text style={styles.label}>Distância</Text>
                    <Text style={styles.info}>{item.distancia}</Text>
                  </View>
                  <View>
                    <Text style={styles.label}>Valor</Text>
                    <Text style={styles.valor}>{formatarValor(item.valor)}</Text>
                  </View>
                </View>

                <View style={styles.buttonsContainer}>
                  <TouchableOpacity
                    style={[styles.acceptButton, acaoId === item.id && styles.buttonDisabled]}
                    onPress={() => handleAceitar(item.id)}
                    disabled={acaoId !== null}
                  >
                    {acaoId === item.id ? (
                      <ActivityIndicator color="#fff" size="small" />
                    ) : (
                      <Text style={styles.buttonText}>Aceitar</Text>
                    )}
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.rejectButton, acaoId === item.id && styles.buttonDisabled]}
                    onPress={() => handleRecusar(item.id)}
                    disabled={acaoId !== null}
                  >
                    <Text style={styles.buttonText}>Recusar</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f1f1' },

  header: {
    paddingTop: 60,
    paddingBottom: 25,
    paddingHorizontal: 20,
  },

  title: { fontSize: 28, fontWeight: 'bold', color: '#fff' },

  subtitle: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginTop: 4 },

  content: { padding: 15, paddingBottom: 100 },

  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },

  loadingText: { marginTop: 12, color: '#a855f7', fontSize: 15 },

  emptyContainer: { alignItems: 'center', marginTop: 60 },

  emptyIcon: { fontSize: 54 },

  emptyText: { fontSize: 17, color: '#666', marginTop: 15, textAlign: 'center' },

  emptyHint: { fontSize: 13, color: '#aaa', marginTop: 6 },

  card: {
    backgroundColor: '#f8f8f8',
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#ff99da',
  },

  label: { fontSize: 13, color: '#777', marginTop: 10 },

  info: { fontSize: 16, fontWeight: 'bold', marginTop: 5, color: '#2c3e50' },

  valor: { fontSize: 24, color: '#a855f7', fontWeight: 'bold', marginTop: 5 },

  row: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 15 },

  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 25,
  },

  acceptButton: {
    backgroundColor: '#a855f7',
    padding: 15,
    borderRadius: 15,
    width: '48%',
    alignItems: 'center',
  },

  rejectButton: {
    backgroundColor: '#ff69b4',
    padding: 15,
    borderRadius: 15,
    width: '48%',
    alignItems: 'center',
  },

  buttonDisabled: { opacity: 0.5 },

  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
});
