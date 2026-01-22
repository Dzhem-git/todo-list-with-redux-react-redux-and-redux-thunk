import {
	fetchTodosStart,
	fetchTodosSuccess,
	fetchTodosError,
	addTodo,
	deleteTodo,
	updateTodo,
} from './todos-actions';

import { request } from '../api/api';

export const fetchTodos = () => async (dispatch) => {
	dispatch(fetchTodosStart());
	try {
		const todos = await request('/todos');
		dispatch(fetchTodosSuccess(todos));
	} catch (e) {
		console.error(e);
		dispatch(fetchTodosError());
	}
};

export const createTodo = (title) => async (dispatch) => {
	try {
		const todo = await request('/todos', {
			method: 'POST',
			body: JSON.stringify({ title, completed: false }),
		});
		dispatch(addTodo(todo));
	} catch (e) {
		console.error(e);
	}
};

export const removeTodo = (id) => async (dispatch) => {
	try {
		await request(`/todos/${id}`, { method: 'DELETE' });
		dispatch(deleteTodo(id));
	} catch (e) {
		console.error(e);
	}
};

export const toggleTodo = (todo) => async (dispatch) => {
	try {
		const updated = await request(`/todos/${todo.id}`, {
			method: 'PUT',
			body: JSON.stringify({ ...todo, completed: !todo.completed }),
		});
		dispatch(updateTodo(updated));
	} catch (e) {
		console.error(e);
	}
};
