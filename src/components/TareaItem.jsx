"use client";

import Link from "next/link";
import { FiChevronRight, FiTrash2 } from "react-icons/fi";

export default function TareaItem({ tarea, onToggle, onEliminar }) {
  return (
    <li className="tarea-item">
      <div className="tarea-contenido">
        <input
          type="checkbox"
          checked={tarea.hecha}
          onChange={() => onToggle(tarea.id)}
          aria-label={`Marcar "${tarea.titulo}" como ${tarea.hecha ? "pendiente" : "hecha"}`}
          className="tarea-check"
        />

        <Link
          href={`/tarea/${tarea.id}`}
          className={`tarea-enlace ${tarea.hecha ? "tarea-hecha" : ""}`}
        >
          <span className="tarea-titulo">{tarea.titulo}</span>
          <FiChevronRight
            className="icono-sm tarea-flecha"
            aria-hidden="true"
          />
        </Link>
      </div>

      <button
        type="button"
        onClick={() => onEliminar(tarea.id)}
        aria-label={`Eliminar tarea "${tarea.titulo}"`}
        title="Eliminar tarea"
        className="btn-icono-eliminar"
      >
        <FiTrash2 className="icono-sm" aria-hidden="true" />
      </button>
    </li>
  );
}
