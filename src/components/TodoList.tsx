import { iTodoListProps } from "../types/props";
import Todo from "./Todo";



function TodoList({todos,updateTodo,deleteTodo}:iTodoListProps) {

  return <div className="d-flex p-4 gap-2 bg-info">
    {todos.map(todo=><Todo key={todo.id} deleteTodo={deleteTodo} updateTodo={updateTodo} todo={todo}/>)}
  </div>;
}

export default TodoList;
