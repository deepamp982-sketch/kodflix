const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args));

const API_KEY = '1069507-Deepa-F7039ABA';
const BASE_URL = 'https://tastedive.com/api/similar';
const CORS_PROXY = 'https://api.allorigins.win/raw?url=';

const testFetch = async () => {
    const query = 'Inception';
    const url = `${BASE_URL}?q=${encodeURIComponent(query)}&type=movie&k=${API_KEY}&info=1&limit=5`;
    const proxyUrl = `${CORS_PROXY}${encodeURIComponent(url)}`;

    console.log('Fetching:', proxyUrl);

    try {
        const response = await fetch(proxyUrl);
        console.log('Status:', response.status);
        const data = await response.json();
        console.log('Results count:', data.Similar?.Results?.length || 0);
        if (data.Similar?.Results?.length > 0) {
            console.log('First result:', data.Similar.Results[0].Name);
        } else {
            console.log('Response:', JSON.stringify(data).substring(0, 200));
        }
    } catch (err) {
        console.error('Error:', err.message);
    }
};

testFetch();
