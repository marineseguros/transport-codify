import { describe, it as test } from 'node:test';
import { strict as assert } from 'node:assert';
import {
  normalizeProdutorEmail,
  findActiveProdutorByEmail,
  cotacaoBelongsToProdutor,
  filterCotacoesByProdutorOrigem,
  getProdutorSaveError,
} from './produtorIdentity';

const email = 'comercial1@marineseguros.com.br';
const thayla = { id: 'thayla', nome: 'Thayla', email, ativo: false };
const marcelo = { id: 'marcelo', nome: 'Marcelo Thomas', email, ativo: true };

describe('reutilização de e-mail do produtor', () => {
  test('normaliza maiúsculas e espaços sem alterar o endereço', () => {
    assert.equal(normalizeProdutorEmail(' COMERCIAL1@MARINESEGUROS.COM.BR '), email);
  });
  test('identifica Marcelo ativo mesmo com Thayla inativa antes na lista', () => {
    assert.equal(findActiveProdutorByEmail([thayla, marcelo], email)?.id, 'marcelo');
  });
  test('não identifica um cadastro inativo como produtor atual', () => {
    assert.equal(findActiveProdutorByEmail([thayla], email), undefined);
  });
  test('não identifica alguém quando o e-mail está vazio', () => {
    assert.equal(findActiveProdutorByEmail([{ ...marcelo, email: '' }], ''), undefined);
  });
  test('não atribui cotação antiga de Thayla a Marcelo pelo e-mail compartilhado', () => {
    assert.equal(cotacaoBelongsToProdutor({ produtor_origem_id: thayla.id }, marcelo.id), false);
    assert.equal(cotacaoBelongsToProdutor({ produtor_negociador_id: marcelo.id }, marcelo.id), true);
    assert.equal(cotacaoBelongsToProdutor({ produtor_cotador_id: marcelo.id }, undefined), false);
  });
  test('expectativa filtrada de Marcelo não inclui prêmio da Thayla', () => {
    const quotes = [
      { produtor_origem_id: thayla.id, valor_premio: 1000 },
      { produtor_origem_id: marcelo.id, valor_premio: 2000 },
    ];
    assert.equal(filterCotacoesByProdutorOrigem(quotes, [marcelo.id]).reduce((s, c) => s + c.valor_premio, 0), 2000);
    assert.equal(filterCotacoesByProdutorOrigem(quotes, [thayla.id]).reduce((s, c) => s + c.valor_premio, 0), 1000);
    assert.equal(filterCotacoesByProdutorOrigem(quotes, []).length, 2);
  });
  test('trata duplicidade de e-mail sem confundir outros erros', () => {
    assert.match(getProdutorSaveError({ code: '23505', message: 'duplicate key produtores_email_ativo_key' }), /produtor ativo/);
    assert.equal(getProdutorSaveError({ code: '42501', message: 'permission denied' }), 'permission denied');
  });
});