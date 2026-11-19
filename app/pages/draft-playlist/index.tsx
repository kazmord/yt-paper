import PlaylistItemRemovable from '~/components/playlist-item-removable/index.tsx';
import type { Route } from './+types/index.ts';
import type { Video } from '../../../types/youtube.ts';
import { useContext, useEffect, useState } from 'react';
import {
  DraftPlaylistContext,
  type DraftPlaylistContextType,
} from '../../../contexts/draft-context.tsx';

export function meta({}: Route.MetaArgs) {
  return [{ title: 'Playlist' }, { name: 'description', content: 'Welcome!' }];
}

const DraftPlaylist = () => {
  const { videos, setVideos, removeVideo } = useContext(
    DraftPlaylistContext
  ) as DraftPlaylistContextType;

  useEffect(() => setVideos(videos), []);

  return (
    <div className="flex flex-col gap-4 m-4 justify-self-center h-full">
      <div className="flex flex-col gap-4 grow">
        {videos.map((video: Video, idx: number) => {
          return (
            <PlaylistItemRemovable
              video={video}
              key={`playlist-item-${idx}`}
              removeVideo={removeVideo}
            ></PlaylistItemRemovable>
          );
        })}
      </div>
    </div>
  );
};

export default DraftPlaylist;
