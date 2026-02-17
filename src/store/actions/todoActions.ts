import { Dispatch } from 'redux';
import axios from 'axios';
import {
  FETCH_TODOS_REQUEST,
  FETCH_TODOS_SUCCESS,
  FETCH_TODOS_FAILURE,
  ADD_TODO_SUCCESS,
  DELETE_TODO_SUCCESS,
  TOGGLE_TODO_SUCCESS
} from '../types';
import { Todo } from '../../types';

const API_URL = 'https://jsonplaceholder.typicode.com/todos';

// Fetch Todos
export const fetchTodos = (userId?: number) => {
  return async (dispatch: Dispatch) => {
    dispatch({ type: FETCH_TODOS_REQUEST });
    
    try {
      if (!userId) {
        // If no userId, return empty todos
        dispatch({
          type: FETCH_TODOS_SUCCESS,
          payload: []
        });
        return;
      }
      
      // For userId 1-10, fetch from JSONPlaceholder
      // For userId 100+, return empty (new registered users start with no todos)
      if (userId >= 1 && userId <= 10) {
        const response = await axios.get(`${API_URL}?userId=${userId}&_limit=20`);
        dispatch({
          type: FETCH_TODOS_SUCCESS,
          payload: response.data
        });
      } else {
        dispatch({
          type: FETCH_TODOS_SUCCESS,
          payload: []
        });
      }
    } catch (error: any) {
      dispatch({
        type: FETCH_TODOS_FAILURE,
        payload: error.message
      });
    }
  };
};

// Add Todo
export const addTodo = (title: string, userId?: number) => {
  return async (dispatch: Dispatch) => {
    try {
      const response = await axios.post(API_URL, {
        title,
        completed: false,
        userId: userId || 1
      });
      
      // Generate a unique ID for the new todo
      const newTodo: Todo = {
        ...response.data,
        id: Date.now() // Use timestamp as unique ID
      };
      
      dispatch({
        type: ADD_TODO_SUCCESS,
        payload: newTodo
      });
    } catch (error: any) {
      console.error('Error adding todo:', error);
    }
  };
};

// Delete Todo
export const deleteTodo = (id: number) => {
  return async (dispatch: Dispatch) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      
      dispatch({
        type: DELETE_TODO_SUCCESS,
        payload: id
      });
    } catch (error: any) {
      console.error('Error deleting todo:', error);
    }
  };
};

// Toggle Todo
export const toggleTodo = (todo: Todo) => {
  return async (dispatch: Dispatch) => {
    try {
      await axios.patch(`${API_URL}/${todo.id}`, {
        completed: !todo.completed
      });
      
      dispatch({
        type: TOGGLE_TODO_SUCCESS,
        payload: todo
      });
    } catch (error: any) {
      console.error('Error toggling todo:', error);
    }
  };
};
