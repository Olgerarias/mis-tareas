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
    <main className="contenedor">
      <div className="tarjeta">
        <header className="cabecera">
          <div className="cabecera-icono">
            <FiCheckSquare className="icono-lg" aria-hidden="true" />
          </div>
          <div>
            <h1 className="titulo">Mis Tareas</h1>
            <p className="subtitulo">Organiza tus pendientes diarios</p>
          </div>
        </header>

        <form onSubmit={handleSubmit} className="formulario">
          <div className="formulario-fila">
            <input
              type="text"
              value={titulo}
              onChange={(e) => {
                setTitulo(e.target.value);
                if (error) setError("");
              }}
              placeholder="Escribe una nueva tarea..."
              aria-label="Nueva tarea"
              className="campo-texto"
            />
            <button type="submit" className="btn btn-primario">
              <FiPlus className="icono-md" aria-hidden="true" />
              <span>Agregar</span>
            </button>
          </div>
          {error && (
            <p className="mensaje-error" role="alert">
              {error}
            </p>
          )}
        </form>

        <div className="barra-herramientas">
          <p className="contador">
            {pendientes} pendientes de {total}
          </p>

          <div className="barra-acciones">
            <div
              className="filtros"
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
                    className={`filtro-btn ${activo ? "filtro-activo" : ""}`}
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
              className="btn btn-peligro"
            >
              <FiTrash2 className="icono-xs" aria-hidden="true" />
              <span>Borrar completadas</span>
            </button>
          </div>
        </div>

        {!cargado ? (
          <p className="texto-cargando">Cargando tareas...</p>
        ) : tareasFiltradas.length === 0 ? (
          <div className="estado-vacio">
            <p>
              {total === 0
                ? "Todavía no hay tareas. ¡Agrega la primera arriba!"
                : "No hay tareas en esta vista."}
            </p>
          </div>
        ) : (
          <ul className="lista-tareas">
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
