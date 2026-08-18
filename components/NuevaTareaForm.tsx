"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function NuevaTareaForm() {
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [prioridad, setPrioridad] = useState("media");
  const [fechaVencimiento, setFechaVencimiento] = useState("");
  const [cargando, setCargando] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!titulo.trim()) return;
    setCargando(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    await supabase.from("tareas").insert({
      titulo,
      descripcion: descripcion || null,
      prioridad,
      fecha_vencimiento: fechaVencimiento || null,
      creador_id: user?.id,
    });

    setTitulo("");
    setDescripcion("");
    setPrioridad("media");
    setFechaVencimiento("");
    setCargando(false);
    router.refresh();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-neutral-200 rounded-xl p-5 space-y-3"
    >
      <input
        type="text"
        placeholder="Título de la tarea"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
        className="w-full border border-neutral-200 rounded-lg px-3 py-2 text-sm"
        required
      />
      <textarea
        placeholder="Descripción (opcional)"
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
        className="w-full border border-neutral-200 rounded-lg px-3 py-2 text-sm"
      />
      <div className="flex gap-3">
        <select
          value={prioridad}
          onChange={(e) => setPrioridad(e.target.value)}
          className="border border-neutral-200 rounded-lg px-3 py-2 text-sm"
        >
          <option value="alta">Alta</option>
          <option value="media">Media</option>
          <option value="baja">Baja</option>
        </select>
        <input
          type="date"
          value={fechaVencimiento}
          onChange={(e) => setFechaVencimiento(e.target.value)}
          className="border border-neutral-200 rounded-lg px-3 py-2 text-sm"
        />
      </div>
      <button
        type="submit"
        disabled={cargando}
        className="bg-neutral-900 text-white text-sm rounded-lg px-4 py-2"
      >
        {cargando ? "Guardando..." : "Agregar tarea"}
      </button>
    </form>
  );
}