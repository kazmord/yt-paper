import { createContext, useEffect, useState, type ReactNode } from 'react';
import type { Video } from '../../types/youtube.ts';

export type PrefsContextType = {
  trashedVideos: Video[];
  setTrashedVideos: (videos: Video[]) => void;
  addTrashedVideo: (video: Video | Video[]) => void;
  removeTrashedVideo: (url: string) => void;
  preferences: { [prop: string]: any };
};

export const PrefsContext = createContext<PrefsContextType | null>(null);

export const PrefsProvider = ({ children }: { children: ReactNode }) => {
  //https://bobbyhadz.com/blog/javascript-referenceerror-window-is-not-defined

  const [trashedVideos, setTrashedVideosInState] = useState<Video[]>([]);

  useEffect(() => {
    setTrashedVideosInState(
      JSON.parse(window.localStorage.getItem('trashedVideos') ?? '[]')
    );
  }, []);

  const setTrashedVideos = (videos: Video[]) => {
    setTrashedVideosInState(videos);
    window.localStorage.setItem('trashedVideos', JSON.stringify(videos));
  };

  const addTrashedVideo = (video: Video | Video[]) => {
    if (Array.isArray(video)) {
      setTrashedVideos([...trashedVideos, ...video]);
    } else {
      setTrashedVideos([...trashedVideos, video]);
    }
  };

  const removeTrashedVideo = (url: string) => {
    setTrashedVideos(
      trashedVideos.filter((v: Video) => {
        return v.url !== url;
      })
    );
  };

  const preferences = {};

  return (
    <PrefsContext
      value={{
        trashedVideos,
        setTrashedVideos,
        addTrashedVideo,
        removeTrashedVideo,
        preferences,
      }}
    >
      {children}
    </PrefsContext>
  );
};
