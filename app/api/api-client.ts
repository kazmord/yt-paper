import key from '../../apikey.ts';

export const getSearch = async (searchQuery: string) => {
  const url = `https://youtube.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=50&q=${searchQuery}`;
  console.log(url);
  const response = await fetch(url, {
    headers: {
      'x-goog-api-key': key,
    },
  });
  if (!response.ok) {
    throw new Error(`Response status: ${response.status}`);
  }

  const result = await response.json();
  return result;
};
