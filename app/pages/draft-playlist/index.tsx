import PlaylistItemRemovable from '~/components/playlist-item-removable/index.tsx';
import type { Route } from './+types/index.ts';
import type { Video } from '../../../types/youtube.ts';
import { useContext } from 'react';
import {
  PlaylistContext,
  type PlaylistContextType,
} from '../../contexts/playlist-context.tsx';

export function meta({}: Route.MetaArgs) {
  return [{ title: 'Playlist' }, { name: 'description', content: 'Welcome!' }];
}

const DraftPlaylist = () => {
  const { draftVideos, removeDraftVideo } = useContext(
    PlaylistContext
  ) as PlaylistContextType;

  return (
    <div className="flex flex-col gap-4 m-4 justify-self-center h-full">
      <div className="flex flex-col gap-4 grow">
        {draftVideos.map((video: Video, idx: number) => {
          return (
            <PlaylistItemRemovable
              video={video}
              key={`playlist-item-${idx}`}
              removeVideo={removeDraftVideo}
            ></PlaylistItemRemovable>
          );
        })}
      </div>
    </div>
  );
};

export default DraftPlaylist;
