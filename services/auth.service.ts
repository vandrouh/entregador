/**
 * ============================================================
 *  SERVIÇO DE AUTENTICAÇÃO
 *  Login e cadastro do entregador via API REST
 * ============================================================
 */

import api from './api';

// ── Tipos ────────────────────────────────────────────────────

export interface LoginPayload {
  cpf: string;
  senha: string;
}

export interface CadastroPayload {
  nome: string;
  cpf: string;
  telefone: string;
  email: string;
  senha: string;
  numeroCnh: string;
  categoriaCnh: string;
  validadeCnh: string;
  tipoVeiculo: string;
  modeloVeiculo: string;
  placaVeiculo: string;
}

export interface EntregadorResponse {
  id: number;
  nome: string;
  cpf: string;
  telefone: string;
  email: string;
  token?: string;
}

// ── Funções ──────────────────────────────────────────────────

/**
 * Realiza o login do entregador.
 * POST /api/entregadores/login
 */
export async function login(payload: LoginPayload): Promise<EntregadorResponse> {
  const { data } = await api.post<EntregadorResponse>('/api/entregadores/login', payload);
  return data;
}

/**
 * Cadastra um novo entregador.
 * POST /api/entregadores
 */
export async function cadastrar(payload: CadastroPayload): Promise<EntregadorResponse> {
  const { data } = await api.post<EntregadorResponse>('/api/entregadores', payload);
  return data;
}
