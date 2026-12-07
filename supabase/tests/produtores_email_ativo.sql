-- Run against Supabase with Change data permission. All fixtures roll back.
BEGIN;
DO $$
DECLARE
  test_email text := 'producer-email-' || gen_random_uuid()::text || '@example.invalid';
  old_id uuid;
  new_id uuid;
  blocked boolean;
BEGIN
  INSERT INTO public.produtores (nome, email, ativo)
    VALUES ('Teste inativo', test_email, false) RETURNING id INTO old_id;
  INSERT INTO public.produtores (nome, email, ativo)
    VALUES ('Teste ativo', test_email, true) RETURNING id INTO new_id;
  IF (SELECT count(*) FROM public.produtores WHERE email = test_email) <> 2 THEN
    RAISE EXCEPTION 'FAIL: inactive and active producers must be able to share an email';
  END IF;

  blocked := false;
  BEGIN
    INSERT INTO public.produtores (nome, email, ativo) VALUES ('Teste duplicado', test_email, true);
  EXCEPTION WHEN unique_violation THEN blocked := true;
  END;
  IF NOT blocked THEN RAISE EXCEPTION 'FAIL: two active producers shared an email'; END IF;

  blocked := false;
  BEGIN
    INSERT INTO public.produtores (nome, email, ativo) VALUES ('Teste normalizado', ' ' || upper(test_email) || ' ', true);
  EXCEPTION WHEN unique_violation THEN blocked := true;
  END;
  IF NOT blocked THEN RAISE EXCEPTION 'FAIL: normalized duplicate email was accepted'; END IF;

  blocked := false;
  BEGIN
    UPDATE public.produtores SET ativo = true WHERE id = old_id;
  EXCEPTION WHEN unique_violation THEN blocked := true;
  END;
  IF NOT blocked THEN RAISE EXCEPTION 'FAIL: reactivation with occupied email was accepted'; END IF;

  UPDATE public.produtores SET ativo = false WHERE id = new_id;
  UPDATE public.produtores SET ativo = true WHERE id = old_id;
  IF NOT (SELECT ativo FROM public.produtores WHERE id = old_id) THEN
    RAISE EXCEPTION 'FAIL: reactivation after releasing email failed';
  END IF;
END;
$$;
ROLLBACK;