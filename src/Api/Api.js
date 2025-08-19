export const getBallotData = async () => {
  try {
    const response = await fetch('/api/getBallotData');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching ballot data:', error);
    throw error;
  }
};