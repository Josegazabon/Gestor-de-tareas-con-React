import { Container, Row, Col, Alert } from 'react-bootstrap';
import { useTareas } from '../context/TareasContext';
import TareaForm from '../components/TareaForm';
import TareaCard from '../components/TareaCard';

function Dashboard() {
  const { tareas, loading, error, eliminarTarea } = useTareas();

  if (loading) {
    return (
      <Container className="mt-5 text-center">
        <h4>Cargando tareas...</h4>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <Row>
        <Col lg={4}>
          <TareaForm />
        </Col>
        <Col lg={8}>
          <h2 className="mb-3">📋 Mis Tareas</h2>
          
          {error && (
            <Alert variant="danger">
              {error}
            </Alert>
          )}

          {tareas.length === 0 ? (
            <Alert variant="info">
              No hay tareas aún. ¡Crea una nueva!
            </Alert>
          ) : (
            <Row xs={1} md={2} className="g-3">
              {tareas.map((tarea) => (
                <Col key={tarea.id}>
                  <TareaCard 
                    tarea={tarea} 
                    onDelete={eliminarTarea} 
                  />
                </Col>
              ))}
            </Row>
          )}
        </Col>
      </Row>
    </Container>
  );
}

export default Dashboard;