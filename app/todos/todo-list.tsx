"use client";

import { useSelector } from "react-redux";
import { fetchTodos, selectTodosState } from "./todo-slice";
import { useAppDispatch } from "../store/store";
import { useEffect } from "react";

export default function TodoList() {
  const dispatch = useAppDispatch();
  const { todos, status } = useSelector(selectTodosState);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchTodos());
    }
  }, []);

  return (
    <div className="w-full max-w-md mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Todo List</h1>
      {todos.length === 0 ? (
        <p>No todos available.</p>
      ) : (
        <ul className=" divide-y divide-gray-200 border rounded-lg">
          {todos?.map((todo: any) => (
            <li key={todo.id} className="px-4 py-3 flex items-center">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => {}}
                className="mr-2 h-5 w-5 text-blue-600"
              />
              {todo.todo}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
