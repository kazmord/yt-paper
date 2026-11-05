import ThumbnailNotFound from '../../../assets/images/thumbnail-not-found.png';
import type { Thumbnails, Snippet, Video } from '../../../types/youtube.js';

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
