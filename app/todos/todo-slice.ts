import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import rootReducer from "../store/store";
import axiosInstance from "../axios/axios";

const initialState = {
  todos: [],
  status: "idle",
  error: "" as any,
};

export const fetchTodos = createAsyncThunk("todos/fetchTodos", async () => {
  const response = await axiosInstance.get("todos");
  return response.data;
});

const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    addTodo: (state: any, action: any) => {
      state.todos.push(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.todos = action.payload.todos;
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

rootReducer.inject(todosSlice, { overrideExisting: false });

export const { addTodo } = todosSlice.actions;
export default todosSlice.reducer;

export const selectTodosState = (state: any) => state.todos || initialState;
