import { createContext, useEffect, useState, type ReactNode } from 'react';
import type { Video } from '../../types/youtube.ts';

export type Playlist = {
  videos: Video[];
  creationTimestamp: Date;
};

export type PlaylistContextType = {
  draftVideos: Video[];
  setDraftVideos: (videos: Video[]) => void;
  addDraftVideo: (video: Video | Video[]) => void;
  removeDraftVideo: (url: string) => void;
  //createdPlaylists: Playlist[];
  //createPlaylist: (playlist: Playlist) => void;
};

export const PlaylistContext = createContext<PlaylistContextType | null>(null);

export const PlaylistProvider = ({ children }: { children: ReactNode }) => {
  const [draftVideos, setDraftVideosInState] = useState<Video[]>([]);
  useEffect(() => {
    setDraftVideosInState(
      JSON.parse(window.localStorage.getItem('draftVideos') ?? '[]')
    );
  }, []);

  const setDraftVideos = (videos: Video[]) => {
    setDraftVideosInState(videos);
    window.localStorage.setItem('draftVideos', JSON.stringify(videos));
  };

  const addDraftVideo = (video: Video | Video[]) => {
    if (Array.isArray(video)) {
      setDraftVideos([...draftVideos, ...video]);
    } else {
      setDraftVideos([...draftVideos, video]);
    }
  };

  const removeDraftVideo = (url: string) => {
    setDraftVideosInState(
      draftVideos.filter((v: Video) => {
        return v.url !== url;
      })
    );
  };

  return (
    <PlaylistContext
      value={{ draftVideos, setDraftVideos, addDraftVideo, removeDraftVideo }}
    >
      {children}
    </PlaylistContext>
  );
};
