import PlaylistItemRemovable from '~/components/playlist-item-removable/index.tsx';
import type { Route } from './+types/index.ts';
import type { Video } from '../../../types/youtube.ts';
import { useCallback, useContext, useState } from 'react';
import {
  PlaylistContext,
  type PlaylistContextType,
} from '../../contexts/playlist-context.tsx';
import { playlistCreatedToday } from '../home/utils.ts';
import { Link, useNavigate } from 'react-router';
import { SplashScreen } from '~/components/splash-screen/index.tsx';
import { pageRoutes } from '~/routes.ts';
import { Modal } from '~/components/modal/index.tsx';
import {
  PrefsContext,
  type PrefsContextType,
} from '~/contexts/prefs-context.tsx';
import { LinkButton } from '~/components/link-button/index.tsx';
import { Button } from '~/components/button/index.tsx';

export function meta({}: Route.MetaArgs) {
  return [{ title: 'Playlist' }, { name: 'description', content: 'Welcome!' }];
}

const IncompletePlaylistModalContents = ({
  onConfirm,
}: {
  onConfirm: () => void;
}) => {
  const { preferences } = useContext(PrefsContext) as PrefsContextType;

  return (
    <div className="flex flex-col gap-4">
      <h1 className="font-bold">You can still add videos!</h1>
      <p>
        This playlist has less than the maximum amount of videos (
        {preferences.maxPlaylistSize}). Are you sure you want to confirm it? You
        will not be able to edit it after confirming.
      </p>
      <LinkButton to={pageRoutes.playlists} onClick={onConfirm}>
        Confirm incomplete playlist
      </LinkButton>
    </div>
  );
};

const DraftPlaylist = () => {
  const { draftVideos, removeDraftVideo, createdPlaylists, confirmPlaylist } =
    useContext(PlaylistContext) as PlaylistContextType;

  const { preferences } = useContext(PrefsContext) as PrefsContextType;

  const [incompletePlayListModalOpen, setIncompletePlayListModalOpen] =
    useState(false);

  const navigate = useNavigate();

  const handleConfirmPlaylistButton = useCallback(() => {
    if (draftVideos.length < preferences.maxPlaylistSize) {
      setIncompletePlayListModalOpen(true);
    } else {
      confirmPlaylist();
      navigate(pageRoutes.playlists);
    }
  }, [draftVideos, preferences]);

  return (
    <div className="flex flex-col gap-4 m-4 text-3xl justify-self-center h-full">
      <Modal
        isOpen={incompletePlayListModalOpen}
        setIsOpen={setIncompletePlayListModalOpen}
      >
        <IncompletePlaylistModalContents onConfirm={confirmPlaylist} />
      </Modal>
      {playlistCreatedToday(createdPlaylists) ? (
        <SplashScreen>
          <p>You've already created your playlist for today! Click&nbsp;</p>
          <Link to={pageRoutes.playlists}>here</Link>
          <p>&nbsp;to view it.</p>
        </SplashScreen>
      ) : (
        <div className="flex flex-col gap-4 grow">
          {draftVideos.length ? (
            draftVideos.map((video: Video, idx: number) => {
              return (
                <PlaylistItemRemovable
                  video={video}
                  key={`playlist-item-${idx}`}
                  removeVideo={removeDraftVideo}
                ></PlaylistItemRemovable>
              );
            })
          ) : (
            <SplashScreen>
              <p>No videos yet! Click&nbsp;</p>
              <Link
                className="text-blue-500 hover:text-white"
                to={pageRoutes.home}
              >
                here
              </Link>
              <p>&nbsp;to get your playlist started.</p>
            </SplashScreen>
          )}
          {draftVideos.length > 0 && (
            <div className="flex justify-end sticky mb-4 bottom-0">
              <Button
                className=""
                onClick={() => handleConfirmPlaylistButton()}
              >
                Confirm playlist
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default DraftPlaylist;
