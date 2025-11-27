import { iTodoProps } from "../types/props";

import { Button, Card } from "react-bootstrap";

function Todo({ todo, updateTodo, deleteTodo }: iTodoProps) {
  return (
    <Card style={{ width: "18rem" }}>
      <Card.Body>
        <Card.Title>{todo.task}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">
          #id: {todo.id}
        </Card.Subtitle>
        <Card.Text>{todo.isDone ? "Done" : "Pending"}</Card.Text>
        <Button href="#" onClick={() => deleteTodo(todo.id)}>
          delete
        </Button>
        <Button href="#" onClick={() => updateTodo(todo.id)}>
          update{" "}
        </Button>
      </Card.Body>
    </Card>
  );
}

export default Todo;
