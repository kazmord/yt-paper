export interface SearchAPIResponse {
  kind: string;
  etag: string;
  nextPageToken: string;
  regionCode: string;
  pageInfo: PageInfo;
  items: Item[];
}

export interface Item {
  kind: ItemKind;
  etag: string;
  id: ID;
  snippet: Snippet;
}

export interface ID {
  kind: IDKind;
  videoId: string;
}

export type IDKind = string;

export type ItemKind = string;

export interface Snippet {
  publishedAt: string;
  channelId: string;
  title: string;
  description: string;
  thumbnails: Thumbnails;
  channelTitle: string;
  liveBroadcastContent: LiveBroadcastContent;
  publishTime: string;
}

export type LiveBroadcastContent = string;

export interface Thumbnails {
  default: ThumbnailData;
  medium?: ThumbnailData;
  high?: ThumbnailData;
  standard?: ThumbnailData;
  maxres?: ThumbnailData;
  fhd?: ThumbnailData;
}

export interface ThumbnailData {
  url: string;
  width: number;
  height: number;
}

export interface PageInfo {
  totalResults: number;
  resultsPerPage: number;
}

export interface Video {
  title: string;
  channelTitle: string;
  thumbnailUrl: string;
  url: string;
}
