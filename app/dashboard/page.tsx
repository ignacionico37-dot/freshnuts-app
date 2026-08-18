import { createClient } from "@/lib/supabase/server";
import NavBar from "@/components/NavBar";

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Trae las tareas urgentes (prioridad alta, no completadas)
  const { data: urgentes } = await supabase
    .from("tareas")
    .select("*")
    .eq("prioridad", "alta")
    .neq("estado", "completada")
    .order("fecha_vencimiento", { ascending: true })
    .limit(5);

  // Cuenta rápidas para las tarjetas de arriba
  const { count: totalPendientes } = await supabase
    .from("tareas")
    .select("*", { count: "exact", head: true })
    .neq("estado", "completada");

  const { count: totalIdeas } = await supabase
    .from("ideas")
    .select("*", { count: "exact", head: true })
    .eq("estado", "nueva");

  const initials = user?.email
    ? user.email.substring(0, 2).toUpperCase()
    : "US";

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <NavBar userInitials={initials} />

      <p className="text-sm text-neutral-400 mb-4">
        {new Date().toLocaleDateString("es-CL", {
          weekday: "long",
          day: "numeric",
          month: "long",
        })}
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <div className="bg-neutral-50 rounded-lg p-4">
          <p className="text-xs text-neutral-500 mb-1">Pendientes</p>
          <p className="text-2xl font-medium">{totalPendientes ?? 0}</p>
        </div>
        <div className="bg-red-50 rounded-lg p-4">
          <p className="text-xs text-red-600 mb-1">Urgentes</p>
          <p className="text-2xl font-medium text-red-600">
            {urgentes?.length ?? 0}
          </p>
        </div>
        <div className="bg-amber-50 rounded-lg p-4">
          <p className="text-xs text-amber-600 mb-1">Atrasadas</p>
          <p className="text-2xl font-medium text-amber-600">-</p>
        </div>
        <div className="bg-neutral-50 rounded-lg p-4">
          <p className="text-xs text-neutral-500 mb-1">Ideas nuevas</p>
          <p className="text-2xl font-medium">{totalIdeas ?? 0}</p>
        </div>
      </div>

      <div className="bg-white border border-neutral-200 rounded-xl p-5">
        <p className="text-sm font-medium mb-3">Tareas urgentes</p>

        {!urgentes || urgentes.length === 0 ? (
          <p className="text-sm text-neutral-400">
            No hay tareas urgentes por ahora.
          </p>
        ) : (
          <div className="divide-y divide-neutral-100">
            {urgentes.map((tarea) => (
              <div key={tarea.id} className="py-3 flex items-center gap-3">
                <span className="text-red-500 text-xs">●</span>
                <div className="flex-1">
                  <p className="text-sm">{tarea.titulo}</p>
                  <p className="text-xs text-neutral-400">
                    Vence:{" "}
                    {new Date(tarea.fecha_vencimiento).toLocaleDateString(
                      "es-CL",
                      { weekday: "long", day: "numeric", month: "short" }
                    )}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
