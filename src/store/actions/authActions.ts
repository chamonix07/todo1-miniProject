import { Dispatch } from 'redux';
import { LOGIN, LOGOUT, REGISTER } from '../types';

// Predefined users (userId 1-10)
const PREDEFINED_USERS = [
  { id: 1, email: 'user1@example.com', password: 'password1', name: 'User One' },
  { id: 2, email: 'user2@example.com', password: 'password2', name: 'User Two' },
  { id: 3, email: 'user3@example.com', password: 'password3', name: 'User Three' },
  { id: 4, email: 'user4@example.com', password: 'password4', name: 'User Four' },
  { id: 5, email: 'user5@example.com', password: 'password5', name: 'User Five' },
  { id: 6, email: 'user6@example.com', password: 'password6', name: 'User Six' },
  { id: 7, email: 'user7@example.com', password: 'password7', name: 'User Seven' },
  { id: 8, email: 'user8@example.com', password: 'password8', name: 'User Eight' },
  { id: 9, email: 'user9@example.com', password: 'password9', name: 'User Nine' },
  { id: 10, email: 'user10@example.com', password: 'password10', name: 'User Ten' },
];

// Login Action
export const login = (email: string, password: string) => {
  return async (dispatch: Dispatch): Promise<boolean> => {
    // Check if user exists in predefined list
    const foundUser = PREDEFINED_USERS.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    
    if (foundUser) {
      const user = {
        id: foundUser.id,
        name: foundUser.name,
        email: foundUser.email
      };
      
      dispatch({
        type: LOGIN,
        payload: user
      });
      
      return true; // Login successful
    }
    
    return false; // Login failed
  };
};

// Register Action
export const register = (name: string, email: string, _password: string) => {
  return (dispatch: Dispatch) => {
    // Generate userId outside 1-10 range for new users
    // Using timestamp ensures unique IDs starting from 100+
    const newUserId = 100 + Math.floor(Date.now() / 1000) % 900;
    
    const user = {
      id: newUserId,
      name: name,
      email: email
    };
    
    dispatch({
      type: REGISTER,
      payload: user
    });
  };
};

// Logout Action
export const logout = () => {
  return (dispatch: Dispatch) => {
    dispatch({ type: LOGOUT });
  };
};
