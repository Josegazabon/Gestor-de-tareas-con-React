import { useState } from 'react';
import { Form, Button, Card } from 'react-bootstrap';
import { useTareas } from '../context/TareasContext';

function TareaForm() {
  const { agregarTarea } = useTareas();
  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [validado, setValidado] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (form.checkValidity() === false) {
      e.stopPropagation();
      setValidado(true);
      return;
    }

    const nuevaTarea = {
      titulo,
      descripcion,
      completada: false
    };

    await agregarTarea(nuevaTarea);
    setTitulo('');
    setDescripcion('');
    setValidado(false);
  };

  return (
    <Card className="mb-4 shadow-sm">
      <Card.Body>
        <h4 className="mb-3">📝 Nueva Tarea</h4>
        <Form noValidate validated={validado} onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Título</Form.Label>
            <Form.Control
              type="text"
              placeholder="Ingresa el título de la tarea"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              required
            />
            <Form.Control.Feedback type="invalid">
              El título es obligatorio.
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Descripción</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              placeholder="Describe la tarea"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              required
            />
            <Form.Control.Feedback type="invalid">
              La descripción es obligatoria.
            </Form.Control.Feedback>
          </Form.Group>

          <Button variant="primary" type="submit">
            ➕ Agregar Tarea
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
}

export default TareaForm;