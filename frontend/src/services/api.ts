import type { SearchResponse } from '../types';

const API_BASE_URL = '/api';

export async function searchFAQs(query: string): Promise<SearchResponse> {
  const response = await fetch(`${API_BASE_URL}/search`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query }),
  });

  if (!response.ok) {
    if (response.status === 400) {
      const data = await response.json();
      throw new Error(data.error || 'Invalid search query');
    }
    throw new Error(`Search failed: ${response.statusText}`);
  }

  return response.json();
}

