import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import rootReducer from "../store/store";
import axiosInstance from "../axios/axios";
const initialState = {
  products: [],
  status: "idle",
  error: "" as any,
};

export const getProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    const response = await axiosInstance.get("products");
    const data = response.data;
    return data.products;
  }
);

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    addProduct: (state: any, action: any) => {
      state.products.push(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getProducts.pending, (state) => {
        state.status = "loading";
      })
      .addCase(getProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.products = action.payload;
      })
      .addCase(getProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

rootReducer.inject(productsSlice);

export const { addProduct } = productsSlice.actions;
export default productsSlice.reducer;

export const selectProductsState = (state: any) =>
  state.products || initialState;
