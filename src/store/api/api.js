const API_URL = 'http://localhost:3001';

export const request = async (url, options = {}) => {
	const res = await fetch(`${API_URL}${url}`, {
		headers: { 'Content-Type': 'application/json' },
		...options,
	});

	if (!res.ok) {
		throw new Error(`HTTP error ${res.status}`);
	}

	return res.json();
};
