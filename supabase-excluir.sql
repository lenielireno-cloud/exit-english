-- Next Exit: English — excluir conta de aluno (só o administrador)
create or replace function public.excluir_aluno(p_id uuid) returns void
language plpgsql security definer set search_path = public, auth as $$
begin
  if not public.is_admin() then raise exception 'Sem permissão'; end if;
  if p_id = auth.uid() then raise exception 'Você não pode excluir a própria conta'; end if;
  delete from auth.users where id = p_id;  -- apaga também o cadastro e o progresso
end; $$;
