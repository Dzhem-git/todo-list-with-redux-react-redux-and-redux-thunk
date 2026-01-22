const initialState = {
	search: '',
	isSorted: false,
};

export const filterReducer = (state = initialState, action) => {
	switch (action.type) {
		case 'SET_SEARCH':
			return { ...state, search: action.payload };
		case 'TOGGLE_SORT':
			return { ...state, isSorted: !state.isSorted };
		default:
			return state;
	}
};

export const setSearch = (text) => ({ type: 'SET_SEARCH', payload: text });
export const toggleSort = () => ({ type: 'TOGGLE_SORT' });
