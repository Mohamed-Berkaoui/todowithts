import { Button, Form } from "react-bootstrap";
import { AddTodoProps } from "../types/props";
import React from "react";

function AddTodo({ addTodo }: AddTodoProps) {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const taskInput = form.task as HTMLInputElement;
    addTodo(taskInput.value);
  }
  return (
    <Form
      onSubmit={handleSubmit}
      style={{
        width: "400px",
        margin: "20px auto",
        backgroundColor: "aqua",
        padding: "30px",
      }}
    >
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>task</Form.Label>
        <Form.Control type="text" placeholder="Enter task" name="task" />
      </Form.Group>
      <Button type="submit">add todo</Button>
    </Form>
  );
}

export default AddTodo;
