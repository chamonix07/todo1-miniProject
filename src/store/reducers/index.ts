import { combineReducers } from 'redux';
import { todoReducer } from './todoReducer';
import { authReducer } from './authReducer';
import { themeReducer } from './themeReducer';

const rootReducer = combineReducers({
  todos: todoReducer,
  auth: authReducer,
  theme: themeReducer
});

export default rootReducer;
