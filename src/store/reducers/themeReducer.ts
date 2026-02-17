import { TOGGLE_THEME, SET_THEME, ThemeState } from '../types';

const initialState: ThemeState = {
  mode: (localStorage.getItem('theme') as 'light' | 'dark') || 'light'
};

export const themeReducer = (state = initialState, action: any): ThemeState => {
  switch (action.type) {
    case TOGGLE_THEME:
      const newMode = state.mode === 'light' ? 'dark' : 'light';
      localStorage.setItem('theme', newMode);
      return {
        ...state,
        mode: newMode
      };
    
    case SET_THEME:
      localStorage.setItem('theme', action.payload);
      return {
        ...state,
        mode: action.payload
      };
    
    default:
      return state;
  }
};
