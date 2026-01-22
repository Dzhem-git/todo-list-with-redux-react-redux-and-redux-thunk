import { combineReducers } from 'redux';
import { todosReducer } from './todos';
import { filterReducer } from './filters';

export const rootReducer = combineReducers({
	todos: todosReducer,
	filters: filterReducer,
});
