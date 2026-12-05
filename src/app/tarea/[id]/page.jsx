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
      <p className="texto-cargando">
        Cargando detalle de la tarea...
      </p>
    );
  }

  if (!tarea) {
    return (
      <div className="estado-vacio">
        <h1 className="estado-vacio-titulo">
          Tarea no encontrada
        </h1>
        <p>
          Es posible que haya sido eliminada o que el enlace no sea válido.
        </p>
      </div>
    );
  }

  return (
    <div className="detalle">
      <div>
        <span className="detalle-etiqueta">
          Detalle de tarea
        </span>
        <h1
          className={`detalle-titulo ${
            tarea.hecha ? "tarea-hecha" : ""
          }`}
        >
          {tarea.titulo}
        </h1>
      </div>

      <div className="detalle-meta">
        <div className="detalle-dato">
          {tarea.hecha ? (
            <FiCheckCircle
              className="icono-md icono-exito"
              aria-hidden="true"
            />
          ) : (
            <FiClock
              className="icono-md icono-pendiente"
              aria-hidden="true"
            />
          )}
          <div>
            <p className="detalle-dato-label">Estado</p>
            <span
              className={`badge ${
                tarea.hecha ? "badge-hecha" : "badge-pendiente"
              }`}
            >
              {tarea.hecha ? "Hecha" : "Pendiente"}
            </span>
          </div>
        </div>

        <div className="detalle-dato">
          <FiCalendar
            className="icono-md icono-primario"
            aria-hidden="true"
          />
          <div>
            <p className="detalle-dato-label">
              Fecha de creación
            </p>
            <p className="detalle-dato-valor">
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
    <main className="contenedor">
      <div className="tarjeta">
        <div className="detalle-volver">
          <Link href="/" className="btn btn-secundario">
            <FiArrowLeft className="icono-sm" aria-hidden="true" />
            <span>Volver</span>
          </Link>
        </div>

        <Suspense
          fallback={
            <p className="texto-cargando">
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
