import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchContent } from "../api/client.js";
import { defaultContent } from "../data/defaultContent.js";

export const loadContent = createAsyncThunk("content/load", async () => {
  const map = await fetchContent();
  // Flatten { key: { value } } -> { key: value }
  const flat = {};
  for (const [k, v] of Object.entries(map)) flat[k] = v.value;
  return flat;
});

const contentSlice = createSlice({
  name: "content",
  initialState: {
    // Start with defaults so first paint is correct even before the API answers.
    data: { ...defaultContent },
    status: "idle", // idle | loading | succeeded | failed
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadContent.pending, (state) => {
        state.status = "loading";
      })
      .addCase(loadContent.fulfilled, (state, action) => {
        // Merge API values over defaults (API wins; missing keys keep defaults)
        state.data = { ...defaultContent, ...action.payload };
        state.status = "succeeded";
      })
      .addCase(loadContent.rejected, (state) => {
        // Keep defaults — site still renders fully offline.
        state.status = "failed";
      });
  },
});

export default contentSlice.reducer;
