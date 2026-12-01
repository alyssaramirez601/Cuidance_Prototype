-- Delete account (Dec 1, 2026). Apple requires apps with sign-up to let people delete their account
-- in the app. A signed-in person can delete only their own auth user; every Cuidance table cascades
-- from it (profiles, quiz_answers, saved_results, user_products, boards, board_pins, product_submissions).
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'Not signed in';
  end if;
  delete from auth.users where id = auth.uid();
end;
$$;

revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
