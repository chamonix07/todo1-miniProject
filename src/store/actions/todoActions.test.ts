import { describe, it, expect, vi, beforeEach } from 'vitest';
import axios from 'axios';
import {
  fetchTodos,
  addTodo,
  deleteTodo,
  toggleTodo,
} from './todoActions';
import {
  FETCH_TODOS_REQUEST,
  FETCH_TODOS_SUCCESS,
  FETCH_TODOS_FAILURE,
  ADD_TODO_SUCCESS,
  DELETE_TODO_SUCCESS,
  TOGGLE_TODO_SUCCESS,
} from '../types';

vi.mock('axios');
const mockedAxios = axios as any;

describe('Todo Actions', () => {
  let dispatch: any;

  beforeEach(() => {
    dispatch = vi.fn();
    vi.clearAllMocks();
  });

  describe('fetchTodos', () => {
    it('dispatches FETCH_TODOS_REQUEST and FETCH_TODOS_SUCCESS on successful fetch', async () => {
      const mockTodos = [
        { id: 1, title: 'Test Todo', completed: false, userId: 1 },
      ];

      mockedAxios.get.mockResolvedValue({ data: mockTodos });

      const thunk = fetchTodos(1);
      await thunk(dispatch);

      expect(dispatch).toHaveBeenCalledWith({ type: FETCH_TODOS_REQUEST });
      expect(dispatch).toHaveBeenCalledWith({
        type: FETCH_TODOS_SUCCESS,
        payload: mockTodos,
      });
    });

    it('fetches todos for userId 1-10 from API', async () => {
      const mockTodos = [{ id: 1, title: 'Test', completed: false, userId: 5 }];
      mockedAxios.get.mockResolvedValue({ data: mockTodos });

      const thunk = fetchTodos(5);
      await thunk(dispatch);

      expect(mockedAxios.get).toHaveBeenCalledWith(
        'https://jsonplaceholder.typicode.com/todos?userId=5&_limit=20'
      );
    });

    it('returns empty array for userId 100+', async () => {
      const thunk = fetchTodos(100);
      await thunk(dispatch);

      expect(dispatch).toHaveBeenCalledWith({
        type: FETCH_TODOS_SUCCESS,
        payload: [],
      });
      expect(mockedAxios.get).not.toHaveBeenCalled();
    });

    it('returns empty array when no userId provided', async () => {
      const thunk = fetchTodos();
      await thunk(dispatch);

      expect(dispatch).toHaveBeenCalledWith({
        type: FETCH_TODOS_SUCCESS,
        payload: [],
      });
    });

    it('dispatches FETCH_TODOS_FAILURE on error', async () => {
      mockedAxios.get.mockRejectedValue(new Error('Network Error'));

      const thunk = fetchTodos(1);
      await thunk(dispatch);

      expect(dispatch).toHaveBeenCalledWith({
        type: FETCH_TODOS_FAILURE,
        payload: 'Network Error',
      });
    });
  });

  describe('addTodo', () => {
    it('dispatches ADD_TODO_SUCCESS with new todo', async () => {
      const mockResponse = { id: 201, title: 'New Todo', completed: false, userId: 1 };
      mockedAxios.post.mockResolvedValue({ data: mockResponse });

      const thunk = addTodo('New Todo', 1);
      await thunk(dispatch);

      expect(dispatch).toHaveBeenCalledWith({
        type: ADD_TODO_SUCCESS,
        payload: expect.objectContaining({
          title: 'New Todo',
          completed: false,
          userId: 1,
        }),
      });
    });

    it('generates unique ID for new todo', async () => {
      mockedAxios.post.mockResolvedValue({ 
        data: { id: 201, title: 'Test', completed: false, userId: 1 } 
      });

      const thunk = addTodo('Test', 1);
      await thunk(dispatch);

      const call = dispatch.mock.calls[0][0];
      expect(call.payload.id).toBeDefined();
      expect(typeof call.payload.id).toBe('number');
    });
  });

  describe('deleteTodo', () => {
    it('dispatches DELETE_TODO_SUCCESS with todo id', async () => {
      mockedAxios.delete.mockResolvedValue({});

      const thunk = deleteTodo(1);
      await thunk(dispatch);

      expect(dispatch).toHaveBeenCalledWith({
        type: DELETE_TODO_SUCCESS,
        payload: 1,
      });
    });

    it('calls API with correct URL', async () => {
      mockedAxios.delete.mockResolvedValue({});

      const thunk = deleteTodo(5);
      await thunk(dispatch);

      expect(mockedAxios.delete).toHaveBeenCalledWith(
        'https://jsonplaceholder.typicode.com/todos/5'
      );
    });
  });

  describe('toggleTodo', () => {
    it('dispatches TOGGLE_TODO_SUCCESS with todo', async () => {
      const mockTodo = { id: 1, title: 'Test', completed: false, userId: 1 };
      mockedAxios.patch.mockResolvedValue({});

      const thunk = toggleTodo(mockTodo);
      await thunk(dispatch);

      expect(dispatch).toHaveBeenCalledWith({
        type: TOGGLE_TODO_SUCCESS,
        payload: mockTodo,
      });
    });

    it('calls API with toggled completed state', async () => {
      const mockTodo = { id: 1, title: 'Test', completed: false, userId: 1 };
      mockedAxios.patch.mockResolvedValue({});

      const thunk = toggleTodo(mockTodo);
      await thunk(dispatch);

      expect(mockedAxios.patch).toHaveBeenCalledWith(
        'https://jsonplaceholder.typicode.com/todos/1',
        { completed: true }
      );
    });
  });
});
