/**
 * ============================================================
 *  SERVIÇO DE ENTREGAS
 *  Listagem, aceite e recusa de entregas via API REST
 * ============================================================
 */

import api from './api';

// ── Tipos ────────────────────────────────────────────────────

export type StatusEntrega = 'PENDENTE' | 'ACEITA' | 'RECUSADA' | 'ENTREGUE';

export interface Entrega {
  id: number;
  retirada: string;
  entrega: string;
  distancia: string;
  valor: number;
  status: StatusEntrega;
}

// ── Funções ──────────────────────────────────────────────────

/**
 * Lista todas as entregas com status PENDENTE.
 * GET /api/entregas/disponiveis
 */
export async function listarEntregasDisponiveis(): Promise<Entrega[]> {
  const { data } = await api.get<Entrega[]>('/api/entregas/disponiveis');
  return data;
}

/**
 * Histórico de entregas de um entregador específico.
 * GET /api/entregas/entregador/:entregadorId
 */
export async function listarHistorico(entregadorId: number): Promise<Entrega[]> {
  const { data } = await api.get<Entrega[]>(`/api/entregas/entregador/${entregadorId}`);
  return data;
}

/**
 * Aceita uma entrega pelo ID.
 * PATCH /api/entregas/:id/aceitar
 */
export async function aceitarEntrega(id: number): Promise<Entrega> {
  const { data } = await api.patch<Entrega>(`/api/entregas/${id}/aceitar`);
  return data;
}

/**
 * Recusa uma entrega pelo ID.
 * PATCH /api/entregas/:id/recusar
 */
export async function recusarEntrega(id: number): Promise<Entrega> {
  const { data } = await api.patch<Entrega>(`/api/entregas/${id}/recusar`);
  return data;
}
