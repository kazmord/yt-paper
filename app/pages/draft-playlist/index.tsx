import PlaylistItemRemovable from '~/components/playlist-item-removable/index.tsx';
import type { Route } from './+types/index.ts';
import type { Video } from '../../../types/youtube.ts';
import { useEffect, useState } from 'react';
import { mockPlaylist } from '../../../mock/test-data.ts';

export function meta({}: Route.MetaArgs) {
  return [{ title: 'Playlist' }, { name: 'description', content: 'Welcome!' }];
}

const removeVideo = (
  url: string,
  videos: Video[],
  setVideos: React.Dispatch<React.SetStateAction<Video[]>>
) => {
  setVideos(
    videos.filter((v: Video) => {
      return v.url !== url;
    })
  );
};

const DraftPlaylist = () => {
  const [videos, setVideos] = useState<Video[]>([]);

  useEffect(() => setVideos(mockPlaylist), []);

  console.log('rendering playlist. videos: ', videos);
  return (
    <div className="flex flex-col gap-4 m-4 justify-self-center h-full">
      <div className="flex flex-col gap-4 grow">
        {videos.map((video: Video, idx: number) => {
          return (
            <PlaylistItemRemovable
              videos={videos}
              key={`playlist-item-${idx}`}
              setVideos={setVideos}
              vidIndex={idx}
              removeVideo={removeVideo}
            ></PlaylistItemRemovable>
          );
        })}
      </div>
    </div>
  );
};

export default DraftPlaylist;
