-- ============================================================
--  BACKEND (a "cozinha e a despensa")
--  Cole este texto no Supabase → SQL Editor → New query → Run
-- ============================================================

-- 1. Cria a "tabela" onde as tarefas ficam guardadas.
--    Pense numa planilha com 4 colunas:
create table public.tarefas (
  id         bigint generated always as identity primary key, -- número de cada tarefa
  texto      text not null check (char_length(texto) between 1 and 200), -- o que fazer
  feita      boolean not null default false,                  -- já foi feita?
  criada_em  timestamptz not null default now()               -- quando foi criada
);

-- 2. Liga a "segurança": sem regra, ninguém mexe em nada.
alter table public.tarefas enable row level security;

-- 3. Regras de quem pode fazer o quê.
--    Aqui, para aprender, QUALQUER visitante pode ver, adicionar,
--    marcar e apagar. Num app de verdade, você colocaria login
--    e cada pessoa veria só as próprias tarefas.
grant select, insert, update, delete on public.tarefas to anon;

create policy "Visitantes podem ver"
  on public.tarefas for select to anon using (true);

create policy "Visitantes podem adicionar"
  on public.tarefas for insert to anon with check (true);

create policy "Visitantes podem marcar como feita"
  on public.tarefas for update to anon using (true) with check (true);

create policy "Visitantes podem apagar"
  on public.tarefas for delete to anon using (true);
