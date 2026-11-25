import PlaylistItemRemovable from '~/components/playlist-item-removable/index.tsx';
import type { Route } from './+types/index.ts';
import type { Video } from '../../../types/youtube.ts';
import { useContext } from 'react';
import {
  PlaylistContext,
  type PlaylistContextType,
} from '../../contexts/playlist-context.tsx';
import { hasPlaylistCreatedToday } from '../home/utils.ts';
import { Link } from 'react-router';
import { SplashScreen } from '~/components/splash-screen/index.tsx';
import { pageRoutes } from '~/routes.ts';

export function meta({}: Route.MetaArgs) {
  return [{ title: 'Playlist' }, { name: 'description', content: 'Welcome!' }];
}

const DraftPlaylist = () => {
  const { draftVideos, removeDraftVideo, createdPlaylists } = useContext(
    PlaylistContext
  ) as PlaylistContextType;

  return (
    <div className="flex flex-col gap-4 m-4 justify-self-center h-full">
      {hasPlaylistCreatedToday(createdPlaylists) ? (
        <SplashScreen>
          <p>You've already created your playlist for today! Click&nbsp;</p>
          <Link to={pageRoutes.playlists}>here</Link>
          <p>&nbsp;to view it.</p>
        </SplashScreen>
      ) : (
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
      )}
    </div>
  );
};

export default DraftPlaylist;
