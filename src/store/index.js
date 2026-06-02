import { configureStore } from "@reduxjs/toolkit";
import contentReducer from "./contentSlice.js";

export const store = configureStore({
  reducer: {
    content: contentReducer,
  },
});

export default store;
