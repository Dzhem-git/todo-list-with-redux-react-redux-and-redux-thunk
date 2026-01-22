import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTodos, createTodo, removeTodo, toggleTodo } from '../../store/todos';

export const TodoList = () => {
	const dispatch = useDispatch();

	const { items, isLoading } = useSelector((state) => state.todos);
	const { search, isSorted } = useSelector((state) => state.filters);

	useEffect(() => {
		dispatch(fetchTodos());
	}, [dispatch]);

	const filteredTodos = items.filter((t) =>
		t.title.toLowerCase().includes(search.toLowerCase()),
	);

	const visibleTodos = isSorted
		? [...filteredTodos].sort((a, b) => a.title.localeCompare(b.title))
		: filteredTodos;

	return (
		<div className="app">
			<h1>Список дел</h1>

			<div className="actionsContainer">
				<button
					className="addButton"
					onClick={() => {
						const title = prompt('Название задачи:');
						if (title?.trim()) dispatch(createTodo(title.trim()));
					}}
				>
					Добавить
				</button>
			</div>

			{isLoading && <p className="loading">Загрузка...</p>}

			{visibleTodos.length === 0 && !isLoading && (
				<p className="emptyMessage">Нет задач</p>
			)}

			<ul className="todoList">
				{visibleTodos.map((todo) => (
					<li
						key={todo.id}
						className={`todoItem ${todo.completed ? 'completed' : ''}`}
					>
						<label style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
							<input
								type="checkbox"
								checked={todo.completed}
								onChange={() => dispatch(toggleTodo(todo))}
							/>
							<span>{todo.title}</span>
						</label>

						<button
							className="deleteButton"
							onClick={() => dispatch(removeTodo(todo.id))}
						>
							X
						</button>
					</li>
				))}
			</ul>
		</div>
	);
};
