import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setSearch, toggleSort } from '../../store/filters';

export const TodoFilters = () => {
	const dispatch = useDispatch();
	const { search, isSorted } = useSelector((state) => state.filters);

	return (
		<div className="filtersWrapper">
			<input
				className="searchInput"
				placeholder="Поиск..."
				value={search}
				onChange={(e) => dispatch(setSearch(e.target.value))}
			/>
			<button
				className={`sortButton ${isSorted ? 'activeSort' : ''}`}
				onClick={() => dispatch(toggleSort())}
			>
				{isSorted ? 'Без сортировки' : 'Сортировать'}
			</button>
		</div>
	);
};
