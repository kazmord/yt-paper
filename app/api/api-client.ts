const key = ''; //INSERT YOUTUBE API KEY HERE

export const getSearch = async (searchQuery: string) => {
  const url = `https://youtube.googleapis.com/youtube/v3/search?part=snippet&maxResults=50&q=${searchQuery}`;
  try {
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
    console.log(result);
    return result;
  } catch (error: any) {
    console.error(error.message);
  }
};
