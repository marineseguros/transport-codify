# Reutilizar e-mail de produtor inativo

## Situação confirmada
- A imagem mostra o cadastro de **Produtor**, não a criação de uma conta de acesso.
- Thayla está inativa, com o e-mail `comercial1@marineseguros.com.br` e código 38.
- A regra atual impede repetir o e-mail mesmo quando o cadastro anterior está inativo.
- Cotações, metas e realizado estão vinculados ao identificador do produtor, permitindo preservar os históricos separados.

## Solução proposta
1. Permitir reutilizar um e-mail quando os cadastros anteriores com esse endereço estiverem inativos, mantendo **apenas um produtor ativo por e-mail**.
2. Manter Thayla inativa, sem excluir, renomear ou transferir suas cotações, metas e valores para Marcelo.
3. Permitir cadastrar Marcelo Thomas com o mesmo e-mail e código 47 pelo formulário atual, criando um identificador próprio.
4. Mostrar uma mensagem clara quando o e-mail já pertencer a outro produtor ativo. Bloquear também a reativação da Thayla enquanto Marcelo estiver ativo com esse e-mail.
5. Ajustar a identificação do produtor na tela de Cotações para considerar o cadastro ativo e seu identificador, evitando confundir Marcelo com a Thayla pelo e-mail compartilhado. Preservar as permissões atuais e a leitura dos históricos.

## Detalhes técnicos
- Substituir a restrição global `produtores_email_key` por um índice único parcial sobre `lower(btrim(email))`, somente para registros com `ativo = true`, por migração do Supabase.
- A consulta confirmou que não há e-mails normalizados duplicados entre os produtores ativos; repetir a verificação antes da migração.
- Normalizar o e-mail enviado pelo formulário e tratar o erro de duplicidade na criação, edição e reativação.
- Em `Cotacoes.tsx`, alinhar a indicação de exclusão permitida ao identificador do produtor ativo; a política existente no banco já considera `prod.ativo = true`.
- Não alterar tabelas de usuários, senhas, regras de acesso no banco ou registros comerciais existentes.

## Validação
- Testar que um inativo e um ativo podem compartilhar o e-mail.
- Testar que dois ativos não podem compartilhar o e-mail, inclusive com diferenças de maiúsculas ou espaços.
- Testar que reativar o cadastro anterior é bloqueado enquanto o novo estiver ativo.
- Conferir que o histórico da Thayla permanece vinculado a ela e que a identificação do produtor ativo aponta para Marcelo.
- Validar o salvamento e a leitura pela tela com sessão autorizada; se não houver sessão disponível, informar essa limitação e não apresentar um teste simulado como validação real.

## Limite deste ajuste
Este ajuste libera o **cadastro comercial de produtor**. Não cria nem transfere uma conta de login e não modifica senhas; essa transferência exige uma ação separada caso Marcelo também precise assumir o acesso antigo.
