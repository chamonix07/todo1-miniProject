import { describe, it, expect, vi } from 'vitest';
import { login, register, logout } from './authActions';
import { LOGIN, REGISTER, LOGOUT } from '../types';

describe('Auth Actions', () => {
  describe('login', () => {
    it('dispatches LOGIN action with user data when credentials are valid', async () => {
      const dispatch = vi.fn();
      const email = 'user1@example.com';
      const password = 'password1';

      const thunk = login(email, password);
      const result = await thunk(dispatch);

      expect(result).toBe(true);
      expect(dispatch).toHaveBeenCalledWith({
        type: LOGIN,
        payload: {
          id: 1,
          name: 'User One',
          email: 'user1@example.com',
        },
      });
    });

    it('returns false when credentials are invalid', async () => {
      const dispatch = vi.fn();
      const email = 'invalid@example.com';
      const password = 'wrongpassword';

      const thunk = login(email, password);
      const result = await thunk(dispatch);

      expect(result).toBe(false);
      expect(dispatch).not.toHaveBeenCalled();
    });

    it('is case-insensitive for email', async () => {
      const dispatch = vi.fn();
      const email = 'USER1@EXAMPLE.COM';
      const password = 'password1';

      const thunk = login(email, password);
      const result = await thunk(dispatch);

      expect(result).toBe(true);
      expect(dispatch).toHaveBeenCalled();
    });

    it('validates all predefined users', async () => {
      const dispatch = vi.fn();

      for (let i = 1; i <= 10; i++) {
        dispatch.mockClear();
        const email = `user${i}@example.com`;
        const password = `password${i}`;

        const thunk = login(email, password);
        const result = await thunk(dispatch);

        expect(result).toBe(true);
        expect(dispatch).toHaveBeenCalledWith(
          expect.objectContaining({
            type: LOGIN,
            payload: expect.objectContaining({
              id: i,
              email: email,
            }),
          })
        );
      }
    });
  });

  describe('register', () => {
    it('dispatches REGISTER action with new user data', () => {
      const dispatch = vi.fn();
      const name = 'John Doe';
      const email = 'john@example.com';
      const password = 'password123';

      const thunk = register(name, email, password);
      thunk(dispatch);

      expect(dispatch).toHaveBeenCalledWith(
        expect.objectContaining({
          type: REGISTER,
          payload: expect.objectContaining({
            name: 'John Doe',
            email: 'john@example.com',
            id: expect.any(Number),
          }),
        })
      );
    });

    it('generates userId > 100 for new users', () => {
      const dispatch = vi.fn();
      const thunk = register('Test User', 'test@example.com', 'password');
      thunk(dispatch);

      const call = dispatch.mock.calls[0][0];
      expect(call.payload.id).toBeGreaterThanOrEqual(100);
    });
  });

  describe('logout', () => {
    it('dispatches LOGOUT action', () => {
      const dispatch = vi.fn();

      const thunk = logout();
      thunk(dispatch);

      expect(dispatch).toHaveBeenCalledWith({ type: LOGOUT });
    });
  });
});
