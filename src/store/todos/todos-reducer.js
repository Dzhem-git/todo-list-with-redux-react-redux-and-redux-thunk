import {
	FETCH_TODOS_START,
	FETCH_TODOS_SUCCESS,
	FETCH_TODOS_ERROR,
	ADD_TODO,
	DELETE_TODO,
	UPDATE_TODO,
} from './todos-actions';

const initialState = {
	items: [],
	isLoading: false,
};

export const todosReducer = (state = initialState, action) => {
	switch (action.type) {
		case FETCH_TODOS_START:
			return { ...state, isLoading: true };

		case FETCH_TODOS_SUCCESS:
			return { items: action.payload, isLoading: false };

		case FETCH_TODOS_ERROR:
			return { ...state, isLoading: false };

		case ADD_TODO:
			return { ...state, items: [...state.items, action.payload] };

		case DELETE_TODO:
			return {
				...state,
				items: state.items.filter((t) => t.id !== action.payload),
			};

		case UPDATE_TODO:
			return {
				...state,
				items: state.items.map((t) =>
					t.id === action.payload.id ? action.payload : t,
				),
			};

		default:
			return state;
	}
};
