import { configureStore } from '@reduxjs/toolkit';
import { api } from './admin/todo/api';
import todosReducer from './admin/todo/todoslice'; 

const store = configureStore({
  reducer: {
    todos: todosReducer,
    [api.reducerPath]: api.reducer, 
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware), 
});

export default store;
