import { useState } from 'react';
import type { Video } from '../../../types/youtube.ts';
import { Button } from '../button/index.tsx';

type PlaylistItemType = {
  videos: Video[];
  setVideos: React.Dispatch<React.SetStateAction<Video[]>>;
  vidIndex: number;
  removeVideo: (
    url: string,
    videos: Video[],
    setVideos: React.Dispatch<React.SetStateAction<Video[]>>
  ) => void;
};

const PlaylistItemRemovable = ({
  videos,
  setVideos,
  vidIndex,
  removeVideo,
}: PlaylistItemType) => {
  const [confirmingRemove, setConfirmingRemove] = useState(false);
  const video = videos[vidIndex];

  console.log('rendering at index', vidIndex, video.url, confirmingRemove);
  return (
    <div className="flex flex-row max-h-[20vh] gap-4 border grow p-2 justify-start">
      <img className="h-full aspect-16/9" src={video.thumbnailUrl}></img>
      <div className="grow">
        <p>{video.channelTitle}</p>
        <p>{video.title}</p>
      </div>
      <div className="flex flex-row self-center justify-self-end mx-4">
        {confirmingRemove ? (
          <Button
            onClick={() => {
              setConfirmingRemove(false);
              removeVideo(video.url, videos, setVideos);
            }}
          >
            oh fr?
          </Button>
        ) : (
          <Button onClick={() => setConfirmingRemove(true)}>Remove</Button>
        )}
      </div>
    </div>
  );
};

export default PlaylistItemRemovable;
