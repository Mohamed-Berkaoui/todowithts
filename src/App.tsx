import AddTodo from "./components/AddTodo";
import "./App.css";
import TodoList from "./components/TodoList";

import useTodo from "./utils/useTodo";

function App() {
  const { todos, addTodo, updateTodo, deleteTodo } = useTodo();
  return (
    <>
      <AddTodo addTodo={addTodo} />
      <TodoList todos={todos} updateTodo={updateTodo} deleteTodo={deleteTodo} />
    </>
  );
}

export default App;
