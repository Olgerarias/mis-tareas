"use client";

import { useState } from "react";
import { FiCheckSquare, FiPlus, FiTrash2 } from "react-icons/fi";
import TareaItem from "@/components/TareaItem";
import { useTareas } from "@/context/TareasContext";

const FILTROS = [
  { id: "todas", etiqueta: "Todas" },
  { id: "pendientes", etiqueta: "Pendientes" },
  { id: "hechas", etiqueta: "Hechas" },
];

export default function HomePage() {
  const {
    tareas,
    cargado,
    agregarTarea,
    toggleTarea,
    eliminarTarea,
    borrarCompletadas,
  } = useTareas();

  const [titulo, setTitulo] = useState("");
  const [filtro, setFiltro] = useState("todas");
  const [error, setError] = useState("");

  const total = tareas.length;
  const pendientes = tareas.filter((t) => !t.hecha).length;
  const completadas = total - pendientes;

  const tareasFiltradas = tareas.filter((tarea) => {
    if (filtro === "pendientes") return !tarea.hecha;
    if (filtro === "hechas") return tarea.hecha;
    return true;
  });

  function handleSubmit(e) {
    e.preventDefault();
    if (!titulo.trim()) {
      setError("Escribe una tarea antes de agregar.");
      return;
    }

    const agregada = agregarTarea(titulo);
    if (agregada) {
      setTitulo("");
      setError("");
    }
  }

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-4 py-10 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-sm sm:p-8">
        <header className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-xs">
            <FiCheckSquare className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Mis Tareas
            </h1>
            <p className="text-sm text-slate-500">
              Organiza tus pendientes diarios
            </p>
          </div>
        </header>

        <form onSubmit={handleSubmit} className="mb-6">
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={titulo}
              onChange={(e) => {
                setTitulo(e.target.value);
                if (error) setError("");
              }}
              placeholder="Escribe una nueva tarea..."
              aria-label="Nueva tarea"
              className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
            <button
              type="submit"
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 font-medium text-white shadow-xs transition hover:bg-indigo-700 active:scale-[0.99]"
            >
              <FiPlus className="h-5 w-5" aria-hidden="true" />
              <span>Agregar</span>
            </button>
          </div>
          {error && (
            <p className="mt-2 text-sm text-rose-600" role="alert">
              {error}
            </p>
          )}
        </form>

        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <p className="text-sm font-medium text-slate-600">
            {pendientes} pendientes de {total}
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <div
              className="inline-flex rounded-xl bg-slate-100 p-1"
              role="group"
              aria-label="Filtrar tareas"
            >
              {FILTROS.map((item) => {
                const activo = filtro === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFiltro(item.id)}
                    className={`cursor-pointer rounded-lg px-3 py-1 text-xs font-medium transition sm:text-sm ${
                      activo
                        ? "bg-white text-indigo-600 shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {item.etiqueta}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={borrarCompletadas}
              disabled={completadas === 0}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-200 disabled:hover:bg-transparent disabled:hover:text-slate-600 sm:text-sm"
            >
              <FiTrash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Borrar completadas</span>
            </button>
          </div>
        </div>

        {!cargado ? (
          <p className="py-10 text-center text-sm text-slate-400">
            Cargando tareas...
          </p>
        ) : tareasFiltradas.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-10 text-center">
            <p className="text-sm text-slate-500">
              {total === 0
                ? "Todavía no hay tareas. ¡Agrega la primera arriba!"
                : "No hay tareas en esta vista."}
            </p>
          </div>
        ) : (
          <ul className="space-y-2.5">
            {tareasFiltradas.map((tarea) => (
              <TareaItem
                key={tarea.id}
                tarea={tarea}
                onToggle={toggleTarea}
                onEliminar={eliminarTarea}
              />
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
