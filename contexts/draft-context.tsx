import { createContext, useState, type ReactNode } from 'react';
import { mockPlaylist } from '../mock/test-data.ts';
import type { Video } from '../types/youtube.ts';

export type DraftPlaylistContextType = {
  videos: Video[];
  setVideos: React.Dispatch<React.SetStateAction<Video[]>>;
  addVideo: (video: Video) => void;
  removeVideo: (url: string) => void;
};

export const DraftPlaylistContext =
  createContext<DraftPlaylistContextType | null>(null);

export const DraftPlaylistProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [videos, setVideos] = useState(mockPlaylist);

  const addVideo = (video: Video) => {
    setVideos([...videos, video]);
  };

  const removeVideo = (url: string) => {
    setVideos(
      videos.filter((v: Video) => {
        return v.url !== url;
      })
    );
  };

  return (
    <DraftPlaylistContext value={{ videos, setVideos, addVideo, removeVideo }}>
      {children}
    </DraftPlaylistContext>
  );
};
