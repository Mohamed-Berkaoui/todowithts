import iTodo from "./todo";
import { addTodoFunctionType, deleteTodoFunctionType, updateTodoFunctionType } from "./todoStateFunctions";

export interface iTodoProps {
  todo: iTodo;
  updateTodo:updateTodoFunctionType
  deleteTodo:deleteTodoFunctionType
}

export  interface AddTodoProps {
  addTodo:addTodoFunctionType
}

export interface iTodoListProps {
  todos:iTodo[],
  updateTodo:updateTodoFunctionType,
  deleteTodo:deleteTodoFunctionType
}