import { useState, useEffect } from 'react';
import PlaylistItem from '~/components/playlist-item/index.tsx';
import { mockPlaylist } from '../../../mock/test-data.ts';
import type { Video } from '../../../types/youtube.ts';
import type { Route } from '../home/+types/index.ts';
import { YouTubeEmbed } from '~/components/youtube-embed/index.tsx';

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'View Playlists' },
    { name: 'description', content: 'Welcome!' },
  ];
}

const Playlists = () => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [currentWatching, setCurrentWatching] = useState<string>(
    videos[0]?.url ?? ''
  );
  useEffect(() => {
    setVideos(mockPlaylist);
    setCurrentWatching(videos[0]?.url);
  }, []);

  console.log('rendering playlist. videos: ', videos);
  console.log(videos[0]?.url);
  return (
    <div className="flex flex-row grow gap-4 m-4 overflow-auto">
      <div className="flex flex-col gap-4 grow overflow-hidden overflow-y-scroll">
        {videos.map((video: Video, idx: number) => {
          return (
            <PlaylistItem
              videos={videos}
              key={`playlist-item-${idx}`}
              vidIndex={idx}
              onClick={() => {
                setCurrentWatching(videos[idx].url);
              }}
            />
          );
        })}
      </div>
      <div className="flex h-full grow">
        <YouTubeEmbed embedId={currentWatching} />
      </div>
    </div>
  );
};

export default Playlists;
