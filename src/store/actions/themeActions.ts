import { Dispatch } from 'redux';
import { TOGGLE_THEME, SET_THEME } from '../types';

// Toggle Theme
export const toggleTheme = () => {
  return (dispatch: Dispatch) => {
    dispatch({ type: TOGGLE_THEME });
  };
};

// Set Theme
export const setTheme = (mode: 'light' | 'dark') => {
  return (dispatch: Dispatch) => {
    dispatch({
      type: SET_THEME,
      payload: mode
    });
  };
};
