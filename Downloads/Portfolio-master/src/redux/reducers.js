// src/redux/reducers.js
import { combineReducers } from 'redux';
import apiReducer from './apiSlice'; // Đường dẫn đến apiSlice

const rootReducer = combineReducers({
  data: apiReducer, // Thêm slice vào root reducer
});

export default rootReducer;
