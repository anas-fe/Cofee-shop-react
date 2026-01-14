import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [], // { id, name, price, quantity }
  totalQuantity: 0,
  totalAmount: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {      
      const item = action.payload;
      const existingItem = state.items.find(
        (i) => i.id === item.id
      );

      const quantityToAdd = item.quantity || 1;

      if (existingItem) {
        existingItem.quantity += quantityToAdd;
        existingItem.totalPrice += item.price * quantityToAdd;
        state.totalAmount += item.price * quantityToAdd;
        state.totalQuantity += quantityToAdd;
      } else {
        const newQuantity = quantityToAdd;
        state.items.push({
          ...item,
          quantity: newQuantity,
          totalPrice: item.price * newQuantity,
        });
        state.totalAmount += item.price * newQuantity;
        state.totalQuantity += newQuantity;
      }
    },

    subFromCart(state, action) {
      const id = action.payload;
      const existingItem = state.items.find((i) => i.id === id);

      if (!existingItem) return;

      state.totalQuantity--;
      state.totalAmount -= existingItem.price;

      if (existingItem.quantity === 1) {
        state.items = state.items.filter((i) => i.id !== id);
      } else {
        existingItem.quantity--;
        existingItem.totalPrice -= existingItem.price;
      }
    },

    clearCart(state, action) {
    const id = action.payload;
    const itemToRemove = state.items.find((i) => i.id === id);

    if (!itemToRemove) return;
    
    state.items = state.items.filter(i => i.id !== id);
    state.totalQuantity -= itemToRemove.quantity;
    state.totalAmount -= itemToRemove.totalPrice;
},
  },
});

export const { addToCart, subFromCart, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;
