import axios from 'axios';

// ✅ URL CORRECTA (sin /api/)
const API_URL = 'http://localhost:5000/tareas';

export const getTareas = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error('Error al obtener tareas:', error);
    throw error;
  }
};

export const createTarea = async (tarea) => {
  try {
    const response = await axios.post(API_URL, tarea);
    return response.data;
  } catch (error) {
    console.error('Error al crear tarea:', error);
    throw error;
  }
};

export const deleteTarea = async (id) => {
  try {
    await axios.delete(`${API_URL}/${id}`);
    return id;
  } catch (error) {
    console.error('Error al eliminar tarea:', error);
    throw error;
  }
};