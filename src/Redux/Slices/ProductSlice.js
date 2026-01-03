import {createSlice } from "@reduxjs/toolkit";
import { nanoid } from 'nanoid'



const productSlice = createSlice({
  name: "product",
  initialState: {
    productData: [],
  },
  reducers: {
    addProduct: {
      reducer: (state, action) => {
        state.productData.push(action.payload);
      },
      prepare: (product) => ({
        payload: {
          productId: nanoid(),   
          ...product,
        },
      }),
    },

    updateProduct: (state, action) => {
      const index = state.productData.findIndex(
        (p) => p.productId === action.payload.productId
      );

      if (index !== -1) {
        state.productData[index] = action.payload;
      }
    },

    deleteProduct: (state, action) => {
      state.productData = state.productData.filter(
        (p) => p.productId !== action.payload
      );
    },
  },
});
export const { deleteProduct, addProduct,updateProduct } = productSlice.actions;

export default productSlice.reducer;