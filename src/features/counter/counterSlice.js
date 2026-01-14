import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: {
    value: {}
  },
  reducers: {
    increment: (state, action) => {
      const id = action.payload;

      if (!state.value[id]) {
        state.value[id] = 0;
      }

      state.value[id] += 1;
    },

    decrement: (state, action) => {
      const id = action.payload;

      if (!state.value[id]) {
        state.value[id] = 0;
      }


      if(state.value[id] > 0)
      {
        state.value[id] -= 1;
      }
    },

    resetCounter: (state, action) => {
      const id = action.payload;
      state.value[id] = 0;
    }
  }
});

export const { increment, decrement, resetCounter } = counterSlice.actions;
export default counterSlice.reducer;
