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
  createdPlaylists: Playlist[];
  confirmPlaylist: () => void;
};

export const PlaylistContext = createContext<PlaylistContextType | null>(null);

export const PlaylistProvider = ({ children }: { children: ReactNode }) => {
  const [draftVideos, setDraftVideosInState] = useState<Video[]>([]);
  const [createdPlaylists, setCreatedPlaylistsInState] = useState<Playlist[]>(
    []
  );

  useEffect(() => {
    setDraftVideosInState(
      JSON.parse(window.localStorage.getItem('draftVideos') ?? '[]')
    );
    setCreatedPlaylistsInState(
      JSON.parse(window.localStorage.getItem('createdPlaylists') ?? '[]')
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

  const createPlaylist = (videos: Video[]) => {
    const newList: Playlist[] = [
      ...createdPlaylists,
      { videos: videos, creationTimestamp: new Date() },
    ];
    setCreatedPlaylistsInState(newList);
    window.localStorage.setItem('createdPlaylists', JSON.stringify(newList));
  };

  const confirmPlaylist = () => {
    createPlaylist(draftVideos);
    setDraftVideos([]);
  };

  return (
    <PlaylistContext
      value={{
        draftVideos,
        setDraftVideos,
        addDraftVideo,
        removeDraftVideo,
        createdPlaylists,
        confirmPlaylist,
      }}
    >
      {children}
    </PlaylistContext>
  );
};
