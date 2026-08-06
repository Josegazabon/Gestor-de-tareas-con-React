import { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { getTareas, createTarea, deleteTarea } from '../services/tareaService';

// 1. Crear el contexto
const TareasContext = createContext();

// 2. Crear el proveedor
export const TareasProvider = ({ children }) => {
  const [tareas, setTareas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // ✅ USAMOS useCallback PARA MEMORIZAR LA FUNCIÓN
  const cargarTareas = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getTareas();
      setTareas(data);
    } catch (err) {
      setError('Error al cargar las tareas');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []); 

  // ✅ useEffect CON LA FUNCIÓN CORRECTA
  useEffect(() => {
    cargarTareas();
  }, [cargarTareas]); // Ahora la dependencia es la función memorizada

  // Función para agregar una nueva tarea
  const agregarTarea = async (nuevaTarea) => {
    setLoading(true);
    setError(null);
    try {
      const data = await createTarea(nuevaTarea);
      setTareas(prevTareas => [...prevTareas, data]);
    } catch (err) {
      setError('Error al crear la tarea');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Función para eliminar una tarea
  const eliminarTarea = async (id) => {
    setLoading(true);
    setError(null);
    try {
      await deleteTarea(id);
      setTareas(prevTareas => prevTareas.filter(tarea => tarea.id !== id));
    } catch (err) {
      setError('Error al eliminar la tarea');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Valor que se compartirá
  const value = {
    tareas,
    loading,
    error,
    agregarTarea,
    eliminarTarea,
    cargarTareas
  };

  return (
    <TareasContext.Provider value={value}>
      {children}
    </TareasContext.Provider>
  );
};

// 3. Hook personalizado para usar el contexto
export const useTareas = () => {
  const context = useContext(TareasContext);
  if (!context) {
    throw new Error('useTareas debe usarse dentro de un TareasProvider');
  }
  return context;
};

export default TareasContext;