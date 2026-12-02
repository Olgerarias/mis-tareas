"use client";

import Link from "next/link";
import { FiChevronRight, FiTrash2 } from "react-icons/fi";

export default function TareaItem({ tarea, onToggle, onEliminar }) {
  return (
    <li className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xs transition hover:border-indigo-200 hover:shadow-sm">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <input
          type="checkbox"
          checked={tarea.hecha}
          onChange={() => onToggle(tarea.id)}
          aria-label={`Marcar "${tarea.titulo}" como ${tarea.hecha ? "pendiente" : "hecha"}`}
          className="h-5 w-5 shrink-0 cursor-pointer rounded border-slate-300 accent-indigo-600"
        />

        <Link
          href={`/tarea/${tarea.id}`}
          className={`flex min-w-0 flex-1 items-center justify-between gap-2 text-base transition ${
            tarea.hecha
              ? "text-slate-400 line-through"
              : "font-medium text-slate-800 hover:text-indigo-600"
          }`}
        >
          <span className="truncate">{tarea.titulo}</span>
          <FiChevronRight
            className="h-4 w-4 shrink-0 text-slate-300 transition group-hover:text-indigo-400"
            aria-hidden="true"
          />
        </Link>
      </div>

      <button
        type="button"
        onClick={() => onEliminar(tarea.id)}
        aria-label={`Eliminar tarea "${tarea.titulo}"`}
        title="Eliminar tarea"
        className="shrink-0 cursor-pointer rounded-lg p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
      >
        <FiTrash2 className="h-4 w-4" aria-hidden="true" />
      </button>
    </li>
  );
}
