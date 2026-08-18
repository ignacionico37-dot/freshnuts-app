# Fresh & Nuts — App interna (MVP)

## Qué incluye esta primera versión

- Login funcional conectado a Supabase (email + contraseña)
- Dashboard que trae datos reales desde la base de datos
- Estructura lista para seguir agregando Pendientes e Ideas

## Cómo ponerlo a andar (paso a paso)

### 1. Crear el proyecto en Supabase

1. Ve a https://supabase.com y crea una cuenta gratuita.
2. Crea un nuevo proyecto (elige cualquier nombre, ej: "freshnuts").
3. Cuando esté listo, ve a **Project Settings > API**.
4. Copia el **Project URL** y la **anon public key**.

### 2. Configurar las variables de entorno

1. Duplica el archivo `.env.local.example` y renómbralo a `.env.local`.
2. Pega ahí el URL y la clave que copiaste en el paso anterior.

### 3. Crear las tablas de la base de datos

1. En Supabase, ve a **SQL Editor > New query**.
2. Abre el archivo `supabase-schema.sql` de este proyecto, copia todo su contenido y pégalo ahí.
3. Presiona **Run**. Esto crea las tablas de tareas, ideas y comunicados.

### 4. Crear los 6 usuarios del equipo

1. En Supabase, ve a **Authentication > Users > Add user**.
2. Crea una fila por cada persona (Carlos, María Paz, Pedro, tú, María Arela, Cris) con su email y una contraseña temporal.

### 5. Instalar y correr el proyecto en tu computador

Necesitas tener instalado Node.js (versión 18 o superior). Luego, en la carpeta del proyecto:

```bash
npm install
npm run dev
```

Abre tu navegador en **http://localhost:3000** — deberías ver la pantalla de login.

### 6. Subir el proyecto a internet (cuando quieras)

1. Sube este código a un repositorio en GitHub.
2. Ve a https://vercel.com, conecta tu cuenta de GitHub e importa el repositorio.
3. En la configuración del proyecto en Vercel, agrega las mismas variables de entorno del paso 2.
4. Vercel te dará una URL pública para compartir con el equipo.

## Próximos pasos (lo que seguimos construyendo)

- Página de Pendientes con lista completa y formulario de nueva tarea
- Página de Ideas con botón "Convertir en tarea"
- Calendario, Equipo y Comunicados
