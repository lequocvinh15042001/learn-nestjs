// src/store.js
import { configureStore } from '@reduxjs/toolkit';
import rootReducer from './redux/reducers'; // Đường dẫn đến file reducer

const store = configureStore({
  reducer: rootReducer,
});

export default store;
