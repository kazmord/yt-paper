import ThumbnailNotFound from '../../../assets/images/thumbnail-not-found.png';
import type {
  Thumbnails,
  Snippet,
  Video,
  SearchAPIResponse,
  Item,
} from '../../../types/youtube.js';

export const defaultVideo: Video = {
  title: '',
  channelTitle: 'No Video',
  thumbnailUrl: ThumbnailNotFound,
  url: 'NOVIDEOFOUND',
};

const getHighestResThumbnail = (thumbnails: Thumbnails) => {
  return (
    thumbnails.maxres?.url ??
    thumbnails.high?.url ??
    thumbnails.standard?.url ??
    thumbnails.medium?.url ??
    thumbnails.default.url ??
    ThumbnailNotFound
  );
};

export const parseSearchVideo = (video: Item): Video => {
  return {
    title: video.snippet.title,
    channelTitle: video.snippet.channelTitle,
    thumbnailUrl: getHighestResThumbnail(video.snippet.thumbnails),
    url: video.id.videoId,
  };
};

export const searchResultToVideoList = (search: SearchAPIResponse): Video[] => {
  return search.items.map((item: Item) => parseSearchVideo(item));
};
