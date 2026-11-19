import { useState, useEffect, useContext } from 'react';
import PlaylistItem from '~/components/playlist-item/index.tsx';
import type { Video } from '../../../types/youtube.ts';
import type { Route } from '../home/+types/index.ts';
import { YouTubeEmbed } from '~/components/youtube-embed/index.tsx';
import {
  DraftPlaylistContext,
  type DraftPlaylistContextType,
} from '../../../contexts/draft-context.tsx';

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'View Playlists' },
    { name: 'description', content: 'Welcome!' },
  ];
}

const Playlists = () => {
  const { videos } = useContext(
    DraftPlaylistContext
  ) as DraftPlaylistContextType;
  const [currentWatching, setCurrentWatching] = useState<string>(
    videos[0]?.url ?? ''
  );
  useEffect(() => {
    setCurrentWatching(videos[0]?.url);
  }, []);

  return (
    <div className="flex flex-row gap-4 m-4 overflow-auto">
      <div className="flex flex-col gap-4 overflow-hidden overflow-y-scroll">
        {videos.map((video: Video, idx: number) => {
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
      <div className="flex w-[100%]">
        <YouTubeEmbed embedId={currentWatching} />
      </div>
    </div>
  );
};

export default Playlists;
