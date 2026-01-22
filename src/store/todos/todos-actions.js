export const FETCH_TODOS_START = 'FETCH_TODOS_START';
export const FETCH_TODOS_SUCCESS = 'FETCH_TODOS_SUCCESS';
export const FETCH_TODOS_ERROR = 'FETCH_TODOS_ERROR';

export const ADD_TODO = 'ADD_TODO';
export const DELETE_TODO = 'DELETE_TODO';
export const UPDATE_TODO = 'UPDATE_TODO';

export const fetchTodosStart = () => ({ type: FETCH_TODOS_START });
export const fetchTodosSuccess = (todos) => ({
	type: FETCH_TODOS_SUCCESS,
	payload: todos,
});
export const fetchTodosError = () => ({ type: FETCH_TODOS_ERROR });

export const addTodo = (todo) => ({ type: ADD_TODO, payload: todo });
export const deleteTodo = (id) => ({ type: DELETE_TODO, payload: id });
export const updateTodo = (todo) => ({ type: UPDATE_TODO, payload: todo });
