import { useState } from "react";
import iTodo from "../types/todo";
import {
  addTodoFunctionType,
  deleteTodoFunctionType,
  updateTodoFunctionType,
} from "../types/todoStateFunctions";

function useTodo() {
  const [todos, setTodos] = useState<iTodo[]>([]);

  const addTodo: addTodoFunctionType = (task) => {
    const newtodo: iTodo = {
      id: String(Math.floor(Math.random() * 13333333)),
      task: task,
      isDone: false,
    };
    setTodos((perv) => [...perv, newtodo]);
  };
  const updateTodo: updateTodoFunctionType = (id) => {
    setTodos((perv) =>
      perv.map((todo) =>
        todo.id == id ? { ...todo, isDone: !todo.isDone } : todo
      )
    );
  };
  const deleteTodo: deleteTodoFunctionType = (id) => {
    setTodos((perv) => perv.filter((todo) => todo.id != id));
  };
  return { todos, addTodo, updateTodo, deleteTodo };
}

export default useTodo;
