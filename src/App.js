import React from 'react';
import { TodoFilters } from './components/todo-filters';
import { TodoList } from './components/todo-list';
import './app.css';

export const App = () => (
	<div>
		<TodoFilters />
		<TodoList />
	</div>
);
