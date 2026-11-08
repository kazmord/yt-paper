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

export const parseSearchVideo = (video: Snippet): Video => {
  return {
    title: video.title,
    channelTitle: video.channelTitle,
    thumbnailUrl: getHighestResThumbnail(video.thumbnails),
  };
};

export const searchResultToVideoList = (search: SearchAPIResponse): Video[] => {
  return search.items.map((item: Item) => parseSearchVideo(item.snippet));
};
