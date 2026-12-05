-- Fiches projet : vidéo ou GIF, schéma / PCB et chiffres clés.
-- À exécuter une fois dans Supabase (SQL Editor) avant de déployer le code.
alter table public.projects
  add column if not exists video text,
  add column if not exists schematic text,
  add column if not exists metrics jsonb not null default '[]'::jsonb;
