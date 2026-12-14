import { getAccessToken } from './auth';

export const createMeetSpace = async () => {
  const accessToken = await getAccessToken();
  if (!accessToken) {
    throw new Error('Not authenticated');
  }

  const res = await fetch('https://meet.googleapis.com/v2/spaces', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({}),
  });
  
  if (!res.ok) {
    const errorData = await res.json();
    console.error('Meet API Error:', errorData);
    throw new Error('Failed to create Meet space');
  }

  const data = await res.json();
  return data;
};
