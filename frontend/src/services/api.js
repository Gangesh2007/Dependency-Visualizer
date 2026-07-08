export const BASE_URL = "http://localhost:4000";

export const api = {
  analyzeDependencies: async (projectPath) => {
    const response = await fetch(`${BASE_URL}/analyze`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ projectPath }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ error: 'API request failed' }));
      throw new Error(errorData.error || 'API request failed');
    }

    return response.json();
  },
};
