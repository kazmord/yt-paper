import { createContext, useEffect, useState, type ReactNode } from 'react';
import type { Video } from '../../types/youtube.ts';

const preferenceDefaults = {
  maxPlaylistSize: 10,
};

export type PrefsContextType = {
  trashedVideos: Video[];
  setTrashedVideos: (videos: Video[]) => void;
  addTrashedVideo: (video: Video | Video[]) => void;
  removeTrashedVideo: (url: string) => void;
  preferences: typeof preferenceDefaults;
  setPreference: (pref: keyof typeof preferenceDefaults, newValue: any) => void;
};

export const PrefsContext = createContext<PrefsContextType | null>(null);

export const PrefsProvider = ({ children }: { children: ReactNode }) => {
  const [trashedVideos, setTrashedVideosInState] = useState<Video[]>([]);
  const [preferences, setPreferencesInState] =
    useState<typeof preferenceDefaults>(preferenceDefaults);

  useEffect(() => {
    setTrashedVideosInState(
      JSON.parse(window.localStorage.getItem('trashedVideos') ?? '[]')
    );
    setPreferencesInState(() => {
      const storedPrefs = window.localStorage.getItem('trashedVideos');
      if (storedPrefs) {
        return { ...preferenceDefaults, ...JSON.parse(storedPrefs) };
      } else {
        return preferenceDefaults;
      }
    });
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

  const setPreference = (
    pref: keyof typeof preferenceDefaults,
    newValue: any
  ) => {
    if (typeof newValue !== typeof preferenceDefaults[pref]) {
      console.error('Invalid type when setting preference', pref);
      return;
    }
    setPreferencesInState({ ...preferences, ...{ [pref]: newValue } });
  };

  return (
    <PrefsContext
      value={{
        trashedVideos,
        setTrashedVideos,
        addTrashedVideo,
        removeTrashedVideo,
        preferences,
        setPreference,
      }}
    >
      {children}
    </PrefsContext>
  );
};
