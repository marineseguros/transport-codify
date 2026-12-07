interface ProdutorIdentity {
  id: string;
  email?: string | null;
  ativo: boolean;
}

export const normalizeProdutorEmail = (email?: string | null): string =>
  (email || '').trim().toLowerCase();

// E-mails podem ser reutilizados; apenas o cadastro ativo identifica o usuário atual.
export function findActiveProdutorByEmail<T extends ProdutorIdentity>(
  produtores: T[],
  email?: string | null,
): T | undefined {
  const normalized = normalizeProdutorEmail(email);
  if (!normalized) return undefined;
  return produtores.find(p => p.ativo && normalizeProdutorEmail(p.email) === normalized);
}

export function cotacaoBelongsToProdutor(
  cotacao: {
    produtor_origem_id?: string | null;
    produtor_negociador_id?: string | null;
    produtor_cotador_id?: string | null;
  },
  produtorId?: string,
): boolean {
  if (!produtorId) return false;
  return [cotacao.produtor_origem_id, cotacao.produtor_negociador_id, cotacao.produtor_cotador_id]
    .includes(produtorId);
}

export function filterCotacoesByProdutorOrigem<T extends { produtor_origem_id?: string | null }>(
  cotacoes: T[],
  selectedIds: string[],
): T[] {
  if (selectedIds.length === 0) return cotacoes;
  return cotacoes.filter(c => c.produtor_origem_id && selectedIds.includes(c.produtor_origem_id));
}

export function getProdutorSaveError(error: unknown): string {
  if (typeof error !== 'object' || error === null) return 'Erro ao salvar produtor';
  const { code, message } = error as { code?: string; message?: string };
  if (code === '23505' && message?.includes('produtores_email')) {
    return 'Este e-mail já está vinculado a outro produtor ativo. Inative o cadastro anterior antes de usar ou reativar este e-mail.';
  }
  return message || 'Erro ao salvar produtor';
}