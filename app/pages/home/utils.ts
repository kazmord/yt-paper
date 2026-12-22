import type { Playlist } from '~/contexts/playlist-context.tsx';
import ThumbnailNotFound from '../../../assets/images/thumbnail-not-found.png';
import type {
  Thumbnails,
  Video,
  SearchAPIResponse,
  Item,
} from '../../../types/youtube.js';
import { decode } from 'html-entities';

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
    title: decode(video.snippet.title),
    channelTitle: decode(video.snippet.channelTitle),
    thumbnailUrl: getHighestResThumbnail(video.snippet.thumbnails),
    url: video.id.videoId,
  };
};

export const searchResultToVideoList = (search: SearchAPIResponse): Video[] => {
  return search.items.map((item: Item) => parseSearchVideo(item));
};

const datesAreSameDay = (date1: Date, date2: Date) => {
  return (
    date1.getDate() === date2.getDate() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getFullYear() === date2.getFullYear()
  );
};

export const playlistCreatedToday = (playlist: Playlist[]) => {
  return playlist.some((p: Playlist) =>
    datesAreSameDay(new Date(p.creationTimestamp), new Date())
  );
};
