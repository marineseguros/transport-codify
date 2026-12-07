BEGIN;
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM public.produtores WHERE ativo = true
    GROUP BY lower(btrim(email)) HAVING count(*) > 1
  ) THEN
    RAISE EXCEPTION 'Existem produtores ativos com o mesmo e-mail. Resolva a duplicidade antes de aplicar a regra.';
  END IF;
END;
$$;
CREATE UNIQUE INDEX produtores_email_ativo_key
  ON public.produtores (lower(btrim(email))) WHERE ativo = true;
ALTER TABLE public.produtores DROP CONSTRAINT produtores_email_key;
COMMIT;