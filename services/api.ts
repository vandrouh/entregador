/**
 * ============================================================
 *  CONFIGURAÇÃO CENTRAL DO AXIOS
 * ============================================================
 *
 *  POR QUE NÃO USAR "localhost"?
 *  ─────────────────────────────────────────────────────────
 *  Quando o app roda num emulador/dispositivo físico,
 *  "localhost" aponta para o PRÓPRIO celular — não para o PC.
 *
 *  SOLUÇÃO POR AMBIENTE:
 *  ─────────────────────────────────────────────────────────
 *  • Emulador Android   → 10.0.2.2        (alias do host da máquina)
 *  • Simulador iOS      → 127.0.0.1       (compartilha rede do Mac)
 *  • Dispositivo físico → IP local do PC  (execute "ipconfig" no CMD)
 *                         ex: 192.168.1.10
 *
 *  COMO DESCOBRIR SEU IP LOCAL (Windows):
 *    1. Abra o terminal: cmd
 *    2. Execute: ipconfig
 *    3. Copie o "Endereço IPv4" da rede Wi-Fi
 *    4. Substitua em DEVICE_IP abaixo e descomente a linha
 * ============================================================
 */

import axios from 'axios';
import { Platform } from 'react-native';

// ─── Porta da sua API Spring Boot (padrão = 8080) ───────────
const PORT = 8080;

// ─── Para dispositivo físico: descomente e edite o IP ───────
// const DEVICE_IP = '192.168.1.10';

function resolveBaseURL(): string {
  // Descomente para usar em dispositivo físico:
  // return `http://${DEVICE_IP}:${PORT}`;

  if (Platform.OS === 'android') {
    // 10.0.2.2 é o alias do localhost do PC dentro do emulador Android
    return `http://10.0.2.2:${PORT}`;
  }
  // iOS Simulator e Web
  return `http://127.0.0.1:${PORT}`;
}

const api = axios.create({
  baseURL: resolveBaseURL(),
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// ─── Interceptor de Requisição: injeta Bearer token ─────────
api.interceptors.request.use(
  (config) => {
    // Quando integrar AsyncStorage/SecureStore, recupere o token aqui:
    // const token = await AsyncStorage.getItem('@token');
    // if (token) config.headers.Authorization = `Bearer ${token}`;
    console.log(`[API] ${config.method?.toUpperCase()} → ${config.baseURL}${config.url}`);
    return config;
  },
  (error) => Promise.reject(error),
);

// ─── Interceptor de Resposta: trata erros globais ───────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status as number | undefined;
    const message: string = error.response?.data?.message ?? error.message;
    console.error(`[API ERROR] ${status ?? 'NETWORK'} | ${message}`);
    return Promise.reject(error);
  },
);

export default api;
