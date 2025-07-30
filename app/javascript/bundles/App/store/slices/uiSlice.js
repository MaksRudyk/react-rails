import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isLoading: false,
  theme: "dark",
  notifications: [],
};

export const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setTheme: (state, action) => {
      state.theme = action.payload;
    },
    addNotification: (state, action) => {
      state.notifications.push({
        id: Date.now(),
        ...action.payload,
      });
    },
    removeNotification: (state, action) => {
      state.notifications = state.notifications.filter(
        (notification) => notification.id !== action.payload
      );
    },
  },
});

export const {
  setTheme,
  addNotification,
  removeNotification,
} = uiSlice.actions;

export const selectTheme = (state) => state.ui.theme;
export const selectNotifications = (state) => state.ui.notifications;

export default uiSlice.reducer;
