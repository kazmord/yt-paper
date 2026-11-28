import { useState, useEffect, useContext } from 'react';
import PlaylistItem from '~/components/playlist-item/index.tsx';
import type { Video } from '../../../types/youtube.ts';
import type { Route } from '../home/+types/index.ts';
import { YouTubeEmbed } from '~/components/youtube-embed/index.tsx';
import {
  PlaylistContext,
  type PlaylistContextType,
} from '../../contexts/playlist-context.tsx';
import { Link } from 'react-router';
import { SplashScreen } from '~/components/splash-screen/index.tsx';
import { pageRoutes } from '~/routes.ts';
import { playlistCreatedToday } from '../home/utils.ts';

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'View Playlists' },
    { name: 'description', content: 'Welcome!' },
  ];
}

const Playlists = () => {
  const { createdPlaylists } = useContext(
    PlaylistContext
  ) as PlaylistContextType;
  const [playlistVideos, setPlaylistVideos] = useState<Video[]>([]);
  const [currentWatching, setCurrentWatching] = useState<string>('');

  useEffect(() => {
    setPlaylistVideos(createdPlaylists.at(-1)?.videos ?? []);
    setCurrentWatching(playlistVideos[0]?.url);
  }, []);

  return (
    <div className="flex flex-row gap-4 m-4 overflow-auto h-full">
      {playlistCreatedToday(createdPlaylists) ? (
        <>
          <div className="flex flex-col gap-4 overflow-hidden overflow-y-scroll w-[50vw] h-full">
            {createdPlaylists
              .at(-1)
              ?.videos.map((video: Video, idx: number) => {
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
        </>
      ) : (
        <SplashScreen>
          <p>
            To view your playlist, you need to confirm it first. Click&nbsp;
          </p>
          <Link
            className="text-blue-500 hover:text-white"
            to={pageRoutes.draftPlaylist}
          >
            here
          </Link>
          <p>&nbsp;to review and confirm your playlist!</p>
        </SplashScreen>
      )}
    </div>
  );
};

export default Playlists;
