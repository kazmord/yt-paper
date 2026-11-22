import { useState, useEffect, useContext } from 'react';
import PlaylistItem from '~/components/playlist-item/index.tsx';
import type { Video } from '../../../types/youtube.ts';
import type { Route } from '../home/+types/index.ts';
import { YouTubeEmbed } from '~/components/youtube-embed/index.tsx';
import {
  DraftPlaylistContext,
  type DraftPlaylistContextType,
} from '../../contexts/draft-context.tsx';

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'View Playlists' },
    { name: 'description', content: 'Welcome!' },
  ];
}

const Playlists = () => {
  const { draftVideos } = useContext(
    DraftPlaylistContext
  ) as DraftPlaylistContextType;
  const [currentWatching, setCurrentWatching] = useState<string>(
    draftVideos[0]?.url ?? ''
  );
  useEffect(() => {
    setCurrentWatching(draftVideos[0]?.url);
  }, []);

  return (
    <div className="flex flex-row gap-4 m-4 overflow-auto h-full">
      <div className="flex flex-col gap-4 overflow-hidden overflow-y-scroll w-[50vw] h-full">
        {draftVideos.map((video: Video, idx: number) => {
          return (
            <PlaylistItem
              video={video}
              key={`playlist-item-${idx}`}
              onClick={() => {
                setCurrentWatching(video.url);
              }}
            />
          );
        })}
      </div>
      <div className="flex w-full">
        <YouTubeEmbed embedId={currentWatching} />
      </div>
    </div>
  );
};

export default Playlists;
