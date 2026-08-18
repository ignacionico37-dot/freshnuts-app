import { createClient } from "@/lib/supabase/server";
import NavBar from "@/components/NavBar";
import NuevaTareaForm from "@/components/NuevaTareaForm";

export default async function PendientesPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: tareas } = await supabase
    .from("tareas")
    .select("*")
    .order("fecha_creacion", { ascending: false });

  const initials = user?.email
    ? user.email.substring(0, 2).toUpperCase()
    : "US";

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <NavBar userInitials={initials} />
      <h1 className="text-lg font-medium mb-4">Pendientes</h1>

      <NuevaTareaForm />

      <div className="bg-white border border-neutral-200 rounded-xl p-5 mt-6">
        {!tareas || tareas.length === 0 ? (
          <p className="text-sm text-neutral-400">No hay tareas todavía.</p>
        ) : (
          <div className="divide-y divide-neutral-100">
            {tareas.map((tarea) => (
              <div key={tarea.id} className="py-3">
                <p className="text-sm font-medium">{tarea.titulo}</p>
                {tarea.descripcion && (
                  <p className="text-xs text-neutral-400">{tarea.descripcion}</p>
                )}
                <p className="text-xs text-neutral-400 mt-1">
                  Prioridad: {tarea.prioridad} · Estado: {tarea.estado}
                  {tarea.fecha_vencimiento &&
                    ` · Vence: ${new Date(
                      tarea.fecha_vencimiento
                    ).toLocaleDateString("es-CL")}`}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}