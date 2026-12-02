"use client";

import {
  createContext,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";

const STORAGE_KEY = "mis-tareas-v1";
const STORAGE_EVENT = "mis-tareas-actualizadas";

const TareasContext = createContext(null);

function leerTareasDeStorage() {
  try {
    const guardadas = localStorage.getItem(STORAGE_KEY);
    if (!guardadas) return [];
    const parseadas = JSON.parse(guardadas);
    return Array.isArray(parseadas) ? parseadas : [];
  } catch (error) {
    console.error("Error al leer las tareas de localStorage:", error);
    return [];
  }
}

function guardarTareasEnStorage(tareas) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tareas));
    window.dispatchEvent(new Event(STORAGE_EVENT));
  } catch (error) {
    console.error("Error al guardar las tareas en localStorage:", error);
  }
}

function subscribeTareas(callback) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

function getSnapshotTareas() {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function getServerSnapshotTareas() {
  return "[]";
}

function subscribeHidratacion() {
  return () => {};
}

export function TareasProvider({ children }) {
  const rawTareas = useSyncExternalStore(
    subscribeTareas,
    getSnapshotTareas,
    getServerSnapshotTareas
  );

  const cargado = useSyncExternalStore(
    subscribeHidratacion,
    () => true,
    () => false
  );

  const tareas = useMemo(() => {
    try {
      const parseadas = JSON.parse(rawTareas);
      return Array.isArray(parseadas) ? parseadas : [];
    } catch {
      return [];
    }
  }, [rawTareas]);

  function agregarTarea(titulo) {
    const tituloLimpio = titulo.trim();
    if (!tituloLimpio) return false;

    const id =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

    const nuevaTarea = {
      id,
      titulo: tituloLimpio,
      hecha: false,
      creadaEn: new Date().toISOString(),
    };

    const actuales = leerTareasDeStorage();
    guardarTareasEnStorage([nuevaTarea, ...actuales]);
    return true;
  }

  function toggleTarea(id) {
    const actuales = leerTareasDeStorage();
    const actualizadas = actuales.map((tarea) =>
      tarea.id === id ? { ...tarea, hecha: !tarea.hecha } : tarea
    );
    guardarTareasEnStorage(actualizadas);
  }

  function eliminarTarea(id) {
    const actuales = leerTareasDeStorage();
    guardarTareasEnStorage(actuales.filter((tarea) => tarea.id !== id));
  }

  function borrarCompletadas() {
    const actuales = leerTareasDeStorage();
    guardarTareasEnStorage(actuales.filter((tarea) => !tarea.hecha));
  }

  function obtenerTareaPorId(id) {
    return tareas.find((tarea) => tarea.id === id);
  }

  return (
    <TareasContext.Provider
      value={{
        tareas,
        cargado,
        agregarTarea,
        toggleTarea,
        eliminarTarea,
        borrarCompletadas,
        obtenerTareaPorId,
      }}
    >
      {children}
    </TareasContext.Provider>
  );
}

export function useTareas() {
  const context = useContext(TareasContext);
  if (!context) {
    throw new Error("useTareas debe usarse dentro de un TareasProvider");
  }
  return context;
}
