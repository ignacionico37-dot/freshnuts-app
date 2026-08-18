-- Ejecuta este script en Supabase: Panel izquierdo > SQL Editor > New query > pegar y correr

create table tareas (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  descripcion text,
  responsable_id uuid references auth.users(id),
  creador_id uuid references auth.users(id),
  fecha_vencimiento date,
  prioridad text check (prioridad in ('alta', 'media', 'baja')) default 'media',
  estado text check (estado in ('pendiente', 'en_progreso', 'completada')) default 'pendiente',
  categoria text,
  fecha_creacion timestamp with time zone default now()
);

create table ideas (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  descripcion text,
  propuesto_por_id uuid references auth.users(id),
  estado text check (estado in ('nueva', 'en_revision', 'convertida', 'descartada')) default 'nueva',
  fecha_creacion timestamp with time zone default now()
);

create table comunicados (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  contenido text,
  autor_id uuid references auth.users(id),
  importante boolean default false,
  fecha_creacion timestamp with time zone default now()
);

-- Seguridad: solo usuarios que iniciaron sesión pueden leer/escribir
alter table tareas enable row level security;
alter table ideas enable row level security;
alter table comunicados enable row level security;

create policy "Usuarios autenticados pueden ver tareas" on tareas
  for select using (auth.role() = 'authenticated');
create policy "Usuarios autenticados pueden crear tareas" on tareas
  for insert with check (auth.role() = 'authenticated');
create policy "Usuarios autenticados pueden editar tareas" on tareas
  for update using (auth.role() = 'authenticated');

create policy "Usuarios autenticados pueden ver ideas" on ideas
  for select using (auth.role() = 'authenticated');
create policy "Usuarios autenticados pueden crear ideas" on ideas
  for insert with check (auth.role() = 'authenticated');
create policy "Usuarios autenticados pueden editar ideas" on ideas
  for update using (auth.role() = 'authenticated');

create policy "Usuarios autenticados pueden ver comunicados" on comunicados
  for select using (auth.role() = 'authenticated');
create policy "Usuarios autenticados pueden crear comunicados" on comunicados
  for insert with check (auth.role() = 'authenticated');
