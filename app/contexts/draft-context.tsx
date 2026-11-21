import { createContext, useEffect, useState, type ReactNode } from 'react';
import { mockPlaylist } from '../../mock/test-data.ts';
import type { Video } from '../../types/youtube.ts';

export type DraftPlaylistContextType = {
  draftVideos: Video[];
  setDraftVideos: (videos: Video[]) => void;
  addDraftVideo: (video: Video | Video[]) => void;
  removeDraftVideo: (url: string) => void;
};

export const DraftPlaylistContext =
  createContext<DraftPlaylistContextType | null>(null);

export const DraftPlaylistProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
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
    <DraftPlaylistContext
      value={{ draftVideos, setDraftVideos, addDraftVideo, removeDraftVideo }}
    >
      {children}
    </DraftPlaylistContext>
  );
};
