import { useState } from 'react';
import type { Video } from '../../../types/youtube.ts';
import { Button } from '../button/index.tsx';

type PlaylistItemType = {
  video: Video;
  removeVideo: (url: string) => void;
};

const PlaylistItemRemovable = ({ video, removeVideo }: PlaylistItemType) => {
  const [confirmingRemove, setConfirmingRemove] = useState(false);

  return (
    <div className="flex flex-row max-h-[20vh] gap-4 border grow p-2 justify-start">
      <img className="h-full aspect-video" src={video.thumbnailUrl}></img>
      <div className="grow">
        <p>{video.channelTitle}</p>
        <p>{video.title}</p>
      </div>
      <div className="flex flex-row self-center justify-self-end mx-4">
        {confirmingRemove ? (
          <Button
            onClick={() => {
              setConfirmingRemove(false);
              removeVideo(video.url);
            }}
          >
            Are you sure?
          </Button>
        ) : (
          <Button onClick={() => setConfirmingRemove(true)}>Remove</Button>
        )}
      </div>
    </div>
  );
};

export default PlaylistItemRemovable;
