import { Card, Button, Badge } from 'react-bootstrap';

function TareaCard({ tarea, onDelete }) {
  return (
    <Card className="h-100 shadow-sm">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-start">
          <Card.Title className="mb-2">{tarea.titulo}</Card.Title>
          <Badge bg={tarea.completada ? 'success' : 'warning'}>
            {tarea.completada ? 'Completada' : 'Pendiente'}
          </Badge>
        </div>
        <Card.Text className="text-muted">
          {tarea.descripcion}
        </Card.Text>
        <div className="mt-3 d-flex gap-2">
          <Button 
            variant="danger" 
            size="sm" 
            onClick={() => onDelete(tarea.id)}
          >
            🗑️ Eliminar
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default TareaCard;