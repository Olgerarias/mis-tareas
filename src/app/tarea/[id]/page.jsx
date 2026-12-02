"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  FiArrowLeft,
  FiCalendar,
  FiCheckCircle,
  FiClock,
} from "react-icons/fi";
import { useTareas } from "@/context/TareasContext";

function DetalleTareaContenido() {
  const { id } = useParams();
  const { cargado, obtenerTareaPorId } = useTareas();
  const tareaId = Array.isArray(id) ? id[0] : id;
  const tarea = obtenerTareaPorId(tareaId);

  const fechaFormateada = tarea?.creadaEn
    ? new Date(tarea.creadaEn).toLocaleString("es-ES", {
        dateStyle: "long",
        timeStyle: "short",
      })
    : "";

  if (!cargado) {
    return (
      <p className="py-8 text-center text-sm text-slate-400">
        Cargando detalle de la tarea...
      </p>
    );
  }

  if (!tarea) {
    return (
      <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center">
        <h1 className="text-lg font-semibold text-slate-800">
          Tarea no encontrada
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Es posible que haya sido eliminada o que el enlace no sea válido.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Detalle de tarea
        </span>
        <h1
          className={`mt-1 text-2xl font-bold break-words ${
            tarea.hecha ? "text-slate-400 line-through" : "text-slate-900"
          }`}
        >
          {tarea.titulo}
        </h1>
      </div>

      <div className="grid gap-4 rounded-xl border border-slate-100 bg-slate-50/80 p-4 sm:grid-cols-2">
        <div className="flex items-start gap-3">
          {tarea.hecha ? (
            <FiCheckCircle
              className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
              aria-hidden="true"
            />
          ) : (
            <FiClock
              className="mt-0.5 h-5 w-5 shrink-0 text-amber-500"
              aria-hidden="true"
            />
          )}
          <div>
            <p className="text-xs font-medium text-slate-500">Estado</p>
            <span
              className={`mt-1 inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                tarea.hecha
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-amber-100 text-amber-700"
              }`}
            >
              {tarea.hecha ? "Hecha" : "Pendiente"}
            </span>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <FiCalendar
            className="mt-0.5 h-5 w-5 shrink-0 text-indigo-500"
            aria-hidden="true"
          />
          <div>
            <p className="text-xs font-medium text-slate-500">
              Fecha de creación
            </p>
            <p className="mt-1 text-sm font-medium text-slate-800">
              {fechaFormateada}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DetalleTareaPage() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-4 py-10 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 hover:text-indigo-600"
          >
            <FiArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Volver</span>
          </Link>
        </div>

        <Suspense
          fallback={
            <p className="py-8 text-center text-sm text-slate-400">
              Cargando detalle de la tarea...
            </p>
          }
        >
          <DetalleTareaContenido />
        </Suspense>
      </div>
    </main>
  );
}
