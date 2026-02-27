const API_KEY = '1069507-Deepa-F7039ABA';
const BASE_URL = 'https://tastedive.com/api/similar';

// Using a CORS proxy because TasteDive often blocks direct browser requests
const CORS_PROXY = 'https://api.allorigins.win/raw?url=';

export const getRecommendations = async (query, type = 'movie') => {
    try {
        const url = `${BASE_URL}?q=${encodeURIComponent(query)}&type=${type}&k=${API_KEY}&info=1&limit=15`;
        const response = await fetch(`${CORS_PROXY}${encodeURIComponent(url)}`);

        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }

        const data = await response.json();
        return data.Similar?.Results || [];
    } catch (error) {
        console.error('Error fetching from TasteDive:', error);
        return [];
    }
};
