import { combineSlices, configureStore, createSlice } from "@reduxjs/toolkit";
// import todosReducer from "../todos/todo-slice";
// import productsReducer from "../products/products-slice";
import { useDispatch } from "react-redux";

const _coreSlice = createSlice({
  name: "core",
  initialState: {},
  reducers: {},
});

const rootReducer = combineSlices(_coreSlice);

export const store = configureStore({
  reducer: rootReducer,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch: () => AppDispatch = () =>
  useDispatch<AppDispatch>();

export default rootReducer;
